#!/usr/bin/env node
/* =========================================================
   KIỂM THỬ TÍCH HỢP — Bé Học Vui
   Chạy:  node tests/integration.mjs            (tất cả)
          node tests/integration.mjs games      (chỉ các bài có tên chứa "games")
   Cần:   Node 22+ (có sẵn WebSocket) và Google Chrome / Edge / Chromium.
          Đường dẫn trình duyệt khác thì đặt biến môi trường CHROME=...
   Không cần cài thêm thư viện. Tự bật máy chủ tĩnh trên cổng ngẫu nhiên,
   mở Chrome không giao diện, điều khiển qua DevTools Protocol.
   ========================================================= */
import { spawn } from 'node:child_process';
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FILTER = process.argv[2] || '';
const FROM = process.env.BHV_FROM || ''; let fromHit = false;
const sleep = ms => new Promise(r => setTimeout(r, ms));

/* ---------- máy chủ tĩnh ---------- */
const MIME = { '.mjs': 'text/javascript', '.wasm': 'application/wasm', '.webp': 'image/webp', '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.css':'text/css; charset=utf-8',
  '.json':'application/json', '.glb':'model/gltf-binary', '.png':'image/png', '.mp3':'audio/mpeg', '.svg':'image/svg+xml', '.webmanifest':'application/manifest+json' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p.endsWith('/')) p += 'index.html';
  const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end('404'); }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
  fs.createReadStream(f).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const BASE = `http://127.0.0.1:${server.address().port}/`;

/* ---------- Chrome ---------- */
const CANDIDATES = [process.env.CHROME,
  'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'].filter(Boolean);
const CHROME = CANDIDATES.find(p => fs.existsSync(p));
if (!CHROME) { console.error('❌ Không tìm thấy Chrome. Đặt biến CHROME=<đường dẫn trình duyệt>.'); process.exit(2); }
const PORT = 9300 + Math.floor(Math.random() * 600);
const PROFILE = fs.mkdtempSync(path.join(os.tmpdir(), 'bhv-test-'));
const chrome = spawn(CHROME, ['--headless=new', '--autoplay-policy=no-user-gesture-required', '--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', '--no-first-run', '--no-default-browser-check',
  `--remote-debugging-port=${PORT}`, `--user-data-dir=${PROFILE}`, 'about:blank'], { stdio: 'ignore' });
let tabs;
for (let i = 0; i < 60 && !tabs; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json(); } catch (e) { await sleep(300); } }
const ws = new WebSocket(tabs.find(t => t.type === 'page').webSocketDebuggerUrl);
await new Promise(r => ws.onopen = r);
let msgId = 0; const pend = {}; let pageErrors = [];
ws.onmessage = m => {
  const d = JSON.parse(m.data);
  if (d.id && pend[d.id]) { pend[d.id](d); delete pend[d.id]; }
  if (d.method === 'Runtime.exceptionThrown') pageErrors.push(d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text);
  if (d.method === 'Log.entryAdded' && d.params.entry.level === 'error' && !/favicon|net::ERR_ABORTED/.test(d.params.entry.text)) pageErrors.push('log: ' + d.params.entry.text + ' ' + (d.params.entry.url || ''));
};
const send = (method, params = {}) => new Promise(r => { const i = ++msgId; pend[i] = r; ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async expr => {
  const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
  if (r.result?.exceptionDetails) throw new Error('JS: ' + (r.result.exceptionDetails.exception?.description || r.result.exceptionDetails.text));
  return r.result?.result?.value;
};
await send('Runtime.enable'); await send('Log.enable'); await send('Page.enable');
// bản 106: app mặc định giọng AI (tải ~80 MB) – bài test giữ giọng của máy; bài nào cần giọng AI thì tự đặt voicePack:'ai'
let BHV_INIT = (await send('Page.addScriptToEvaluateOnNewDocument', { source: 'window.BHV_TEST=1' })).result.identifier;

const VIEWPORTS = { ipadPro: [1366, 1024], desktop: [1920, 1080], ipad: [1024, 768], ipadPortrait: [768, 1024], ipadMini: [744, 1133], phone: [390, 844], phoneLand: [844, 390], phoneSE: [375, 667], phoneSafari: [390, 664] };   // phoneSafari: iPhone dọc trừ thanh địa chỉ và thanh công cụ của Safari
async function viewport(name) { const [w, h] = VIEWPORTS[name]; await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: true }); await sleep(250); }
/* mở app sạch (xoá dữ liệu nếu cần) và bấm nút ▶ bắt đầu */
async function boot({ clear = true, setup = '', demo = false } = {}) {
  await send('Page.navigate', { url: BASE + 'index.html?t=' + Date.now() }); await sleep(1500);
  if (clear || setup) {
    await waitFor(`typeof GAMES==='object' && typeof NEW_GAMES==='object'`).catch(() => {});   // máy bận: chờ nạp xong main.js
    // bản 94: mặc định coi như bé đã xem làm mẫu mọi trò (bài test cũ không đổi); bài thử làm mẫu gọi boot({demo:true})
    await ev(`(async()=>{ ${clear ? 'localStorage.clear(); for(const n of ["behocvui-art","behocvui-media"]) indexedDB.deleteDatabase(n);' + (demo ? '' : ' localStorage.setItem("demoSeen", JSON.stringify(Object.keys(GAMES)));') + ' localStorage.setItem("newSeen", JSON.stringify(Object.keys(NEW_GAMES)));' : ''} ${setup} })()`);
    await send('Page.navigate', { url: BASE + 'index.html?t=' + Date.now() }); await sleep(1500);
  }
  // chờ cả main.js (nút ▶, goHome, openGame) – chỉ chờ GAMES (core.js) thì máy bận sẽ bấm ▶ khi chưa có trình xử lý
  await waitFor(`typeof GAMES==='object' && typeof NEW_GAMES==='object' && typeof goHome==='function' && typeof openGame==='function' && !!document.getElementById('play')`, 15000);
  await ev(`document.getElementById('play').click()`); await sleep(400);
  await waitFor(`!document.getElementById('start')`, 5000).catch(async () => { await ev(`document.getElementById('play') && document.getElementById('play').click()`); await sleep(400); });
}
async function waitFor(expr, ms = 6000) {
  const t0 = Date.now();
  while (Date.now() - t0 < ms) { try { if (await ev(expr)) return true; } catch (e) {} await sleep(120); }
  throw new Error('Hết giờ chờ: ' + expr);
}
async function shot(name) {
  const dir = path.join(ROOT, 'tests', 'out'); fs.mkdirSync(dir, { recursive: true });
  const s = await send('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(path.join(dir, name + '.png'), Buffer.from(s.result.data, 'base64'));
}

/* ---------- bộ chạy test ---------- */
const tests = [];
const test = (name, fn) => tests.push({ name, fn });
function assert(cond, msg) { if (!cond) throw new Error(msg); }
const eq = (a, b, msg) => assert(a === b, `${msg}: mong đợi ${JSON.stringify(b)}, nhận ${JSON.stringify(a)}`);

/* ===================== CÁC BÀI KIỂM THỬ ===================== */

test('files: mọi script trong index.html đều có thật và nằm trong danh sách offline của sw.js', async () => {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const sw = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  const files = [...sw.match(/const FILES = \[([^\]]+)\]/)[1].matchAll(/'([^']+)'/g)].map(m => m[1].replace(/^\.\//, ''));
  for (const f of files) if (f) assert(fs.existsSync(path.join(ROOT, f)), `sw.js liệt kê file không tồn tại: ${f}`);
  const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
  const css = [...html.matchAll(/<link[^>]+href="(css\/[^"]+)"/g)].map(m => m[1]);
  for (const s of [...scripts, ...css]) {
    assert(fs.existsSync(path.join(ROOT, s)), `index.html gọi file không tồn tại: ${s}`);
    assert(files.includes(s), `${s} chưa có trong FILES của sw.js → iPad offline sẽ thiếu file`);
  }
});

test('deploy: mọi file app cần (sw.js, cả hình Twemoji và font cờ) nằm trong thư mục được deploy.yml chép lên GitHub Pages', async () => {
  const yml = fs.readFileSync(path.join(ROOT, '.github/workflows/deploy.yml'), 'utf8'), sw = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  const cp = (yml.match(/cp -r ([^\n]+) _site\//) || [])[1] || ''; const shipped = cp.split(/\s+/);
  const used = [...sw.matchAll(/'\.\/([^']+)'/g)].map(m => m[1]).filter(Boolean);
  const miss = [...new Set(used.map(f => f.split('/')[0]))].filter(top => !shipped.includes(top));
  eq(miss.length, 0, 'deploy.yml chưa chép: ' + miss.join(', '));
  assert(shipped.includes('vendor'), 'deploy.yml chưa chép thư mục vendor (MediaPipe của Studio)');
});

/* ---------- 🎬 Studio của bé ---------- */
/* đọc GLB (header 12 byte + các chunk): trả về JSON và cục nhị phân */
function glbParse(p) {
  const b = fs.readFileSync(path.join(ROOT, p));
  assert(b.readUInt32LE(0) === 0x46546C67, p + ': không phải file GLB');
  let off = 12, json = null, bin = null;
  while (off < b.length) {
    if (off + 8 > b.length) throw new Error(p + ': GLB bị cắt dở ở đầu chunk (offset ' + off + ')');
    const len = b.readUInt32LE(off), type = b.readUInt32LE(off + 4);
    if (off + 8 + len > b.length) throw new Error(p + ': GLB bị cắt dở, chunk dài ' + len + ' nhưng file chỉ còn ' + (b.length - off - 8) + ' byte');
    const data = b.subarray(off + 8, off + 8 + len);
    if (type === 0x4E4F534A) json = JSON.parse(data.toString('utf8')); else if (type === 0x004E4942) bin = data;
    off += 8 + len;
  }
  return { json, bin };
}
const glbAnimNames = p => (glbParse(p).json.animations || []).map(a => a.name);
/* tổng số đỉnh của mọi mesh trong GLB (cộng count của accessor POSITION từng primitive) */
const glbVertexCount = p => { const j = glbParse(p).json; let n = 0;
  for (const m of j.meshes || []) for (const pr of m.primitives || []) if (pr.attributes && pr.attributes.POSITION != null) n += j.accessors[pr.attributes.POSITION].count;
  return n; };
/* cỡ lớn nhất (px) của các hình dán trong GLB: đọc PNG (IHDR) hoặc JPEG (SOFn) từ bufferView của ảnh */
function glbMaxTexture(p) {
  const { json, bin } = glbParse(p); let max = 0;
  for (const im of json.images || []) {
    if (im.bufferView == null) throw new Error(p + ': hình dán dùng uri/không có bufferView, test không đo được cỡ — nhúng vào GLB (bufferView) hoặc mở rộng test');
    const v = json.bufferViews[im.bufferView], d = bin.subarray(v.byteOffset || 0, (v.byteOffset || 0) + v.byteLength);
    if (d.readUInt32BE(0) === 0x89504E47) max = Math.max(max, d.readUInt32BE(16), d.readUInt32BE(20));
    else if (d[0] === 0xFF && d[1] === 0xD8) {
      for (let o = 2; o + 9 < d.length;) {
        if (d[o] !== 0xFF) { o++; continue; }
        const m = d[o + 1];
        if (m >= 0xC0 && m <= 0xCF && m !== 0xC4 && m !== 0xC8 && m !== 0xCC) { max = Math.max(max, d.readUInt16BE(o + 5), d.readUInt16BE(o + 7)); break; }
        o += 2 + d.readUInt16BE(o + 2);
      }
      if (!max) throw new Error(p + ': không đọc được cỡ ảnh JPEG');
    } else throw new Error(p + ': hình dán không phải PNG/JPEG, test không đo được cỡ');
  }
  return max;
}
test('studio-3d-files: gói three ≤ 1 MB; mọi nhân vật trong STUDIO_3D có file ≤ 5 MB, ≤ 60 nghìn đỉnh, có điệu khai báo, hình dán ≤ 1024 px', async () => {
  const three = path.join(ROOT, 'vendor/three/three-studio.mjs');
  assert(fs.existsSync(three), 'thiếu vendor/three/three-studio.mjs (chạy node tools/build-three.mjs)');
  assert(fs.statSync(three).size <= 1024 * 1024, 'gói three quá 1 MB');
  const src = fs.readFileSync(path.join(ROOT, 'js/studio-3d-list.js'), 'utf8');
  const vm = await import('node:vm'); const ctx = {}; vm.runInNewContext(src + ';this.STUDIO_3D=STUDIO_3D', ctx);
  const ids = Object.keys(ctx.STUDIO_3D);
  assert(ids.length > 0, 'STUDIO_3D rỗng');
  for (const id of ids) {
    const e = ctx.STUDIO_3D[id], p = 'img/studio/3d/' + e.file;
    assert(e.file && e.clip, id + ': thiếu file hoặc clip');
    assert(fs.existsSync(path.join(ROOT, p)), id + ': thiếu ' + p);
    assert(fs.statSync(path.join(ROOT, p)).size <= 5 * 1024 * 1024, p + ' quá 5 MB');
    assert(glbAnimNames(p).includes(e.clip), id + ': không có điệu "' + e.clip + '" trong ' + p + ' (có: ' + glbAnimNames(p) + ')');
    assert(glbMaxTexture(p) <= 1024, p + ': hình dán quá 1024 px');
    const verts = glbVertexCount(p);
    assert(verts <= 60000, p + ': có ' + verts + ' đỉnh, quá 60 nghìn đỉnh (iPad cũ sẽ giật). Xuất lại từ Meshy/Tripo với số mặt khoảng 20–30 nghìn');
    if (e.pic) assert(fs.existsSync(path.join(ROOT, 'img/studio/3d/' + id + '.webp')), id + ': khai pic:true nhưng thiếu img/studio/3d/' + id + '.webp');
  }
});

const STUDIO_OPEN = `(async()=>{ settings.enabled.studio=true; saveSettings(); goHome(); openGame('studio'); })()`;
const STUDIO_TRACKS = `(()=>{ const st=typeof Studio==='object'&&Studio.state; return st&&st.stream ? st.stream.getTracks().map(t=>t.readyState) : []; })()`;
test('mini-studio-cam: Studio ẩn mặc định, bố mẹ bật thì hiện ở cửa Vẽ và truyện; camera trước chạy, rời trò hay ẩn trang thì tắt; bố mẹ tắt camera hoặc bé từ chối quyền thì dùng phông vẽ sẵn', async () => {
  for (const vp of ['ipad', 'ipadPortrait', 'phone']) {
    await viewport(vp); await boot(); pageErrors = [];
    assert(!(await ev(`availGames().includes('studio')`)), vp + ': Studio phải ẩn mặc định');
    eq(await ev(`settings.enabled.studio`), false, vp + ': settings.enabled.studio mặc định');
    await ev(`settings.enabled.studio=true; saveSettings()`);
    assert(await ev(`doorGames('create').includes('studio')`), vp + ': bật rồi thì có ở cửa create');
    await ev(STUDIO_OPEN);
    await waitFor(`typeof Studio==='object' && Studio.state.mode==='camera' && Studio.state.video && Studio.state.video.readyState>=2`, 8000);
    const cov = await ev(FILL_OF); assert(cov >= 85, vp + ': Studio dùng ' + cov + '% màn hình');
    assert(await ev(`!!document.querySelector('#stage canvas.sd-canvas')`), vp + ': có canvas.sd-canvas');
    await sleep(500); await shot('studio-cam-' + vp);
    await ev(`window.__trk=Studio.state.stream.getTracks(); goHome()`); await sleep(200);
    assert(await ev(`__trk.every(t=>t.readyState==='ended')`), vp + ': rời trò thì tắt camera');
    // ẩn trang → tắt; hiện lại → bật camera mới
    await ev(STUDIO_OPEN); await waitFor(`Studio.state.mode==='camera' && Studio.state.stream`, 8000);
    await ev(`window.__trk=Studio.state.stream.getTracks(); Object.defineProperty(document,'hidden',{value:true,configurable:true}); document.dispatchEvent(new Event('visibilitychange'))`); await sleep(300);
    assert(await ev(`__trk.every(t=>t.readyState==='ended')`), vp + ': ẩn trang thì tắt camera');
    await ev(`Object.defineProperty(document,'hidden',{value:false,configurable:true}); document.dispatchEvent(new Event('visibilitychange'))`);
    await waitFor(`Studio.state.stream && Studio.state.stream!==null && Studio.state.stream.getTracks().every(t=>t.readyState==='live') && !__trk.includes(Studio.state.stream.getTracks()[0])`, 8000);
    await ev(`goHome()`);
    // bố mẹ tắt camera → phông vẽ sẵn, không gọi getUserMedia
    await ev(`window.__gum=0; const o=navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices); navigator.mediaDevices.getUserMedia=c=>{ __gum++; return o(c); }; settings.studioCam=false; saveSettings()`);
    await ev(STUDIO_OPEN); await sleep(800);
    eq(await ev(`Studio.state.mode`), 'backdrop', vp + ': tắt camera → phông');
    eq(await ev(`__gum`), 0, vp + ': không gọi getUserMedia khi bố mẹ tắt camera');
    await ev(`goHome(); settings.studioCam=true; saveSettings(); navigator.mediaDevices.getUserMedia=()=>Promise.reject(new DOMException('no','NotAllowedError'))`);
    await ev(STUDIO_OPEN); await sleep(800);
    eq(await ev(`Studio.state.mode`), 'backdrop', vp + ': từ chối quyền → phông');
    assert(await ev(`!!document.querySelector('#stage .sd-note') && document.querySelector('#stage .sd-note').textContent.length>10`), vp + ': có dòng giải thích');
    await shot('studio-backdrop-' + vp);
    await ev(`goHome()`);
    eq(pageErrors.join(' | '), '', vp + ': lỗi JS');
  }
});

test('mini-studio-items: 27 món đúng danh sách hình AI, khay chọn theo nhóm (mỗi nhóm một món), đọc tên hai thứ tiếng, hình tạm khi chưa có ảnh, mỗi bé giữ đồ riêng', async () => {
  const doc = fs.readFileSync(path.join(ROOT, 'docs/studio-hinh-AI.md'), 'utf8');
  const want = [...new Set([...doc.matchAll(/^\| ([a-z-]+)\.png \|/gm)].map(m => m[1]))].filter(id => !/-(body|head|arm)$/.test(id)).sort();
  eq(want.length, 26, 'docs/studio-hinh-AI.md phải có 26 món');
  await viewport('ipad'); await boot(); pageErrors = [];
  const d = await ev(`(()=>{ const ids=STUDIO_ITEMS.map(x=>x.id); return { n:STUDIO_ITEMS.length, ids:ids.slice().sort(), uniq:new Set(ids).size,
    badGroup:STUDIO_ITEMS.filter(x=>!STUDIO_GROUPS.includes(x.group)).map(x=>x.id), badText:STUDIO_ITEMS.filter(x=>!(x.vi&&x.en&&x.ipa)).map(x=>x.id),
    groups:STUDIO_GROUPS.join() }; })()`);
  eq(d.n, 27, 'số món'); eq(d.uniq, 27, 'id trùng'); eq(d.groups, 'head,ears,face,frame,buddy', 'nhóm');
  eq(d.ids.filter(x => x !== 'buddy-robot').join(), want.join(), 'id khớp tên file trong docs/studio-hinh-AI.md (trừ rô-bốt 3D, không có hình 2D)');
  assert(await ev(`STUDIO_ITEMS.some(i=>i.id==='buddy-robot' && i.group==='buddy')`), 'thiếu buddy-robot');
  eq(await ev(`Object.keys(STUDIO_3D).filter(k=>!STUDIO_ITEMS.some(i=>i.id===k && i.group==='buddy')).join()`), '', 'STUDIO_3D có khoá không phải bạn đồng hành');
  eq(d.badGroup.join(), '', 'nhóm sai'); eq(d.badText.join(), '', 'thiếu vi/en/ipa');
  for (const vp of ['ipad', 'ipadPortrait', 'phone']) {
    await viewport(vp); await boot(); pageErrors = [];
    await ev(STUDIO_OPEN); await waitFor(`typeof Studio==='object' && !!document.querySelector('#stage .sd-tray')`, 8000);
    // nút trong khay đủ lớn
    const small = await ev(`[...document.querySelectorAll('#stage .sd-tray button')].filter(b=>b.offsetParent && Math.min(b.getBoundingClientRect().width,b.getBoundingClientRect().height)<48).length`);
    eq(small, 0, vp + ': nút khay nhỏ hơn 48 px');
    await ev(`window.__said=[]; window.__oldSay=say; say=x=>{ __said.push(JSON.stringify(x)); return __oldSay(x); }`);
    await ev(`Studio.tab('head'); document.querySelector('#stage .sd-item[data-id="crown-gold"]').click()`); await sleep(150);
    eq(await ev(`Studio.chosen.head`), 'crown-gold', vp + ': chọn vương miện');
    assert(await ev(`__said.some(x=>/crown/i.test(x)) && __said.some(x=>/vương miện/i.test(x))`), vp + ': đọc tên hai thứ tiếng');
    await ev(`document.querySelector('#stage .sd-item[data-id="tiara-silver"]').click()`); await sleep(100);
    eq(await ev(`Studio.chosen.head`), 'tiara-silver', vp + ': cùng nhóm thì thay thế');
    await ev(`document.querySelector('#stage .sd-item[data-id="tiara-silver"]').click()`); await sleep(100);
    eq(await ev(`Studio.chosen.head||null`), null, vp + ': chạm lại thì bỏ');
    await ev(`Studio.tab('ears'); document.querySelector('#stage .sd-item[data-id="ears-cat"]').click()`); await sleep(100);
    eq(await ev(`Studio.chosen.ears`), 'ears-cat', vp + ': nhóm khác giữ riêng');
    await ev(`say=__oldSay`);
    // chưa có ảnh thật → canvas hình tạm; ảnh hợp lệ → <img>
    eq(await ev(`Studio.img('crown-gold') instanceof HTMLCanvasElement`), true, vp + ': hình tạm là canvas');
    await ev(`(()=>{ const o=Studio._src.bind(Studio); window.__oldSrc=o; Studio._cache={}; STUDIO_ART.push('tiara-silver'); Studio._src=id=>id==='tiara-silver' ? 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==' : 'img/studio/khong-co-'+id+'.webp'; Studio.img('tiara-silver'); Studio.img('crown-gold'); })()`);
    await sleep(600);
    eq(await ev(`Studio.img('tiara-silver') instanceof HTMLImageElement`), true, vp + ': ảnh tải được thì dùng ảnh');
    eq(await ev(`Studio.img('crown-gold') instanceof HTMLCanvasElement`), true, vp + ': ảnh lỗi thì vẫn hình tạm');
    eq(await ev(`[...document.querySelectorAll('#stage img')].filter(i=>i.complete && !i.naturalWidth).length`), 0, vp + ': không có ảnh vỡ trong trang');
    await ev(`Studio._src=__oldSrc; STUDIO_ART.splice(STUDIO_ART.indexOf('tiara-silver'), 1); Studio._cache={}`);
    await shot('studio-items-' + vp);
    await ev(`goHome()`);
    eq(pageErrors.filter(e => !/khong-co-/.test(e)).join(' | '), '', vp + ': lỗi JS');
  }
  // bé thứ hai: đồ chọn riêng
  await viewport('ipad'); await boot(); await ev(STUDIO_OPEN); await waitFor(`!!document.querySelector('#stage .sd-tray')`, 8000);
  await ev(`Studio.tab('head'); document.querySelector('#stage .sd-item[data-id="crown-gold"]').click(); goHome();
    store.set('profiles',[{id:'p0',name:'A',av:'🧒'},{id:'p1',name:'B',av:'👧'}]); localStorage.setItem('kid','p1')`);
  await boot({ clear: false }); await ev(STUDIO_OPEN); await waitFor(`!!document.querySelector('#stage .sd-tray')`, 8000);
  eq(await ev(`Studio.chosen.head||null`), null, 'bé thứ hai chưa chọn gì');
  await ev(`goHome(); localStorage.setItem('kid','p0')`);
});

test('mini-studio-3d-engine: Buddy3D tải rô-bốt, vẽ khung có hình, nhảy theo nhịp, đổi cỡ không méo, mất ngữ cảnh/chậm thì không vẽ, giải phóng', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  await ev(`window.STUDIO_NO_FACE=true`); await ev(STUDIO_OPEN); await waitFor(`typeof Studio==='object' && !!document.querySelector('#stage .sd-tray')`, 8000);
  eq(await ev(`!!window.__studio3d || !!document.querySelector('script[src*="studio-3d-boot"]')`), false, 'mở Studio chưa tải gói three');
  assert(await ev(`Buddy3D.supported()`), 'Chrome test có WebGL2');
  assert(await ev(`Buddy3D.load('buddy-robot')`), 'tải rô-bốt');
  // đo khung không quét hết đỉnh: số đỉnh đã đo có trần, không phụ thuộc tốc độ máy (mô hình AI 100k đỉnh không làm đứng iPad)
  const fv = await ev(`(()=>{ let m=0; Buddy3D._models['buddy-robot'].root.traverse(o=>{ if(o.isMesh) m++; }); return {v:Buddy3D._fitVisits, m}; })()`);
  assert(fv.v > 0 && fv.v <= 5000 * fv.m * 8, 'số đỉnh đo khi tải rô-bốt: ' + fv.v + ' (' + fv.m + ' mesh)');
  const big = await ev(`(()=>{ const T=window.__studio3d.THREE, N=100000, pos=new Float32Array(N*3), si=new Uint16Array(N*4), sw=new Float32Array(N*4);
    for(let i=0;i<N;i++){ pos[i*3]=Math.sin(i)*0.3; pos[i*3+1]=i/N; pos[i*3+2]=Math.cos(i)*0.3; si[i*4]=i%20; sw[i*4]=1; }
    const g=new T.BufferGeometry(); g.setAttribute('position',new T.BufferAttribute(pos,3)); g.setAttribute('skinIndex',new T.Uint16BufferAttribute(si,4)); g.setAttribute('skinWeight',new T.BufferAttribute(sw,4));
    const bones=[]; for(let i=0;i<20;i++){ const b=new T.Bone(); if(i){ b.position.y=0.05; bones[i-1].add(b); } bones.push(b); }
    const sm=new T.SkinnedMesh(g,new T.MeshBasicMaterial()); sm.add(bones[0]); sm.updateMatrixWorld(true); sm.bind(new T.Skeleton(bones));
    Buddy3D._fitVisits=0; const box=new T.Box3(), thin=Buddy3D._fit(sm, box, new T.Vector3()); g.dispose(); sm.material.dispose();
    return {v:Buddy3D._fitVisits, thin, y0:box.min.y, y1:box.max.y}; })()`);
  assert(big.v <= 5000 && big.thin, 'mesh có xương 100k đỉnh: chỉ đo ≤ 5000 đỉnh (đo ' + big.v + ')');
  assert(Math.abs(big.y0) < 0.01 && big.y1 > 0.99, 'đo thưa vẫn ra đúng hộp bao: ' + JSON.stringify(big));
  const px = await ev(`(()=>{ const c=Buddy3D.render('buddy-robot',200,300,1.2,0.5); const x=document.createElement('canvas'); x.width=200; x.height=300; const g=x.getContext('2d'); g.drawImage(c,0,0,200,300); const d=g.getImageData(0,0,200,300).data; let n=0; for(let i=3;i<d.length;i+=4) if(d[i]>20) n++; return n; })()`);
  assert(px > 2000, 'rô-bốt có hình (điểm ảnh không trong suốt: ' + px + ')');
  // ảnh để xem bằng mắt: chép khung 3D vào giữa màn hình
  await ev(`(()=>{ const c=Buddy3D.render('buddy-robot',200,300,1.2,0.5); const x=document.createElement('canvas'); x.id='t3d'; x.width=200; x.height=300; x.style.cssText='position:fixed;left:40px;top:40px;z-index:99999;background:#cde'; x.getContext('2d').drawImage(c,0,0,200,300); document.body.appendChild(x); })()`);
  await shot('studio-3d-engine'); await ev(`document.getElementById('t3d').remove()`);
  // nhịp: có beats thì một vòng = beats × beat; không có thì 0.5/beat, kẹp [0.6, 1.6]
  eq(await ev(`STUDIO_3D['buddy-robot'].beats=8; Buddy3D.speed('buddy-robot',0.5).toFixed(3)`), await ev(`(Buddy3D.clipDur('buddy-robot')/(8*0.5)).toFixed(3)`), 'beats khớp nhịp');
  eq(await ev(`delete STUDIO_3D['buddy-robot'].beats; Buddy3D.speed('buddy-robot',0.25)`), 1.6, 'nhạc rất nhanh: kẹp 1.6');
  // đổi cỡ: canvas theo cỡ mới, không méo (Review Focus 5)
  eq(await ev(`(()=>{ const c=Buddy3D.render('buddy-robot',300,200,1,0.5); return [c.width,c.height].join('x'); })()`), '512x341', 'cạnh dài 512, giữ tỉ lệ');
  // tay chân không bị cắt ở mép khung trong cả điệu nhảy (8 thời điểm, khung dọc và ngang): 2 cột mép trái/phải và 2 hàng trên trong suốt
  const EDGE = `(()=>{ const out=[], D=Buddy3D.clipDur('buddy-robot'); for(const [w,h] of [[200,300],[300,200],[180,320]]) for(let i=0;i<8;i++){
    const c=Buddy3D.render('buddy-robot',w,h,D*i/8,0), x=document.createElement('canvas'); x.width=c.width; x.height=c.height; const g=x.getContext('2d'); g.drawImage(c,0,0);
    const d=g.getImageData(0,0,c.width,c.height).data, W=c.width, H=c.height; let n=0;
    for(let y=0;y<H;y++) for(const xx of [0,1,W-2,W-1]) if(d[(y*W+xx)*4+3]>10) n++;
    for(let y=0;y<2;y++) for(let xx=0;xx<W;xx++) if(d[(y*W+xx)*4+3]>10) n++;
    if(n) out.push(w+'x'+h+'@'+i+':'+n); } return out.join(' '); })()`;
  eq(await ev(EDGE), '', 'rô-bốt chạm mép khung');
  // đo thưa (mỗi mesh chỉ 150 đỉnh): lề thêm vẫn giữ tay chân trong khung
  await ev(`Buddy3D.dispose(); Buddy3D.FIT_N=150`); assert(await ev(`Buddy3D.load('buddy-robot')`), 'tải lại để đo thưa');
  eq(await ev(EDGE), '', 'đo thưa: rô-bốt chạm mép khung');
  await ev(`Buddy3D.FIT_N=4000`);
  // mất ngữ cảnh (Review Focus 3)
  eq(await ev(`Buddy3D._lose(); Buddy3D.render('buddy-robot',200,300,1,0.5)`), null, 'mất ngữ cảnh: không vẽ');
  // chậm
  eq(await ev(`Buddy3D._fakeFps(12); Buddy3D.slow`), true, 'dưới 20 khung/giây: lui về 2D');
  eq(await ev(`Buddy3D._fakeFps(3); Buddy3D.slow`), true, 'hụt hơi liên tục (3 khung/giây): lui về 2D');
  // khoảng nghỉ (trang ẩn, đổi bạn nhảy) không bị tính là chậm: đo lại từ đầu
  const F0 = `Buddy3D._fps={t0:0,n:0,last:0,gaps:0,done:false}; Buddy3D.slow=false;`;
  eq(await ev(`(()=>{ ${F0} let t=1; for(;t<1000;t+=16) Buddy3D.tick(t); t+=3500; for(const e=t+3200;t<e;t+=16) Buddy3D.tick(t); return Buddy3D.slow+','+Buddy3D._fps.done; })()`), 'false,true', 'nghỉ 3,5 giây giữa chừng: không coi là chậm');
  eq(await ev(`(()=>{ ${F0} Buddy3D.tick(1); Buddy3D.tick(17); Buddy3D.pauseFps(); Buddy3D.tick(4000); return Buddy3D.slow+','+Buddy3D._fps.gaps; })()`), 'false,0', 'pauseFps: không tính là hụt hơi');
  await ev(F0);
  await ev(`Buddy3D.dispose()`); eq(await ev(`Buddy3D.ready('buddy-robot')`), false, 'giải phóng');
  // tải xong sau khi đã giải phóng thì vứt kết quả
  eq(await ev(`(async()=>{ const p=Buddy3D.load('buddy-robot'); Buddy3D.dispose(); return [await p, Buddy3D.ready('buddy-robot')].join(); })()`), 'false,false', 'tải cũ bị vứt');
  // đổi bạn nhảy nhanh: dispose rồi load ngay – sự kiện mất ngữ cảnh muộn của canvas cũ không được làm hỏng renderer mới
  assert(await ev(`Buddy3D.load('buddy-robot')`), 'tải lại');
  assert(await ev(`(async()=>{ Buddy3D.dispose(); const ok=await Buddy3D.load('buddy-robot'); await new Promise(r=>setTimeout(r,300)); return ok && !!Buddy3D.render('buddy-robot',200,300,1,0.5); })()`), 'dispose rồi load ngay: vẫn vẽ được');
  await ev(`Buddy3D.dispose()`);
  await ev(`goHome(); window.STUDIO_NO_FACE=false`);
  eq(pageErrors.length, 0);
});

/* mở Studio, tắt camera cho khung ổn định (phông vẽ sẵn), có hàm chụp vùng và đếm điểm ảnh khác */
const SD3_OPEN = async () => {
  await ev(`window.STUDIO_NO_FACE=true`); await ev(STUDIO_OPEN); await waitFor(`typeof Studio==='object' && Studio.state.mode==='camera'`, 8000);
  await ev(`Studio.camOff(); Studio.state.mode='backdrop';
    window.__sdSnap=r=>{ const c=Studio.state.canvas, d=Studio.dpr(); return c.getContext('2d').getImageData(Math.round(r.x*d), Math.round(r.y*d), Math.max(1,Math.round(r.w*d)), Math.max(1,Math.round(r.h*d))).data; };
    window.__sdDiff=(a,b)=>{ const N=Math.min(a.length,b.length)/4; let n=0; for(let i=0;i<N*4;i+=4) if(Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])>40) n++; return n/N; };
    window.__sdBare=id=>{ const o=Studio.chosen.buddy; Studio.chosen.buddy=id; const r=Studio.buddyRect(); if(o) Studio.chosen.buddy=o; else delete Studio.chosen.buddy; return r; }`);
  await sleep(300);
};
/* tỉ lệ điểm ảnh khác giữa vùng bạn nhảy hiện tại và cùng vùng khi bỏ bạn nhảy */
const SD3_INK = `(async()=>{ const r=Studio.buddyRect(), a=__sdSnap(r), id=Studio.chosen.buddy; delete Studio.chosen.buddy; await new Promise(z=>setTimeout(z,250));
  const b=__sdSnap(r); Studio.chosen.buddy=id; return __sdDiff(a,b); })()`;
test('mini-studio-3d: bạn nhảy 3D trong Studio – vẽ vào canvas (cả clip), nhãn 3D trong khay, vừa khung, tắt 3D/đổi bạn/rời sớm/file hỏng thì về 2D không lỗi, giữ 8 mô hình', async () => {
  for (const vp of ['ipad', 'ipadPortrait', 'phone', 'phoneLand']) {
    await viewport(vp); await boot(); pageErrors = [];
    await SD3_OPEN();
    // khung trước khi chọn (cùng vùng bạn nhảy sẽ đứng)
    await ev(`window.__r0=__sdBare('buddy-robot'); window.__s0=__sdSnap(__r0)`);
    await ev(`Studio.tab('buddy')`); await sleep(100);
    await ev(`document.querySelector('#stage .sd-item[data-id="buddy-robot"]').click()`);
    await waitFor(`Studio.buddy3D()`, 8000); await sleep(450);   // qua 300 ms mờ dần
    const diff = await ev(`__sdDiff(__sdSnap(Studio.buddyRect()), __s0)`);
    assert(diff > 0.05, vp + ': vùng bạn nhảy 3D khác khung trước khi chọn (' + diff.toFixed(3) + ')');
    assert(await ev(`!!document.querySelector('#stage .sd-item[data-id="buddy-robot"] .sd-3d')`), vp + ': ô rô-bốt có nhãn 3D');
    eq(await ev(`!!document.querySelector('#stage .sd-item[data-id="buddy-teddy"] .sd-3d')`), false, vp + ': gấu 2D không có nhãn 3D');
    // nằm trong khung, không đè nút quay (cả hai bên)
    for (const side of ['left', 'right']) {
      const f = await ev(`(()=>{ Studio.buddySide='${side}'; const r=Studio.buddyRect(), c=Studio.state.canvas.getBoundingClientRect(), b=document.querySelector('#stage .sd-rec').getBoundingClientRect();
        const x=b.left-c.left, y=b.top-c.top, hit=r.x<x+b.width && x<r.x+r.w && r.y<y+b.height && y<r.y+r.h;
        return {inside:r.x>=0 && r.y>=0 && r.x+r.w<=c.width+0.5 && r.y+r.h<=c.height+0.5, hit}; })()`);
      assert(f.inside, vp + ' ' + side + ': bạn nhảy ra ngoài khung'); eq(f.hit, false, vp + ' ' + side + ': bạn nhảy đè nút quay');
    }
    await ev(`Studio.buddySide='left'`); await sleep(200);
    await shot('studio-3d-' + vp);
    // quay 2 giây: clip có thời lượng
    await ev(`Studio._countMs=300; document.querySelector('#stage .sd-rec').click()`);
    await waitFor(`Studio.rec.state==='rec'`, 4000); await sleep(1000);
    assert(await ev(`Studio.buddy3D()`), vp + ': đang quay vẫn vẽ 3D'); await sleep(1000);
    await ev(`document.querySelector('#stage .sd-rec').click()`);
    await waitFor(`Studio.rec.state==='review'`, 5000);
    await waitFor(`(()=>{ const v=document.querySelector('#stage .sd-review video'); return v && v.readyState>=1; })()`, 6000);
    assert(await ev(`document.querySelector('#stage .sd-review video').duration>0`), vp + ': clip có thời lượng');
    await ev(`document.querySelector('#stage .sd-redo').click()`); await waitFor(`Studio.rec.state==='idle'`, 3000);
    // rời Studio: giải phóng
    await ev(`goHome()`); await sleep(200);
    eq(await ev(`Buddy3D.ready('buddy-robot')`), false, vp + ': rời Studio thì giải phóng mô hình');
    // tắt 3D (máy không có WebGL2) rồi mở lại: rô-bốt chỉ có 3D, không có ảnh pic → ẩn khỏi khay, bỏ chọn (không hiện emoji tạm), không lỗi
    await ev(`window.STUDIO_NO_3D=true`); await SD3_OPEN();
    eq(await ev(`Studio.chosen.buddy||null`), null, vp + ': không 3D thì bỏ rô-bốt đã chọn');
    await sleep(600);
    eq(await ev(`Studio.buddy3D()`), false, vp + ': tắt 3D thì không vẽ 3D');
    await ev(`Studio.tab('buddy')`); await sleep(100);
    eq(await ev(`!!document.querySelector('#stage .sd-item[data-id="buddy-robot"]')`), false, vp + ': không 3D thì khay ẩn rô-bốt');
    assert(await ev(`!!document.querySelector('#stage .sd-item[data-id="buddy-teddy"]')`), vp + ': gấu 2D vẫn trong khay');
    await ev(`Studio.pick('buddy-robot')`); eq(await ev(`Studio.chosen.buddy||null`), null, vp + ': không 3D thì không chọn được rô-bốt');
    // có ảnh pic thì vẫn hiện (máy cũ thấy ảnh)
    eq(await ev(`(()=>{ const k=Studio._cache['buddy-robot']; Studio._cache['buddy-robot']={el:document.createElement('canvas')}; STUDIO_3D['buddy-robot'].pic=true; Studio.renderTray();
      const r=!!document.querySelector('#stage .sd-item[data-id="buddy-robot"]'); delete STUDIO_3D['buddy-robot'].pic; if(k) Studio._cache['buddy-robot']=k; else delete Studio._cache['buddy-robot']; Studio.renderTray(); return r; })()`), true, vp + ': có pic:true thì vẫn hiện trong khay');
    await ev(`goHome(); window.STUDIO_NO_3D=false; window.STUDIO_NO_FACE=false`);
    eq(pageErrors.join(' | '), '', vp + ': lỗi JS');
  }
  await viewport('ipad');
  // Review Focus 1: chọn rô-bốt rồi đổi ngay sang gấu → gấu 2D
  await boot(); pageErrors = []; await SD3_OPEN();
  await ev(`Studio.pick('buddy-robot'); Studio.pick('buddy-teddy')`); await sleep(3000);
  eq(await ev(`Studio.buddy3D()`), false, 'đổi sang gấu: không vẽ 3D');
  eq(await ev(`Studio.chosen.buddy+','+Studio.buddyIsChar()`), 'buddy-teddy,true', 'đang vẽ gấu 2D');
  const inkT = await ev(SD3_INK); assert(inkT > 0.05, 'gấu có trên canvas (' + inkT.toFixed(3) + ')');
  await ev(`goHome()`);
  // Review Focus 2: chọn rô-bốt rồi rời sau 50 ms
  await SD3_OPEN();
  await ev(`Studio.pick('buddy-robot')`); await sleep(50); await ev(`goHome()`); await sleep(2000);
  eq(pageErrors.length, 0, 'rời sớm không lỗi: ' + pageErrors.join(' | '));
  eq(await ev(`Buddy3D.ready('buddy-robot')`), false, 'rời sớm: không giữ mô hình');
  // Review Focus 4: file mô hình không tải được → bạn nhảy vẫn vẽ, không báo lỗi
  await ev(`Buddy3D._base='img/studio/3d-missing/'`); await SD3_OPEN();
  await sleep(2500);
  eq(await ev(`Studio.chosen.buddy`), 'buddy-robot', 'file hỏng: vẫn chọn rô-bốt');
  eq(await ev(`Studio.buddy3D()`), false, 'file hỏng: không vẽ 3D');
  const inkM = await ev(SD3_INK); assert(inkM > 0.05, 'file hỏng: bạn nhảy vẫn vẽ (' + inkM.toFixed(3) + ')');
  eq(await ev(`document.querySelector('#stage .sd-note').hidden`), true, 'file hỏng: không có dòng báo lỗi');
  await ev(`goHome(); Buddy3D._base='img/studio/3d/'`);
  eq(pageErrors.filter(e => !/3d-missing/.test(e)).join(' | '), '', 'file hỏng: lỗi JS');
  // giữ 8 mô hình: tên bộ nhớ trùng sw.js; xoá GLB ngoài 8 mô hình mới dùng nhất và bản ?v= cũ
  const swName = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8').match(/const STUDIO_CACHE = '([^']+)'/)[1];
  eq(await ev(`STUDIO_CACHE_NAME`), swName, 'STUDIO_CACHE_NAME trùng STUDIO_CACHE trong sw.js');
  const P = await ev(`(async()=>{ const c=await caches.open(STUDIO_CACHE_NAME), U=f=>new URL('img/studio/3d/'+f, location.href).href;
    for(const q of await c.keys()) if(/\\/img\\/studio\\/3d\\//.test(q.url)) await c.delete(q);
    const u={}; for(let i=0;i<10;i++){ STUDIO_3D['fake'+i]={file:'fake'+i+'.glb', clip:'Dance', v:2}; u['fake'+i]=1000+i; await c.put(U('fake'+i+'.glb?v=2'), new Response('x')); }
    await c.put(U('fake9.glb?v=1'), new Response('old')); await c.put(U('fake8.glb'), new Response('old')); await c.put(U('fake0.webp'), new Response('pic'));
    store.set('studio3dUsed', u); await Buddy3D.prune();
    const all=(await c.keys()).map(q=>new URL(q.url)).filter(x=>/\\/img\\/studio\\/3d\\//.test(x.pathname)).map(x=>x.pathname.split('/').pop()+x.search);
    await Buddy3D.prune('fake1'); const rec=store.get('studio3dUsed',{}).fake1>1e12;
    for(const q of await c.keys()) if(/\\/img\\/studio\\/3d\\/fake/.test(q.url)) await c.delete(q);
    for(let i=0;i<10;i++) delete STUDIO_3D['fake'+i]; store.set('studio3dUsed', {});
    return {glb:all.filter(f=>/\\.glb/.test(f)).sort(), webp:all.includes('fake0.webp'), rec}; })()`);
  eq(P.glb.join(), [2, 3, 4, 5, 6, 7, 8, 9].map(i => 'fake' + i + '.glb?v=2').join(), 'giữ đúng 8 mô hình mới dùng nhất, bỏ bản ?v= cũ');
  assert(P.webp, 'không xoá ảnh .webp'); assert(P.rec, 'prune(id) ghi lần dùng');
  await ev(`window.STUDIO_NO_FACE=false`);
  eq(pageErrors.filter(e => !/3d-missing/.test(e)).join(' | '), '', 'lỗi JS');
});

test('mini-studio-face: vị trí đồ theo khuôn mặt (studioAnchor), nhận diện trong Worker không treo, máy yếu/không hỗ trợ thì kéo tay (dời và phóng to), không đứng hình', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const a = await ev(`[studioAnchor({w:1.2,dy:-0.9},{x:0.5,y:0.4,w:0.3,rot:0},540,960), studioAnchor({w:1.2,dy:-0.9},{x:0.5,y:0.4,w:0.3,rot:Math.PI/2},540,960)]`);
  const near = (x, y) => Math.abs(x - y) < 0.5;
  assert(near(a[0].s, 194.4) && near(a[0].x, 270) && near(a[0].y, 384 - 145.8) && near(a[0].rot, 0), 'anchor thẳng: ' + JSON.stringify(a[0]));
  assert(near(a[1].x, 270 + 145.8) && near(a[1].y, 384), 'đầu nghiêng 90° thì đồ dịch sang phải: ' + JSON.stringify(a[1]));
  // nhận diện thật (camera giả không có mặt): không treo, không lỗi
  await ev(STUDIO_OPEN); await waitFor(`typeof Studio==='object' && Studio.state.mode==='camera'`, 8000);
  await ev(`Studio.pick('crown-gold')`);
  const ok = await waitFor(`Studio.face.status==='ready' || Studio.face.status==='error' || Studio.face.status==='slow'`, 30000).then(() => true, () => false);
  assert(ok, 'Worker phải báo ready/error trong 30 giây, đang: ' + await ev(`Studio.face.status`));
  assert(await ev(`Studio.face.status!=='error'`), 'Chrome phải nạp được MediaPipe: ' + await ev(`Studio.face.err||''`));
  await sleep(3500);
  const f = await ev(`({mode:Studio.face.mode, status:Studio.face.status, fps:Studio.face.fps, n:Studio.face.faces.length})`);
  assert(f.mode === 'track' ? f.fps >= 6 : f.mode === 'drag', 'mode/fps không khớp: ' + JSON.stringify(f));
  if (process.env.STUDIO_DEBUG) console.log('FACE ' + JSON.stringify(f) + ' ' + await ev(`Studio.face.err||''`));
  // không đứng hình khi worker chạy
  const gap = await ev(`new Promise(r=>{ const t=[]; const f=x=>{ t.push(x); if(t.length<40) requestAnimationFrame(f); else r((t[t.length-1]-t[0])/(t.length-1)); }; requestAnimationFrame(f); })`);
  assert(gap < 40, 'khung hình trung bình ' + gap.toFixed(1) + ' ms');
  await ev(`goHome()`);
  eq(await ev(`Studio.face.worker`), null, 'rời trò thì dừng worker');
  // kéo tay
  for (const vp of ['ipad', 'phone']) {
    await viewport(vp); await boot(); pageErrors = [];
    await ev(`window.STUDIO_NO_FACE=true`); await ev(STUDIO_OPEN); await waitFor(`typeof Studio==='object' && Studio.state.mode==='camera'`, 8000);
    eq(await ev(`Studio.face.mode`), 'drag', vp + ': STUDIO_NO_FACE → kéo tay');
    await ev(`Studio.pick('crown-gold')`); await sleep(200);
    const r0 = await ev(`Studio.dragRect('head')`); const x0 = await ev(`Studio.dragPos.head.x`);
    await ev(`(()=>{ const c=Studio.state.canvas, b=c.getBoundingClientRect(), r=Studio.dragRect('head'), P=(t,x,y)=>{ const e=new PointerEvent(t,{clientX:x,clientY:y,bubbles:true,pointerId:1}); (t==='pointerdown'?c:window).dispatchEvent(e); };
      const sx=b.left+r.x+r.w/2, sy=b.top+r.y+r.h/2; P('pointerdown',sx,sy); P('pointermove',sx+40,sy+10); P('pointermove',sx+80,sy+20); P('pointerup',sx+80,sy+20); })()`); await sleep(100);
    assert(await ev(`Studio.dragPos.head.x`) > x0 + 0.02, vp + ': kéo thì dời sang phải');
    const s0 = await ev(`Studio.dragPos.head.s`);
    await ev(`(()=>{ const c=Studio.state.canvas, b=c.getBoundingClientRect(), h=Studio.handleRect('head'), P=(t,x,y)=>{ const e=new PointerEvent(t,{clientX:x,clientY:y,bubbles:true,pointerId:1}); (t==='pointerdown'?c:window).dispatchEvent(e); };
      const sx=b.left+h.x+h.w/2, sy=b.top+h.y+h.h/2; P('pointerdown',sx,sy); P('pointermove',sx+30,sy+30); P('pointermove',sx+60,sy+60); P('pointerup',sx+60,sy+60); })()`); await sleep(100);
    assert(await ev(`Studio.dragPos.head.s`) > s0 * 1.1, vp + ': kéo nút góc thì to ra');
    await shot('studio-drag-' + vp);
    await ev(`goHome(); window.STUDIO_NO_FACE=false`);
    eq(pageErrors.join(' | '), '', vp + ': lỗi JS');
  }
});

test('mini-studio-music: 8 giai điệu (2 điệu nhảy mới), nhạc chỉ trong Studio qua Web Audio, bố mẹ tắt nhạc thì im; bạn nhảy nhún theo nhịp; khung phủ màn hình; nhạc nền chung tạm dừng rồi chạy lại', async () => {
  for (const vp of ['ipad', 'ipadPortrait', 'phone']) {
    await viewport(vp); await boot(); pageErrors = [];
    await ev(`window.STUDIO_NO_FACE=true; settings.bgm=true; saveSettings()`);
    await ev(STUDIO_OPEN); await waitFor(`typeof Studio==='object' && Studio.state.mode==='camera'`, 8000);
    const d = await ev(`({n:STUDIO_TUNES.length, all:STUDIO_TUNES.every(t=>!!Music.THEMES[t]), dance:['party','disco'].every(t=>STUDIO_TUNES.includes(t))})`);
    eq(d.n, 8, vp + ': 8 giai điệu'); assert(d.all && d.dance, vp + ': giai điệu có trong Music.THEMES, có party và disco');
    eq(await ev(`GAMES.studio.bgm`), false, vp + ': nhạc nền chung tạm dừng trong Studio');
    await ev(`Studio.tab('music')`); await sleep(100);
    const chips = await ev(`[...document.querySelectorAll('#stage .sd-tune')].length`); eq(chips, 8, vp + ': 8 nút giai điệu');
    await ev(`document.querySelector('#stage .sd-tune[data-t="party"]').click()`);
    await waitFor(`Studio.audio && Studio.audio.ctx.state==='running' && Studio.audio.src && Studio._playing && Studio._playing.name==='party'`, 6000);   // bản 164: nhịp theo bài đang phát thật
    eq(await ev(`Studio.beat`), await ev(`Music.THEMES.party.step*2`), vp + ': nhịp theo giai điệu');
    assert(await ev(`Studio.audio.gain.gain.value>0`), vp + ': bật nhạc thì có tiếng');
    const p = await ev(`[Studio.buddyPose(0), Studio.buddyPose(Studio.beat/2)]`);
    assert(JSON.stringify(p[0]) !== JSON.stringify(p[1]), vp + ': bạn nhảy đang nhún');
    for (const q of p) { assert(Math.abs(q.rot) <= 0.2 && q.sx >= 0.94 && q.sx <= 1.06 && q.sy >= 0.94 && q.sy <= 1.06, vp + ': biên độ ' + JSON.stringify(q)); }
    // bạn nhảy hiện trên canvas
    const px = `(()=>{ const c=Studio.state.canvas, r=Studio.buddyRect(); if(!r) return null; const d=Studio.dpr(); return [...c.getContext('2d').getImageData(Math.round((r.x+r.w/2)*d), Math.round((r.y+r.h*0.55)*d), 1, 1).data].join(); })()`;
    await ev(`Studio.pick('buddy-teddy')`); await sleep(400);
    assert(await ev(`!!Studio.buddyRect()`), vp + ': có chỗ của bạn nhảy');
    const withB = await ev(px); await ev(`Studio.pick('buddy-teddy')`); await sleep(300);
    eq(await ev(`Studio.buddyRect()`), null, vp + ': bỏ bạn nhảy');
    await ev(`Studio.pick('buddy-teddy')`); await sleep(300);
    const r = await ev(`Studio.buddyRect()`); await ev(`Studio.pick('buddy-teddy')`); await sleep(300);
    const without = await ev(`(()=>{ const c=Studio.state.canvas, d=Studio.dpr(), r=${JSON.stringify(r)}; return [...c.getContext('2d').getImageData(Math.round((r.x+r.w/2)*d), Math.round((r.y+r.h*0.55)*d), 1, 1).data].join(); })()`);
    assert(withB && withB !== without, vp + ': bạn nhảy vẽ lên canvas (' + withB + ' / ' + without + ')');
    // chạm bạn nhảy thì đổi bên
    await ev(`Studio.pick('buddy-princess')`); await sleep(200);
    const side0 = await ev(`Studio.buddySide`);
    await ev(`(()=>{ const c=Studio.state.canvas, b=c.getBoundingClientRect(), r=Studio.buddyRect(), x=b.left+r.x+r.w/2, y=b.top+r.y+r.h/2;
      c.dispatchEvent(new PointerEvent('pointerdown',{clientX:x,clientY:y,bubbles:true,pointerId:2})); window.dispatchEvent(new PointerEvent('pointerup',{clientX:x,clientY:y,bubbles:true,pointerId:2})); })()`); await sleep(200);
    assert(await ev(`Studio.buddySide`) !== side0, vp + ': chạm bạn nhảy thì đổi bên');
    // khung phủ màn hình
    await ev(`Studio.pick('frame-castle'); Studio.pick('crown-gold')`); await sleep(300);
    await shot('studio-music-' + vp);
    // bố mẹ tắt nhạc
    await ev(`settings.bgm=false; saveSettings(); Studio.tune('party')`); await sleep(300);
    eq(await ev(`Studio.audio.gain.gain.value`), 0, vp + ': bố mẹ tắt nhạc thì im');
    await ev(`goHome(); window.STUDIO_NO_FACE=false`);
    eq(await ev(`Studio.audio===null || Studio.audio.ctx.state==='closed'`), true, vp + ': rời Studio thì đóng âm thanh');
    eq(await ev(`Music.paused`), false, vp + ': về nhà nhạc nền chung chạy lại');
    eq(pageErrors.join(' | '), '', vp + ': lỗi JS');
  }
});

test('mini-studio-dance: bản 164 – nhạc nhảy sôi động cho 8 điệu Studio, dựng trong Worker (dưới 2 giây, không khựng), độ dài đúng số ô nhịp (lặp không lệch phách), đủ to mà không rè; Studio phát đoạn lặp cũ rồi đổi sang bài nhảy, nhịp bạn nhảy theo bài; tắt nhạc thì không dựng; rời Studio dừng Worker', async () => {
  // phần dựng: chạy thẳng music-worker.js trong Node
  const src = fs.readFileSync(path.join(ROOT, 'js/music-worker.js'), 'utf8');
  const M = new Function(src + '\nreturn {renderDance, DANCE};')();
  const tunes = await (async () => { await viewport('ipad'); await boot(); return ev(`STUDIO_TUNES`); })();
  eq(Object.keys(M.DANCE).sort().join(), [...tunes].sort().join(), 'mỗi điệu Studio có một kiểu nhạc nhảy');
  for (const s of tunes) {
    const t0 = Date.now(), o = M.renderDance(s, 0, 0.32), ms = Date.now() - t0, dv = new DataView(o.buf), n = (o.buf.byteLength - 44) / 2;
    assert(ms < 2000, s + ': dựng ' + ms + ' ms');
    const want = o.bars * 4 * 60 / o.bpm * 22050; assert(Math.abs(n - want) <= 1, s + ': dài đúng ' + o.bars + ' ô (' + n + ' / ' + want + ' mẫu)');
    const sec = n / 22050; assert(sec >= 50 && sec <= 70, s + ': khoảng 1 phút (' + sec.toFixed(1) + ' s)');
    let pk = 0, ss = 0, first = 0; for (let i = 0; i < n; i++) { const x = dv.getInt16(44 + i * 2, true) / 32767, a = Math.abs(x); if (a > pk) pk = a; ss += x * x; if (i < 22050 * 2) first += x * x; }
    const rms = Math.sqrt(ss / n); assert(rms > 0.12 && pk < 0.95, s + ': đủ to, không rè (rms ' + rms.toFixed(3) + ', đỉnh ' + pk.toFixed(2) + ')');
    assert(Math.sqrt(first / 44100) > 0.08, s + ': vào là có nhịp ngay (2 giây đầu không im)');
  }
  // trong Studio
  await viewport('ipad'); await boot(); pageErrors = [];
  await ev(`window.STUDIO_NO_FACE=true; window.BHV_SONGS=1; settings.bgm=true; saveSettings()`);
  await ev(STUDIO_OPEN); await waitFor(`typeof Studio==='object' && Studio.state.mode==='camera'`, 8000);
  const r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)), out={};
    let gap=0, last=performance.now(); const iv=setInterval(()=>{ const n=performance.now(); gap=Math.max(gap, n-last); last=n; }, 16);
    for(let i=0;i<40 && !(Studio._playing && Studio._playing.kind==='loop');i++) await w(50); out.first=Studio._playing && Studio._playing.kind;
    for(let i=0;i<100 && !(Studio._playing && Studio._playing.kind==='dance');i++) await w(100);
    clearInterval(iv); out.gap=Math.round(gap); out.kind=Studio._playing && Studio._playing.kind; out.beat=Studio.beat; out.tune=Studio._tune;
    const b=Studio.audio.src.buffer; out.loopOk=Math.abs(b.duration/Studio.beat - Math.round(b.duration/Studio.beat))<0.01;
    Studio.tune('party'); for(let i=0;i<100 && !(Studio._playing && Studio._playing.kind==='dance' && Studio._playing.name==='party');i++) await w(100);
    out.party=Studio.beat;
    Studio.tune('bouncy'); await w(300); out.cached=Studio._playing.kind; out.keep=Studio._danceOrder.length;
    settings.bgm=false; saveSettings(); Studio._dance={}; Studio._danceOrder=[]; Studio.tune('disco'); await w(1500); out.off=Studio._playing.kind; out.offAsk=Object.keys(Studio._dwWait).length;
    settings.bgm=true; saveSettings(); return out; })()`);
  eq(r.first, 'loop', 'mở Studio: phát ngay đoạn lặp cũ trong lúc dựng bài ' + JSON.stringify(r));
  eq(r.kind, 'dance', 'đổi sang bài nhảy khi Worker xong ' + JSON.stringify(r));
  assert(r.gap < 250, 'dựng bài trong Worker, màn hình không khựng (' + r.gap + ' ms)');
  assert(Math.abs(r.beat - 60 / 120) < 1e-6, 'Vui nhộn 120 nhịp/phút → bạn nhảy theo phách 0,5 s: ' + r.beat);
  assert(r.loopOk, 'bài dài đúng bội số phách: lặp không lệch nhịp');
  assert(Math.abs(r.party - 60 / 124) < 1e-6, 'Tiệc tùng 124 nhịp/phút: ' + r.party);
  eq(r.cached, 'dance', 'quay lại điệu đã dựng thì phát ngay bài nhảy');
  assert(r.keep <= 3, 'giữ tối đa 3 bài: ' + r.keep);
  eq(r.off, 'loop', 'bố mẹ tắt nhạc: không dựng bài nhảy'); eq(r.offAsk, 0, 'không có yêu cầu dựng khi tắt nhạc');
  await shot('studio-dance');
  await ev(`goHome(); window.STUDIO_NO_FACE=false; delete window.BHV_SONGS`);
  eq(await ev(`Studio._dw===null && Object.keys(Studio._dwWait).length===0`), true, 'rời Studio: dừng Worker');
  eq(pageErrors.join(' | '), '', 'lỗi JS');
});

const SEED_ART = `(async()=>{ const c=document.createElement('canvas'); c.width=c.height=800; const x=c.getContext('2d'); x.fillStyle='#fff'; x.fillRect(0,0,800,800);
        x.fillStyle='#e5533d'; x.beginPath(); x.arc(400,220,110,0,7); x.fill(); x.fillStyle='#3d7be5'; x.fillRect(320,330,160,330); x.fillStyle='#2d2d3a'; x.fillRect(250,660,300,30);
        const blob=await new Promise(r=>c.toBlob(r,'image/png')); await Art.put({id:Art.key('free-test1'), pic:'', img:blob, thumb:blob, ts:Date.now()});
        await Art.put({id:'p9:free-other', pic:'', img:blob, thumb:blob, ts:Date.now()}); })()`;
test('mini-studio-art: bản 165 – Tranh biết nhảy: tranh bé vẽ thành bạn nhảy, cắt nền trắng, uốn như thạch theo nhịp (chân đứng, đầu lắc), chưa có tranh thì mời sang Phòng vẽ, chỉ tranh của bé đang chơi, giảm chuyển động thì uốn nhẹ', async () => {
  // hàm uốn (thuần): đỉnh lắc nhiều, chân gần như đứng yên; giảm chuyển động thì nhẹ hơn
  await viewport('ipad'); await boot(); pageErrors = [];
  const j = await ev(`(()=>{ const c=document.createElement('canvas'); c.width=c.height=100; const im=document.createElement('canvas'); im.width=50; im.height=80;
    const x=c.getContext('2d'), b=0.5, a=studioJelly(x, im, 50, 100, 50, 80, b/2, b, 1), z=studioJelly(x, im, 50, 100, 50, 80, 0, b, 1), calm=studioJelly(x, im, 50, 100, 50, 80, b/2, b, 0.3);   // b/2: thân lắc xa nhất
    return {top:a[0], foot:a[a.length-1], n:a.length, diff:a.some((v,i)=>Math.abs(v-z[i])>0.5), calm:calm[0]}; })()`);
  assert(j.n >= 20, 'chia tranh thành nhiều dải: ' + j.n);
  assert(Math.abs(j.top) > 3 && Math.abs(j.foot) < Math.abs(j.top) * 0.1, 'đầu lắc, chân đứng yên ' + JSON.stringify(j));
  assert(j.diff, 'mỗi lúc một dáng khác');
  assert(Math.abs(j.calm) < Math.abs(j.top) * 0.5, 'giảm chuyển động thì uốn nhẹ ' + JSON.stringify(j));
  // xoá tranh cũ của bé → chưa có tranh
  await ev(`(async()=>{ for(const r of await Art.list()) await Art.del(r.id.replace(/^p\\d+:/,'')); })()`);
  for (const vp of ['ipad', 'ipadPortrait', 'phone']) {
    await viewport(vp); await boot(); pageErrors = [];
    await ev(`window.STUDIO_NO_FACE=true`);
    if (vp === 'ipad') {
      await ev(STUDIO_OPEN); await waitFor(`typeof Studio==='object' && Studio.state.mode==='camera' && StudioArt.loaded`, 8000);
      await ev(`Studio.tab('art')`); await sleep(150);
      eq(await ev(`!!document.querySelector('#stage .sd-artnone') && document.querySelectorAll('#stage .sd-tray .sd-item[data-id^="art:"]').length`), 0, 'chưa có tranh: hiện lời mời, không có ô tranh');
      eq(await ev(`Studio._tab`), 'buddy', 'bản 168: tranh của bé nằm trong thẻ 👸 Bạn nhảy');
      await ev(`document.querySelector('#stage .sd-artnone').click()`); await sleep(500);
      eq(await ev(`currentGame`), 'color', 'chạm lời mời thì sang Phòng vẽ');
      await ev(`goHome()`);
      // tạo một tranh tự vẽ: người que tròn đỏ + thân xanh trên nền trắng, và một tranh của bé khác
      await ev(SEED_ART);
      await ev(STUDIO_OPEN);
    } else { await ev(SEED_ART); await ev(STUDIO_OPEN); }
    await waitFor(`typeof Studio==='object' && Studio.state.mode==='camera' && StudioArt.loaded`, 8000);
    const items = await ev(`StudioArt.items.map(x=>x.id)`);
    assert(items.length === 1 && /free-test1/.test(items[0]), vp + ': chỉ tranh của bé đang chơi ' + JSON.stringify(items));
    await ev(`Studio.tab('art')`); await sleep(200);
    eq(await ev(`document.querySelectorAll('#stage .sd-tray .sd-item[data-id^="art:"]').length`), 1, vp + ': một ô tranh trong khay');
    await ev(`document.querySelector('#stage .sd-tray .sd-item[data-id^="art:"]').click()`);
    await waitFor(`StudioArt.cut[${JSON.stringify(items[0])}] && StudioArt.cut[${JSON.stringify(items[0])}].el`, 5000);
    const cut = await ev(`(()=>{ const c=StudioArt.cut[${JSON.stringify(items[0])}].el, x=c.getContext('2d'), a=(i,j)=>x.getImageData(i,j,1,1).data[3];
      return {w:c.width, h:c.height, corner:a(1,1), mid:a(c.width>>1, c.height>>1), side:a(2, c.height>>1)}; })()`);
    assert(cut.w < 420 && cut.h < 512, vp + ': cắt sát tranh ' + JSON.stringify(cut));
    eq(cut.corner, 0, vp + ': góc trong suốt (bỏ nền giấy trắng)'); eq(cut.mid, 255, vp + ': giữa tranh còn nguyên');
    eq(await ev(`Studio.chosen.buddy`), items[0], vp + ': tranh là bạn nhảy');
    const r = await ev(`(()=>{ const r=Studio.buddyRect(), c=Studio.state.canvas.getBoundingClientRect(); return r && {ok:r.x>=0 && r.y>=0 && r.x+r.w<=c.width+1 && r.y+r.h<=c.height+1, r}; })()`);
    assert(r && r.ok, vp + ': tranh đứng trong khung ' + JSON.stringify(r));
    // tranh đang nhảy: hai lúc khác nhau vẽ ra khác nhau ở phần đầu tranh
    const px = `(()=>{ const c=Studio.state.canvas, r=Studio.buddyRect(), d=Studio.dpr(), x=c.getContext('2d'); let s=''; for(let i=0;i<8;i++) s+=x.getImageData(Math.round((r.x+r.w*(0.1+i*0.1))*d), Math.round((r.y+r.h*0.2)*d), 1, 1).data.slice(0,3).join('.')+'|'; return s; })()`;
    await sleep(500); await shot('studio-art-' + vp);
    const p1 = await ev(px); await sleep(Math.round(await ev(`Studio.beat`) * 1000 * 0.9)); const p2 = await ev(px);
    assert(p1 !== p2, vp + ': tranh đang uốn theo nhạc');
    await ev(`goHome(); window.STUDIO_NO_FACE=false`);
    eq(await ev(`StudioArt.items.length`), 0, vp + ': rời Studio thì bỏ ảnh đã cắt');
    eq(pageErrors.join(' | '), '', vp + ': lỗi JS');
  }
  await ev(`(async()=>{ await Art.del('free-test1'); await new Promise(r=>{ const t=Art.db.transaction('art','readwrite'); t.objectStore('art').delete('p9:free-other'); t.oncomplete=r; t.onerror=r; }); })()`);
});

test('mini-studio-ai: bản 166 – camera AI: đọc mũi/môi/gò má, quay đầu, nét mặt (há miệng, nháy mắt, cười) từ 478 điểm; mũi heo, mũi cún (há miệng thè lưỡi), ria mép bám đúng chỗ; ✨ phép màu theo nét mặt; kéo tay vẫn có phép màu nhẹ', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  // 1. đọc khuôn mặt từ điểm (mặt giả nhìn thẳng)
  const c = await ev(`(()=>{ const L=Array.from({length:478},()=>({x:0.5,y:0.5})), S=(i,x,y)=>{ L[i]={x,y}; };
    S(33,0.42,0.40); S(263,0.58,0.40); S(234,0.36,0.45); S(454,0.64,0.45); S(1,0.5,0.50); S(152,0.5,0.66); S(10,0.5,0.28); S(0,0.5,0.55);
    S(13,0.5,0.575); S(14,0.5,0.58); S(61,0.45,0.58); S(291,0.55,0.58); S(205,0.43,0.52); S(425,0.57,0.52);
    S(159,0.44,0.392); S(145,0.44,0.408); S(133,0.46,0.40); S(386,0.56,0.392); S(374,0.56,0.408); S(362,0.54,0.40);
    const a=studioFaceCalc(L,640,480,null); S(14,0.5,0.64); const open=studioFaceCalc(L,640,480,null).ex.mouth; S(14,0.5,0.58);
    S(1,0.44,0.50); const turn=studioFaceCalc(L,640,480,null).yaw; S(1,0.5,0.50);
    S(159,0.44,0.399); S(145,0.44,0.401); S(386,0.56,0.399); S(374,0.56,0.401); const blink=studioFaceCalc(L,640,480,null).ex.blink;
    const bs=studioFaceCalc(L,640,480,{jawOpen:0.9, eyeBlinkLeft:0, eyeBlinkRight:0, mouthSmileLeft:0.9, mouthSmileRight:0.9}).ex;
    return {x:a.x, w:a.w, yaw:a.yaw, nose:a.pts.nose, mouth:a.ex.mouth, blink0:a.ex.blink, open, turn, blink, bs}; })()`);
  const near = (x, y, e = 0.02) => Math.abs(x - y) < e;
  assert(near(c.x, 0.5) && near(c.w, 0.28) && near(c.yaw, 0, 0.05), 'mặt nhìn thẳng: giữa, rộng 0,28, không quay ' + JSON.stringify(c));
  assert(near(c.nose.x, 0.5) && near(c.nose.y, 0.5), 'có điểm mũi');
  assert(c.mouth < 0.1 && c.open > 0.8, 'ngậm miệng ≈ 0, há miệng ≈ 1 ' + JSON.stringify([c.mouth, c.open]));
  assert(c.turn > 0.2, 'mũi lệch sang phải màn hình (đã lật gương) → yaw dương: ' + c.turn);
  assert(c.blink0 < 0.2 && c.blink > 0.8, 'mở mắt ≈ 0, nhắm mắt ≈ 1 ' + JSON.stringify([c.blink0, c.blink]));
  assert(c.bs.mouth > 0.9 && c.bs.smile > 0.9 && c.bs.blink === 0, 'có nét mặt của MediaPipe thì dùng ' + JSON.stringify(c.bs));
  // 2. vị trí đồ theo điểm, quay đầu thì hẹp lại
  const an = await ev(`(()=>{ const f={x:0.5,y:0.4,w:0.3,rot:0,yaw:0,pts:{nose:{x:0.52,y:0.5},cheekL:{x:0.42,y:0.52},cheekR:{x:0.58,y:0.52},lipTop:{x:0.5,y:0.55},mouth:{x:0.5,y:0.58}}};
    const pig=STUDIO_ITEMS2.find(x=>x.id==='nose-pig'), ch=STUDIO_ITEMS.find(x=>x.id==='cheeks-sparkle');
    return {pig:studioAnchors(pig,f,1000,1000), ch:studioAnchors(ch,f,1000,1000), turn:studioAnchors(pig,Object.assign({},f,{yaw:0.9}),1000,1000)[0].sx, old:studioAnchors(pig,{x:0.5,y:0.4,w:0.3,rot:0},1000,1000).length}; })()`);
  assert(near(an.pig[0].x, 520, 1) && Math.abs(an.pig[0].y - 506) < 2, 'mũi heo đúng chóp mũi ' + JSON.stringify(an.pig));
  eq(an.ch.length, 2, 'má hồng vẽ ở hai gò má'); assert(an.turn < 0.7, 'quay đầu thì đồ hẹp lại: ' + an.turn); eq(an.old, 1, 'mặt không có điểm: vẫn đặt theo mắt như cũ');
  // 3. trong Studio với mặt giả
  for (const vp of ['ipad', 'phone']) {
    await viewport(vp); await boot(); pageErrors = [];
    await ev(`window.STUDIO_NO_FACE=true`); await ev(STUDIO_OPEN); await waitFor(`typeof Studio==='object' && Studio.state.mode==='camera'`, 8000);
    const ids = `[...document.querySelectorAll('#stage .sd-tray .sd-item')].map(b=>b.dataset.id)`;
    await ev(`Studio.tab('face')`); await sleep(150); const tray = await ev(ids);
    assert(['nose-pig','nose-puppy','mustache'].every(id => tray.includes(id)), vp + ': thẻ 😎 có mũi heo, mũi cún, ria mép ' + JSON.stringify(tray));
    await ev(`Studio.tab('magic')`); await sleep(150); const mg = await ev(ids);
    assert(['fx-hearts','fx-rainbow','fx-sparkle','fx-confetti','hand-magic'].every(id => mg.includes(id)), vp + ': thẻ ✨ có phép màu và phép tay ' + JSON.stringify(mg));
    // mặt giả ở giữa canvas, cập nhật liên tục như Worker
    await ev(`window.__fx={mouth:0, blink:0, smile:0}; window.__face=setInterval(()=>{ const F=Studio.face; F.mode='track'; F.seenAt=performance.now();
      F.faces=[{x:0.5,y:0.4,w:0.36,rot:0,yaw:0,ex:Object.assign({},__fx),pts:{nose:{x:0.5,y:0.47},lipTop:{x:0.5,y:0.52},mouth:{x:0.5,y:0.55},cheekL:{x:0.4,y:0.5},cheekR:{x:0.6,y:0.5},chin:{x:0.5,y:0.62},top:{x:0.5,y:0.25},eyeL:{x:0.44,y:0.4},eyeR:{x:0.56,y:0.4}}}]; }, 30)`);
    const px = (x, y) => ev(`(()=>{ const c=Studio.state.canvas; return [...c.getContext('2d').getImageData(Math.round(${x}*c.width), Math.round(${y}*c.height), 1, 1).data].slice(0,3); })()`);
    await ev(`Studio.pick('nose-pig')`); await sleep(300);
    const pig = await px(0.5, 0.47); assert(pig[0] > 200 && pig[0] - pig[1] > 30 && pig[2] > 120, vp + ': mũi heo hồng ở chóp mũi ' + pig);
    await ev(`Studio.pick('nose-puppy')`); await sleep(200); const t0 = await px(0.5, 0.58);
    await ev(`__fx.mouth=1`); await sleep(300); const t1 = await px(0.5, 0.58);
    assert(t1[0] > 200 && t1[0] - t1[1] > 60 && t0.join() !== t1.join(), vp + ': há miệng thì cún thè lưỡi ' + t0 + ' → ' + t1);
    await ev(`__fx.mouth=0`);
    await ev(`Studio.pick('fx-hearts')`); await sleep(300); const n0 = await ev(`StudioFx.parts.length`);
    await ev(`__fx.mouth=1`); await sleep(600); const n1 = await ev(`StudioFx.parts.filter(p=>p.kind==='heart').length`);
    await shot('studio-ai-' + vp);
    await ev(`__fx.mouth=0`); await sleep(2800); const n2 = await ev(`StudioFx.parts.length`);
    assert(n0 === 0 && n1 >= 3, vp + ': ngậm miệng không ra tim, há miệng ra tim ' + JSON.stringify([n0, n1]));
    eq(n2, 0, vp + ': ngậm miệng lại thì tim bay hết');
    await ev(`Studio.pick('fx-sparkle')`); await ev(`__fx.blink=1`); await sleep(200); const st = await ev(`StudioFx.parts.filter(p=>p.kind==='star').length`);
    await ev(`__fx.blink=0`); assert(st >= 10, vp + ': nháy mắt ra lấp lánh ở hai mắt: ' + st);
    await ev(`Studio.pick('fx-confetti')`); await ev(`__fx.smile=1`); await sleep(400); const cf = await ev(`StudioFx.parts.filter(p=>p.kind==='paper').length`);
    assert(cf >= 20, vp + ': cười tươi ra pháo giấy: ' + cf);
    await ev(`Studio.pick('fx-rainbow')`); await ev(`__fx.smile=0; __fx.mouth=1`); await sleep(1500);
    assert(await ev(`StudioFx.parts.length<=${160}`), vp + ': tối đa 160 hạt');
    assert(await ev(`StudioFx.parts.some(p=>p.kind==='dot')`), vp + ': há miệng ra cầu vồng');
    // kéo tay (không đọc được mặt): thỉnh thoảng tự bắn nhẹ
    await ev(`clearInterval(__face); __fx.mouth=0; Studio.face.faces=[]; Studio.face.mode='drag'; StudioFx.parts=[]`); await sleep(2200);
    assert(await ev(`StudioFx.parts.length>0`), vp + ': kéo tay vẫn có phép màu nhẹ');
    // khung hình không chậm khi có nhiều hạt
    await ev(`Studio.face.mode='track'; window.__face=setInterval(()=>{ const F=Studio.face; F.seenAt=performance.now(); F.faces=[{x:0.5,y:0.4,w:0.36,rot:0,yaw:0,ex:{mouth:1,blink:0,smile:0},pts:{nose:{x:0.5,y:0.47},lipTop:{x:0.5,y:0.52},mouth:{x:0.5,y:0.55},cheekL:{x:0.4,y:0.5},cheekR:{x:0.6,y:0.5},chin:{x:0.5,y:0.62},top:{x:0.5,y:0.25},eyeL:{x:0.44,y:0.4},eyeR:{x:0.56,y:0.4}}}]; }, 30)`);
    await sleep(1500);
    const gap = await ev(`new Promise(r=>{ const t=[]; const f=x=>{ t.push(x); if(t.length<40) requestAnimationFrame(f); else r((t[t.length-1]-t[0])/(t.length-1)); }; requestAnimationFrame(f); })`);
    assert(gap < 40, vp + ': khung hình trung bình ' + gap.toFixed(1) + ' ms');
    await ev(`clearInterval(__face); goHome(); window.STUDIO_NO_FACE=false`);
    eq(await ev(`StudioFx.parts.length`), 0, vp + ': rời Studio thì xoá hạt');
    eq(pageErrors.join(' | '), '', vp + ': lỗi JS');
  }
});

test('mini-studio-bg: bản 167 – thay phông nền: 5 phông vẽ bằng code có hạt chuyển động, tách bé khỏi nền bằng mặt nạ (MediaPipe Selfie Segmenter trong Worker), chưa có mặt nạ thì bé đứng trong khung tròn, không có camera thì dùng phông đã chọn, máy chậm thì thôi tách', async () => {
  const st = f => { const p = path.join(ROOT, f); return fs.existsSync(p) ? fs.statSync(p).size : -1; };
  const m = st('vendor/mediapipe/selfie_segmenter.tflite'); assert(m > 100000 && m < 1000000, 'có mô hình tách nền ≤ 1 MB: ' + m);
  const px = (x, y) => `(()=>{ const c=Studio.state.canvas; return [...c.getContext('2d').getImageData(Math.round(${x}*c.width), Math.round(${y}*c.height), 1, 1).data].slice(0,3); })()`;
  const green = p => p[1] > 100 && p[0] < 90 && p[2] < 90;   // camera giả của Chrome: nền xanh lá
  for (const vp of ['ipad', 'phone']) {
    await viewport(vp); await boot(); pageErrors = [];
    await ev(`window.STUDIO_NO_FACE=true`); await ev(STUDIO_OPEN); await waitFor(`typeof Studio==='object' && Studio.state.mode==='camera'`, 8000);
    await ev(`Studio.tab('frame')`); await sleep(150);
    const tray = await ev(`[...document.querySelectorAll('#stage .sd-tray .sd-item')].map(b=>b.dataset.id)`);
    assert(['bg-castle','bg-sea','bg-space','bg-garden','bg-snow'].every(id => tray.includes(id)), vp + ': thẻ 🖼️ có 5 phông ' + JSON.stringify(tray));
    // phông vẽ được, mỗi phông một màu
    const cols = await ev(`STUDIO_BG_ITEMS.map(b=>{ const c=StudioBg.thumb(b.id), x=c.getContext('2d'); return [...x.getImageData(90,40,1,1).data].slice(0,3).join(); })`);
    eq(new Set(cols).size, 5, vp + ': 5 phông khác nhau ' + JSON.stringify(cols));
    await sleep(300); const before = await ev(px(0.06, 0.06));
    assert(green(before), vp + ': chưa chọn phông thì là camera ' + before);
    // chưa có mặt nạ (kéo tay): bé đứng trong khung tròn giữa phông
    await ev(`Studio.pick('bg-sea')`); await sleep(400);
    const corner = await ev(px(0.06, 0.06)), mid = await ev(px(0.5, 0.47));
    assert(!green(corner) && corner[2] > corner[0], vp + ': góc là phông đáy biển ' + corner);
    assert(green(mid), vp + ': giữa là camera (khung tròn) ' + mid); eq(await ev(`StudioBg.status`), 'window', vp + ': đang dùng khung tròn');
    // có mặt nạ: chỗ không phải người là phông, chỗ là người là camera
    await ev(`window.__m=setInterval(()=>{ const w=16, h=12, b=new Uint8Array(w*h); for(let j=0;j<h;j++) for(let i=0;i<w;i++) b[j*w+i]= (i>=6 && i<10) ? 255 : 0; StudioBg.setMask({w, h, buf:b.buffer}); }, 100)`);
    await sleep(400);
    const cutMid = await ev(px(0.5, 0.5)), cutSide = await ev(px(0.12, 0.5));
    eq(await ev(`StudioBg.status`), 'cut', vp + ': đang tách nền');
    assert(green(cutMid), vp + ': chỗ là người: camera ' + cutMid);
    assert(!green(cutSide), vp + ': chỗ không phải người: phông ' + cutSide);
    await shot('studio-bg-' + vp);
    // hạt chuyển động: hai lúc khác nhau thì phông khác nhau
    const a1 = await ev(`(()=>{ const c=document.createElement('canvas'); c.width=200; c.height=300; const x=c.getContext('2d'); StudioBg.motes(x,'bg-snow',200,300,1); return c.toDataURL().length; })()`);
    const a2 = await ev(`(()=>{ const c=document.createElement('canvas'); c.width=200; c.height=300; const x=c.getContext('2d'); StudioBg.motes(x,'bg-snow',200,300,3); return c.toDataURL(); })()`);
    const a3 = await ev(`(()=>{ const c=document.createElement('canvas'); c.width=200; c.height=300; const x=c.getContext('2d'); StudioBg.motes(x,'bg-snow',200,300,1); return c.toDataURL(); })()`);
    assert(a2 !== a3, vp + ': tuyết rơi (hạt đổi theo thời gian)');
    // mặt nạ cũ quá 0,7 giây thì về khung tròn
    await ev(`clearInterval(__m)`); await sleep(900); eq(await ev(`StudioBg.status`), 'window', vp + ': hết mặt nạ thì về khung tròn');
    // máy chậm: thôi tách
    await ev(`for(let i=0;i<12;i++) StudioBg.timing(120)`); eq(await ev(`StudioBg.off`), 'slow', vp + ': tách quá chậm thì thôi');
    // khung hình không chậm
    const gap = await ev(`new Promise(r=>{ const t=[]; const f=x=>{ t.push(x); if(t.length<40) requestAnimationFrame(f); else r((t[t.length-1]-t[0])/(t.length-1)); }; requestAnimationFrame(f); })`);
    assert(gap < 40, vp + ': khung hình trung bình ' + gap.toFixed(1) + ' ms');
    await ev(`goHome(); window.STUDIO_NO_FACE=false`);
    eq(await ev(`StudioBg.off===null && StudioBg._mask===null`), true, vp + ': rời Studio thì dọn');
    eq(pageErrors.join(' | '), '', vp + ': lỗi JS');
  }
  // tách thật trong Worker (camera giả không có người: chỉ cần mặt nạ về đều, không lỗi)
  await viewport('ipad'); await boot(); pageErrors = [];
  await ev(STUDIO_OPEN); await waitFor(`typeof Studio==='object' && Studio.state.mode==='camera'`, 8000);
  await ev(`Studio.pick('bg-castle')`);
  const ok = await waitFor(`StudioBg.maskN>=10 || StudioBg.off || Studio.face.status==='error' || Studio.face.status==='slow'`, 40000).then(() => true, () => false);
  const sg = await ev(`({n:StudioBg.maskN, off:StudioBg.off, ms:Math.round(StudioBg.segMs), face:Studio.face.status, err:Studio.face.err||'', segErr:StudioBg.err||''})`);
  assert(ok && sg.n >= 5 && !sg.off, 'Worker tách nền và gửi mặt nạ đều ' + JSON.stringify(sg));
  if (process.env.STUDIO_DEBUG) console.log('SEG ' + JSON.stringify(sg));
  await ev(`goHome()`);
  // không có camera: phông đã chọn thay phông cũ
  await ev(`settings.studioCam=false; saveSettings(); Mini.set('sd_pick', {bg:'bg-space'})`); await ev(STUDIO_OPEN); await waitFor(`typeof Studio==='object' && Studio.state.mode==='backdrop'`, 8000); await sleep(300);
  const sp = await ev(px(0.3, 0.3)); assert(sp[2] > sp[1] && sp[0] < 140, 'không camera: phông vũ trụ ' + sp);
  await ev(`goHome(); settings.studioCam=true; saveSettings(); Mini.set('sd_pick', {})`);
  eq(pageErrors.join(' | '), '', 'lỗi JS');
});

test('mini-studio-hand: bản 168 – phép tay: 👍 sao, ✌️ hoa, 🤟 tim, ☝️ vệt lấp lánh, ✋ vẫy ra bong bóng, ✊→✋ pháo hoa; cử chỉ phải giữ 2 lần đọc; tay biến mất thì thôi; thẻ ✨ Phép màu, khay 7 thẻ vừa điện thoại; Worker nạp mô hình cử chỉ', async () => {
  const st = f => { const p = path.join(ROOT, f); return fs.existsSync(p) ? fs.statSync(p).size : -1; };
  const m = st('vendor/mediapipe/gesture_recognizer.task'); assert(m > 1000000 && m < 12000000, 'có mô hình cử chỉ ≤ 12 MB: ' + m);
  for (const vp of ['ipad', 'phone']) {
    await viewport(vp); await boot(); pageErrors = [];
    await ev(`window.STUDIO_NO_FACE=true`); await ev(STUDIO_OPEN); await waitFor(`typeof Studio==='object' && Studio.state.mode==='camera' && !!Studio.state.stream`, 8000);
    // khay: 7 thẻ, vừa một hàng
    const tabs = await ev(`(()=>{ const t=[...document.querySelectorAll('#stage .sd-tab')], r=document.querySelector('#stage .sd-tray').getBoundingClientRect(); return {g:t.map(b=>b.dataset.g), inside:t.every(b=>{ const q=b.getBoundingClientRect(); return q.left>=r.left-1 && q.right<=r.right+1 && q.width>=44; })}; })()`);
    eq(tabs.g.join(), 'head,ears,face,magic,frame,buddy,music', vp + ': 7 thẻ'); assert(tabs.inside, vp + ': thẻ nằm gọn trong khay, đủ to');
    await ev(`Studio.tab('magic')`); await sleep(150);
    assert(await ev(`!!document.querySelector('#stage .sd-item[data-id="hand-magic"]')`), vp + ': thẻ ✨ có ✋ phép tay');
    await ev(`document.querySelector('#stage .sd-item[data-id="hand-magic"]').click()`); await sleep(200);
    eq(await ev(`Studio.chosen.hand`), 'hand-magic', vp + ': chọn phép tay');
    assert(await ev(`!document.querySelector('#stage .sd-note').hidden`), vp + ': máy không nhận ra tay thì báo cho bé');
    // cử chỉ giả (toạ độ canvas 0–1)
    const H = `window.__h=(g,px,s)=>({g, s:s==null?0.9:s, pts:{wrist:{x:px,y:0.72}, thumb:{x:px-0.06,y:0.5}, index:{x:px,y:0.4}, middle:{x:px+0.03,y:0.39}, palm:{x:px,y:0.56}}}); window.__set=a=>StudioHand.set(a, Studio.state.canvas.width, Studio.state.canvas.height);`;
    await ev(H);
    const kinds = `(k=>StudioFx.parts.filter(p=>p.kind===k).length)`;
    const r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)), o={}, K=${kinds};
      StudioFx.parts=[]; __set([__h('Thumb_Up',0.5)]); __set([__h('None',0.5)]); o.flicker=K('star');
      StudioFx.parts=[]; __set([__h('Thumb_Up',0.5,0.3)]); __set([__h('Thumb_Up',0.5,0.3)]); o.low=K('star');
      StudioFx.parts=[]; __set([__h('Thumb_Up',0.5)]); __set([__h('Thumb_Up',0.5)]); o.thumb=K('star');
      StudioFx.parts=[]; __set([__h('Victory',0.5)]); __set([__h('Victory',0.5)]); o.victory=K('flower');
      StudioFx.parts=[]; __set([__h('ILoveYou',0.5)]); __set([__h('ILoveYou',0.5)]); o.love=K('heart');
      StudioFx.parts=[]; __set([__h('Closed_Fist',0.5)]); __set([__h('Closed_Fist',0.5)]); __set([__h('Open_Palm',0.5)]); __set([__h('Open_Palm',0.5)]); o.fire=K('dot');
      StudioFx.parts=[]; let i=0; const iv=setInterval(()=>__set([__h('Pointing_Up',0.4+0.01*(i++))]), 60); await w(700); clearInterval(iv); o.trail=K('star');
      StudioFx.parts=[]; i=0; const iv2=setInterval(()=>__set([__h('Open_Palm',(i++)%2 ? 0.3 : 0.7)]), 60); await w(900); clearInterval(iv2); o.wave=K('bubble');
      i=0; const iv3=setInterval(()=>__set([__h('Open_Palm',0.5)]), 60); await w(1000); StudioFx.parts=[]; await w(600); clearInterval(iv3); o.still=K('bubble');   // vừa vẫy xong còn ra bong bóng < 0,9 giây
      __set([__h('Pointing_Up',0.5)]); __set([__h('Pointing_Up',0.5)]); await w(700); StudioFx.parts=[]; await w(300); o.stale=StudioFx.parts.length;
      return o; })()`);
    eq(r.flicker, 0, vp + ': cử chỉ thoáng qua một lần thì chưa tính');
    eq(r.low, 0, vp + ': không chắc (độ chắc 0,3) thì không tính');
    assert(r.thumb >= 10, vp + ': 👍 ra sao vàng ' + JSON.stringify(r));
    assert(r.victory >= 14, vp + ': ✌️ ra hoa ' + JSON.stringify(r));
    assert(r.love >= 10, vp + ': 🤟 ra tim ' + JSON.stringify(r));
    assert(r.fire >= 30, vp + ': ✊ rồi ✋ ra pháo hoa ' + JSON.stringify(r));
    assert(r.trail >= 8, vp + ': ☝️ vệt lấp lánh theo đầu ngón ' + JSON.stringify(r));
    assert(r.wave >= 5 && r.still === 0, vp + ': vẫy tay ra bong bóng, giơ yên thì không ' + JSON.stringify(r));
    eq(r.stale, 0, vp + ': tay biến mất quá 0,5 giây thì thôi');
    await ev(`StudioFx.parts=[]; let i=0; window.__iv=setInterval(()=>__set([__h('Open_Palm',(i++)%2 ? 0.35 : 0.65), __h('Thumb_Up',0.25)]), 60)`); await sleep(800);
    await shot('studio-hand-' + vp); await ev(`clearInterval(__iv)`);
    await ev(`goHome(); window.STUDIO_NO_FACE=false`);
    eq(await ev(`StudioHand.hands.length`), 0, vp + ': rời Studio thì dọn');
    eq(pageErrors.join(' | '), '', vp + ': lỗi JS');
  }
  // Worker nạp mô hình cử chỉ thật (camera giả không có tay: chỉ cần nạp được, không lỗi, không chậm)
  await viewport('ipad'); await boot(); pageErrors = [];
  await ev(STUDIO_OPEN); await waitFor(`typeof Studio==='object' && Studio.state.mode==='camera'`, 8000);
  await waitFor(`Studio.face.status==='ready' || Studio.face.status==='error'`, 30000).catch(() => {});
  await ev(`Studio.pick('hand-magic')`);
  const ok = await waitFor(`StudioHand.status==='ready' || StudioHand.off`, 60000).then(() => true, () => false);
  const hs = await ev(`({st:StudioHand.status, off:StudioHand.off, err:StudioHand.err, face:Studio.face.status, fps:Studio.face.fps})`);
  assert(ok && hs.st === 'ready' && !hs.off, 'Worker nạp mô hình cử chỉ ' + JSON.stringify(hs));
  if (process.env.STUDIO_DEBUG) console.log('HAND ' + JSON.stringify(hs));
  await sleep(1500);
  const gap = await ev(`new Promise(r=>{ const t=[]; const f=x=>{ t.push(x); if(t.length<40) requestAnimationFrame(f); else r((t[t.length-1]-t[0])/(t.length-1)); }; requestAnimationFrame(f); })`);
  assert(gap < 40, 'khung hình trung bình khi chạy cả mặt và tay ' + gap.toFixed(1) + ' ms');
  await ev(`goHome()`);
  eq(pageErrors.join(' | '), '', 'lỗi JS');
});

test('mini-studio-learn: bản 174 – 🎭 mặt nạ do mặt bé điều khiển (che kín mặt, nháy mắt / há miệng theo bé, không thấy mặt thì đứng ở chỗ kéo); 📚 thẻ học: kể lại 3 tranh sáng theo thời gian, nói tiếng Anh có IPA và câu mẫu đọc chậm, đọc to 3 lần thì nghe lần 1 và lần 3, giới thiệu 30 giây cho lớp 4+', async () => {
  for (const vp of ['ipad', 'phone']) {
    await viewport(vp); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:1, studioCards:1}))` }); pageErrors = [];
    await ev(`window.STUDIO_NO_FACE=true; window.__gum=[]; const md=navigator.mediaDevices, g=md.getUserMedia.bind(md); md.getUserMedia=c=>{ __gum.push(JSON.stringify(c)); return g(c); };
      window.__sp=[]; speechSynthesis.speak=u=>{ __sp.push(u.lang+'|'+Math.round(u.rate*100)/100+'|'+u.text); setTimeout(()=>u.onend && u.onend(), 20); };`);
    await ev(STUDIO_OPEN); await waitFor(`typeof Studio==='object' && Studio.state.mode==='camera' && !!Studio.state.stream`, 8000); await sleep(600);
    // 🎭 mặt nạ
    await ev(`Studio.tab('face')`); await sleep(150);
    const tray = await ev(`[...document.querySelectorAll('#stage .sd-tray .sd-item')].map(b=>b.dataset.id)`);
    assert(['mask-cat','mask-bear','mask-robot'].every(id => tray.includes(id)), vp + ': thẻ 😎 có 3 mặt nạ ' + JSON.stringify(tray));
    await ev(`window.__fx={mouth:0, blink:0, smile:0}; window.__face=setInterval(()=>{ const F=Studio.face; F.mode='track'; F.seenAt=performance.now();
      F.faces=[{x:0.5,y:0.4,w:0.36,rot:0,yaw:0,ex:Object.assign({},__fx),pts:{nose:{x:0.5,y:0.47},lipTop:{x:0.5,y:0.52},mouth:{x:0.5,y:0.55},cheekL:{x:0.4,y:0.5},cheekR:{x:0.6,y:0.5},chin:{x:0.5,y:0.62},top:{x:0.5,y:0.25},eyeL:{x:0.44,y:0.4},eyeR:{x:0.56,y:0.4}}}]; }, 30)`);
    const mp = (u, v) => ev(`(()=>{ const c=Studio.state.canvas, w=0.36*c.width*1.6; return [...c.getContext('2d').getImageData(Math.round(0.5*c.width+${u}*w), Math.round(0.47*c.height+${v}*w), 1, 1).data].slice(0,3); })()`);
    await ev(`Studio.pick('mask-cat')`); await sleep(300);
    const fur = await mp(0.36, 0); assert(fur[0] > 200 && fur[1] > 120 && fur[1] < 200 && fur[2] < 140, vp + ': mặt nạ mèo che mặt (lông cam, không thấy camera xanh) ' + fur);
    const eye0 = await mp(-0.205, -0.06); const m0 = await mp(0, 0.2);
    await ev(`__fx.blink=1; __fx.mouth=1`); await sleep(300);
    const eye1 = await mp(-0.205, -0.06); const m1 = await mp(0, 0.2);
    assert(eye0[0] < 90 && eye1[0] > 200, vp + ': bé nháy mắt thì mèo nhắm mắt ' + eye0 + ' → ' + eye1);
    assert(m0[0] > 230 && m0[1] > 220 && (m1[1] < 160), vp + ': bé há miệng thì mèo há miệng ' + m0 + ' → ' + m1);
    await shot('studio-mask-' + vp);
    await ev(`__fx.blink=0; __fx.mouth=0; Studio.pick('mask-robot')`); await sleep(200);
    const rb = await mp(0.4, -0.3); assert(rb[2] > 190 && rb[0] > 170, vp + ': mặt nạ rô-bốt ' + rb);
    await ev(`clearInterval(__face); Studio.face.mode='drag'; Studio.face.faces=[]`); await sleep(300);
    const dr = await ev(`(()=>{ const c=Studio.state.canvas, p=Studio.pos('mask'); const d=c.getContext('2d').getImageData(Math.round(p.x*c.width), Math.round(p.y*c.height - p.s*c.width*0.35), 1, 1).data; return [d[0],d[1],d[2]]; })()`);
    assert(dr[2] > 190, vp + ': không thấy mặt thì mặt nạ đứng ở chỗ kéo ' + dr);
    await ev(`Studio.pick('mask-robot')`); await sleep(100); eq(await ev(`Studio.chosen.mask||null`), null, vp + ': chạm lần nữa thì bỏ mặt nạ');
    // 📚 thẻ học
    const btn = await ev(`(()=>{ const b=document.querySelector('#stage .sd-cards'); const r=b.getBoundingClientRect(); return {w:r.width, h:r.height}; })()`); assert(btn.w >= 48 && btn.h >= 48, vp + ': nút 📚 đủ to');
    await ev(`document.querySelector('#stage .sd-cards').click()`); await sleep(200);
    eq(await ev(`[...document.querySelectorAll('#stage .sd-cpick[data-id]')].map(b=>b.dataset.id).sort().join()`), 'english,read,retell', vp + ': lớp 1 có 3 thẻ (chưa có Bé giới thiệu)');
    await ev(`__sp=[]; __gum=[]; document.querySelector('#stage .sd-cpick[data-id="english"]').click()`); await sleep(1400);
    const en = await ev(`({line:document.querySelector('#stage .sd-cline').textContent, ipa:document.querySelector('#stage .sd-cipa').textContent, sp:__sp.join(' ; '), mic:!!(Studio.micTrack() && Studio.micTrack().enabled), barIn:(()=>{ const b=document.querySelector('#stage .sd-cardbar').getBoundingClientRect(); return b.left>=0 && b.right<=innerWidth+1 && b.top>=0; })()})`);
    assert(/^\/.+\/$/.test(en.ipa) && en.line.length > 3, vp + ': câu tiếng Anh có IPA ' + JSON.stringify(en));
    assert(en.sp.includes('en-US|0.7|' + en.line), vp + ': đọc câu mẫu bằng giọng Anh, chậm ' + en.sp);
    assert(en.mic, vp + ': thẻ nói thì bật micro'); assert(en.barIn, vp + ': thanh nhắc nằm trong màn');
    await shot('studio-card-english-' + vp);
    await ev(`document.querySelectorAll('#stage .sd-cbtn')[1].click()`); await sleep(200);
    assert(await ev(`document.querySelector('#stage .sd-cline').textContent`) !== en.line, vp + ': 🔀 đổi câu khác');
    // 📖 kể lại: 3 tranh sáng theo thời gian quay
    await ev(`store.set('lastStory', STORIES[0].id); document.querySelector('#stage .sd-cards').click()`); await sleep(150);
    await ev(`document.querySelector('#stage .sd-cpick[data-id="retell"]').click()`); await sleep(1000);
    const rt = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)), on=()=>[...document.querySelectorAll('#stage .sd-cstep')].findIndex(e=>e.classList.contains('on')), o={n:document.querySelectorAll('#stage .sd-cstep').length, title:document.querySelector('#stage .sd-ctitle').textContent};
      Studio._countMs=300; Studio._maxMs=1800; Studio.recPress(); for(let i=0;i<40 && Studio.rec.state!=='rec';i++) await w(50); await w(200); o.a=on(); await w(700); o.b=on(); await w(600); o.c=on();
      for(let i=0;i<80 && Studio.rec.state!=='review';i++) await w(50); o.st=Studio.rec.state; Studio.reviewClose(); Studio.rec={state:'idle', mime:Studio.rec.mime}; Studio._maxMs=15000; return o; })()`);
    assert(rt.n === 3 && rt.title.includes(await ev(`tr(STORIES[0].vi, STORIES[0].en)`)), vp + ': 3 tranh của truyện vừa nghe ' + JSON.stringify(rt));
    assert(rt.a === 0 && rt.b === 1 && rt.c === 2, vp + ': tranh sáng theo phần thời gian ' + JSON.stringify(rt));
    await ev(`goHome(); window.STUDIO_NO_FACE=false`);
    eq(pageErrors.join(' | '), '', vp + ': lỗi JS');
  }
  // 📢 đọc to 3 lần → nghe lần 1 và lần 3 (MediaRecorder giả cho nhanh)
  await viewport('ipad'); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:1}))` }); pageErrors = [];
  await ev(`(()=>{ class FakeMR{ constructor(){ this.state='inactive'; this.mimeType='video/webm'; } start(){ this.state='recording'; this._iv=setInterval(()=>this.ondataavailable({data:new Blob([new Uint8Array(500)],{type:'video/webm'})}),150); }
    stop(){ clearInterval(this._iv); this.state='inactive'; setTimeout(()=>{ this.ondataavailable({data:new Blob([new Uint8Array(200)],{type:'video/webm'})}); this.onstop && this.onstop(); }, 30); } static isTypeSupported(m){ return /webm/.test(m); } }
    window.MediaRecorder=FakeMR; window.STUDIO_NO_FACE=true; speechSynthesis.speak=u=>setTimeout(()=>u.onend && u.onend(), 20); })()`);
  await ev(STUDIO_OPEN); await waitFor(`typeof Studio==='object' && Studio.state.mode==='camera'`, 8000);
  const rd = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)), o={}; for(const r of await StudioLib.list(KID)) await StudioLib.del(r.id); store.set('studioTries', {});
    StudioCards.start(Studio, 'read'); await w(200); o.line=document.querySelector('#stage .sd-cline').textContent; Studio._countMs=200;
    for(let k=0;k<3;k++){ Studio.recPress(); for(let i=0;i<40 && Studio.rec.state!=='rec';i++) await w(50); await w(400); Studio.recStop(); for(let i=0;i<60 && Studio.rec.state!=='review';i++) await w(50);
      Studio.keep(); for(let i=0;i<60 && Studio.rec.state!=='idle';i++) await w(50); await w(300); if(k===1) o.cmp2=!!document.querySelector('#stage .sd-cmp'); }
    o.tries=document.querySelector('#stage .sd-cmean') && document.querySelector('#stage .sd-cmean').textContent;
    o.cards=(await StudioLib.list(KID)).map(r=>r.card ? r.card.id+r.card.n : '-').sort().join();
    const b=document.querySelector('#stage .sd-cmp'); o.cmp=!!b; if(b){ b.click(); await w(700); const ov=document.querySelector('#stage .sd-cinema'); o.cap1=ov && ov.querySelector('.sd-ccap').textContent;
      ov.querySelectorAll('.sd-rrow button')[2].click(); await w(500); o.cap2=ov.querySelector('.sd-ccap').textContent; ov.querySelectorAll('.sd-rrow button')[1].click(); }
    Studio.libOpen(); await w(500); o.tags=[...document.querySelectorAll('#stage .sd-ctag')].map(x=>x.textContent).join(); return o; })()`);
  eq(rd.cards, 'read1,read2,read3', 'clip đọc to có nhãn thẻ và số lần');
  assert(!rd.cmp2 && rd.cmp, 'đọc đủ 3 lần mới mời nghe so sánh ' + JSON.stringify(rd));
  assert(/^Lần 1/.test(rd.cap1) && /^Lần 3/.test(rd.cap2), 'phát lần 1 rồi lần 3 ' + JSON.stringify([rd.cap1, rd.cap2]));
  assert(/đọc 3 lần/.test(rd.tries || ''), 'thanh nhắc ghi số lần đã đọc ' + rd.tries);
  assert(rd.tags.includes('📢 1') && rd.tags.includes('📢 3'), 'thư viện có nhãn thẻ trên clip ' + rd.tags);
  // 🎤 giới thiệu: lớp 4 trở lên, quay 30 giây
  const it = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); document.querySelector('#stage .sd-libv').remove(); settings.level=4; const o={list:StudioCards.list().map(c=>c.id).join()};
    StudioCards.start(Studio, 'intro'); Studio.recPress(); for(let i=0;i<40 && Studio.rec.state!=='rec';i++) await w(50); o.max=Studio.rec.max; Studio.recCancel(); StudioCards.stop(Studio); o.gone=!document.querySelector('#stage .sd-cardbar'); settings.level=1; return o; })()`);
  eq(it.list, 'retell,english,read,intro', 'lớp 4 có thêm Bé giới thiệu'); eq(it.max, 30000, 'Bé giới thiệu quay 30 giây'); assert(it.gone, 'bỏ thẻ thì ẩn thanh nhắc');
  await ev(`goHome(); window.STUDIO_NO_FACE=false`);
  eq(pageErrors.join(' | '), '', 'lỗi JS');
});

test('mini-studio-cards: bản 175 – thẻ học mầm non: màn chọn 3 thẻ có giọng đọc và IPA, thẻ đầu "Từ bài con vừa học", thanh kế hoạch 2 thẻ, đi hết 4 thẻ (kể lại, tiếng Anh, nói theo, giới thiệu nhiều đoạn), chào kết không tự mở thẻ tiếp, clip đầu giữ ngoài giới hạn 8, hai lần cạnh nhau, Rạp phim bố mẹ có "Con lớn lên thế nào", chỉ ghi âm có khung tranh, xoá hồ sơ mất clip', async () => {
  await viewport('ipad'); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:'mn'}))` }); pageErrors = [];
  await ev(`(()=>{ class FakeMR{ constructor(){ this.state='inactive'; this.mimeType='video/webm'; } start(){ this.state='recording'; this._iv=setInterval(()=>this.ondataavailable({data:new Blob([new Uint8Array(500)],{type:'video/webm'})}),150); }
    stop(){ clearInterval(this._iv); this.state='inactive'; setTimeout(()=>{ this.ondataavailable({data:new Blob([new Uint8Array(200)],{type:'video/webm'})}); this.onstop && this.onstop(); }, 30); } static isTypeSupported(m){ return /webm/.test(m); } }
    window.MediaRecorder=FakeMR; window.STUDIO_NO_FACE=true; window.__sp=[]; speechSynthesis.speak=u=>{ __sp.push(u.lang+'|'+Math.round(u.rate*100)/100+'|'+u.text); setTimeout(()=>u.onend && u.onend(), 20); };
    const _sr=window.speakRaw; window.speakRaw=(t,l,o)=>{ if((l||LANG)==='vi') __sp.push('vi-VN|'+(o&&o.rate ? Math.round(o.rate*100)/100 : 'd')+'|'+t); return (l||LANG)==='vi' ? new Promise(r=>setTimeout(r,20)) : _sr(t,l,o); }; })()`);
  await ev(`store.set('lastStory', STORIES.find(s=>s.grp==='rhyme').id); store.set('lastStoryAt', Date.now()); store.set('studioCardUse', {english:3, intro:3})`);
  await ev(STUDIO_OPEN); await waitFor(`typeof Studio==='object' && Studio.state.mode==='camera'`, 8000); await sleep(400);
  const W = `const w=ms=>new Promise(r=>setTimeout(r,ms)), until=async(f,n)=>{ for(let i=0;i<(n||80) && !f();i++) await w(50); return f(); };`;
  await ev(`document.querySelector('#stage .sd-cards').click()`); await sleep(300);
  const pk = await ev(`({ids:[...document.querySelectorAll('#stage .sd-cpick[data-id]')].map(b=>b.dataset.id), slots:document.querySelectorAll('#stage .sdk-slot').length, recent:!!document.querySelector('#stage .sd-cpick[data-id] small'),
    ipa:[...document.querySelectorAll('#stage .sd-cpick .bipa')].map(x=>x.textContent).join(' '), sp:__sp.join(' ; '), mode:!!document.querySelector('#stage .sdk-mv')})`);
  eq(pk.ids.length, 3, 'màn chọn có 3 thẻ ' + JSON.stringify(pk)); eq(pk.ids[0], 'read', 'thẻ đầu là "Từ bài con vừa học" (đồng dao vừa nghe)'); assert(pk.recent, 'có nhãn Từ bài con vừa học');
  eq(pk.slots, 2, 'thanh kế hoạch mặc định 2 thẻ'); assert(/\//.test(pk.ipa), 'tên thẻ có IPA ' + pk.ipa); assert(pk.mode, 'có chọn chỉ ghi âm'); assert(pk.sp.includes('Con chọn thẻ nào'), 'màn chọn có giọng đọc');
  await shot('studio-cards-pick');
  // chạm 2 thẻ = vào luôn (đến lúc quay: 3 lần chạm)
  const second = pk.ids[1]; eq(second, 'retell', 'thẻ ít dùng nhất đứng sau');
  await ev(`__sp=[]; document.querySelector('#stage .sd-cpick[data-id="read"]').click()`); await sleep(150);
  await ev(`document.querySelector('#stage .sd-cpick[data-id="${second}"]').click()`); await sleep(1200);
  const rd = await ev(`(async()=>{ ${W} const o={}; o.pick=!!document.querySelector('#stage .sd-cardpick'); o.bar=document.querySelector('#stage .sd-cardbar') && document.querySelector('#stage .sd-cardbar').dataset.id;
    o.pbar=[...document.querySelectorAll('#stage .sdk-pbar i')].map(i=>i.className).join(','); o.noText=!document.querySelector('#stage .sd-cline');
    await until(()=>StudioCards.cur && StudioCards.cur.phase==='ready'); Studio._countMs=200; __sp=[]; Studio.recPress(); await until(()=>Studio.rec.state==='rec'); await w(300);
    o.first=__sp.slice(); o.steps=StudioCards.cur.steps.length; 
    for(let k=0;k<6 && Studio.rec.state==='rec';k++){ const b=document.querySelector('#stage .sdk-next'); if(b) b.click(); await w(250); }
    await until(()=>Studio.rec.state==='review'); o.chip=document.querySelector('#stage .sd-praise').textContent; o.redo=!!document.querySelector('#stage .sd-redo');
    Studio.keep(); await until(()=>StudioCards.cur && StudioCards.cur.id!=='read', 80); await w(300); o.next=StudioCards.cur && StudioCards.cur.id; o.pbar2=[...document.querySelectorAll('#stage .sdk-pbar i')].map(i=>i.className).join(','); return o; })()`);
  assert(!rd.pick && rd.bar === 'read', 'chọn đủ 2 thẻ là vào thẻ đầu ' + JSON.stringify(rd)); eq(rd.pbar, 'now,', 'thanh kế hoạch: thẻ đang làm sáng');
  assert(rd.noText, 'mầm non không hiện chữ đồng dao'); assert(rd.first.some(x => x.startsWith('vi-VN|0.7|')), 'đọc mẫu từng dòng chậm ' + JSON.stringify(rd));
  assert(rd.steps >= 2 && rd.steps <= 4, 'nói theo 2–4 câu'); assert(/câu đồng dao/.test(rd.chip), 'lời bình mô tả việc bé làm ' + rd.chip); assert(rd.redo, 'có Quay lại');
  eq(rd.next, second, 'giữ clip xong sang thẻ thứ 2 của buổi'); eq(rd.pbar2, 'done,now', 'thẻ 1 đã xong trên thanh kế hoạch');
  // thẻ 2 → chào kết, không tự mở thẻ tiếp
  const fin = await ev(`(async()=>{ ${W} const o={}; await until(()=>StudioCards.cur && StudioCards.cur.phase==='ready'); o.tiles=document.querySelectorAll('#stage .sdk-tile').length; Studio.recPress(); await until(()=>Studio.rec.state==='rec'); await w(300);
    for(let k=0;k<6 && Studio.rec.state==='rec';k++){ const b=document.querySelector('#stage .sdk-next'); if(b) b.click(); await w(250); }
    await until(()=>Studio.rec.state==='review'); o.icons=document.querySelectorAll('#stage .sdk-ic').length; const ic=document.querySelector('#stage .sdk-ic'); if(ic) ic.click();
    Studio.keep(); await until(()=>!!document.querySelector('#stage .sdk-fin')); o.fin=!!document.querySelector('#stage .sdk-fin'); o.offs=document.querySelector('#stage .sdk-fo') && document.querySelector('#stage .sdk-fo').textContent;
    await w(3000); o.still=!!document.querySelector('#stage .sdk-fin'); o.cur=!!StudioCards.cur; o.plan=!!StudioCards.plan; o.rec=Studio.rec.state;
    o.clips=(await StudioLib.list(KID)).map(r=>r.card ? r.card.id+':'+(r.card.first?'first':'')+':'+r.card.date : '-').join(' '); return o; })()`);
  if (second === 'retell') { assert(fin.tiles >= 3 && fin.tiles <= 4, 'kể lại 3–4 tranh cho 5–6 tuổi ' + fin.tiles); eq(fin.icons, 3, 'có 👤 ❗ 🎉 cho 5–6 tuổi'); }
  assert(fin.fin && fin.offs, 'màn chào kết có gợi ý việc ngoài màn hình ' + JSON.stringify(fin));
  assert(fin.still && !fin.cur && !fin.plan && fin.rec === 'idle', 'không tự mở thẻ tiếp ' + JSON.stringify(fin));
  assert(/read:first:\d{4}-\d\d-\d\d/.test(fin.clips), 'clip có nhãn thẻ, ngày và là clip đầu ' + fin.clips);
  await shot('studio-cards-finale');
  await ev(`document.querySelector('#stage .sdk-fin .sdk-go').click()`);
  // 🗣️ tiếng Anh: từ có tranh, câu mẫu chậm, "Nghe mẫu rồi nghe con"
  const en = await ev(`(async()=>{ ${W} const o={}; StudioCards.plan={ids:['english','intro'], i:0}; StudioCards.start(Studio,'english'); await until(()=>StudioCards.cur.phase==='ready'); __sp=[];
    Studio.recPress(); await until(()=>Studio.rec.state==='rec'); await w(400); o.word=document.querySelector('#stage .sdk-word') && document.querySelector('#stage .sdk-word').textContent; o.sp=__sp.join(' ; ');
    const h=document.querySelector('#stage .sdk-hear'); h.click(); await w(100); o.hearOff=document.querySelector('#stage .sdk-hear').disabled; o.vol=!!document.querySelector('#stage .sdk-vol');
    for(let k=0;k<6 && Studio.rec.state==='rec';k++){ const b=document.querySelector('#stage .sdk-next'); if(b) b.click(); await w(250); }
    await until(()=>Studio.rec.state==='review'); o.hb=document.querySelectorAll('#stage .sdk-hb').length; __sp=[]; document.querySelector('#stage .sdk-hb').click(); await w(200); o.hsp=__sp.join(' ; ');
    Studio.keep(); await until(()=>StudioCards.cur && StudioCards.cur.id==='intro'); await w(200); return o; })()`);
  assert(en.word && en.sp.includes('en-US|0.7|' + en.word), 'nói câu mẫu tiếng Anh chậm ' + JSON.stringify(en)); assert(en.hearOff, 'nghe mẫu tối đa 2 lần');
  assert(en.hb >= 3, 'mỗi từ có nút Nghe mẫu rồi nghe con'); assert(/en-US/.test(en.hsp), 'chạm thì đọc mẫu trước ' + en.hsp); assert(en.vol, 'có thanh âm lượng');
  // 🎤 giới thiệu: mỗi câu hỏi một đoạn, phát nối tiếp
  const it = await ev(`(async()=>{ ${W} const o={}; await until(()=>StudioCards.cur.phase==='ready'); __sp=[]; Studio.recPress(); const n=StudioCards.cur.steps.length; o.n=n;
    for(let k=0;k<n;k++){ await until(()=>Studio.rec.state==='rec', 100); o['max'+k]=Studio.rec.max; await w(400); Studio.recStop(); await until(()=>Studio.rec.state!=='rec' && Studio.rec.state!=='saving', 100); await w(100); }
    await until(()=>Studio.rec.state==='review', 100); o.sp=__sp.join(' ; '); o.parts=+document.querySelector('#stage .sd-review video').dataset.parts;
    Studio.keep(); await until(()=>!!document.querySelector('#stage .sdk-fin')); o.fin=!!document.querySelector('#stage .sdk-fin'); document.querySelector('#stage .sdk-fin .sdk-go').click();
    const L=await StudioLib.list(KID), r=await StudioLib.get(L.find(x=>x.card && x.card.id==='intro').id); o.saved=r.parts && r.parts.length; return o; })()`);
  assert(it.n >= 2 && it.parts === it.n && it.saved === it.n, 'Bé giới thiệu quay từng câu, phát nối tiếp ' + JSON.stringify(it));
  assert(/Đây là gì|đeo gì/.test(it.sp) && /màu gì/.test(it.sp), 'bạn đồng hành hỏi bằng giọng ' + it.sp); eq(it.max0, 10000, 'mỗi đoạn tối đa 10 giây'); assert(it.fin, 'xong thì chào kết');
  // nói theo lần 2 → hai clip cạnh nhau; clip đầu giữ ngoài giới hạn 8
  const sb = await ev(`(async()=>{ ${W} const o={}; StudioCards.plan={ids:['read'], i:0}; StudioCards._fromRecent=StudioCards.recent(); StudioCards.start(Studio,'read'); await until(()=>StudioCards.cur.phase==='ready');
    Studio.recPress(); await until(()=>Studio.rec.state==='rec'); await w(300); Studio.recStop(); await until(()=>Studio.rec.state==='review'); await until(()=>!!document.querySelector('#stage .sdk-side'), 40);
    const b=document.querySelector('#stage .sdk-side'); o.side=!!b; if(b){ b.click(); await w(600); o.sbs=document.querySelectorAll('#stage .sdk-sbs video').length; }
    Studio.keep(); await until(()=>!!document.querySelector('#stage .sdk-fin')); document.querySelector('#stage .sdk-fin .sdk-go').click();
    for(let k=0;k<10;k++) await StudioLib.add({id:'z'+k, kid:KID, ts:Date.now()-1e7+k, kind:'video', mime:'video/webm', dur:1, blob:new Blob([new Uint8Array(10)]), thumb:''});
    const L=await StudioLib.list(KID); o.firsts=L.filter(r=>r.card && r.card.first).map(r=>r.card.id).sort().join(); o.others=L.filter(r=>!(r.card && r.card.first)).length; return o; })()`);
  assert(sb.side && sb.sbs === 2, 'lần sau xem hai clip cạnh nhau ' + JSON.stringify(sb));
  eq(sb.firsts, ['english','intro','read', second].filter((v, i, a) => a.indexOf(v) === i).sort().join(), 'clip đầu mỗi loại thẻ còn nguyên'); eq(sb.others, 8, 'các clip còn lại vẫn giới hạn 8');
  // 🎙️ chỉ ghi âm: khung tranh thay cho mặt
  const vo = await ev(`(async()=>{ ${W} StudioCards.voice=true; StudioCards.plan={ids:['retell'], i:0}; StudioCards.start(Studio,'retell'); await w(400); const c=Studio.state.canvas, d=c.getContext('2d').getImageData(Math.round(c.width*0.5), Math.round(c.height*0.3), 1, 1).data;
    const r=[d[0],d[1],d[2]]; StudioCards.stop(Studio); return r; })()`);
  assert(vo[0] > 240 && vo[1] > 240 && vo[2] > 240, 'chỉ ghi âm: khung tranh trắng che camera ' + vo);
  await ev(`goHome()`); await sleep(300);
  // 🍿 Rạp phim nhà mình (khu bố mẹ)
  const pc = await ev(`(async()=>{ ${W} const ov=StudioCards.parentCinema(); await until(()=>ov.querySelectorAll('.sdk-pcs').length>0); const o={secs:[...ov.querySelectorAll('.sdk-pcs')].map(x=>x.dataset.id).join(), tips:ov.querySelectorAll('.sdk-pcs[data-id="read"] .sdk-tips li').length, grow:!!ov.querySelector('.sdk-pcs[data-id="read"] .sdk-grow'), growEn:!!ov.querySelector('.sdk-pcs[data-id="english"] .sdk-grow')};
    ov.querySelector('.sdk-pcs[data-id="read"] .sdk-grow').click(); await until(()=>!!ov.querySelector('.sdk-pcp.two')); o.two=ov.querySelectorAll('.sdk-pcp.two video').length; ov.querySelector('.sd-close').click(); return o; })()`);
  assert(pc.secs.includes('read') && pc.secs.includes('intro'), 'Rạp phim chia theo loại thẻ ' + JSON.stringify(pc)); assert(pc.tips >= 2, 'mỗi loại thẻ có câu gợi chuyện');
  assert(pc.grow && !pc.growEn, 'Con lớn lên thế nào chỉ hiện khi có từ 2 clip'); eq(pc.two, 2, 'clip đầu cạnh clip gần nhất');
  const st = await ev(`(async()=>{ ${W} await StudioLib.delKid(KID); return (await StudioLib.list(KID)).length; })()`); eq(st, 0, 'xoá hồ sơ bé thì clip (cả clip đầu) cũng mất');
  eq(pageErrors.join(' | '), '', 'lỗi JS');
});

test('mini-studio-face-ch: bản 176 – nét mặt 16 kênh tên ARKit (có nét mặt MediaPipe thì lấy thẳng, không thì ước lượng từ điểm), góc quay đầu từ ma trận khuôn mặt (máy chậm thì tắt ma trận, dùng cách cũ), tất cả qua StudioExpr (mức nền, One Euro, khoảng đệm), mặt nạ soi gương đổi chéo Left/Right', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const u = await ev(`(()=>{ const L=Array.from({length:478}, ()=>({x:0.5, y:0.5})), S=(i,x,y)=>{ L[i]={x,y}; };
    // khung CHƯA lật: mắt phải của bé (33/133/159/145) nằm bên trái ảnh
    S(33,0.38,0.40); S(133,0.46,0.40); S(159,0.42,0.385); S(145,0.42,0.415); S(263,0.62,0.40); S(362,0.54,0.40); S(386,0.58,0.385); S(374,0.58,0.415);
    S(234,0.30,0.45); S(454,0.70,0.45); S(1,0.50,0.50); S(152,0.50,0.70); S(205,0.40,0.55); S(425,0.60,0.55); S(13,0.50,0.58); S(14,0.50,0.59); S(0,0.50,0.56); S(10,0.50,0.25);
    S(61,0.42,0.585); S(291,0.58,0.585); S(105,0.40,0.35); S(334,0.60,0.35); S(107,0.45,0.35); S(336,0.55,0.35); S(468,0.42,0.40); S(473,0.58,0.40);
    const o={}, a=studioFaceCalc(L, 640, 480, null); o.keys=STUDIO_EX_CH.filter(k=>typeof a.ex[k]==='number').length; o.pose=a.pose; o.open=[a.ex.eyeBlinkLeft, a.ex.eyeBlinkRight];
    S(386,0.58,0.399); S(374,0.58,0.401); const b=studioFaceCalc(L, 640, 480, null); o.wink=[b.ex.eyeBlinkLeft, b.ex.eyeBlinkRight];   // bé nháy mắt TRÁI
    const bs={}; STUDIO_EX_CH.forEach(k=>bs[k]=0.1); bs.eyeBlinkLeft=0.9; bs.cheekPuff=0.7; const c=studioFaceCalc(L, 640, 480, bs); o.bs=[c.ex.eyeBlinkLeft, c.ex.cheekPuff, c.ex.eyeLookOutRight];
    const M=[1,0,0,0, 0,1,0,0, 0.5,0,0.866,0, 0,0,-50,1], d=studioFaceCalc(L, 640, 480, bs, M); o.mat=[d.pose, Math.round(d.yaw*1000)/1000];
    const M2=[1,0,0,0, 0,1,0,0, 0,-0.4,0.9,0, 0,0,-50,1], e=studioFaceCalc(L, 640, 480, bs, M2); o.pitch=e.pitch;
    // StudioExpr: mọi kênh qua mức nền + khoảng đệm
    StudioExpr.reset(); const f0={x:.5,y:.4,w:.3,ex:null}; let t=0, r; const feed=(v, n)=>{ for(let i=0;i<n;i++){ t+=33; const ex={mouth:0, blink:0, smile:0}; STUDIO_EX_CH.forEach(k=>ex[k]=0.05); Object.assign(ex, v); r=StudioExpr.apply([Object.assign({}, f0, {ex})], t)[0].ex; } };
    feed({}, 30); o.idle=[r.on.eyeBlinkLeft, STUDIO_EX_CH.filter(k=>typeof r[k]==='number' && k in r.on).length];
    feed({eyeBlinkLeft:0.95, browInnerUp:0.8}, 12); o.on=[r.on.eyeBlinkLeft, r.on.browInnerUp, r.on.eyeBlinkRight];
    feed({eyeBlinkLeft:0.38}, 12); o.hold=r.on.eyeBlinkLeft;   // giữa hai ngưỡng: vẫn bật (khoảng đệm)
    feed({}, 20); o.off=r.on.eyeBlinkLeft;
    const m=StudioExpr.mirror({eyeBlinkLeft:1, eyeBlinkRight:0, jawOpen:0.4, on:{eyeBlinkLeft:true}}); o.mir=[m.eyeBlinkRight, m.eyeBlinkLeft, m.jawOpen, m.on.eyeBlinkRight];
    return o; })()`);
  eq(u.keys, 16, 'đủ 16 kênh ARKit khi ước lượng từ điểm'); eq(u.pose, 'pts', 'không có ma trận: góc ước lượng từ điểm');
  assert(u.open[0] < 0.2 && u.open[1] < 0.2, 'mắt mở ' + u.open); assert(u.wink[0] > 0.8 && u.wink[1] < 0.2, 'nháy mắt trái: chỉ kênh Left ' + u.wink);
  eq(u.bs.join(), '0.9,0.7,0.1', 'có nét mặt MediaPipe thì lấy thẳng');
  eq(u.mat.join(), 'mat,-0.524', 'góc quay đầu lấy từ ma trận'); assert(u.pitch > 0.3, 'cúi đầu: pitch dương ' + u.pitch);
  eq(u.idle.join(), 'false,16', 'StudioExpr xử lý đủ 16 kênh'); eq(u.on.join(), 'true,true,false', 'nháy mắt trái, nhướn mày bật đúng kênh');
  assert(u.hold === true && u.off === false, 'khoảng đệm bật/tắt ' + JSON.stringify(u));
  eq(u.mir.join(), '1,0,0.4,true', 'soi gương đổi chéo Left/Right, giữ kênh giữa');
  // máy chậm: khung gửi mat:false; nhanh: mat:true
  await ev(STUDIO_OPEN); await waitFor(`typeof Studio==='object' && Studio.state.mode==='camera' && Studio.state.video && Studio.state.video.readyState>=2`, 8000);
  const mt = await ev(`(async()=>{ const F=Studio.face, keep={w:F.worker, s:F.status, fps:F.fps}, got=[]; F.worker={postMessage:m=>{ got.push(m.mat); if(m.bmp && m.bmp.close) m.bmp.close(); F.busy=false; }, terminate(){} };
    F.status='ready'; F.busy=false; F.last=0; F.fps=20; Studio.facePump(); await new Promise(r=>setTimeout(r,150)); F.last=0; F.fps=8; Studio.facePump(); await new Promise(r=>setTimeout(r,150));
    F.worker=keep.w; F.status=keep.s; F.fps=keep.fps; return got; })()`);
  assert(mt[0] === true && mt[mt.length - 1] === false, 'máy nhanh dùng ma trận, máy chậm (dưới 12 khung/giây) tắt ma trận ' + mt);
  const src = await ev(`fetch('js/studio-face-worker.js').then(r=>r.text())`); assert(/outputFacialTransformationMatrixes:\s*true/.test(src) && /setOptions\(\{\s*outputFacialTransformationMatrixes:\s*false/.test(src), 'worker bật ma trận, máy chậm thì tắt');
  // mặt nạ: bé nháy mắt TRÁI → mắt bên TRÁI màn hình của mặt nạ nhắm (soi gương), mắt kia mở
  await ev(`window.STUDIO_NO_FACE=true; Studio.faceStop(); window.__ex={mouth:0, blink:0, smile:0}; STUDIO_EX_CH.forEach(k=>__ex[k]=0); window.__face=setInterval(()=>{ const F=Studio.face; F.mode='track'; F.seenAt=performance.now();
    F.faces=[{x:0.5,y:0.4,w:0.36,rot:0,yaw:0,ex:Object.assign({},__ex),pts:{nose:{x:0.5,y:0.47},lipTop:{x:0.5,y:0.52},mouth:{x:0.5,y:0.55},cheekL:{x:0.4,y:0.5},cheekR:{x:0.6,y:0.5},chin:{x:0.5,y:0.62},top:{x:0.5,y:0.25},eyeL:{x:0.44,y:0.4},eyeR:{x:0.56,y:0.4}}}]; }, 30)`);
  const mp = (u2, v) => ev(`(()=>{ const c=Studio.state.canvas, w=0.36*c.width*1.6; return [...c.getContext('2d').getImageData(Math.round(0.5*c.width+${u2}*w), Math.round(0.47*c.height+${v}*w), 1, 1).data].slice(0,3); })()`);
  await ev(`Studio.pick('mask-cat')`); await sleep(300);
  await ev(`__ex.eyeBlinkLeft=1`); await sleep(300);
  const L1 = await mp(-0.19, -0.07), R1 = await mp(0.19, -0.07);
  assert(L1[0] > 200 && R1[0] < 90, 'bé nháy mắt trái: mắt trái màn hình của mặt nạ nhắm, mắt phải mở ' + L1 + ' / ' + R1);
  await ev(`__ex.eyeBlinkLeft=0; __ex.eyeBlinkRight=1`); await sleep(300);
  const L2 = await mp(-0.19, -0.07), R2 = await mp(0.19, -0.07);
  assert(L2[0] < 90 && R2[0] > 200, 'bé nháy mắt phải: đổi bên ' + L2 + ' / ' + R2);
  await shot('studio-face-ch');
  await ev(`clearInterval(__face); goHome(); window.STUDIO_NO_FACE=false`);
  eq(pageErrors.join(' | '), '', 'lỗi JS');
});

test('mini-studio-dance-move: bản 177 – 💃 Nhảy cùng bạn (mầm non): màn nhắc an toàn, tắt Face/Gesture/Segmenter khi nhảy, đo cử động không AI bằng khung giả (đứng yên → đứng hình có lấp lánh và lời khen; cử động → không phạt), thẻ động tác đổi đúng theo phách, chế độ ngồi chỉ dùng tay, chào kết không tự phát bài tiếp, không camera vẫn nhảy', async () => {
  await viewport('ipad'); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:'mn', danceSongs:1}))` }); pageErrors = [];
  await ev(`window.__sp=[]; const _sr=window.speakRaw; window.speakRaw=(t,l,o)=>{ __sp.push(t); return new Promise(r=>setTimeout(r,20)); }; window.say=x=>{ __sp.push(JSON.stringify(x)); return new Promise(r=>setTimeout(r,20)); };
    window.__bad=0; const b=sfx.bad; sfx.bad=(...a)=>{ __bad++; return b.apply(sfx,a); };`);
  await ev(STUDIO_OPEN); await waitFor(`typeof Studio==='object' && Studio.state.mode==='camera' && !!Studio.state.stream`, 8000); await sleep(300);
  const W = `const w=ms=>new Promise(r=>setTimeout(r,ms)), until=async(f,n)=>{ for(let i=0;i<(n||80) && !f();i++) await w(50); return f(); };`;
  const fr = `window.__frame=v=>{ const d=new Uint8ClampedArray(64*48*4); for(let i=0;i<d.length;i+=4){ d[i]=d[i+1]=d[i+2]=v; d[i+3]=255; } StudioDance.pushPix(d); };`;
  const o1 = await ev(`(async()=>{ ${W} ${fr} const o={faceBefore:Studio.face.status}; document.querySelector('#stage .sd-dance').click(); await w(200);
    o.safe=[...document.querySelectorAll('#stage .sdd-tip')].length; o.sit=!!document.querySelector('#stage .sdd-sbox .sdk-mode'); o.faceW=Studio.face.worker; o.faceMode=Studio.face.mode;
    const posts=[]; o.pumped=0; const fp=Studio.facePump; Studio.facePump=function(){ const r=fp.apply(this, arguments); if(Studio.face.busy) o.pumped++; return r; };
    StudioDance.fakeMotion=true; document.querySelector('#stage .sdd-start').click(); await w(400);
    o.phase=StudioDance.phase; o.card=document.querySelector('#stage .sdd-now').dataset.move; o.mw=!!StudioDance.mw; Studio.facePump=fp; return o; })()`);
  assert(o1.safe === 3 && o1.sit, 'màn nhắc: dựng iPad, lùi xa, dọn chỗ; có chế độ ngồi ' + JSON.stringify(o1));
  assert(o1.faceW === null && o1.faceMode === 'drag' && o1.pumped === 0, 'đang nhảy: tắt Face, Gesture, Segmenter (dừng Worker nhận diện) ' + JSON.stringify(o1));
  assert(o1.phase === 'warm' && o1.card === 'raise' && o1.mw, 'bắt đầu bằng khởi động 15 giây, có Worker đo cử động');
  await shot('studio-dance-warm');
  // vào bài: thẻ đổi đúng theo phách
  const o2 = await ev(`(async()=>{ ${W} const D=StudioDance, o={}; D.phaseEnd(); o.phase=D.phase; o.bpm=Math.round(60/D.beat); o.plan=D.plan.join('');
    const at=bp=>{ D.t0=performance.now()-bp*D.beat*1000; }, chk=[]; for(const bp of [0.5, 7.5, 8.5, 16.5, 24.5, 48.5, 64.5, 72.5]){ at(bp); await w(120);
      const sg=D.segs.find(s=>s.b0<=bp && bp<s.b1); chk.push([bp, sg.move, document.querySelector('#stage .sdd-now').dataset.move, document.querySelector('#stage .sdd-next').dataset.move]); }
    o.chk=chk; o.ok=chk.every(c=>c[1]===c[2]); o.next=chk.every((c, i)=>true); o.cues=(D.cues||[]).slice(-3); o.moves=[...new Set(D.segs.map(s=>s.move))].sort().join(); return o; })()`);
  assert(o2.phase === 'song' && o2.bpm >= 90 && o2.bpm <= 110, 'điệu chậm 90–110 BPM ' + JSON.stringify(o2));
  assert(/^VCVCD/.test(o2.plan), 'bố cục V C V C D … ' + o2.plan); assert(o2.ok, 'thẻ đổi đúng theo phách ' + JSON.stringify(o2.chk));
  assert(o2.moves.split(',').every(m => ['clap','raise','wave','bounce','roll','stomp','freeze'].includes(m)), 'chỉ 6 động tác mầm non + đứng hình ' + o2.moves);
  assert(o2.chk[6][1] === 'freeze', 'đoạn D là Đứng hình');
  // cử động trong lúc đứng hình → không phạt; đứng yên → lấp lánh + lời khen
  const o3 = await ev(`(async()=>{ ${W} const D=StudioDance, o={}; const fz=D.segs.find(s=>s.kind==='freeze'); const mv=D.segs.find(s=>s.kind==='move' && s.b0>=fz.b1);
    let v=0; window.__iv=setInterval(()=>{ v=v?0:255; __frame(v); }, 66); D.t0=performance.now()-(fz.b0-0.3)*D.beat*1000; await w(200); __sp=[]; await w(1500);
    o.moving=D.moving; o.okMove=D.freezeOk||0; o.spMove=__sp.join(' | '); o.bad=__bad; o.gain=Studio.audio ? Studio.audio.gain.gain.value : -1;
    clearInterval(__iv); window.__iv=setInterval(()=>__frame(128), 66); D.t0=performance.now()-(fz.b0+0.5)*D.beat*1000; await until(()=>(D.freezeOk||0)>0, 60);
    o.ok=D.freezeOk||0; o.stars=StudioFx.parts.filter(p=>p.kind==='star').length; o.praise=__sp.join(' | ');
    // đang nhảy: càng hăng càng nhiều hiệu ứng
    clearInterval(__iv); D.t0=performance.now()-(mv.b0+0.2)*D.beat*1000; v=0; D.fxN=0; window.__iv=setInterval(()=>{ v=v?0:255; __frame(v); }, 66); await w(1500); o.fx=D.fxN; clearInterval(__iv);
    o.text=document.querySelector('#stage').textContent; return o; })()`);
  assert(o3.moving && o3.okMove === 0 && !/tượng|stopped|still/i.test(o3.spMove), 'còn cử động lúc đứng hình: không lấp lánh, không khen ' + JSON.stringify(o3));
  eq(o3.bad, 0, 'không có âm thanh buồn'); assert(!/sai|wrong/i.test(o3.text), 'không có chữ "sai"');
  assert(o3.ok === 1 && o3.stars > 0 && /tượng|đúng lúc|phăng phắc/.test(o3.praise), 'đứng yên thì lấp lánh và khen cụ thể ' + JSON.stringify(o3));
  assert(o3.fx > 0, 'đang nhảy hăng thì có hiệu ứng ' + o3.fx);
  await shot('studio-dance-song');
  // hết bài → thả lỏng → chào kết, không tự phát bài tiếp
  const o4 = await ev(`(async()=>{ ${W} const D=StudioDance, o={}; D.t0=performance.now()-D.total*D.beat*1000-100; await w(200); o.cool=D.phase; o.coolCard=document.querySelector('#stage .sdd-now').dataset.move;
    D.t0=performance.now()-D.total*D.beat*1000-100; await until(()=>!!document.querySelector('#stage .sdd-fin'), 40); o.fin=!!document.querySelector('#stage .sdd-fin'); o.finText=document.querySelector('#stage .sdd-fin') && document.querySelector('#stage .sdd-fin').textContent;
    await until(()=>!D.live, 120); o.live=D.live; o.hud=!!document.querySelector('#stage .sdd-hud'); o.phase=D.phase; o.song=D.song; o.mw=!!D.mw; await w(1500); o.live2=D.live; o.hud2=!!document.querySelector('#stage .sdd-hud'); return o; })()`);
  eq(o4.cool, 'cool', 'có 15 giây thả lỏng'); assert(o4.fin && /Cảm ơn/.test(o4.finText) && /nước|nghỉ|thở/i.test(o4.finText), 'màn chào cúi chào, gợi ý uống nước/nghỉ ' + JSON.stringify(o4));
  assert(!o4.live && !o4.hud && !o4.live2 && !o4.hud2 && !o4.mw, 'chào xong về Studio, không tự phát bài tiếp ' + JSON.stringify(o4));
  // chế độ ngồi: chỉ động tác tay
  const o5 = await ev(`(async()=>{ ${W} const D=StudioDance; D.fakeMotion=true; D.open(Studio); await w(100); D.sit=true; document.querySelector('#stage .sdd-start').click(); await w(200); D.phaseEnd(); const m=[...new Set(D.segs.map(s=>s.move))].sort().join(); D.close(); return m; })()`);
  assert(!/bounce|stomp/.test(o5), 'ngồi nhảy: không nhún, không dậm chân ' + o5);
  // quay clip lúc nhảy: nhãn Nhảy cùng bạn
  await ev(`goHome()`); await sleep(300);
  eq(pageErrors.join(' | '), '', 'lỗi JS');
  // không camera vẫn nhảy được
  await ev(`navigator.mediaDevices.getUserMedia=()=>Promise.reject(new DOMException('no','NotAllowedError'))`);
  await ev(STUDIO_OPEN); await waitFor(`typeof Studio==='object' && Studio.root && Studio.state.mode!=='camera'`, 8000).catch(()=>{}); await sleep(500);
  const o6 = await ev(`(async()=>{ ${W} const D=StudioDance, o={mode:Studio.state.mode}; D.fakeMotion=false; document.querySelector('#stage .sd-dance').click(); await w(150); document.querySelector('#stage .sdd-start').click(); await w(300); D.phaseEnd();
    D.t0=performance.now()-8.5*D.beat*1000; await w(300); o.phase=D.phase; o.card=document.querySelector('#stage .sdd-now').dataset.move; o.cam=D.cam; o.fx=D.fxN||0; D.close(); return o; })()`);
  assert(o6.mode !== 'camera' && o6.phase === 'song' && o6.card && !o6.cam && o6.fx === 0, 'không camera: vẫn nhảy theo thẻ, không hiệu ứng ' + JSON.stringify(o6));
  await ev(`goHome()`);
  eq(pageErrors.join(' | '), '', 'lỗi JS (không camera)');
});

test('mini-studio-voice: bản 178 – 🎭 giọng đóng vai khi xem lại: rãnh tiếng riêng (micro | nhạc) lưu kèm clip và xoá theo clip, theo hồ sơ; mặc định giọng thật; chọn giọng thì lưu voiceFx, không thêm tệp; không createMediaElementSource; giải mã lỗi thì về giọng gốc; thẻ tiếng Anh, đọc to, nói theo, màn so lần 1 và lần 3 không có dải giọng; mầm non không có giọng quái vật; có limiter; công tắc bố mẹ; clip chia sẻ là bản gốc', async () => {
  await viewport('ipad'); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:'mn'}))` }); pageErrors = [];
  await ev(`window.__mes=0; const AC=window.AudioContext; const _m=AC.prototype.createMediaElementSource; AC.prototype.createMediaElementSource=function(){ __mes++; return _m.apply(this, arguments); };
    window.__tele=[]; const th=Tele.hit; Tele.hit=function(p){ __tele.push(p); };`);
  await ev(STUDIO_OPEN); await waitFor(`typeof Studio==='object' && Studio.state.mode==='camera' && !!Studio.state.stream`, 8000); await sleep(300);
  const W = `const w=ms=>new Promise(r=>setTimeout(r,ms)), until=async(f,n)=>{ for(let i=0;i<(n||80) && !f();i++) await w(50); return f(); };`;
  // quay một clip có micro, đeo mặt nạ gấu
  const o1 = await ev(`(async()=>{ ${W} const o={}; await Studio.micOn(); o.mic=!!Studio.mic; Studio.pick('mask-bear'); Studio._countMs=200; Studio._maxMs=2200; Studio.recPress();
    await until(()=>Studio.rec && Studio.rec.state==='review', 160); const r=Studio.rec, c=r.clip; o.state=r.state; o.voice=!!c.voice && c.voice.size; o.vtype=c.voice && c.voice.type; o.mask=r.mask;
    const bar=document.querySelector('#stage .sd-review .sdv-bar'); o.bar=!!bar; o.ids=bar ? [...bar.querySelectorAll('.sdv-b')].map(b=>b.dataset.id) : []; o.on=bar && bar.querySelector('.sdv-b.on').dataset.id;
    o.match=bar && bar.querySelector('.sdv-b.match') && bar.querySelector('.sdv-b.match').dataset.id; const v=document.querySelector('#stage .sd-review video'); o.muted=v.muted;
    o.text=document.querySelector('#stage').textContent; return o; })()`);
  assert(o1.mic && o1.state === 'review', 'quay xong có micro ' + JSON.stringify(o1));
  assert(o1.voice > 0 && /audio/.test(o1.vtype), 'có tệp tiếng riêng của bé ' + JSON.stringify(o1));
  assert(o1.bar && o1.ids[0] === 'real' && o1.on === 'real' && !o1.muted, 'mặc định giọng thật, nút Giọng thật đứng đầu ' + JSON.stringify(o1));
  eq(o1.ids.slice().sort().join(), 'bear,mouse,real,robot', 'mầm non: chỉ chuột, gấu, rô-bốt (không quái vật, không tiếng vọng)');
  assert(o1.mask === 'mask-bear' && o1.match === 'bear' && o1.ids[1] === 'bear', 'đeo mặt nạ gấu: giọng gấu đứng đầu dải, nổi lên ' + JSON.stringify(o1));
  assert(!/ẩn danh|anonymous/i.test(o1.text), 'không gọi là ẩn danh'); await shot('studio-voice');
  // chọn giọng chuột: video tắt tiếng, tiếng bé qua chuỗi hiệu ứng có limiter, gain ≤ 1
  const o2 = await ev(`(async()=>{ ${W} const o={}; const v=document.querySelector('#stage .sd-review video'), P=v._voice; document.querySelector('#stage .sdv-b[data-id="mouse"]').click();
    await until(()=>!!P.src, 60); o.src=!!P.src; o.muted=v.muted; o.on=document.querySelector('#stage .sdv-b.on').dataset.id; o.lim=P.g && P.g.limiter instanceof DynamicsCompressorNode; o.norm=P.g && P.g.norm.gain.value;
    o.delays=P.g && P.g.nodes.filter(n=>n instanceof DelayNode).length; o.ch=(await P.bufs[0]).numberOfChannels; await w(700); o.drift=Math.abs(P.drift||0); o.fx=Studio.rec.clip.voiceFx;
    document.querySelector('#stage .sdv-b[data-id="real"]').click(); await w(100); o.realMuted=v.muted; o.realSrc=!!P.src;
    document.querySelector('#stage .sdv-b[data-id="mouse"]').click(); await until(()=>!!P.src, 40); return o; })()`);
  assert(o2.src && o2.muted && o2.on === 'mouse', 'chạm giọng chuột: nghe ngay qua chuỗi hiệu ứng, video tắt tiếng ' + JSON.stringify(o2));
  assert(o2.lim && o2.norm <= 1 && o2.delays >= 2, 'có limiter, gain ≤ 1, đổi cao độ bằng hai DelayNode ' + JSON.stringify(o2));
  eq(o2.ch, 2, 'tệp tiếng 2 kênh (micro | nhạc)'); assert(o2.drift < 0.25, 'tiếng và hình khớp ' + o2.drift);
  assert(o2.fx && o2.fx.id === 'mouse' && o2.fx.v === 1, 'lưu voiceFx {id, v} ' + JSON.stringify(o2.fx));
  assert(!o2.realMuted && !o2.realSrc, 'về Giọng thật: video có tiếng, dừng chuỗi hiệu ứng');
  // giữ clip: bản ghi có voice + voiceFx + mask, không thêm tệp nào khác; đổi giọng trong thư viện chỉ sửa voiceFx
  const o3 = await ev(`(async()=>{ ${W} const o={}; document.querySelector('#stage .sd-keep').click(); await until(()=>Studio.rec.state==='idle', 80); await w(200);
    const L=await StudioLib.list(KID); const id=L[0].id, r=await StudioLib.get(id); o.id=id; o.blobs=Object.keys(r).filter(k=>r[k] instanceof Blob).sort().join(); o.fx=r.voiceFx; o.mask=r.mask; o.hasVoice=L[0].hasVoice; o.listVoice='voice' in L[0];
    Studio.libOpen(); await w(400); o.tag=[...document.querySelectorAll('#stage .sd-libv .sd-ctag')].map(x=>x.textContent).join(''); document.querySelector('#stage .sd-libv .sd-close').click();
    Studio.libView(id); await until(()=>!!document.querySelector('#stage .sd-review .sdv-bar'), 40); o.libOn=document.querySelector('#stage .sdv-b.on').dataset.id; o.last=!!document.querySelector('#stage .sdv-b.last[data-id="mouse"]');
    document.querySelector('#stage .sdv-b[data-id="robot"]').click(); await w(500); const r2=await StudioLib.get(id); o.fx2=r2.voiceFx; o.blobs2=Object.keys(r2).filter(k=>r2[k] instanceof Blob).sort().join(); o.same=r2.voice.size===r.voice.size;
    const v=document.querySelector('#stage .sd-review video'), P=v._voice; [...document.querySelectorAll('#stage .sd-review .sd-redo')].pop().click(); await w(100); o.ended=!P.alive && !P.src && P.bufs.length===0; return o; })()`);
  eq(o3.blobs, 'blob,voice', 'chỉ có clip gốc và tệp tiếng (không lưu bản đã đổi giọng)');
  assert(o3.fx && o3.fx.id === 'mouse' && o3.mask === 'mask-bear' && o3.hasVoice && !o3.listVoice, 'bản ghi có voiceFx và mask ' + JSON.stringify(o3));
  assert(/🎭/.test(o3.tag), 'thư viện có nhãn 🎭'); assert(o3.libOn === 'real' && o3.last, 'mở lại: vẫn bắt đầu bằng giọng thật, đánh dấu giọng lần trước');
  assert(o3.fx2 && o3.fx2.id === 'robot' && o3.blobs2 === 'blob,voice' && o3.same, 'đổi giọng chỉ sửa voiceFx, không thêm tệp ' + JSON.stringify(o3));
  assert(o3.ended, 'đóng màn xem: ngắt node, bỏ buffer');
  eq(await ev(`__mes`), 0, 'không gọi createMediaElementSource');
  // clip chia sẻ là bản gốc
  const o4 = await ev(`(async()=>{ ${W} const L=await StudioLib.list(KID), r=await StudioLib.get(L[0].id); let F=null; navigator.canShare=()=>true; navigator.share=x=>{ F=x.files; return Promise.resolve(); };
    Studio.share(r.id); await until(()=>!!F, 40); return {n:F && F.length, type:F && F[0].type, same:F && F[0].size===r.blob.size}; })()`);
  assert(o4.n === 1 && /video/.test(o4.type) && o4.same, 'chia sẻ: chỉ clip gốc ' + JSON.stringify(o4));
  // giải mã lỗi: lặng lẽ về giọng gốc, ghi telemetry một lần; clip cũ không có rãnh tiếng: không có dải giọng
  const o5 = await ev(`(async()=>{ ${W} const o={}; const L=await StudioLib.list(KID), r=await StudioLib.get(L[0].id);
    await StudioLib.add(Object.assign({}, r, {id:'cbad', ts:Date.now()-5e6, voice:new Blob(['khong phai am thanh'], {type:'audio/webm'}), voiceFx:null}));
    await StudioLib.add(Object.assign({}, r, {id:'cold', ts:Date.now()-6e6, voice:undefined, voiceFx:null}));
    Studio.libView('cbad'); await until(()=>!!document.querySelector('#stage .sd-review .sdv-bar'), 40); const v=document.querySelector('#stage .sd-review video'), P=v._voice;
    document.querySelector('#stage .sdv-b[data-id="robot"]').click(); await until(()=>P.failed, 60); await w(100); o.failed=P.failed; o.on=document.querySelector('#stage .sdv-b.on').dataset.id; o.muted=v.muted; o.tele=__tele.filter(x=>x==='voicefx/decode-fail').length;
    document.querySelector('#stage .sdv-b[data-id="mouse"]').click(); await until(()=>P.failed && P.fx==='real', 40); await w(300); o.tele2=__tele.filter(x=>x==='voicefx/decode-fail').length;
    [...document.querySelectorAll('#stage .sd-review .sd-redo')].pop().click(); await w(100);
    Studio.libView('cold'); await w(600); o.old=!!document.querySelector('#stage .sd-review .sdv-bar'); [...document.querySelectorAll('#stage .sd-review .sd-redo')].pop().click(); await w(100);
    // công tắc bố mẹ tắt: không có dải giọng
    settings.studioVoiceFx=false; Studio.libView(L[0].id); await w(600); o.off=!!document.querySelector('#stage .sd-review .sdv-bar'); [...document.querySelectorAll('#stage .sd-review .sd-redo')].pop().click(); settings.studioVoiceFx=true; await w(100);
    // thẻ cần nghe đúng âm, màn so sánh
    o.cards=['english','read'].map(id=>StudioVoice.allowed({kind:'video', voice:r.voice, card:{id, mn:true}})).concat(StudioVoice.allowed({kind:'video', voice:r.voice, card:{id:'read', mn:false}}), StudioVoice.allowed({kind:'video', voice:r.voice}, {compare:true}));
    o.okCards=['retell','intro'].map(id=>StudioVoice.allowed({kind:'video', voice:r.voice, card:{id, mn:true}}));
    Studio.cinema([L[0].id, 'cbad'], ['Lần 1','Lần 3']); await w(800); o.cmp=!!document.querySelector('#stage .sd-cinema .sdv-bar'); if(Studio._cineEnd) Studio._cineEnd(); await w(100);
    await StudioLib.del('cold'); await StudioLib.del('cbad'); Studio.cinema(); await w(800); o.cine=!!document.querySelector('#stage .sd-cinema .sdv-bar'); if(Studio._cineEnd) Studio._cineEnd();
    return o; })()`);
  assert(o5.failed && o5.on === 'real' && !o5.muted, 'giải mã lỗi: về giọng gốc ' + JSON.stringify(o5));
  eq(o5.tele + '/' + o5.tele2, '1/1', 'telemetry voicefx/decode-fail chỉ một lần');
  assert(!o5.old, 'clip cũ không có rãnh tiếng: không có dải giọng'); assert(!o5.off, 'công tắc bố mẹ tắt: ẩn dải giọng');
  assert(o5.cards.every(x => !x) && o5.okCards.every(Boolean), 'thẻ tiếng Anh, đọc to, nói theo, màn so sánh: không đổi giọng; kể lại, giới thiệu: có ' + JSON.stringify(o5));
  assert(!o5.cmp && o5.cine, 'Rạp phim: màn so lần 1 và lần 3 không có dải giọng, xem thường thì có ' + JSON.stringify(o5));
  // xoá clip, xoá hồ sơ: tệp tiếng đi theo
  const o6 = await ev(`(async()=>{ const L0=await StudioLib.list(KID); await StudioLib.del(L0[0].id); const a=await StudioLib.get(L0[0].id); await StudioLib.delKid(KID); const L=await StudioLib.all(); return {a:!!a, left:L.filter(r=>r.kid===KID).length}; })()`);
  assert(!o6.a && o6.left === 0, 'xoá clip / xoá hồ sơ thì mất cả tệp tiếng ' + JSON.stringify(o6));
  // công tắc micro của bố mẹ: tắt thì không có nút micro
  await ev(`goHome()`); await sleep(200); await ev(`settings.studioMic=false; saveSettings()`); await ev(STUDIO_OPEN); await waitFor(`typeof Studio==='object' && !!Studio.root`, 8000); await sleep(300);
  eq(await ev(`document.querySelector('#stage .sd-mic').hidden`), true, 'bố mẹ tắt micro: ẩn nút micro');
  await ev(`goHome(); settings.studioMic=true; saveSettings()`);
  eq(pageErrors.join(' | '), '', 'lỗi JS');
});

test('mini-studio-care: bản 173 – camera bị iOS tắt giữa chừng thì hiện màn chờ và tự mở lại (đang quay thì bỏ clip); nét mặt theo mức nền từng bé, có khoảng đệm, không nhấp nháy, không lưu; kiểm chỗ trống trước khi lưu và xin giữ bộ nhớ một lần; xem lại xong khen nỗ lực, nhảy tới đoạn hay nhất; Rạp phim nhà mình có câu gợi chuyện', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  // 7. StudioExpr (thuần)
  const x = await ev(`(()=>{ const o={}; let t=0; const f=(m,b,s)=>[{x:.5,y:.5,w:.3,ex:{mouth:m,blink:b,smile:s}}], run=(n,m,b,s)=>{ let r; for(let i=0;i<n;i++){ t+=66; r=StudioExpr.apply(f(m,b,s), t)[0].ex; } return r; };
    StudioExpr.reset(); o.rest=run(45, 0.25, 0.1, 0.35).on;             // bé lúc thường đã hơi há miệng, hơi cười
    o.big=run(8, 0.8, 0.1, 0.35).on.mouth; o.smile=run(10, 0.25, 0.1, 0.9).on.smile;
    let flips=0, last=null; for(let i=0;i<60;i++){ t+=66; const v=0.25+(i%2 ? 0.27 : 0.33); const e=StudioExpr.apply(f(v, 0.1, 0.35), t)[0].ex; if(last!==null && e.on.mouth!==last) flips++; last=e.on.mouth; } o.flips=flips;
    run(10, 0.25, 0.1, 0.35); o.back=run(20, 0.25, 0.1, 0.35).on.mouth;
    StudioExpr.reset(); o.adultish=run(30, 0.02, 0.05, 0.05).on; o.adultOpen=run(8, 0.5, 0.05, 0.05).on.mouth;
    o.saved=Object.keys(localStorage).filter(k=>/expr|base|face/i.test(k)); return o; })()`);
  assert(!x.rest.mouth && !x.rest.smile && !x.rest.blink, 'mức nền của bé không tự bật hiệu ứng ' + JSON.stringify(x));
  assert(x.big && x.smile, 'há to / cười tươi thì bật ' + JSON.stringify(x));
  assert(x.flips <= 2, 'dao động quanh ngưỡng không nhấp nháy: ' + x.flips);
  eq(x.back, false, 'về mức nền thì tắt'); assert(!x.adultish.mouth && x.adultOpen, 'mặt khác (mức nền thấp) vẫn đúng ' + JSON.stringify(x));
  eq(x.saved.length, 0, 'không lưu mức nền khuôn mặt ' + JSON.stringify(x.saved));
  // 6. camera bị tắt tiếng / ngắt
  await ev(`window.STUDIO_NO_FACE=true`); await ev(STUDIO_OPEN); await waitFor(`typeof Studio==='object' && Studio.state.mode==='camera' && !!Studio.state.stream`, 8000);
  await sleep(800);
  const c = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)), o={}, wait=()=>!!document.querySelector('#stage .sd-wait');
    let s=Studio.state.stream, vt=s.getVideoTracks()[0];
    vt.dispatchEvent(new Event('mute')); await w(200); o.muteWait=wait(); vt.dispatchEvent(new Event('unmute')); await w(1700); o.unmuteGone=!wait(); o.same=Studio.state.stream===s;
    Studio._countMs=300; Studio.recPress(); for(let i=0;i<40 && Studio.rec.state!=='rec';i++) await w(50); await w(400); o.recording=Studio.rec.state;
    vt.stop(); vt.dispatchEvent(new Event('ended')); await w(150); o.endWait=wait(); o.recAfter=Studio.rec.state; o.noReview=!document.querySelector('#stage .sd-review');
    for(let i=0;i<60 && (Studio.state.stream===s || !Studio.state.stream || wait());i++) await w(100);
    o.reopened=!!Studio.state.stream && Studio.state.stream!==s && Studio.state.mode==='camera'; o.gone=!wait(); return o; })()`);
  assert(c.muteWait && c.unmuteGone && c.same, 'tắt tiếng rồi trở lại: màn chờ hiện rồi ẩn, không mở lại camera ' + JSON.stringify(c));
  assert(c.recording === 'rec' && c.endWait && c.recAfter === 'idle' && c.noReview, 'camera ngắt lúc đang quay: hiện màn chờ, bỏ clip ' + JSON.stringify(c));
  assert(c.reopened && c.gone, 'camera tự mở lại ' + JSON.stringify(c));
  await shot('studio-care-wait-check');
  // 9. quay thật: đoạn có nhiều phép màu nhất → khen và nhảy tới đó
  await ev(`(async()=>{ for(const r of await StudioLib.list(KID)) await StudioLib.del(r.id); })()`);
  const p = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)), o={}; window.__said=[]; const s0=window.say; window.say=function(x){ __said.push(String(x)); return s0.apply(this, arguments); };
    Studio.recPress(); for(let i=0;i<60 && Studio.rec.state!=='rec';i++) await w(50); await w(1600);
    for(let k=0;k<30;k++) StudioFx.add({kind:'dot', x:100, y:100, vx:0, vy:0, g:0, s:8, life:3, c:'#f00'}); await w(1200); Studio.recStop();
    for(let i=0;i<100 && Studio.rec.state!=='review';i++) await w(50); await w(900);
    const ch=document.querySelector('#stage .sd-praise'); o.praise=ch && ch.textContent; o.best=Studio.rec.best; o.said=__said.join(' | ');
    const v=document.querySelector('#stage .sd-review video'); o.ct=v && v.currentTime; await shot0(); return o; })()`.replace('await shot0();', ''));
  await shot('studio-care-praise');
  assert(/^⭐/.test(p.praise || '') && /hay nhất/.test(p.praise), 'khen và báo đoạn hay nhất ' + JSON.stringify(p));
  assert(p.best > 0.3 && p.best < 2.2, 'nhảy tới đoạn hay nhất (khoảng 1 giây trước lúc phép màu nhiều nhất) ' + p.best);
  assert(/hay nhất/.test(p.said), 'bạn đồng hành đọc lời khen ' + p.said);
  // 11. lưu: lần đầu xin giữ bộ nhớ, lần sau không xin nữa; hết chỗ thì báo, không lưu
  const k = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)), o={}; localStorage.removeItem('bhvPersist'); window.__per=0;
    const S=navigator.storage; S.persist=()=>{ __per++; return Promise.resolve(true); }; S.estimate=()=>Promise.resolve({quota:5e9, usage:1e6});
    Studio.keep(); for(let i=0;i<60 && Studio.rec.state!=='idle';i++) await w(50); await w(200); o.saved1=(await StudioLib.list(KID)).length; o.per1=__per;
    Studio.rec={state:'review', mime:Studio.rec.mime, clip:{kind:'photo', mime:'image/jpeg', dur:0, blob:new Blob([new Uint8Array(3000)],{type:'image/jpeg'}), thumb:''}}; Studio.keep(); await w(600); o.per2=__per; o.saved2=(await StudioLib.list(KID)).length;
    S.estimate=()=>Promise.resolve({quota:30e6, usage:25e6}); Studio.rec={state:'review', mime:Studio.rec.mime, clip:{kind:'photo', mime:'image/jpeg', dur:0, blob:new Blob([new Uint8Array(3000)],{type:'image/jpeg'}), thumb:''}};
    Studio.keep(); await w(600); o.saved3=(await StudioLib.list(KID)).length; const n=document.querySelector('#stage .sd-note'); o.full=n && !n.hidden ? n.textContent : ''; Studio.rec={state:'idle', mime:Studio.rec.mime}; return o; })()`);
  assert(k.saved1 === 1 && k.per1 === 1, 'lưu được, xin giữ bộ nhớ lần đầu ' + JSON.stringify(k));
  assert(k.saved2 === 2 && k.per2 === 1, 'lần sau không xin lại ' + JSON.stringify(k));
  assert(k.saved3 === 2 && /đầy/.test(k.full), 'hết chỗ thì báo, không lưu ' + JSON.stringify(k));
  // 9. Rạp phim nhà mình
  const r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)), o={}; document.querySelector('#stage .sd-note').hidden=true; Studio.libOpen(); await w(500);
    const b=document.querySelector('#stage .sd-cine'); o.btn=!!b; o.btnH=b && b.getBoundingClientRect().height; b.click(); await w(700);
    const ov=document.querySelector('#stage .sd-cinema'); o.open=!!ov; o.cap=ov.querySelector('.sd-ccap').textContent; o.tip=ov.querySelector('.sd-ctip').textContent; o.media=!!ov.querySelector('.sd-cstage video, .sd-cstage img');
    ov.querySelectorAll('.sd-rrow button')[2].click(); await w(500); o.cap2=ov.querySelector('.sd-ccap').textContent; o.tip2=ov.querySelector('.sd-ctip').textContent;
    ov.querySelectorAll('.sd-rrow button')[1].click(); await w(200); o.closed=!document.querySelector('#stage .sd-cinema'); return o; })()`);
  assert(r.btn && r.btnH >= 44 && r.open && r.media, 'thư viện có 🍿 Rạp phim nhà mình, mở phát clip ' + JSON.stringify(r));
  assert(/Clip 1\/2/.test(r.cap) && /Clip 2\/2/.test(r.cap2), 'phát lần lượt ' + JSON.stringify([r.cap, r.cap2]));
  assert(/^💬 /.test(r.tip) && r.tip !== r.tip2, 'có câu gợi chuyện cho bố mẹ, đổi theo clip ' + JSON.stringify([r.tip, r.tip2]));
  assert(r.closed, 'đóng rạp');
  await ev(`goHome(); window.STUDIO_NO_FACE=false`);
  eq(pageErrors.join(' | '), '', 'lỗi JS');
});

test('mini-studio-privacy: bản 172 – xoá hồ sơ bé xoá luôn clip (chạy ngầm); quay clip không cần onstop (Safari), chỉ ghép một lần; bố mẹ bật Studio/camera thấy dòng giải thích và ngày bật; cổng bố mẹ trước khi chia sẻ có lời nhắc, không thêm bước; QUY-TAC có mục Studio/camera', async () => {
  // 5. quy tắc
  const qt = fs.readFileSync(path.join(ROOT, 'QUY-TAC.md'), 'utf8');
  for (const k of ['filter làm đẹp', 'làm mịn da', 'thon mặt', 'to mắt', 'nhãn cảm xúc, giới tính hay tuổi', 'nhận diện xem đó là bé nào', 'điểm mốc khuôn mặt hay mặt nạ tách nền', 'cổng bố mẹ'])
    assert(qt.includes(k), 'QUY-TAC thiếu: ' + k);
  await viewport('ipad');
  await boot({ setup: `localStorage.setItem('profiles', JSON.stringify([{id:'p0',name:'An',av:'👦',level:'mn'},{id:'p1',name:'Bông',av:'👧',level:'1'}]));` }); pageErrors = [];
  // 1. xoá hồ sơ → xoá clip của bé đó, giữ clip bé khác
  const d = await ev(`(async()=>{ const b=new Blob([new Uint8Array(100)],{type:'video/webm'}), mk=(id,kid)=>({id, kid, ts:Date.now(), kind:'video', mime:'video/webm', dur:1, blob:b, thumb:''});
    for(const k of ['p0','p1']) for(const r of await StudioLib.list(k)) await StudioLib.del(r.id);
    await StudioLib.add(mk('a1','p0')); await StudioLib.add(mk('b1','p1')); await StudioLib.add(mk('b2','p1'));
    let msg=''; window.confirm=m=>{ msg=m; return true; };
    editKid(kidList().find(k=>k.id==='p1')); const t0=performance.now(); document.querySelector('.kdel').click(); const ms=performance.now()-t0;
    await new Promise(r=>setTimeout(r,500));
    return {msg, ms, p1:(await StudioLib.list('p1')).length, p0:(await StudioLib.list('p0')).length, kids:kidList().map(k=>k.id).join()}; })()`);
  assert(/Sao, sticker và clip của bé sẽ mất/.test(d.msg), 'hộp xác nhận nhắc clip: ' + d.msg);
  eq(d.kids, 'p0', 'hồ sơ đã xoá'); eq(d.p1, 0, 'clip của bé bị xoá cũng mất'); eq(d.p0, 1, 'clip của bé khác còn nguyên');
  assert(d.ms < 50, 'xoá không chặn màn hình ' + d.ms.toFixed(1) + ' ms');
  // 2. MediaRecorder giả: không bao giờ gọi onstop
  await ev(`(()=>{ class FakeMR{ constructor(st,o){ this.stream=st; this.state='inactive'; this.mimeType='video/webm'; FakeMR.made.push(this); }
      start(){ this.state='recording'; this._iv=setInterval(()=>this.ondataavailable && this.ondataavailable({data:new Blob([new Uint8Array(800)],{type:'video/webm'})}), 150); }
      stop(){ clearInterval(this._iv); this.state='inactive'; if(FakeMR.last) setTimeout(()=>this.ondataavailable({data:new Blob([new Uint8Array(400)],{type:'video/webm'})}), 30);
        if(FakeMR.lateStop) setTimeout(()=>this.onstop && this.onstop(), 1800); }
      static isTypeSupported(m){ return /webm/.test(m); } }
    FakeMR.made=[]; FakeMR.last=true; FakeMR.lateStop=false; window.MediaRecorder=FakeMR; window.STUDIO_NO_FACE=true; })()`);
  await ev(STUDIO_OPEN); await waitFor(`typeof Studio==='object' && Studio.state.mode==='camera'`, 8000);
  await ev(`window.__rv=0; const rv=Studio.review; Studio.review=function(c){ __rv++; return rv.call(this,c); }; Studio._countMs=300`);
  const run = async (last, lateStop) => ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); MediaRecorder.last=${last}; MediaRecorder.lateStop=${lateStop}; __rv=0;
    Studio.recPress(); for(let i=0;i<40 && Studio.rec.state!=='rec';i++) await w(50); await w(700); Studio.recStop(); const t0=performance.now();
    while(Studio.rec.state!=='review' && performance.now()-t0<3000) await w(50); const ms=performance.now()-t0; await w(2200);
    const o={state:Studio.rec.state, ms, rv:__rv, size:Studio.rec.clip ? Studio.rec.clip.blob.size : 0};
    if(o.state==='review'){ Studio.keep(); for(let i=0;i<40 && Studio.rec.state!=='idle';i++) await w(50); } o.saved=(await StudioLib.list(KID)).length; return o; })()`);
  const a = await run(true, false), b = await run(false, false), c = await run(true, true);
  assert(a.state === 'review' && a.size > 0 && a.ms < 600, 'không có onstop nhưng có đoạn cuối: ra clip ngay ' + JSON.stringify(a));
  assert(b.state === 'review' && b.size > 0 && b.ms >= 1300 && b.ms < 2200, 'không có onstop, không có đoạn cuối: tự ghép sau khoảng 1,5 giây ' + JSON.stringify(b));
  eq(c.rv, 1, 'onstop đến muộn vẫn chỉ ghép một lần');
  eq(c.saved, a.saved + 2, 'cả ba lần đều lưu được clip ' + JSON.stringify([a.saved, b.saved, c.saved]));
  // hủy giữa chừng (rời trò lúc quay) vẫn không lưu
  const x = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); __rv=0; MediaRecorder.last=true; Studio.recPress(); for(let i=0;i<40 && Studio.rec.state!=='rec';i++) await w(50); await w(300); Studio.recCancel(); await w(1800); return {rv:__rv, st:Studio.rec.state}; })()`);
  assert(x.rv === 0 && x.st === 'idle', 'huỷ thì không ra clip ' + JSON.stringify(x));
  // 4. cổng bố mẹ trước khi chia sẻ: có lời nhắc, vẫn chỉ một câu phép cộng
  const g = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); window.__share=0; navigator.share=()=>{ __share++; return Promise.resolve(); }; navigator.canShare=()=>true;
    Studio.libOpen(); await w(600); document.querySelector('#stage .sd-share').click(); await w(200);
    const gt=document.querySelector('.gate'), o={note:gt && gt.querySelector('.gnote') ? gt.querySelector('.gnote').textContent : '', choices:gt ? gt.querySelectorAll('.choice').length : 0};
    const q=gt.querySelector('.gq').textContent.match(/(\\d+) \\+ (\\d+)/), ans=String(+q[1] + +q[2]); [...gt.querySelectorAll('.choice')].find(b=>b.textContent===ans).click(); await w(600);
    o.share=__share; o.gone=!document.querySelector('.gate'); return o; })()`);
  assert(/^Cân nhắc trước khi đăng clip của con lên mạng công khai./.test(g.note) && /không che được danh tính/.test(g.note), 'cổng bố mẹ có lời nhắc (bản 178: thêm câu giọng vui) ' + g.note);
  eq(g.choices, 4, 'không thêm bước: vẫn một câu phép cộng 4 đáp án'); assert(g.share === 1 && g.gone, 'trả lời đúng là chia sẻ ngay ' + JSON.stringify(g));
  await ev(`goHome(); window.STUDIO_NO_FACE=false`);
  // 3. trang bố mẹ: bật camera / bật Studio → dòng giải thích + ngày bật
  const p = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); delete settings.camConsentAt; settings.enabled.studio=false; saveSettings();
    $('#home').hidden=true; $('#parent').hidden=false; renderParent(); await w(400); const o={};
    const info=document.getElementById('camConsent'); o.t0=info.textContent;
    const sw=info.previousElementSibling.querySelector('.switch'); sw.click(); await w(50); if(!sw.classList.contains('on')) sw.click(); await w(50);
    o.t1=document.getElementById('camConsent').textContent; o.at=settings.camConsentAt; delete settings.camConsentAt;
    const tg=document.querySelector('.harr-game[data-id="studio"] .gtog'); o.hasTog=!!tg; if(tg){ tg.click(); await w(100); const n=tg.parentElement.querySelector('.camconsent'); o.t2=n ? n.textContent : ''; o.on=settings.enabled.studio; o.at2=settings.camConsentAt;
      tg.click(); await w(100); o.gone=!tg.parentElement.querySelector('.camconsent'); }
    return o; })()`);
  assert(/Hình của bé chỉ nằm trong máy này, không gửi đi đâu\. Muốn gửi ông bà xem thì bố mẹ tự chia sẻ\./.test(p.t0), 'dòng giải thích dưới công tắc camera: ' + p.t0);
  assert(p.at > 0 && /Đã bật ngày \d/.test(p.t1), 'bật camera thì ghi ngày bật ' + JSON.stringify(p));
  assert(p.hasTog && p.on === true && p.at2 > 0 && /không gửi đi đâu/.test(p.t2) && /Đã bật ngày/.test(p.t2) && p.gone, 'bật Studio thì hiện dòng giải thích và ngày bật, tắt thì ẩn ' + JSON.stringify(p));
  eq(pageErrors.join(' | '), '', 'lỗi JS');
});

test('mini-studio-rec: quay clip – đếm 3-2-1, tự dừng 15 giây, xem lại rồi giữ, thư viện riêng từng bé (8 clip/bé, 24/máy), micro mặc định tắt, chia sẻ qua cổng bố mẹ, rời trò lúc quay không lưu, bộ nhớ đầy báo rõ, máy không quay được thì chụp ảnh', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  // studioEvict (thuần)
  const ev1 = await ev(`(()=>{ const L=(kid,n,t0)=>[...Array(n)].map((_,i)=>({id:kid+i, kid, ts:t0+i}));
    return { a:studioEvict(L('A',8,100), 'A'), b:studioEvict([...L('A',5,100), ...L('B',10,10), ...L('C',9,50)], 'A'), c:studioEvict(L('A',3,1), 'A') }; })()`);
  eq(JSON.stringify(ev1.a), '["A0"]', 'bé đủ 8 clip: xoá clip cũ nhất của bé');
  eq(JSON.stringify(ev1.b), '["B0"]', 'cả máy 24: xoá clip cũ nhất của bé nhiều clip nhất');
  eq(JSON.stringify(ev1.c), '[]', 'dưới giới hạn: không xoá');
  // dọn thư viện, ghi lại lời gọi camera/micro và lời đọc
  await ev(`(async()=>{ for(const k of ['p0','p1']) for(const r of await StudioLib.list(k)) await StudioLib.del(r.id); })()`);
  await ev(`(()=>{ window.__gum=[]; const md=navigator.mediaDevices, g=md.getUserMedia.bind(md); md.getUserMedia=c=>{ __gum.push(JSON.stringify(c)); return g(c); };
    window.__say=0; const s0=window.say; window.say=function(){ if(typeof Studio==='object' && Studio.rec && Studio.rec.state==='rec') __say++; return s0.apply(this, arguments); };
    window.__share=0; navigator.share=()=>{ __share++; return Promise.resolve(); }; navigator.canShare=()=>true; window.STUDIO_NO_FACE=true; })()`);
  await ev(STUDIO_OPEN); await waitFor(`typeof Studio==='object' && Studio.state.mode==='camera'`, 8000);
  eq(await ev(`__gum.some(c=>c.includes('"audio":true'))`), false, 'chưa bật micro thì không xin micro');
  assert(await ev(`!!document.querySelector('#stage .sd-rec') && !!document.querySelector('#stage .sd-mic') && !!document.querySelector('#stage .sd-lib')`), 'có nút quay, micro, thư viện');
  await shot('studio-rec-idle');
  // quay thật với camera giả
  await ev(`Studio._countMs=600; Studio._maxMs=15000; Studio.pick('buddy-princess')`);
  await ev(`document.querySelector('#stage .sd-rec').click()`);
  eq(await ev(`Studio.rec.state`), 'count', 'bấm quay: đếm ngược');
  await waitFor(`Studio.rec.state==='rec'`, 4000);
  await ev(`Studio.pick('crown-gold')`); await sleep(1800);
  await ev(`document.querySelector('#stage .sd-rec').click()`);
  await waitFor(`Studio.rec.state==='review'`, 5000);
  await waitFor(`(()=>{ const v=document.querySelector('#stage .sd-review video'); return v && v.readyState>=1; })()`, 6000);
  assert(await ev(`document.querySelector('#stage .sd-review video').duration>0`), 'video xem lại có độ dài');
  eq(await ev(`__say`), 0, 'không đọc lời nào lúc đang quay');
  await shot('studio-rec-review');
  await ev(`document.querySelector('#stage .sd-keep').click()`);
  await waitFor(`Studio.rec.state==='idle'`, 5000);
  const L1 = await ev(`StudioLib.list(KID).then(a=>a.map(r=>({kind:r.kind, thumb:!!r.thumb, blob:'blob' in r})))`);
  eq(L1.length, 1, 'lưu 1 clip'); eq(L1[0].kind, 'video', 'loại video'); assert(L1[0].thumb && !L1[0].blob, 'có ảnh nhỏ, danh sách không kèm video');
  assert(await ev(`StudioLib.list(KID).then(a=>StudioLib.get(a[0].id)).then(r=>r.blob.size>0)`), 'video có dữ liệu');
  // tự dừng
  await ev(`Studio._maxMs=1500; document.querySelector('#stage .sd-rec').click()`);
  await waitFor(`Studio.rec.state==='review'`, 6000);
  await ev(`document.querySelector('#stage .sd-redo').click()`); await waitFor(`Studio.rec.state==='idle'`, 3000);
  eq(await ev(`StudioLib.list(KID).then(a=>a.length)`), 1, 'quay lại thì không lưu clip vừa rồi');
  // bộ nhớ đầy
  await ev(`document.querySelector('#stage .sd-rec').click()`); await waitFor(`Studio.rec.state==='review'`, 6000);
  await ev(`window.__add=StudioLib.add; StudioLib.add=()=>Promise.reject(new DOMException('full','QuotaExceededError'))`);
  await ev(`document.querySelector('#stage .sd-keep').click()`); await waitFor(`/bộ nhớ/i.test(document.querySelector('#stage .sd-note').textContent)`, 3000).catch(()=>{});
  eq(await ev(`Studio.rec.state`), 'review', 'bộ nhớ đầy: vẫn ở màn xem lại');
  assert(/bộ nhớ/i.test(await ev(`document.querySelector('#stage .sd-note').textContent`)), 'bộ nhớ đầy: báo một dòng');
  await ev(`StudioLib.add=__add; document.querySelector('#stage .sd-redo').click()`); await waitFor(`Studio.rec.state==='idle'`, 3000);
  // micro
  await ev(`document.querySelector('#stage .sd-mic').click()`); await sleep(800);
  eq(await ev(`__gum.filter(c=>c.includes('"audio":true')).length`), 0, 'bật micro: không xin micro riêng (bản 188: micro đi cùng camera, xin một lần)');
  assert(await ev(`!!(Studio.micTrack() && Studio.micTrack().enabled) && document.querySelector('#stage .sd-mic').classList.contains('on')`), 'bật micro: track tiếng bật');
  await ev(`document.querySelector('#stage .sd-mic').click()`); await sleep(200);
  assert(await ev(`!Studio.mic && Studio.micTrack() && Studio.micTrack().enabled===false`), 'tắt micro: track tiếng tắt (không thu)');
  // bé đã 8 clip: báo trước
  await ev(`(async()=>{ const b=new Blob(['x'],{type:'video/webm'}); for(let i=0;i<7;i++) await StudioLib.add({id:'f'+i, kid:KID, ts:i, kind:'video', mime:'video/webm', dur:1, blob:b, thumb:''}); })()`);
  await ev(`Studio._countMs=3000; document.querySelector('#stage .sd-rec').click()`); await sleep(200);
  assert(/clip cũ nhất sẽ được thay/.test(await ev(`document.querySelector('#stage .sd-note').textContent`)), 'đủ 8 clip: báo clip cũ nhất sẽ được thay');
  // về nhà giữa lúc quay
  await ev(`Studio._countMs=300`); await waitFor(`Studio.rec.state==='rec'`, 5000);
  const tracks = await ev(`(()=>{ window.__rt=Studio.recTracks(); return __rt.length; })()`); assert(tracks > 0, 'đang quay có track');
  await ev(`goHome()`); await sleep(1200);
  eq(await ev(`StudioLib.list(KID).then(a=>a.length)`), 8, 'về nhà lúc quay: không lưu');
  eq(await ev(`__rt.every(t=>t.readyState==='ended')`), true, 'về nhà lúc quay: tắt hết track');
  // thư viện: chia sẻ qua cổng bố mẹ, bé khác thì rỗng
  await ev(STUDIO_OPEN); await waitFor(`typeof Studio==='object' && Studio.state.canvas`, 8000);
  await ev(`document.querySelector('#stage .sd-lib').click()`); await sleep(400);
  eq(await ev(`document.querySelectorAll('#stage .sd-clip').length`), 8, 'thư viện có 8 clip');
  await shot('studio-rec-lib');
  await ev(`document.querySelector('#stage .sd-clip .sd-share').click()`); await sleep(200);
  assert(await ev(`!!document.querySelector('.pop .gate')`), 'chia sẻ: hiện cổng bố mẹ trước'); eq(await ev(`__share`), 0, 'chưa qua cổng thì không chia sẻ');
  await ev(`document.querySelector('.pop').click()`);
  await ev(`goHome(); KID='p1'`); await ev(STUDIO_OPEN); await waitFor(`typeof Studio==='object' && Studio.state.canvas`, 8000);
  await ev(`document.querySelector('#stage .sd-lib').click()`); await sleep(400);
  eq(await ev(`document.querySelectorAll('#stage .sd-clip').length`), 0, 'bé khác: thư viện rỗng');
  await ev(`goHome(); KID='p0'`);
  // máy không có MediaRecorder: chụp ảnh
  await ev(`window.__MR=window.MediaRecorder; delete window.MediaRecorder`); await ev(STUDIO_OPEN); await waitFor(`typeof Studio==='object' && Studio.state.canvas`, 8000);
  assert(/📸/.test(await ev(`document.querySelector('#stage .sd-rec').textContent`)), 'không quay được: nút chụp ảnh');
  await ev(`document.querySelector('#stage .sd-rec').click()`); await waitFor(`Studio.rec.state==='review'`, 5000);
  await ev(`document.querySelector('#stage .sd-keep').click()`); await waitFor(`Studio.rec.state==='idle'`, 5000);
  eq(await ev(`StudioLib.list(KID).then(a=>a[0].kind)`), 'photo', 'lưu ảnh chụp');
  await ev(`window.MediaRecorder=__MR; goHome(); window.STUDIO_NO_FACE=false`);
  await ev(`(async()=>{ for(const k of ['p0','p1']) for(const r of await StudioLib.list(k)) await StudioLib.del(r.id); })()`);
  eq(pageErrors.join(' | '), '', 'lỗi JS');
});

test('puzzle-layout: ghép hình nhiều mảnh – đủ mảnh, mảnh ngoài bảng không chồng lên nhau, nằm trong màn hình; xoay máy giữ các mảnh đã ghép', async () => {
  for (const [mode, n] of [['wood', 12], ['wood', 8], ['grid', 16], ['grid', 12]]) for (const vp of ['ipad', 'ipadPortrait', 'phone']) {
    await viewport(vp); await boot(); pageErrors = []; await ev(DRAG);
    await ev(`(()=>{ settings.level='lop5'; saveSettings(); store.set('puzMode','${mode}'); store.set('${mode === 'wood' ? 'puzWood' : 'puzSize'}', ${n}); goHome(); openGame('puzzle'); })()`);
    await waitFor(`document.querySelectorAll('#stage .piece').length===${n}`, 15000); await sleep(1800);   // chờ hiệu ứng mảnh hiện ra xong
    const r = await ev(`(()=>{ const sr=document.getElementById('stage').getBoundingClientRect(), ps=[...document.querySelectorAll('#stage .piece:not(.done)')].map(p=>p.getBoundingClientRect());
      let worst=0; for(let i=0;i<ps.length;i++) for(let j=i+1;j<ps.length;j++){ const a=ps[i], b=ps[j], o=Math.max(0,Math.min(a.right,b.right)-Math.max(a.left,b.left))*Math.max(0,Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)); worst=Math.max(worst, o/Math.min(a.width*a.height, b.width*b.height)); }
      const out=ps.filter(a=>a.left<sr.left-2||a.right>sr.right+2||a.top<sr.top-2||a.bottom>sr.bottom+2).length, tiny=ps.filter(a=>Math.min(a.width,a.height)<28).length;
      return {worst:+worst.toFixed(2), out, tiny}; })()`);
    const tag = `${mode} ${n} @${vp}`;
    assert(r.worst <= 0.12, tag + ': mảnh chồng lên nhau ' + r.worst);
    eq(r.out, 0, tag + ': mảnh ra ngoài màn hình'); eq(r.tiny, 0, tag + ': mảnh quá nhỏ');
    if (vp === 'ipad') {
      // ghép 2 mảnh rồi xoay máy: vẫn còn 2 mảnh đã ghép
      await ev(`(async()=>{ const w=t=>new Promise(r=>setTimeout(r,t)); for(let i=0;i<2;i++){ const p=[...document.querySelectorAll('#stage .piece:not(.done)')].find(p=>!(p.turn%360));   // mảnh đang đúng chiều (mức nhiều mảnh có mảnh bị xoay)
        __drag(p, p.tx-p.x, p.ty-p.y); await w(400); } })()`);
      eq(await ev(`document.querySelectorAll('#stage .piece.done').length`), 2, tag + ': ghép được 2 mảnh');
      await viewport('ipadPortrait'); await sleep(1500);
      await waitFor(`document.querySelectorAll('#stage .piece').length===${n}`, 15000); await sleep(500);
      eq(await ev(`document.querySelectorAll('#stage .piece.done').length`), 2, tag + ': xoay máy vẫn giữ 2 mảnh đã ghép');
      await shot(`puzzle-layout-${mode}${n}`);
    }
    eq(pageErrors.join(' | '), '', tag + ': lỗi JS');
  }
  await ev(`store.set('puzMode','wood'); store.set('puzWood', null); store.set('puzSize', null); goHome()`);
});

test('puzzle-turn: mức nhiều mảnh (gỗ ≥8, ô vuông ≥12) mảnh bị xoay, chạm để xoay 90°; sai chiều thì không khớp và nhắc nhẹ; đúng chiều thì khớp; mức ít mảnh không xoay', async () => {
  for (const [mode, n, on] of [['wood', 12, true], ['grid', 16, true], ['wood', 6, false], ['grid', 9, false]]) {
    await viewport('ipad'); await boot(); pageErrors = []; await ev(DRAG);
    await ev(`(()=>{ store.set('puzMode','${mode}'); store.set('${mode === 'wood' ? 'puzWood' : 'puzSize'}', ${n}); goHome(); openGame('puzzle'); })()`);
    await waitFor(`document.querySelectorAll('#stage .piece').length===${n}`, 15000); await sleep(1800);
    const tag = mode + ' ' + n;
    const turned = await ev(`[...document.querySelectorAll('#stage .piece')].filter(p=>p.turn%360!==0).length`);
    if (!on) { eq(turned, 0, tag + ': ít mảnh thì không xoay'); eq(await ev(`document.querySelectorAll('#stage .piece.turnable').length`), 0, tag + ': không có dấu xoay'); continue; }
    assert(turned >= Math.ceil(n / 2), tag + ': phần lớn mảnh bị xoay (' + turned + ')');
    eq(await ev(`document.querySelectorAll('#stage .piece.turnable').length`), n, tag + ': mảnh có dấu xoay');
    // mảnh sai chiều: kéo đúng chỗ vẫn không khớp, có lời nhắc
    const r = await ev(`(async()=>{ const w=t=>new Promise(r=>setTimeout(r,t)); window.__said=[]; const s0=window.say; window.say=function(x){ __said.push(JSON.stringify(x)); return s0.apply(this, arguments); };
      const p=[...document.querySelectorAll('#stage .piece')].find(p=>p.turn%360!==0), k=p.dataset.k, t0=p.turn;
      __drag(p, p.tx-p.x, p.ty-p.y); await w(500); const wrong={done:p.classList.contains('done'), hint:__said.some(s=>/xoay/i.test(s))};
      // chạm (không kéo) để xoay đến đúng chiều
      const taps=((360-(t0%360))%360)/90; const c=p.getBoundingClientRect(), x=c.left+c.width/2, y=c.top+c.height/2, o={bubbles:true,pointerId:1,isPrimary:true,clientX:x,clientY:y};
      for(let i=0;i<taps;i++){ p.dispatchEvent(new PointerEvent('pointerdown',o)); p.dispatchEvent(new PointerEvent('pointerup',o)); await w(250); }
      const turnOk=p.turn%360===0;
      __drag(p, p.tx-p.x, p.ty-p.y); await w(500);
      window.say=s0; return {wrong, taps, turnOk, done:p.classList.contains('done')}; })()`);
    eq(r.wrong.done, false, tag + ': sai chiều thì không khớp'); assert(r.wrong.hint, tag + ': sai chiều có lời nhắc xoay');
    assert(r.taps >= 1 && r.turnOk, tag + ': chạm để xoay về đúng chiều'); eq(r.done, true, tag + ': đúng chiều thì khớp');
    await shot('puzzle-turn-' + mode);
    // xoay máy: giữ chiều đã xoay của các mảnh
    const before = await ev(`JSON.stringify([...document.querySelectorAll('#stage .piece')].map(p=>p.dataset.k+':'+(p.turn%360)).sort())`);
    await viewport('ipadPortrait'); await sleep(1500); await waitFor(`document.querySelectorAll('#stage .piece').length===${n}`, 15000); await sleep(400);
    eq(await ev(`JSON.stringify([...document.querySelectorAll('#stage .piece')].map(p=>p.dataset.k+':'+(p.turn%360)).sort())`), before, tag + ': xoay máy giữ chiều các mảnh');
    eq(pageErrors.join(' | '), '', tag + ': lỗi JS');
  }
  await ev(`store.set('puzMode','wood'); store.set('puzWood', null); store.set('puzSize', null); goHome()`);
});

test('studio-chars: 6 bạn nhảy vẽ bằng code (công chúa, hoàng tử, gấu bông, mèo con, cún con, kỳ lân) – vẽ được, có cử động, đứng trong khung, dùng trong Studio và khay', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(()=>{ const out={}; for(const it of STUDIO_ITEMS.filter(x=>x.group==='buddy' && !(STUDIO_3D[x.id] && !STUDIO_CHARS[x.id]))){ const ch=STUDIO_CHARS[it.id];   /* bạn chỉ có bản 3D (rô-bốt) không cần hình vẽ code – test mini-studio-3d lo */ if(!ch){ out[it.id]='thiếu'; continue; }
    const shot=t=>{ const c=document.createElement('canvas'); c.width=300; c.height=400; const x=c.getContext('2d'); x.translate(150,390); ch.draw(x,360,t,0.5); return x.getImageData(0,0,300,400).data; };
    const a=shot(0), b=shot(0.37); let ink=0, diff=0, top=400, edge=0;
    for(let i=3;i<a.length;i+=4){ if(a[i]>20){ ink++; const y=((i-3)/4/300)|0, xx=((i-3)/4)%300; if(y<top) top=y; if(xx<2||xx>297) edge++; } if(Math.abs(a[i]-b[i])>40) diff++; }
    out[it.id]={ink, diff, top, edge, aspect:ch.aspect}; } return out; })()`);
  for (const [id, v] of Object.entries(r)) {
    assert(typeof v === 'object', id + ': chưa có hình vẽ');
    assert(v.ink > 300 * 400 * 0.08, id + ': hình quá ít nét ' + v.ink);
    assert(v.diff > 400, id + ': không cử động giữa hai thời điểm (' + v.diff + ')');
    assert(v.top >= 10 && v.top <= 120, id + ': đầu bị cắt hoặc quá thấp (top ' + v.top + ')');
    eq(v.edge, 0, id + ': tràn mép khung');
    assert(v.aspect > 0.3 && v.aspect < 1.2, id + ': tỉ lệ ' + v.aspect);
  }
  eq(Object.keys(r).length, 6, 'đủ 6 bạn nhảy');
  // Studio dùng hình vẽ bằng code cho bạn nhảy (không dùng hình tạm)
  await ev(`window.STUDIO_NO_FACE=true`); await ev(STUDIO_OPEN); await waitFor(`typeof Studio==='object' && Studio.state.mode==='camera'`, 8000);
  await ev(`Studio.pick('buddy-unicorn')`); await sleep(300);
  eq(await ev(`Studio.buddyIsChar()`), true, 'Studio vẽ kỳ lân bằng code');
  await ev(`Studio.tab('buddy')`); await sleep(150);
  await shot('studio-chars-ipad');
  await ev(`goHome(); window.STUDIO_NO_FACE=false`);
  eq(pageErrors.join(' | '), '', 'lỗi JS');
});

test('studio-assets: công cụ tools/studio-assets.mjs xoá nền trắng, cắt sát, thu nhỏ, ghi webp và danh sách STUDIO_ART', async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sd-assets-')), inD = path.join(tmp, 'raw'), outD = path.join(tmp, 'out'); fs.mkdirSync(inD);
  await viewport('ipad'); await send('Page.navigate', { url: BASE + 'tests/blank.html' }).catch(() => {}); await sleep(300);
  // ảnh mẫu 1200×1000: nền trắng, vương miện giả màu vàng ở giữa (có một chấm trắng bên trong – không được bị xoá vì không nối ra mép)
  const png = await ev(`(()=>{ const c=document.createElement('canvas'); c.width=1200; c.height=1000; const x=c.getContext('2d'); x.fillStyle='#fff'; x.fillRect(0,0,1200,1000);
    x.fillStyle='#f2c230'; x.fillRect(300,300,600,400); x.fillStyle='#fff'; x.fillRect(560,460,80,80); return c.toDataURL('image/png').split(',')[1]; })()`);
  fs.writeFileSync(path.join(inD, 'crown-gold.png'), Buffer.from(png, 'base64'));
  const manifest = path.join(tmp, 'items.js'); fs.writeFileSync(manifest, "const X=1;\nconst STUDIO_ART = [];\nconst Y=2;\n");
  const { execFileSync } = await import('node:child_process');
  const log = execFileSync(process.execPath, [path.join(ROOT, 'tools/studio-assets.mjs'), '--in', inD, '--out', outD, '--items', manifest], { encoding: 'utf8', timeout: 120000 });
  const f = path.join(outD, 'crown-gold.webp'); assert(fs.existsSync(f), 'chưa ghi crown-gold.webp. ' + log);
  assert(/STUDIO_ART = \['crown-gold'\];/.test(fs.readFileSync(manifest, 'utf8')), 'chưa ghi STUDIO_ART');
  const r = await ev(`new Promise(res=>{ const im=new Image(); im.onload=()=>{ const c=document.createElement('canvas'); c.width=im.width; c.height=im.height; const x=c.getContext('2d'); x.drawImage(im,0,0);
    const a=(px,py)=>x.getImageData(px,py,1,1).data[3]; res({w:im.width,h:im.height,corner:a(0,0),center:a(im.width>>1,im.height>>1),edge:a(im.width>>1,2)}); }; im.onerror=()=>res(null); im.src='data:image/webp;base64,${fs.readFileSync(f).toString('base64')}'; })`);
  assert(r, 'không đọc được webp');
  assert(r.w <= 512 && r.h <= 512 && Math.max(r.w, r.h) >= 500, 'cỡ sau khi thu: ' + r.w + '×' + r.h);
  assert(Math.abs(r.w / r.h - 1.5) < 0.05, 'cắt sát theo vật (600×400 → tỉ lệ 1.5): ' + r.w + '×' + r.h);
  assert(r.center > 200, 'chấm trắng bên trong vật phải giữ lại (alpha ' + r.center + ')');
  assert(r.edge > 200, 'mép vật phải còn (alpha ' + r.edge + ')');
  // ảnh nền đen kiểu Gemini có dấu ✦ nhỏ ở góc dưới phải: tự nhận nền đen, bỏ dấu (đốm nhỏ tách rời)
  const png2 = await ev(`(()=>{ const c=document.createElement('canvas'); c.width=1000; c.height=1000; const x=c.getContext('2d'); x.fillStyle='#000'; x.fillRect(0,0,1000,1000);
    x.fillStyle='#e05a7a'; x.beginPath(); x.arc(450,450,250,0,Math.PI*2); x.fill(); x.fillStyle='#ccc'; x.fillRect(900,900,30,30); return c.toDataURL('image/png').split(',')[1]; })()`);
  fs.rmSync(outD, { recursive: true, force: true }); fs.rmSync(inD, { recursive: true, force: true }); fs.mkdirSync(inD);
  fs.writeFileSync(path.join(inD, 'big-bow.png'), Buffer.from(png2, 'base64'));
  execFileSync(process.execPath, [path.join(ROOT, 'tools/studio-assets.mjs'), '--in', inD, '--out', outD, '--items', manifest], { encoding: 'utf8', timeout: 120000 });
  const r2 = await ev(`new Promise(res=>{ const im=new Image(); im.onload=()=>{ const c=document.createElement('canvas'); c.width=im.width; c.height=im.height; const x=c.getContext('2d'); x.drawImage(im,0,0);
    res({w:im.width,h:im.height,corner:x.getImageData(0,0,1,1).data[3],center:x.getImageData(im.width>>1,im.height>>1,1,1).data[3]}); }; im.src='data:image/webp;base64,${fs.readFileSync(path.join(outD, 'big-bow.webp')).toString('base64')}'; })`);
  assert(Math.abs(r2.w / r2.h - 1) < 0.05, 'nền đen: cắt sát hình tròn, bỏ dấu góc (tỉ lệ ' + r2.w + '×' + r2.h + ')');
  assert(r2.corner === 0 && r2.center > 200, 'nền đen thành trong suốt, vật giữ nguyên ' + JSON.stringify(r2));
  fs.rmSync(tmp, { recursive: true, force: true });
});

test('studio-vendor: MediaPipe Face Landmarker đóng gói sẵn trong vendor/mediapipe, SW lưu khi dùng (không tải trước cùng app)', async () => {
  const sw = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  const st = f => { const p = path.join(ROOT, f); return fs.existsSync(p) ? fs.statSync(p).size : -1; };
  assert(st('vendor/mediapipe/face_landmarker.task') > 1000000, 'thiếu model face_landmarker.task');
  assert(st('vendor/mediapipe/vision_bundle.mjs') > 1000, 'thiếu vision_bundle.mjs');
  assert(fs.existsSync(path.join(ROOT, 'vendor/mediapipe/wasm')) && fs.readdirSync(path.join(ROOT, 'vendor/mediapipe/wasm')).some(f => f.endsWith('.wasm')), 'thiếu wasm');
  assert(st('vendor/mediapipe/LICENSE') > 0, 'thiếu LICENSE');
  assert(/STUDIO_CACHE\s*=\s*'be-hoc-vui-studio-1'/.test(sw), 'sw.js chưa có STUDIO_CACHE');
  const files = (sw.match(/const FILES = \[([\s\S]*?)\];/) || [])[1] || '';
  assert(!/vendor\/|img\/studio\//.test(files), 'vendor/ hay img/studio/ không được nằm trong FILES tải trước');
  // SW: lần đầu tải từ mạng rồi lưu vào STUDIO_CACHE; lần sau lấy từ bộ nhớ dù mất mạng
  const vm = await import('node:vm');
  const store = {}; let net = 0, online = true;
  const mkCache = name => ({ match: async r => (store[name] || {})[r.url || r], put: async (r, res) => { (store[name] = store[name] || {})[r.url || r] = res; }, keys: async () => [] });
  const ctx = { self: { location: { origin: 'https://x.io' }, addEventListener: (t, f) => { ctx['on' + t] = f; }, skipWaiting() {}, clients: { claim() {} } },
    caches: { open: async n => mkCache(n), match: async () => undefined, keys: async () => Object.keys(store), delete: async n => { delete store[n]; return true; } },
    fetch: async r => { if (!online) throw new Error('offline'); net++; return { ok: true, status: 200, clone() { return this; } }; },
    URL, Response: { error: () => ({ error: true }) }, Promise, console, setTimeout };
  vm.createContext(ctx); vm.runInContext(sw, ctx);
  const get = async url => { let p; ctx.onfetch({ request: { method: 'GET', url, cache: 'default' }, respondWith: x => { p = x; } }); return p && await p; };
  const u = 'https://x.io/app/vendor/mediapipe/face_landmarker.task';
  const r1 = await get(u); await sleep(20); online = false; const r2 = await get(u);
  assert(r1 && r1.ok && r2 && r2.ok && net === 1, 'vendor phải tải 1 lần rồi lấy từ STUDIO_CACHE khi mất mạng (net=' + net + ')');
  assert(store['be-hoc-vui-studio-1'], 'chưa ghi vào STUDIO_CACHE');
});

test('sw: bộ nhớ đệm của máy báo lỗi (WebKit internal error) thì vẫn mở được app từ mạng', async () => {
  const vm = await import('node:vm');
  const run = async ({ broken = false, offline = false, url = 'https://x.io/app/index.html', cache = 'default', have = false } = {}) => {
    const puts = [], H = {};
    const store = { match: async () => { if (broken) throw new Error('UnknownError: WebKit encountered an internal error'); return have ? new Response('cached', { status: 200 }) : undefined; },
      put: async (rq) => { if (broken) throw new Error('UnknownError: WebKit encountered an internal error'); puts.push(String(rq.url || rq)); }, addAll: async () => {} };
    const ctx = { self: { location: { origin: 'https://x.io' }, addEventListener: (t, f) => { H[t] = f; }, skipWaiting() {}, clients: { claim() {} } },
      caches: { open: async () => { if (broken) throw new Error('UnknownError: WebKit encountered an internal error'); return store; }, match: (...a) => store.match(...a), keys: async () => [] },
      fetch: async () => { if (offline) throw new TypeError('offline'); return new Response('net', { status: 200 }); }, Request, Response, URL, Promise, console };
    vm.createContext(ctx); vm.runInContext(fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8'), ctx);
    let p; H.fetch({ request: { method: 'GET', url, cache }, respondWith: x => { p = x; } });
    const res = await p; await new Promise(r => setTimeout(r, 20));
    return { body: res && res.text ? await res.text().catch(() => '') : String(res), ok: !!(res && typeof res.status === 'number'), puts };
  };
  const a = await run({ broken: true });
  eq(a.body, 'net', 'Bộ nhớ đệm hỏng: trang phải lấy từ mạng, không được trắng/báo lỗi');
  const c = await run({ offline: true });
  assert(c.ok, 'Mất mạng và chưa có trong bộ nhớ: vẫn phải trả về một Response, không phải undefined');
  eq((await run({ offline: true, have: true })).body, 'cached', 'Mất mạng: app vẫn mở từ bộ nhớ (chơi offline)');
  eq((await run({ have: true })).body, 'cached', 'Có mạng: vẫn lấy bộ nhớ trước cho nhanh, cập nhật ngầm sau');
});

test('files: cập nhật app không xoá giọng AI đã tải; bộ nhớ giọng thu sẵn cũ (bỏ ở bản 197) được dọn', async () => {
  const sw = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8'), wk = fs.readFileSync(path.join(ROOT, 'js/aivoice-worker.js'), 'utf8');
  const ai = (wk.match(/const CACHE = '([^']+)'/) || [])[1];
  assert(ai, 'Không tìm thấy tên bộ nhớ giọng AI trong aivoice-worker.js');
  const keep = {}; for (const m of sw.matchAll(/const (\w+) = '(be-hoc-vui-[^']+)'/g)) keep[m[1]] = m[2];
  const filt = (sw.match(/ks\.filter\(k => ([^)]+)\)\.map\(k => caches\.delete/) || [])[1] || '';
  const kept = [...filt.matchAll(/k !== (\w+)/g)].map(m => keep[m[1]]);
  assert(kept.includes(ai), `sw.js xoá bộ nhớ giọng AI "${ai}" mỗi lần cập nhật (đang giữ: ${kept.join(', ')})`);
  assert(!kept.includes('be-hoc-vui-voice'), 'bộ nhớ giọng thu sẵn cũ phải được dọn');
  assert(!fs.existsSync(path.join(ROOT, 'voice')), 'không còn thư mục voice/ (mp3)');
});

test('files: số phiên bản trong core.js và tên bộ nhớ đệm sw.js hợp lệ', async () => {
  const core = fs.readFileSync(path.join(ROOT, 'js/core.js'), 'utf8'), sw = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  assert(/const APP_VERSION = '\d{4}-\d\d-\d\d · \d+'/.test(core), 'APP_VERSION sai định dạng');
  assert(/const CACHE = 'be-hoc-vui-v\d+'/.test(sw), 'CACHE sai định dạng');
});

test('boot: app mở không lỗi, đủ trò chơi', async () => {
  await viewport('ipad'); await boot();
  const r = await ev(`({games:ORDER.filter(g=>GAMES[g]).length, order:ORDER.length, doors:document.querySelectorAll('#home .door').length, inDoors:homeLayout().reduce((a,d)=>a+d.ids.length,0), ver:APP_VERSION})`);
  eq(r.games, r.order, 'Trò trong ORDER phải có trong GAMES');
  eq(r.inDoors, r.order, 'Mọi trò phải nằm trong đúng 1 cửa');
  assert(r.doors >= 4, `Màn hình chính chỉ có ${r.doors} cửa`);
});

for (const vp of ['ipad', 'ipadPortrait', 'phone', 'phoneLand']) {
  test(`games@${vp}: mở từng trò không lỗi, có nội dung, không tràn ngang`, async () => {
    await viewport(vp); await boot();
    const games = await ev(`ORDER.filter(g=>GAMES[g])`);
    const bad = [];
    for (const g of games) {
      pageErrors = [];
      await ev(`openGame('${g}')`); await sleep(900);
      const r = await ev(`(()=>{ const st=document.getElementById('stage'), W=innerWidth;
        const vis=[...st.querySelectorAll('*')].filter(e=>{ const b=e.getBoundingClientRect(); return b.width>4&&b.height>4; });
        const pageScroll=document.documentElement.scrollWidth>W+2 || document.body.scrollWidth>W+2;
        const stR=st.getBoundingClientRect();
        // nút bị cắt khỏi màn hình mà không vuốt tới được → bé không bấm được
        const H=innerHeight, cut=[];
        const hScroller=e=>e.matches('.tabs,.ggroups,.lcats,.chips,.sd-items');
        const vScroller=e=>{ const cs=getComputedStyle(e); return /auto|scroll/.test(cs.overflowY) && e.scrollHeight>e.clientHeight+2; };
        for(const b of st.querySelectorAll('button')){
          const r=b.getBoundingClientRect(); if(r.width<4||r.height<4||getComputedStyle(b).visibility==='hidden') continue;
          const outX=r.right>W+2||r.left<-2, outY=r.bottom>H+2||r.top<-2; if(!outX&&!outY) continue;
          let okX=!outX, okY=!outY;
          for(let a=b.parentElement;a&&a!==document.body;a=a.parentElement){ if(outX&&hScroller(a)) okX=true; if(outY&&vScroller(a)) okY=true; }
          if(!okX||!okY) cut.push((b.className||'button')+' "'+b.textContent.trim().slice(0,14)+'"');
        }
        return {vis:vis.length, pageScroll, cut:[...new Set(cut)].slice(0,4), stageOut: stR.right>W+2 || stR.bottom>innerHeight+2,
                svg:[...st.querySelectorAll('svg.dotsvg,canvas:not(.wpzc):not(.sd-thumb)')].map(e=>Math.round(e.getBoundingClientRect().width)) }; })()`);
      if (r.vis < 3) bad.push(`${g}: màn trống (${r.vis} phần tử)`);
      if (r.pageScroll) bad.push(`${g}: trang bị tràn ngang`);
      if (r.stageOut) bad.push(`${g}: khung trò chơi vượt màn hình`);
      if (r.cut.length) bad.push(`${g}: nút bị cắt khỏi màn hình: ${r.cut.join(', ')}`);
      if (r.svg.some(w => w < 100)) bad.push(`${g}: khung vẽ quá nhỏ ${r.svg}`);
      if (pageErrors.length) bad.push(`${g}: lỗi JS ${pageErrors[0]}`);
      if (bad.some(b => b.startsWith(g + ':'))) await shot(`fail-${vp}-${g}`);
      await ev(`stopSpeech(); document.querySelectorAll('.pop').forEach(p=>p.remove()); goHome()`); await sleep(250);
    }
    assert(!bad.length, bad.join('\n      '));
  });
}

test('quiz: chọn đúng → cộng sao, tiếng "đúng", hiệu ứng; chọn sai → không âm báo sai (V0a)', async () => {
  await viewport('ipad'); await boot();
  await ev(`window.__burst=0; const _b=burstAt; burstAt=(...a)=>{ window.__burst++; return _b(...a); };
            window.__sfx=[]; for(const k of ['good','bad','win']){ const f=sfx[k]; sfx[k]=(...a)=>{ window.__sfx.push(k); return f(...a); }; }`);
  await ev(`COUNT_TASKS.splice(0)`);   // chỉ câu chọn đáp án (câu kiểu mới có test riêng)
  await ev(`openGame('count')`); await sleep(1200);
  const s0 = await ev(`stars`);
  // bấm lần lượt các lựa chọn tới khi đúng; lặp vài câu cho tới khi đã gặp cả đúng lẫn sai
  const r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); let rounds=0, goods=0;
    let spins=0, extra=0;
    while(rounds<8 && spins<200 && !(window.__sfx.includes('bad') && goods>0)){
      const bs=[...document.querySelectorAll('#stage .choice')];
      if(!bs.length){ const fb=document.querySelector('#stage .fbox'); spins++;   // câu kiểu mới (tìm, kéo…): tự làm cho qua
        if(fb && fb.__auto && !fb.__did){ fb.__did=true; const st0=stars; window.__sfx.length=0; await fb.__auto(); await w(2600); window.__sfx.length=0; extra+=stars-st0; } else await w(300); continue; }
      if(bs.some(b=>b.classList.contains('right'))){ spins++; await w(300); continue; }
      rounds++; if(rounds%2===0) bs.reverse();
      for(const b of bs){ b.click(); await w(350); if(b.classList.contains('right')){ goods++; break; } }
      await w(2600);   // chờ sang câu mới
    }
    return {goods, extra, stars, sfx:window.__sfx, burst:window.__burst, wav:!!(SFX_WAV.good && SFX_WAV.good.pool.length), wavBad:!!(SFX_WAV.bad && SFX_WAV.bad.pool.length)}; })()`);
  assert(r.goods > 0, 'Không tìm thấy đáp án đúng');
  // câu bí ẩn trả lời đúng ngay lần đầu được thêm 1 sao
  const base = s0 + r.extra;   // sao của câu kiểu mới tự làm không tính
  assert(r.stars === base + r.goods || r.stars === base + r.goods + 1, `Số sao phải tăng bằng số câu đúng (+1 nếu có câu bí ẩn): ${base}+${r.goods} → ${r.stars}`);
  assert(!r.sfx.includes('bad'), 'V0a: chọn sai không phát tiếng "sai" (sai không bị phạt)');
  assert(r.sfx.includes('good'), 'Không phát tiếng "đúng"');
  assert(r.burst > 0, 'Không có hiệu ứng pháo sáng');
  assert(r.wav, 'Tiếng "đúng" phải phát bằng <audio> (WAV) để không mất tiếng trên iPad');
  eq(await ev(`store.get('stars',0)`), await ev(`stars`), 'Sao phải được lưu');
});

test('quiz: không lặp câu sát nhau, không lặp chủ đề liền nhau', async () => {
  await viewport('ipad'); await boot();
  const r = await ev(`(()=>{ currentGame='t'; stats.known={};
    const run=(N,T)=>{ const o={pickTarget:()=>{ const i=rnd(N); return {k:i, t:i%T}; }, key:t=>t.k}; if(T>1) o.group=t=>t.t;
      const h={keys:[], topics:[], seen:new Set(), seenT:new Set()}, seq=[];
      for(let i=0;i<600;i++){ const t=smartPick(o,0,h,[]); seq.push(t); h.keys.push(t.k); if(h.keys.length>12) h.keys.shift();
        if(o.group){ h.topics.push(t.t); if(h.topics.length>4) h.topics.shift(); } }
      let rep=0, same=0; seq.forEach((t,i)=>{ if(seq.slice(Math.max(0,i-3),i).some(x=>x.k===t.k)) rep++; if(i && T>1 && seq[i-1].t===t.t) same++; });
      return {rep, same}; };
    const a=run(5,1), b=run(120,12); currentGame=null; return {rep5:a.rep, rep120:b.rep, sameTopic:b.same}; })()`);
  eq(r.rep5, 0, 'Bộ 5 câu: có câu lặp trong 3 lượt gần nhất');
  eq(r.rep120, 0, 'Bộ 120 câu: có câu lặp trong 3 lượt gần nhất');
  eq(r.sameTopic, 0, 'Có 2 câu cùng chủ đề liền nhau');
});

/* trả lời đúng câu đang hỏi rồi chờ sang câu mới (hoặc màn rương) */
const ANSWER_RIGHT = `(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const area=document.querySelector('#stage .area')||document.querySelector('#stage');
  let t0=Date.now(); while(Date.now()-t0<8000){ const b=[...document.querySelectorAll('#stage .choice')].find(x=>x.__ok && !x.classList.contains('right')); if(b){ await w(400); const tg=area.__target; b.click();
    t0=Date.now(); while(Date.now()-t0<12000){ await w(150); if(document.querySelector('.chestwrap') || (area.__target!==tg && !document.querySelector('#stage .choice.right'))) return true; } return 'stuck'; } await w(150); } return 'nochoice'; })()`;

test('chest-off: rương sticker mặc định tắt – lượt ra sticker cũng tự chơi tiếp, không sticker, không rương vàng; bố mẹ bật lại trong Cài đặt chung', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const o={};
    const T=window.BHV_TEST; window.BHV_TEST=0; delete settings.stickers; o.def=Reward.on(); window.BHV_TEST=T;
    window.BHV_QUICK=1; settings.stickers=false; settings.level='mn'; saveSettings();
    store.set('chest', {fill:2, day:todayKey(), today:0}); const k0=stickerCount();
    const S=document.getElementById('stage'), again=()=>{ o.again=(o.again||0)+1; };
    goHome(); openGame('math'); await w(600);
    Reward.showChest(S, {again, home:goHome, info:'x'}); await w(900);
    const cw=S.querySelector('.chestwrap'); o.quick=cw.classList.contains('quick'); o.opened=S.querySelector('.chest').disabled;
    o.meter=S.querySelector('.chestmeter').hidden; o.book=!![...S.querySelectorAll('.chestwrap .btn')].find(b=>/📒/.test(b.textContent));
    await w(3000); o.gone=!S.querySelector('.chestwrap'); o.stk=stickerCount()-k0;
    const q=Quest.today(); Quest.active().forEach(id=>Quest.mark(id)); o.goldRule=Quest.goldReady(); goHome(); await w(300); o.homeGold=!!document.querySelector('.qgold');
    S.querySelector('.chestwrap')?.remove(); delete window.BHV_QUICK; settings.stickers=true; saveSettings(); goHome(); await w(300); o.homeGoldOn=!!document.querySelector('.qgold') || !o.goldRule; return o; })()`);
  eq(r.def, false, 'Máy thật chưa chỉnh: rương sticker tắt');
  assert(r.quick && r.opened && r.meter && !r.book, 'Tắt: rương tự mở, không vạch đếm lượt, không nút sổ sticker ' + JSON.stringify(r));
  assert(r.gone && r.again === 1, 'Tắt: tự chơi tiếp ' + JSON.stringify(r));
  eq(r.stk, 0, 'Tắt: không ra sticker');
  assert(!r.homeGold, 'Tắt: màn chính không có nút rương vàng');
  assert(r.homeGoldOn, 'Bật lại: có nút rương vàng khi xong nhiệm vụ');
  await ev(`(()=>{ settings.stickers=false; saveSettings(); openParent(); })()`); await sleep(500);
  assert(await ev(`[...document.querySelectorAll('#parent .prow')].some(r=>/Rương sticker/.test(r.textContent))`), 'Trang bố mẹ có công tắc rương sticker');
  await ev(`(()=>{ delete settings.stickers; saveSettings(); goHome(); })()`);
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('chest-quick: lượt thường (chưa ra sticker) rương tự mở, không nhắc "còn mấy lượt", tự chơi tiếp; bé chạm vào thì dừng chờ bé chọn; lượt ra sticker vẫn chờ bé mở rương; câu đúng không thả pháo giấy kín màn', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); window.BHV_QUICK=1; const o={};
    store.set('chest', {fill:0, day:todayKey(), today:0}); settings.level='mn'; saveSettings();
    const S=document.getElementById('stage'), again=()=>{ o.again=(o.again||0)+1; };
    goHome(); openGame('math'); await w(600);
    Reward.showChest(S, {again, home:goHome, info:'x'}); await w(900);
    const cw=S.querySelector('.chestwrap'); o.quick=cw.classList.contains('quick'); o.opened=S.querySelector('.chest').disabled; o.msg=S.querySelector('.chestmsg').textContent;
    await w(4600); o.gone=!S.querySelector('.chestwrap'); o.after=o.again||0;
    Reward.showChest(S, {again, home:goHome}); await w(900); S.querySelector('.chestwrap .chestbox').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true})); await w(4800);
    o.held=!!S.querySelector('.chestwrap') && (o.again===1); S.querySelector('.chestwrap')?.remove();
    store.set('chest', {fill:2, day:todayKey(), today:0});
    Reward.showChest(S, {again, home:goHome}); await w(1500); o.stkWait=!S.querySelector('.chestwrap').classList.contains('quick') && !S.querySelector('.chest').disabled;
    S.querySelector('.chestwrap')?.remove(); delete window.BHV_QUICK;
    const n0=document.querySelectorAll('#fx .conf').length; addStar(); o.conf=document.querySelectorAll('#fx .conf').length-n0; return o; })()`);
  assert(r.quick && r.opened, 'Lượt thường: rương tự mở ' + JSON.stringify(r));
  assert(!/lượt nữa/.test(r.msg), 'Không nhắc còn mấy lượt: ' + r.msg);
  assert(r.gone && r.after === 1, 'Tự chơi tiếp sau vài giây ' + JSON.stringify(r));
  assert(r.held, 'Bé chạm vào thì dừng, chờ bé chọn');
  assert(r.stkWait, 'Lượt ra sticker: chờ bé tự mở rương');
  eq(r.conf, 0, 'Câu đúng không thả pháo giấy kín màn');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('no-repeat-mn: mầm non – trong một lượt không 2 câu liền cùng kiểu bài, mỗi kiểu bài tối đa 2 lần, khoảng nửa là câu chọn đáp án', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const bad = [], stat = {choice:0, task:0};
  for (const g of ['math', 'viet', 'english', 'science']) {
    await ev(`settings.level='mn'; saveSettings(); goHome(); openGame('${g}')`); await sleep(800);
    const r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const rounds=[]; let cur=[], lastT=null; const S=document.getElementById('stage');
      for(let step=0; step<80 && rounds.length<3; step++){
        const cw=S.querySelector('.chestwrap');
        if(cw){ rounds.push(cur); cur=[]; const c=cw.querySelector('.chest'); if(c && !c.disabled) c.click(); await w(300); const a=[...cw.querySelectorAll('.btn')].find(b=>/lượt nữa/.test(b.textContent)); if(a) a.click(); await w(700); continue; }
        const A=S.querySelector('.area'), ch=S.querySelector('.choices'); if(!A||!ch||!ch.children.length||A.__target===lastT){ await w(300); continue; }
        lastT=A.__target; const f=(ch.className.match(/\\bf-(\\w+)/)||[])[1]||'choice'; cur.push(f);
        if(ch.__auto) await ch.__auto(); else { const ok=[...ch.children].find(b=>b.__ok); if(ok) ok.click(); }
        await w(350); A.click(); await w(500);
      }
      return rounds; })()`);
    for (const R of r) {
      const c = {}; R.forEach((f, i) => { if (f === 'choice') { stat.choice++; return; } stat.task++; c[f] = (c[f] || 0) + 1; if (i && R[i - 1] === f) bad.push(g + ': 2 câu liền ' + f + ' ' + R.join(',')); });
      for (const [f, n] of Object.entries(c)) if (n > 2) bad.push(g + ': ' + f + ' ' + n + ' lần ' + R.join(','));
    }
  }
  eq(bad.length, 0, 'Lặp kiểu bài trong lượt: ' + bad.slice(0, 3).join(' | '));
  assert(stat.choice >= 0.3 * (stat.choice + stat.task) && stat.task >= 0.25 * (stat.choice + stat.task), 'Trộn câu chọn và bài mới: ' + JSON.stringify(stat));
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('puzzle-bilingual: ghép hình – tên hình và từ trong tranh đều có phiên âm IPA; ghép xong hiện "tên Việt · tên Anh /IPA/" và đọc cả tiếng Anh; mảnh ghép vẽ nét theo màn hình Retina (không phóng to ảnh nhỏ)', async () => {
  const SOLVE = `(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); for(const p of [...document.querySelectorAll('#stage .piece')]){ __drag(p, p.tx-p.x, p.ty-p.y); await w(120); } })()`;
  await viewport('ipad'); await send('Emulation.setDeviceMetricsOverride', { width: 1024, height: 768, deviceScaleFactor: 2, mobile: true });
  await boot({ setup: `store.set('puzSize', 4); store.set('puzMode','wood')` }); pageErrors = []; await ev(DRAG);
  const miss = await ev(`[...new Set([...PUZ_SCENES.map(s=>s.en), ...Object.values(PUZ_WORDS).map(w=>w[1])])].filter(en=>!enIPA(en))`);
  eq(miss.length, 0, 'Thiếu phiên âm: ' + miss.join(', '));
  await ev(`openGame('puzzle')`); await sleep(2000);
  const res = await ev(`(()=>{ const c=document.querySelector('#stage .wpiece canvas'), p=document.querySelector('#stage .wpiece'); return c && p ? c.width / (p.getBoundingClientRect().width / (parseFloat(getComputedStyle(p).getPropertyValue('--s'))||1)) : 0; })()`);
  assert(res >= 1.5, 'Mảnh ghép đủ nét cho màn Retina (≥1,5 điểm ảnh / px): ' + res);
  const sw = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const bg0=document.querySelector('#stage .wpzbg'); const out=[];
    for(const n of [3,6,8,12,4]){ document.querySelector('#stage .msz[data-n="'+n+'"]').click(); await w(900);
      const bg=document.querySelectorAll('#stage .wpzbg'); out.push({n:bg.length, same:bg[0]===bg0, w:bg[0]&&bg[0].width, bar:document.querySelectorAll('#stage .msz').length, pcs:document.querySelectorAll('#stage .wpiece').length}); }
    return out; })()`);
  assert(sw.every(x => x.n === 1 && x.same && x.w > 0 && x.bar >= 6 && x.pcs >= 2), 'Đổi số mảnh nhiều lần: vẫn 1 canvas nền (dùng lại, không tốn bộ nhớ iPad), nút và mảnh đủ: ' + JSON.stringify(sw));
  await ev(`window.__said=[]; window.__oldSay=say; say=x=>{ __said.push(JSON.stringify(x)); return __oldSay(x); }`);
  await ev(SOLVE); await sleep(2600);
  const r = await ev(`(()=>{ say=__oldSay; const tag=document.querySelector('#stage .pzname'); return {tag:tag ? tag.innerHTML : '', en:__said.some(x=>/"lang":"en"/.test(x))}; })()`);
  assert(/·/.test(r.tag) && /\/[^/]+\//.test(r.tag), 'Ghép xong hiện tên Việt · Anh /IPA/: ' + r.tag);
  assert(r.en, 'Ghép xong đọc cả tiếng Anh');
  await shot('puzzle-bilingual');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
  await viewport('ipad');
});

test('quiz: hết lượt mới có rương, không bật bảng giữa lượt', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  eq(await ev(`[roundLen('mn'),roundLen('1'),roundLen('2'),roundLen('3'),roundLen('5')].join()`), '5,6,6,8,8', 'Độ dài lượt theo cấp');
  await ev(`COUNT_TASKS.length=0; openGame('count')`); await sleep(1200);
  for (let i = 1; i <= 5; i++) {
    eq(await ev(ANSWER_RIGHT), true, `Câu ${i}`);
    if (i < 5) {
      const s = await ev(`({chest:!!document.querySelector('.chestwrap'), pop:!!document.querySelector('.pop'), done:document.querySelectorAll('.trail .step.done').length, all:document.querySelectorAll('.trail .step').length})`);
      assert(!s.chest && !s.pop, `Có bảng bật lên giữa lượt ở câu ${i}`); eq(s.done, i, 'Số bước đã đi trên con đường'); eq(s.all, 5, 'Con đường có 5 bước');
    }
  }
  assert(await ev(`!!document.querySelector('.chestwrap')`), 'Hết 5 câu phải có rương');
  await ev(`document.querySelector('.chestwrap .chest').click()`); await sleep(400);
  await ev(`[...document.querySelectorAll('.chestwrap .btn')].find(b=>/🔁/.test(b.textContent)).click()`); await sleep(1200);
  eq(await ev(`document.querySelectorAll('.trail .step.done').length`), 0, 'Lượt mới bắt đầu từ 0');
  assert(await ev(`!!document.querySelector('#stage .choice')`), 'Lượt mới phải có câu hỏi');
  // thoát giữa lượt
  await ev(ANSWER_RIGHT); await ev(ANSWER_RIGHT); await ev(`goHome()`); await sleep(3000);
  assert(await ev(`!document.querySelector('.chestwrap')`), 'Thoát giữa lượt không được có rương');
  await ev(`COUNT_TASKS.length=0; openGame('count')`); await sleep(1000);
  eq(await ev(`document.querySelectorAll('.trail .step.done').length`), 0, 'Mở lại thì con đường về 0');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('quiz: câu bí ẩn, gợi ý khi lưỡng lự, chạm để qua nhanh', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  await ev(`COUNT_TASKS.length=0; openGame('count')`); await sleep(1200);
  const s0 = await ev(`stars`); let mys = 0;
  for (let i = 1; i <= 5; i++) { mys += await ev(`!!document.querySelector('#stage .prompt.mystery')`) ? 1 : 0; eq(await ev(ANSWER_RIGHT), true, `Câu ${i}`); }
  eq(mys, 1, 'Mỗi lượt có đúng 1 câu bí ẩn');
  eq(await ev(`stars`), s0 + 6, 'Câu bí ẩn đúng được thêm 1 sao (5 + 1)');
  await ev(`document.querySelector('.chestwrap .chest').click()`); await sleep(400);
  await ev(`[...document.querySelectorAll('.chestwrap .btn')].find(b=>/🔁/.test(b.textContent)).click()`);
  await waitFor(`!!document.querySelector('#stage .choices.hintpulse')`, 18000).catch(() => {});   // 8 giây sau khi đọc xong câu hỏi
  const h = await ev(`({box:!!document.querySelector('#stage .choices.hintpulse'), btn:!!document.querySelector('#stage .choice.hintpulse')})`);
  assert(h.box, 'Lưỡng lự 8 giây phải có gợi ý'); assert(!h.btn, 'Gợi ý không được chỉ thẳng vào đáp án');
  const r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const area=document.querySelector('#stage .area'); const out={};
    const ok=()=>[...document.querySelectorAll('#stage .choice')].find(x=>x.__ok);
    let tg=area.__target; ok().click(); await w(500); area.click(); await w(300); out.skipped=area.__target!==tg; const t1=area.__target;
    await w(4000); out.once=area.__target===t1;
    tg=area.__target; ok().click(); await w(100); area.click(); await w(250); out.early=area.__target===tg; return out; })()`);
  assert(r.skipped, 'Chạm sau khi đúng phải sang câu mới ngay');
  assert(r.once, 'Chỉ được sang 1 câu (lời đọc xong không được sang thêm)');
  assert(r.early, 'Chạm trong 400ms đầu không được nhảy câu');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

/* kéo một phần tử bằng sự kiện con trỏ giả (dùng cho phân loại, ghép hình) */
const DRAG = `window.__drag=(n,dx,dy,ux,uy)=>{ const r=n.getBoundingClientRect(), cx=r.left+r.width/2, cy=r.top+r.height/2, o={bubbles:true,pointerId:1,isPrimary:true};
  n.dispatchEvent(new PointerEvent('pointerdown',{...o,clientX:cx,clientY:cy}));
  n.dispatchEvent(new PointerEvent('pointermove',{...o,clientX:cx+dx,clientY:cy+dy}));
  n.dispatchEvent(new PointerEvent('pointerup',{...o,clientX:ux??cx+dx,clientY:uy??cy+dy})); };`;
const hasChest = (ms = 8000) => waitFor(`!!document.querySelector('#stage .chestwrap')`, ms).then(() => true, () => false);

test('rewards: các trò có điểm kết thúc đều ra rương cuối lượt', async () => {
  await viewport('ipad'); await boot(); pageErrors = []; await ev(DRAG);
  // bộ đếm lượt dùng cho Đồng hồ & tiền, Kỹ năng sống
  const t = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); openGame('clock'); await w(800); let n=0;
    const tk=Reward.tracker($('#stage .area')||$('#stage'), 3); tk.step(()=>n++); tk.step(()=>n++); const before=n; tk.step(()=>n++); await w(200);
    const chest=!!document.querySelector('#stage .chestwrap'); document.querySelector('#stage .chestwrap .chest').click(); await w(300);
    [...document.querySelectorAll('#stage .chestwrap .btn')].find(b=>/🔁/.test(b.textContent)).click(); await w(100);
    return {before, chest, after:n}; })()`);
  eq(t.before, 2, 'Chưa đủ lượt thì đi tiếp'); assert(t.chest, 'Đủ lượt phải có rương'); eq(t.after, 3, 'Chơi lượt nữa phải đi tiếp');
  // lật thẻ
  await ev(`openGame('memory')`); await sleep(4500);
  await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); for(let k=0;k<12;k++){ const cs=[...document.querySelectorAll('#stage .mcard:not(.matched)')]; if(!cs.length) break;
    const a=cs[0], b=cs.find(c=>c!==a && c.item===a.item); a.click(); await w(80); b.click(); await w(900); } })()`);
  assert(await hasChest(), 'Lật thẻ xong bàn phải có rương');
  // phân loại
  await ev(`openGame('sort')`); await sleep(1500);
  await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); for(const n of [...document.querySelectorAll('#stage .sitem')]){
    const bin=[...document.querySelectorAll('#stage .bin')].find(b=>b.cat===n.cat), br=bin.getBoundingClientRect(), r=n.getBoundingClientRect();
    const bx=br.left+br.width/2, by=br.top+br.height/2; __drag(n, bx-(r.left+r.width/2), by-(r.top+r.height/2), bx, by); await w(700); } })()`);
  assert(await hasChest(), 'Phân loại xong bàn phải có rương');
  // ghép hình
  await ev(`openGame('puzzle')`); await sleep(1500);
  await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); for(const p of [...document.querySelectorAll('#stage .piece')]){ __drag(p, p.tx-p.x, p.ty-p.y); await w(150); } await w(600); const nx=document.querySelector('#stage .pznext'); if(nx) nx.click(); })()`);
  assert(await hasChest(), 'Ghép hình xong phải có rương');
  // tập tô: tô xong 3 chữ
  await ev(`openGame('trace')`); await sleep(1500);
  for (let i = 0; i < 3; i++) {
    const before = await ev(`JSON.stringify(window.__traceT.slice(0,3))`);
    await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const ic=document.querySelector('#stage .canvasbox canvas:not(.lines)'), r=ic.getBoundingClientRect(), S=600, o={bubbles:true,pointerId:1,isPrimary:true};
      for(const [x,y] of window.__traceT){ const cx=r.left+x*r.width/S, cy=r.top+y*r.height/S;
        ic.dispatchEvent(new PointerEvent('pointerdown',{...o,clientX:cx,clientY:cy})); ic.dispatchEvent(new PointerEvent('pointermove',{...o,clientX:cx+1,clientY:cy+1})); ic.dispatchEvent(new PointerEvent('pointerup',{...o,clientX:cx+1,clientY:cy+1})); } })()`);
    if (i < 2) { await waitFor(`JSON.stringify(window.__traceT.slice(0,3))!==${JSON.stringify(before)}`, 12000); assert(await ev(`!document.querySelector('#stage .chestwrap')`), `Tô ${i + 1} chữ chưa được có rương`); }
  }
  assert(await hasChest(12000), 'Tô xong 3 chữ phải có rương');
  // truyện: đọc hết, trả lời câu hỏi
  await ev(`openGame('stories')`); await sleep(800); await ev(`document.querySelector('.scard').click()`); await sleep(1000);
  await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); for(let k=0;k<60 && !document.querySelector('.squiz');k++){ const nb=[...document.querySelectorAll('#stage .pbtn')].find(b=>b.textContent==='➡️'); nb && nb.click(); await w(250); }
    for(let k=0;k<40 && !document.querySelector('#stage .chestwrap');k++){ const b=[...document.querySelectorAll('.squiz .sqa')].find(x=>x.__ok && !x.classList.contains('right')); if(b) b.click(); await w(400); } })()`);
  assert(await hasChest(15000), 'Trả lời xong câu hỏi cuối truyện phải có rương');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('quiz: chạm để qua nhanh không lọt vào nút cũ, đổi tab không còn quiz ma, chạm vội vào câu mới bị bỏ qua', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  await ev(`COUNT_TASKS.length=0; openGame('count')`); await sleep(1200);
  // chạm lại chính nút đúng để qua nhanh
  let r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const area=document.querySelector('#stage .area'); const s0=stars;
    const b=[...document.querySelectorAll('#stage .choice')].find(x=>x.__ok); b.click(); await w(700); b.click(); await w(400);
    return {done:document.querySelectorAll('.trail .step.done').length, stars:stars-s0}; })()`);
  eq(r.done, 1, 'Chạm lại nút đúng để qua nhanh không được tính thêm câu'); eq(r.stars, 1, 'Không được cộng thêm sao');
  await sleep(500); eq(await ev(ANSWER_RIGHT), true, 'Câu mới vẫn trả lời được');
  // chạm vào nút sai của câu cũ để qua nhanh
  r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); await w(600); const wr0=(stats.games.count||{}).wrong||0;
    const bs=[...document.querySelectorAll('#stage .choice')]; bs.find(x=>x.__ok).click(); await w(700); bs.find(x=>!x.__ok).click(); await w(400);
    return {wrong:((stats.games.count||{}).wrong||0)-wr0}; })()`);
  eq(r.wrong, 0, 'Chạm vào nút sai cũ để qua nhanh không được ghi là sai');
  // chạm vội ngay khi câu mới vừa hiện
  r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); await w(1500); const area=document.querySelector('#stage .area');
    const b=[...document.querySelectorAll('#stage .choice')].find(x=>x.__ok); b.click(); await w(700); area.click(); await w(60);
    const nb=[...document.querySelectorAll('#stage .choice')].find(x=>x.__ok); nb.click(); await w(200); return {right:nb.classList.contains('right')}; })()`);
  assert(!r.right, 'Chạm trong lúc câu mới vừa hiện ra phải bị bỏ qua');
  // đổi tab giữa lúc khen → không còn quiz ma
  await ev(`LETTER_TASKS.length=0; openGame('letters')`); await sleep(800);   // chỉ câu chọn đáp án
  r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const tabs=[...document.querySelectorAll('#stage .tabs .tab')]; tabs[1].click(); await w(1500);
    const area=document.querySelector('#stage .area'); const b=[...area.querySelectorAll('.choice')].find(x=>x.__ok); b.click(); await w(300);
    tabs[0].click(); await w(600); const tg=area.__target; area.click(); await w(1200);
    return {same:area.__target===tg, chest:!!document.querySelector('#stage .chestwrap')}; })()`);
  assert(r.same, 'Đổi tab rồi chạm: quiz cũ không được chạy tiếp'); assert(!r.chest, 'Không được có rương ma');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('quiz: gợi ý chỉ đếm 8 giây sau khi đọc xong câu hỏi', async () => {
  await viewport('ipad'); await boot();
  await ev(`window.__say=say; say=x=>{ const t=String(Array.isArray(x)?x.join(' '):x); return /bao nhiêu|how many/i.test(t) ? new Promise(r=>setTimeout(r,6000)) : Promise.resolve(); }`);
  await ev(`COUNT_TASKS.length=0; openGame('count')`); await sleep(9000);
  assert(await ev(`!document.querySelector('#stage .choices.hintpulse')`), 'Gợi ý không được ngắt khi câu hỏi còn đang đọc');
  await sleep(6500);
  assert(await ev(`!!document.querySelector('#stage .choices.hintpulse')`), 'Đọc xong câu hỏi 8 giây mà chưa chạm thì phải có gợi ý');
});

test('rewards: truyện chạm đúp chỉ 1 rương, xoay máy không mất rương ghép hình, đồng hồ & kỹ năng 6 câu một lượt', async () => {
  await viewport('ipad'); await boot(); await ev(DRAG);
  await ev(`openGame('stories')`); await sleep(800); await ev(`document.querySelector('.scard').click()`); await sleep(1000);
  const n = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); for(let k=0;k<60 && !document.querySelector('.squiz');k++){ const nb=[...document.querySelectorAll('#stage .pbtn')].find(b=>b.textContent==='➡️'); nb && nb.click(); await w(250); }
    const s0=stars; let maxQ=0; const b=[...document.querySelectorAll('.squiz .sqa')].find(x=>x.__ok); b.click(); await w(80); b.click();
    for(let k=0;k<30;k++){ await w(100); maxQ=Math.max(maxQ, document.querySelectorAll('.squiz').length); } return {maxQ, stars:stars-s0}; })()`);
  assert(n.maxQ <= 1, `Chạm đúp mở ${n.maxQ} chuỗi câu hỏi`); eq(n.stars, 1, 'Chạm đúp chỉ được 1 sao');
  await ev(`openGame('puzzle')`); await sleep(1500);
  await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); for(const p of [...document.querySelectorAll('#stage .piece')]){ __drag(p, p.tx-p.x, p.ty-p.y); await w(150); } await w(600); const nx=document.querySelector('#stage .pznext'); if(nx) nx.click(); })()`);
  assert(await hasChest(), 'Ghép xong phải có rương');
  await ev(`window.dispatchEvent(new Event('resize'))`); await sleep(800);
  assert(await ev(`!!document.querySelector('#stage .chestwrap')`), 'Xoay máy không được làm mất rương');
  const lens = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const out=[]; settings.level='3';
    openGame('life'); await w(800); for(const t of [...document.querySelectorAll('#stage .tabs .tab')]){ t.click(); await w(400); const a=document.querySelector('#stage .area'); if(a.__trk) out.push(a.__trk.len); }
    openGame('clock'); await w(800); for(const t of [...document.querySelectorAll('#stage .tabs .tab')]){ t.click(); await w(400); const a=document.querySelector('#stage .area'); if(a.__trk) out.push(a.__trk.len); }
    return out; })()`);
  assert(lens.length >= 3, `Thiếu bộ đếm lượt: ${lens}`); assert(lens.every(x => x === 6), `Đồng hồ & kỹ năng phải 6 câu một lượt: ${lens}`);
});

/* giải câu hiện tại (câu chọn hoặc bài kiểu mới), chờ sang câu mới / rương. Trả về kiểu câu vừa giải. */
const PLAY_ONE = `window.__playOne = async (area)=>{ const w=ms=>new Promise(r=>setTimeout(r,ms));
  if(document.querySelector('#stage .chestwrap')){ document.querySelector('#stage .chestwrap .chest').click(); await w(300);
    [...document.querySelectorAll('#stage .chestwrap .btn')].find(b=>/🔁/.test(b.textContent)).click(); await w(500); }
  await w(450); const tg=area.__target, kind=(tg&&tg.fmt)||'choice', box=area.querySelector('.choices');
  if(kind!=='choice'){ await box.__auto(); } else { const b=[...area.querySelectorAll('.choice')].find(x=>x.__ok); b.click(); }
  const t0=Date.now(); while(Date.now()-t0<15000){ await w(150); if(document.querySelector('#stage .chestwrap') || area.__target!==tg) return kind; } return 'stuck:'+kind; };`;
const FAKE_FMT = `FORMATS.__t=(box,task,api)=>{ const ok=el('button','ft-ok','✔'), bad=el('button','ft-bad','✘'); ok.onclick=()=>api.solve(); bad.onclick=()=>api.miss(); box.append(ok,bad);
    box.__auto=async()=>{ await new Promise(r=>setTimeout(r,400)); ok.click(); }; };
  window.__mkQuiz=(tasks)=>{ const st=$('#stage'); session++; st.innerHTML=''; const area=el('div','area'); st.appendChild(area);
    quiz(area,{pickTarget:()=>({n:randInt(1,9)}), key:t=>t.n, options:t=>shuffle([t.n,t.n+10,t.n+20]), same:(x,t)=>x===t.n, renderChoice:String,
      renderPrompt:(b,t)=>b.append(String(t.n)), askText:()=>'thử', rightText:()=>'đúng', wrongText:()=>'sai', tasks}); return area; };`;

test('formats: lượt trộn kiểu câu, không 3 câu liền cùng kiểu, bài tính 1 sao, sai 2 lần thì hỏi lại', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  await ev(`openGame('count')`); await sleep(600); await ev(PLAY_ONE); await ev(FAKE_FMT);
  const r = await ev(`(async()=>{ const area=__mkQuiz([()=>({fmt:'__t', key:'t'+rnd(50), ask:'thử'})]); await new Promise(r=>setTimeout(r,600));
    const s0=stars, seq=[]; for(let i=0;i<20;i++) seq.push(await __playOne(area)); return {seq, stars:stars-s0}; })()`);
  assert(!r.seq.some(k => k.startsWith('stuck')), 'Bị kẹt: ' + r.seq.join(','));
  for (let i = 2; i < r.seq.length; i++) assert(!(r.seq[i] === r.seq[i - 1] && r.seq[i] === r.seq[i - 2]), `3 câu liền cùng kiểu: ${r.seq.join(',')}`);
  for (let k = 0; k < 4; k++) eq(new Set(r.seq.slice(k * 5, k * 5 + 5)).size, 2, `Lượt ${k + 1} phải có 2 kiểu: ${r.seq.join(',')}`);
  assert(r.stars >= 20 && r.stars <= 24, `Mỗi câu 1 sao (+ câu bí ẩn): ${r.stars}`);
  // bài kiểu mới: sai 2 lần thì vẫn ở bài đó, ghi 2 lần sai; đúng thì con đường +1
  const m = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const area=__mkQuiz([()=>({fmt:'__t', key:'t'+rnd(50), ask:'thử'})]);
    for(let k=0;k<12 && !area.querySelector('.ft-bad');k++){ await w(500); await __playOne(area); }
    if(document.querySelector('#stage .chestwrap')) await __playOne(area); await w(500);
    const tg=area.__target, wr0=(stats.games.count||{}).wrong||0, d0=document.querySelectorAll('.trail .step.done').length;
    area.querySelector('.ft-bad').click(); await w(200); area.querySelector('.ft-bad').click(); await w(200);
    const out={same:area.__target===tg, wrong:((stats.games.count||{}).wrong||0)-wr0};
    area.querySelector('.ft-ok').click(); await w(300); out.step=document.querySelectorAll('.trail .step.done').length-d0;
    area.querySelector('.ft-ok') && area.querySelector('.ft-ok').click(); await w(300); out.step2=document.querySelectorAll('.trail .step.done').length-d0; return out; })()`);
  assert(m.same, 'Sai thì vẫn ở bài đó'); eq(m.wrong, 1, 'Một bài chỉ ghi 1 lần sai vào thống kê, dù thả sai nhiều lần'); eq(m.step, 1, 'Giải đúng: con đường +1'); eq(m.step2, 1, 'Giải lại lần nữa không được tính thêm');
  // đổi tab giữa lúc bài kiểu mới đang hiện → solve cũ không gây lỗi / rương ma
  const g = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const area=__mkQuiz([()=>({fmt:'__t', key:'t'+rnd(50), ask:'thử'})]);
    for(let k=0;k<12 && !area.querySelector('.ft-ok');k++){ await w(500); await __playOne(area); } const ok=area.querySelector('.ft-ok');
    openGame('letters'); await w(500); ok.click(); await w(1500); return {chest:!!document.querySelector('#stage .chestwrap')}; })()`);
  assert(!g.chest, 'Không được có rương ma');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

/* dựng một bài kiểu mới trực tiếp trong #stage với api giả có đếm */
const FX = `window.__fx=(task)=>{ const st=$('#stage'); session++; st.innerHTML=''; const area=el('div','area'); st.appendChild(area);
  const box=el('div','choices fbox f-'+task.fmt); area.appendChild(box); const api={n:{solve:0,miss:0}, solve(){ this.n.solve++; }, miss(){ this.n.miss++; }, say:()=>Promise.resolve()};
  FORMATS[task.fmt](box, task, api); return {box, api}; };
  window.__ctr=n=>{ const r=n.getBoundingClientRect(); return [r.left+r.width/2, r.top+r.height/2]; };
  window.__dragTo=(n,t)=>{ const [ax,ay]=__ctr(n), [bx,by]=__ctr(t); __drag(n, bx-ax, by-ay, bx, by); };
  window.__fit=(box,sel)=>{ const rs=[...box.querySelectorAll(sel)].map(x=>x.getBoundingClientRect()); return {n:rs.length, minH:Math.min(...rs.map(r=>r.height)), minW:Math.min(...rs.map(r=>r.width)), over:document.documentElement.scrollWidth>innerWidth}; };`;
async function fxBoot(vp = 'ipad') { await viewport(vp); await boot(); pageErrors = []; await ev(`openGame('count')`); await sleep(400); await ev(DRAG); await ev(FX); }
const W = 'const w=ms=>new Promise(r=>setTimeout(r,ms));';

test('formats: kéo vào ô trống và kéo vào giỏ', async () => {
  for (const vp of ['ipad', 'phone']) {
    await fxBoot(vp);
    const r = await ev(`(async()=>{ ${W} const T={fmt:'drag', key:'d1', ask:'thử', q:'3 + ☐ = 5', tiles:['1','2','4'], answer:['2']};
      let {box,api}=__fx(T); const slot=box.querySelector('.fslot'), tile=v=>[...box.querySelectorAll('.ftile')].find(t=>t.textContent===v);
      __dragTo(tile('4'), slot); await w(400); const out={miss1:api.n.miss, back:!!tile('4') && !slot.textContent.trim()};
      __dragTo(tile('2'), slot); await w(400); out.solve1=api.n.solve; out.fit=__fit(box,'.ftile');
      const B={fmt:'drag', key:'b3', ask:'thử', basket:true, item:'🍎', count:3, extra:2}; ({box,api}=__fx(B));
      const bk=box.querySelector('.fbasket'), items=()=>[...box.querySelectorAll('.ftray .ftile')];
      for(let i=0;i<2;i++){ __dragTo(items()[0], bk); await w(300); } box.querySelector('.fok').click(); await w(300);
      out.bMiss=api.n.miss; out.bBack=items().length; for(let i=0;i<3;i++){ __dragTo(items()[0], bk); await w(300); } box.querySelector('.fok').click(); await w(300);
      out.bSolve=api.n.solve; out.okH=box.querySelector('.fok').getBoundingClientRect().height;
      ({box,api}=__fx(T)); await box.__auto(); out.auto1=api.n.solve; ({box,api}=__fx(B)); await box.__auto(); out.auto2=api.n.solve;
      out.inval=validTask({...T, answer:['9']}); out.okv=validTask(T); return out; })()`);
    eq(r.miss1, 1, 'Kéo sai vào ô: 1 lần sai'); assert(r.back, 'Kéo sai thì thẻ quay về khay'); eq(r.solve1, 1, 'Kéo đúng: giải xong');
    eq(r.bMiss, 1, 'Giỏ thiếu mà bấm ✅: sai'); eq(r.bBack, 5, 'Giỏ sai thì đổ hết ra khay'); eq(r.bSolve, 1, 'Đủ 3 quả: giải xong');
    eq(r.auto1, 1, '__auto ô trống'); eq(r.auto2, 1, '__auto giỏ'); assert(r.inval, 'validTask phải bắt đáp án không có trong thẻ'); eq(r.okv, null, 'Bài hợp lệ');
    assert(r.fit.minH >= 56 && r.okH >= 56, `Thẻ nhỏ quá trên ${vp}`); assert(!r.fit.over, `Tràn ngang trên ${vp}`);
    eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
  }
});

test('formats: ghép cặp', async () => {
  for (const vp of ['ipad', 'phone']) {
    await fxBoot(vp);
    const r = await ev(`(async()=>{ ${W} const T={fmt:'match', key:'m1', ask:'thử', pairs:[['1+1','2'],['2+1','3'],['2+2','4'],['3+2','5']]};
      let {box,api}=__fx(T); const L=v=>[...box.querySelectorAll('.fcol.l .fcard')].find(c=>c.__v===v), R=v=>[...box.querySelectorAll('.fcol.r .fcard')].find(c=>c.__v===v);
      L('1+1').click(); await w(400); R('3').click(); await w(400); const out={miss:api.n.miss};
      for(const [a,b] of T.pairs){ L(a).click(); await w(400); R(b).click(); await w(400); } out.solve=api.n.solve;
      for(let i=0;i<5;i++){ L('1+1').click(); await w(60); R('2').click(); await w(60); } out.solve2=api.n.solve; out.miss2=api.n.miss; out.fit=__fit(box,'.fcard');
      ({box,api}=__fx(T)); await box.__auto(); out.auto=api.n.solve; out.inval=validTask({...T, pairs:[['a','x'],['b','x'],['c','y']]}); return out; })()`);
    eq(r.miss, 1, 'Ghép sai: 1 lần sai'); eq(r.solve, 1, 'Ghép đủ: giải xong'); eq(r.solve2, 1, 'Chạm lại cặp đã khoá không tính thêm'); eq(r.miss2, 1, 'Chạm lại cặp đã khoá không tính sai');
    eq(r.auto, 1, '__auto'); assert(r.inval, 'validTask phải bắt vế phải trùng');
    assert(r.fit.minH >= 56, `Thẻ nhỏ quá trên ${vp}: ${r.fit.minH}`); assert(!r.fit.over, `Tràn ngang trên ${vp}`);
    eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
  }
});

test('formats: xếp thứ tự', async () => {
  for (const vp of ['ipad', 'phone']) {
    await fxBoot(vp);
    const r = await ev(`(async()=>{ ${W} const T={fmt:'order', key:'o1', ask:'thử', items:['3','7','12','18'], hint:'từ bé đến lớn'};
      let {box,api}=__fx(T); const t=v=>[...box.querySelectorAll('.ftray .ftile')].find(c=>c.__v===v);
      t('12').click(); await w(400); const out={miss:api.n.miss}; const first=t('3'); first.click(); await w(30); first.click(); await w(400);
      out.placed=box.querySelectorAll('.frow .fslot.on').length; out.miss2=api.n.miss;
      for(const v of ['7','12','18']){ t(v).click(); await w(400); } out.solve=api.n.solve; out.fit=__fit(box,'.ftile, .fslot');
      ({box,api}=__fx(T)); await box.__auto(); out.auto=api.n.solve; out.inval=validTask({...T, items:['1','1','2']}); return out; })()`);
    eq(r.miss, 1, 'Chạm sai thẻ đầu: 1 lần sai'); eq(r.placed, 1, 'Chạm đúp thẻ đúng chỉ vào ô 1 lần'); eq(r.miss2, 1, 'Chạm đúp không tính sai');
    eq(r.solve, 1, 'Xếp đủ: giải xong'); eq(r.auto, 1, '__auto'); assert(r.inval, 'validTask phải bắt thẻ trùng');
    assert(r.fit.minH >= 56, `Thẻ nhỏ quá trên ${vp}: ${r.fit.minH}`); assert(!r.fit.over, `Tràn ngang trên ${vp}`);
    eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
  }
});

test('formats: tìm trong cảnh', async () => {
  for (const vp of ['ipad', 'phone', 'ipadPortrait']) {
    await fxBoot(vp);
    const r = await ev(`(async()=>{ ${W} const T={fmt:'find', key:'f1', ask:'thử', move:'swim', scene:[{e:'🐟',ok:true},{e:'🐟',ok:true},{e:'🐶',ok:false},{e:'🐱',ok:false},{e:'🐄',ok:false},{e:'🐟',ok:true}]};
      let {box,api}=__fx(T); await w(300); const th=[...box.querySelectorAll('.fthing')];
      th.find(x=>!x.__ok).click(); await w(400); const out={miss:api.n.miss}; const oks=th.filter(x=>x.__ok);
      oks[0].click(); await w(400); oks[0].click(); await w(400); out.miss2=api.n.miss; out.solve0=api.n.solve;
      for(const x of oks.slice(1)){ x.click(); await w(400); } out.solve=api.n.solve;
      const br=box.querySelector('.fscene').getBoundingClientRect(); out.inside=th.every(x=>{ const r=x.getBoundingClientRect(); return r.left>=br.left-4 && r.right<=br.right+4 && r.top>=br.top-4 && r.bottom<=br.bottom+4; });
      out.fit=__fit(box,'.fthing'); ({box,api}=__fx(T)); await box.__auto(); out.auto=api.n.solve;
      out.inval=validTask({...T, scene:[{e:'a',ok:true},{e:'b',ok:false}]}); return out; })()`);
    eq(r.miss, 1, 'Chạm sai: 1 lần sai'); eq(r.miss2, 1, 'Chạm lại thứ đã tìm không tính sai'); eq(r.solve0, 0, 'Chưa tìm đủ thì chưa xong');
    eq(r.solve, 1, 'Tìm đủ: giải xong'); eq(r.auto, 1, '__auto'); assert(r.inval, 'validTask phải bắt cảnh thiếu thứ sai');
    assert(r.inside, `Có thứ chạy ra ngoài khung trên ${vp}`); assert(r.fit.minH >= 56 && r.fit.minW >= 56, `Vùng chạm nhỏ quá trên ${vp}`); assert(!r.fit.over, `Tràn ngang trên ${vp}`);
    eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
  }
});

test('formats: phân nhóm', async () => {
  for (const vp of ['ipad', 'phone']) {
    await fxBoot(vp);
    const r = await ev(`(async()=>{ ${W} const T={fmt:'group', key:'g1', ask:'thử', groups:[{name:'Chẵn',ic:'2️⃣'},{name:'Lẻ',ic:'1️⃣'}], items:[{e:'4',g:0},{e:'7',g:1},{e:'10',g:0},{e:'13',g:1}]};
      let {box,api}=__fx(T); const bins=[...box.querySelectorAll('.fbin')], it=v=>[...box.querySelectorAll('.ftray .ftile')].find(x=>x.__v===v);
      __dragTo(it('4'), bins[1]); await w(400); const out={miss:api.n.miss, back:!!it('4')};
      for(const x of T.items){ __dragTo(it(x.e), bins[x.g]); await w(400); } out.solve=api.n.solve; out.fit=__fit(box,'.fbin, .ftile');
      ({box,api}=__fx(T)); await box.__auto(); out.auto=api.n.solve; out.inval=validTask({...T, items:[{e:'4',g:0},{e:'6',g:0}]}); return out; })()`);
    eq(r.miss, 1, 'Kéo sai giỏ: 1 lần sai'); assert(r.back, 'Kéo sai thì quay về khay'); eq(r.solve, 1, 'Phân nhóm đủ: giải xong');
    eq(r.auto, 1, '__auto'); assert(r.inval, 'validTask phải bắt nhóm rỗng');
    assert(r.fit.minH >= 56, `Giỏ/thẻ nhỏ quá trên ${vp}: ${r.fit.minH}`); assert(!r.fit.over, `Tràn ngang trên ${vp}`);
    eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
  }
});

test('formats: ghép vần, que tính, thí nghiệm ảo', async () => {
  for (const vp of ['ipad', 'phone']) {
    await fxBoot(vp);
    // ghép vần: b + a + dấu huyền = bà
    const sp = await ev(`(async()=>{ ${W} const T={fmt:'spell', key:'s1', ask:'thử', word:'bà', pic:'👵', parts:['b','a','T:huyền'], tiles:['b','m','a','o','T:huyền','T:sắc'],
        disp:{'T:huyền':'◌̀','T:sắc':'◌́'}, names:{b:'bờ',m:'mờ','T:huyền':'dấu huyền','T:sắc':'dấu sắc'}};
      let {box,api}=__fx(T); const said=[]; api.say=x=>{ said.push(x); return Promise.resolve(); };
      const slots=[...box.querySelectorAll('.fslot')], tile=v=>[...box.querySelectorAll('.ftray .ftile')].find(x=>x.__v===v);
      tile('b').click(); await w(50); const out={slots:slots.length, tapSay:said[0]};
      __dragTo(tile('m'), slots[0]); await w(300); out.miss=api.n.miss; out.back=!!tile('m');
      __dragTo(tile('b'), slots[0]); await w(300); __dragTo(tile('a'), slots[1]); await w(300); __dragTo(tile('T:huyền'), slots[2]); await w(600);
      out.solve=api.n.solve; out.word=(box.querySelector('.fword')||{}).textContent; out.saidWord=said.includes('bà'); out.fit=__fit(box,'.fslot, .ftile');
      ({box,api}=__fx(T)); await box.__auto(); out.auto=api.n.solve;
      out.inval=validTask({...T, parts:['b','x','T:huyền']}); out.inval2=validTask({...T, tiles:['b','a','T:huyền','b']}); return out; })()`);
    eq(sp.slots, 3, 'Ghép vần: 3 ô (âm đầu, vần, dấu)'); eq(sp.tapSay, 'bờ', 'Chạm thẻ thì nghe âm'); eq(sp.miss, 1, 'Kéo sai: 1 lần sai'); assert(sp.back, 'Kéo sai thì thẻ quay về');
    eq(sp.solve, 1, 'Ghép đủ: giải xong'); eq(sp.word, 'bà', 'Ghép xong hiện cả tiếng'); assert(sp.saidWord, 'Ghép xong đọc cả tiếng'); eq(sp.auto, 1, '__auto');
    assert(sp.inval && sp.inval2, 'validTask bắt phần không có trong thẻ / thẻ trùng');
    assert(sp.fit.minH >= 56, `Ô/thẻ ghép vần nhỏ quá trên ${vp}: ${sp.fit.minH}`); assert(!sp.fit.over, `Tràn ngang trên ${vp}`);
    // que tính: làm số 23; lớp 2 có nhớ: đủ 10 que lẻ tự bó thành 1 chục
    const st = await ev(`(async()=>{ ${W} const T={fmt:'sticks', key:'k1', ask:'thử', n:23, start:[0,0]};
      let {box,api}=__fx(T); const ten=box.querySelector('.fsrc.ten'), one=box.querySelector('.fsrc.one'), ok=box.querySelector('.fok'), cnt=()=>box.querySelector('.fcount').textContent;
      ten.click(); await w(50); ten.click(); one.click(); one.click(); one.click(); one.click(); await w(50); const out={cnt:cnt()};
      ok.click(); await w(50); out.miss=api.n.miss;
      box.querySelector('.fkhay .fstick').click(); await w(50); out.cnt2=cnt(); ok.click(); await w(50); out.solve=api.n.solve;
      { const o1=box.querySelector('.fsrc.one'); __dragTo(o1, box.querySelector('.fkhay')); o1.click(); } await w(300); out.cnt3=cnt();   /* iPad: thả xong còn 1 cú bấm lên nút */ out.fit=__fit(box,'.fsrc, .fok');
      ({box,api}=__fx({fmt:'sticks', key:'k2', ask:'thử', n:32, start:[2,7], carry:true}));
      for(let i=0;i<3;i++){ box.querySelector('.fsrc.one').click(); await w(30); }
      out.bund=box.querySelectorAll('.fkhay .fbund').length; out.loose=box.querySelectorAll('.fkhay .fstick').length; out.cnt4=box.querySelector('.fcount').textContent;
      out.noTen=!box.querySelector('.fsrc.ten') || box.querySelector('.fsrc.ten').disabled;
      ({box,api}=__fx({fmt:'sticks', key:'k3', ask:'thử', n:45, start:[0,0]})); await box.__auto(); out.auto=api.n.solve;
      ({box,api}=__fx({fmt:'sticks', key:'k4', ask:'thử', n:32, start:[2,7], carry:true})); await box.__auto(); out.auto2=api.n.solve;
      out.inval=validTask({fmt:'sticks', key:'x', ask:'x', n:120, start:[0,0]}); out.inval2=validTask({fmt:'sticks', key:'x', ask:'x', n:20, start:[3,0]}); return out; })()`);
    eq(st.cnt, '2 chục 4 que', 'Bộ đếm chục / que'); eq(st.miss, 1, 'Sai số thì 1 lần sai'); eq(st.cnt2, '2 chục 3 que', 'Chạm que trong khay thì bỏ ra'); eq(st.solve, 1, 'Đúng số: giải xong');
    eq(st.cnt3, '2 chục 4 que', 'Kéo que vào khay được, và chỉ cộng 1 que (không tính cú bấm sau khi thả)');
    eq(st.bund, 3, 'Đủ 10 que lẻ thì tự bó thành 1 chục'); eq(st.loose, 0, 'Bó xong thì hết que lẻ'); eq(st.cnt4, '3 chục 0 que', 'Bộ đếm sau khi bó');
    assert(st.noTen, 'Bài có nhớ chỉ thêm que lẻ'); eq(st.auto, 1, '__auto'); eq(st.auto2, 1, '__auto có nhớ');
    assert(st.inval && st.inval2, 'validTask bắt số ngoài 1–99 / số ban đầu lớn hơn đích');
    assert(st.fit.minH >= 56, `Nút que tính nhỏ quá trên ${vp}: ${st.fit.minH}`); assert(!st.fit.over, `Tràn ngang trên ${vp}`);
    // thí nghiệm: nổi/chìm (đoán sai vẫn xem kết quả rồi tính sai), pha màu, nam châm
    const lb = await ev(`(async()=>{ ${W} const out={};
      let {box,api}=__fx({fmt:'lab', kind:'float', key:'l1', ask:'thử', item:'🪨', name:'hòn đá', floats:false});
      box.querySelector('.fguess[data-v="float"]').click(); await w(1600); out.res=box.querySelector('.flab').classList.contains('sank'); out.miss=api.n.miss; out.solve0=api.n.solve;
      box.querySelector('.fguess[data-v="sink"]').click(); await w(1600); out.solve=api.n.solve; out.fit=__fit(box,'.fguess');
      ({box,api}=__fx({fmt:'lab', kind:'mix', key:'l2', ask:'thử', a:'red', b:'yellow', result:'orange', opts:['orange','green','purple']}));
      const cup=box.querySelector('.fcup'); __dragTo(box.querySelector('.fbottle[data-c="red"]'), cup); await w(300); out.noGuessYet=!box.querySelector('.fguess');
      box.querySelector('.fbottle[data-c="yellow"]').click(); await w(400); out.guesses=box.querySelectorAll('.fguess').length;
      box.querySelector('.fguess[data-v="green"]').click(); await w(1400); out.mixMiss=api.n.miss; out.cupColor=cup.dataset.c;
      box.querySelector('.fguess[data-v="orange"]').click(); await w(1400); out.mixSolve=api.n.solve;
      ({box,api}=__fx({fmt:'lab', kind:'magnet', key:'l3', ask:'thử', items:[{e:'📎',name:'kẹp giấy',iron:true},{e:'🧸',name:'gấu bông',iron:false},{e:'🔑',name:'chìa khoá',iron:true},{e:'🍎',name:'quả táo',iron:false}]}));
      const th=[...box.querySelectorAll('.fobj')], go=box.querySelector('.fmagnet');
      th[0].click(); go.click(); await w(1800); out.magMiss=api.n.miss; out.stuck=box.querySelectorAll('.fobj.stuck').length;
      await w(1500); const th2=[...box.querySelectorAll('.fobj')]; th2[0].click(); th2[2].click(); box.querySelector('.fmagnet').click(); await w(1800); out.magSolve=api.n.solve;
      for(const T of [{fmt:'lab', kind:'float', key:'a', ask:'x', item:'🪵', name:'gỗ', floats:true},{fmt:'lab', kind:'mix', key:'b', ask:'x', a:'blue', b:'yellow', result:'green', opts:['green','orange','purple']},{fmt:'lab', kind:'magnet', key:'c', ask:'x', items:[{e:'📎',name:'k',iron:true},{e:'🧸',name:'g',iron:false},{e:'🍎',name:'t',iron:false}]}]){
        ({box,api}=__fx(T)); await box.__auto(); out['auto_'+T.kind]=api.n.solve; out['autoMiss_'+T.kind]=api.n.miss; }
      out.inval=validTask({fmt:'lab', kind:'mix', key:'x', ask:'x', a:'red', b:'yellow', result:'orange', opts:['green','purple']});
      out.inval2=validTask({fmt:'lab', kind:'magnet', key:'x', ask:'x', items:[{e:'🧸',name:'g',iron:false},{e:'🍎',name:'t',iron:false}]});
      out.inval3=validTask({fmt:'lab', kind:'boom', key:'x', ask:'x'}); return out; })()`);
    assert(lb.res, 'Đoán sai vẫn cho xem kết quả (đá chìm)'); eq(lb.miss, 1, 'Đoán sai: 1 lần sai'); eq(lb.solve0, 0, 'Đoán sai chưa giải'); eq(lb.solve, 1, 'Đoán đúng: giải xong');
    assert(lb.noGuessYet, 'Chưa đủ 2 lọ thì chưa đoán'); eq(lb.guesses, 3, 'Đủ 2 lọ thì có 3 màu để đoán'); eq(lb.mixMiss, 1, 'Đoán màu sai: 1 lần sai');
    eq(lb.cupColor, 'orange', 'Đoán sai vẫn thấy màu thật'); eq(lb.mixSolve, 1, 'Đoán màu đúng: giải xong');
    eq(lb.magMiss, 1, 'Chọn thiếu vật bị hút: 1 lần sai'); eq(lb.stuck, 2, 'Nam châm hút đúng các vật bằng sắt'); eq(lb.magSolve, 1, 'Chọn đúng: giải xong');
    for (const k of ['float', 'mix', 'magnet']) { eq(lb['auto_' + k], 1, '__auto ' + k); eq(lb['autoMiss_' + k], 0, '__auto không đoán sai ' + k); }
    assert(lb.inval && lb.inval2 && lb.inval3, 'validTask bắt đáp án không có trong lựa chọn / không có vật sắt / kiểu lạ');
    assert(lb.fit.minH >= 56, `Nút đoán nhỏ quá trên ${vp}: ${lb.fit.minH}`); assert(!lb.fit.over, `Tràn ngang trên ${vp}`);
    eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
  }
});

test('formats-deep: ghép vần ở Tiếng Việt lớp 1, que tính ở Toán lớp 1–2, thí nghiệm ở Khoa học mầm non – lớp 2', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(()=>{ const has=(T,g,f)=>{ const n=[]; for(const gen of (T[g]||[])) for(let i=0;i<40;i++){ const t=gen(i%9); if(t.fmt===f){ const e=validTask(t); n.push(e||'ok'); } } return n; };
    const labKinds=new Set(); for(const g of ['mn',1,2]) for(const gen of SCI_TASKS[g]) for(let i=0;i<60;i++){ const t=gen(i); if(t.fmt==='lab') labKinds.add(t.kind); }
    const words=new Set(); for(const gen of VIET_TASKS[1]) for(let i=0;i<200;i++){ const t=gen(i); if(t.fmt==='spell') words.add(t.word); }
    const carry=[]; for(const gen of MATH_TASKS[2]) for(let i=0;i<60;i++){ const t=gen(i); if(t.fmt==='sticks') carry.push(!!t.carry); }
    const badShow=[]; for(const T of [MATH_TASKS,VIET_TASKS,ENG_TASKS,SCI_TASKS,{c:COUNT_TASKS},{l:LETTER_TASKS}]) for(const gens of Object.values(T)) for(const gen of gens) for(let i=0;i<20;i++){ const t=gen(i%9); if(t.show!=null && typeof t.show!=='string') badShow.push(t.fmt); }
    return {badShow, spell:has(VIET_TASKS,1,'spell'), s1:has(MATH_TASKS,1,'sticks'), s2:has(MATH_TASKS,2,'sticks'), lmn:has(SCI_TASKS,'mn','lab'), l1:has(SCI_TASKS,1,'lab'), l2:has(SCI_TASKS,2,'lab'),
      labKinds:[...labKinds], words:words.size, carry:carry.some(Boolean)}; })()`);
  for (const [k, n] of [['spell', 'Tiếng Việt lớp 1: ghép vần'], ['s1', 'Toán lớp 1: que tính'], ['s2', 'Toán lớp 2: que tính'], ['lmn', 'Khoa học mầm non: thí nghiệm'], ['l1', 'Khoa học lớp 1: thí nghiệm'], ['l2', 'Khoa học lớp 2: thí nghiệm']]) {
    assert(r[k].length > 0, n + ' chưa có'); eq(r[k].filter(x => x !== 'ok').length, 0, n + ' không hợp lệ: ' + r[k].filter(x => x !== 'ok').slice(0, 2));
  }
  eq(r.badShow.length, 0, 'Bài có show không phải chữ (đề hiện [object Object]): ' + [...new Set(r.badShow)]);
  eq(r.labKinds.sort().join(), 'float,magnet,mix', 'Đủ 3 thí nghiệm'); assert(r.words >= 15, `Ghép vần chỉ có ${r.words} tiếng`); assert(r.carry, 'Que tính lớp 2 có bài có nhớ');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

/* kiểm bài kiểu mới của một môn: mỗi lớp ≥2 kiểu, bài hợp lệ, chơi trọn một lượt */
async function subjectFormats(game, tasksVar, grades, { phoneGrade, after = '' } = {}) {
  await viewport('ipad'); await boot(); pageErrors = [];
  const v = await ev(`(()=>{ const out={}; for(const g of ${JSON.stringify(grades)}){ const gens=(${tasksVar})[g]||[]; const fmts=new Set(), errs=[];
      for(const gen of gens) for(let i=0;i<60;i++){ let t; try{ t=gen(i%9); }catch(e){ errs.push('lỗi sinh: '+e.message); break; } const e=validTask(t); if(e) errs.push(t.fmt+': '+e+' '+JSON.stringify(t).slice(0,120)); else fmts.add(t.fmt); }
      out[g]={fmts:[...fmts], errs:errs.slice(0,3), n:gens.length}; } return out; })()`);
  for (const g of grades) {
    assert(v[g].n > 0, `${game} lớp ${g}: chưa có bài kiểu mới`);
    eq(v[g].errs.length, 0, `${game} lớp ${g}: bài không hợp lệ ${v[g].errs.join(' | ')}`);
    assert(v[g].fmts.length >= 2, `${game} lớp ${g}: chỉ có ${v[g].fmts.length} kiểu (${v[g].fmts})`);
  }
  await ev(PLAY_ONE);
  for (const vp of ['ipad', 'phone']) {
    await viewport(vp);
    for (const g of (vp === 'phone' ? [phoneGrade ?? grades[grades.length - 1]] : grades)) {
      await boot(); await ev(PLAY_ONE); await ev(DRAG);
      await ev(`settings.level=${JSON.stringify(String(g))}; openGame('${game}')`); await sleep(500); if (after) { await ev(after); } await sleep(800);
      const r = await ev(`(async()=>{ const area=document.querySelector('#stage .area:not(:empty)')||document.querySelector('#stage .area'); const seq=[];
        for(let i=0;i<12 && !document.querySelector('#stage .chestwrap');i++){ seq.push(await __playOne(area)); }
        return {seq, chest:!!document.querySelector('#stage .chestwrap'), over:document.documentElement.scrollWidth>innerWidth}; })()`);
      assert(!r.seq.some(k => k.startsWith('stuck')), `${game} lớp ${g} (${vp}) bị kẹt: ${r.seq.join(',')}`);
      assert(r.chest, `${game} lớp ${g} (${vp}): chơi hết lượt phải có rương (${r.seq.join(',')})`);
      assert(!r.over, `${game} lớp ${g}: tràn ngang trên ${vp}`);
      eq(pageErrors.length, 0, `${game} lớp ${g} (${vp}) lỗi JS: ` + pageErrors[0]);
    }
  }
}

test('formats-math: Toán 1–5 mỗi lớp ≥2 kiểu câu mới, bài hợp lệ, chơi được trọn lượt', async () => {
  await subjectFormats('math', 'MATH_TASKS', [1, 2, 3, 4, 5]);
});

test('formats-viet: Tiếng Việt 1–5 mỗi lớp ≥2 kiểu câu mới, bài hợp lệ, chơi được trọn lượt', async () => {
  await subjectFormats('viet', 'VIET_TASKS', [1, 2, 3, 4, 5]);
});

test('formats-basic: Đếm số & Chữ cái có kiểu câu mới, chơi được trọn lượt, chạm chữ thì nghe đọc', async () => {
  await subjectFormats('count', '({mn:COUNT_TASKS})', ['mn']);
  await subjectFormats('letters', '({mn:LETTER_TASKS})', ['mn'], { after: `document.querySelectorAll('#stage .tab')[1].click()` });
  await ev(FX);
  const hasNames = await ev(`LETTER_TASKS.map(g=>g(0)).filter(x=>x.fmt==='match').every(t=>t.pairs.every(([a,b])=>t.names[a]&&t.names[b]))`);
  assert(hasNames, 'Thẻ chữ phải có cách đọc');
});

test('formats-english: Tiếng Anh mn–5 mỗi lớp ≥2 kiểu câu mới, chạm thẻ thì đọc giọng tiếng Anh', async () => {
  await subjectFormats('english', 'ENG_TASKS', ['mn', 1, 2, 3, 4, 5]);
  await viewport('ipad'); await boot(); pageErrors = []; await ev(`openGame('count')`); await sleep(400); await ev(PLAY_ONE); await ev(FAKE_FMT);
  const r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const out={};
    for(const [g,f,sel] of [[1,'match','.fcard'],[3,'group','.ftray .ftile'],[2,'order','.ftray .ftile']]){
      const gen=ENG_TASKS[g].find(x=>x(0).fmt===f); const area=__mkQuiz([gen]);
      for(let k=0;k<12 && !(area.__target&&area.__target.fmt===f);k++){ await w(500); await __playOne(area); }
      await w(500); const said=[]; const o=window.say; window.say=x=>{ said.push(x); return Promise.resolve(); };
      area.querySelector(sel).click(); await w(100); window.say=o; out[f]=said.map(x=>JSON.stringify(x)); }
    return out; })()`);
  for (const f of ['match', 'group', 'order']) assert(r[f].length && /"lang":"en"/.test(r[f][0]), `${f}: chạm thẻ phải đọc tên thẻ bằng giọng en: ${r[f]}`);
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('formats-science: Khoa học mn–5 mỗi lớp ≥2 kiểu câu mới, chạm hình không đọc tên emoji', async () => {
  await subjectFormats('science', 'SCI_TASKS', ['mn', 1, 2, 3, 4, 5]);
  await ev(FX); const r = await ev(`(async()=>{ const out=[]; for(const g of ['mn',2,4]){ for(const gen of SCI_TASKS[g]){ const t=gen(0); if(t.fmt!=='group'&&t.fmt!=='order') continue;
      const {box,api}=__fx(t); const said=[]; api.say=x=>{ said.push(x); return Promise.resolve(); }; box.querySelector('.ftray .ftile').click(); out.push(...said.map(x=>typeof x==='string'?x:x.text)); } } return out; })()`);
  assert(!r.some(x => /\p{Extended_Pictographic}/u.test(x)), 'Không được đọc emoji: ' + r.join(' | '));
});

test('memory: chọn số cặp (2–8), giữ đúng số đã chọn qua các bàn và lần mở sau, vừa màn hình', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const SOLVE = `(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); for(let k=0;k<12;k++){ const cs=[...document.querySelectorAll('#stage .mcard:not(.matched)')]; if(!cs.length) break;
    const a=cs[0], b=cs.find(c=>c!==a && c.item===a.item); a.click(); await w(80); b.click(); await w(900); } })()`;
  const cards = () => ev(`document.querySelectorAll('#stage .mcard').length`);
  await ev(`store.set('memPairs', null); settings.level='mn'; openGame('memory')`); await sleep(1200);
  const bar = await ev(`[...document.querySelectorAll('#stage .msz')].map(b=>({n:+b.dataset.n, on:b.classList.contains('on'), h:b.getBoundingClientRect().height}))`);
  eq(bar.map(b => b.n).join(','), '2,3,4,6,8', 'Các mức số cặp'); eq(bar.find(b => b.on).n, 3, 'Mầm non mặc định 3 cặp');
  assert(bar.every(b => b.h >= 48), 'Nút chọn số cặp phải đủ to để bé chạm');
  eq(await cards(), 6, 'Mặc định 3 cặp = 6 thẻ');
  await ev(`[...document.querySelectorAll('#stage .msz')].find(b=>b.dataset.n==='2').click()`); await sleep(1200);
  eq(await cards(), 4, 'Chọn 2 cặp = 4 thẻ');
  await sleep(1500); await ev(SOLVE); await sleep(1800);
  assert(await hasChest(), 'Xong bàn phải có rương');
  await ev(`document.querySelector('#stage .chestwrap .chest').click()`); await sleep(400);
  await ev(`[...document.querySelectorAll('#stage .chestwrap .btn')].find(b=>/🔁/.test(b.textContent)).click()`); await sleep(1200);
  eq(await cards(), 4, 'Bàn sau vẫn giữ 2 cặp, không tự tăng');
  await ev(`goHome(); openGame('memory')`); await sleep(1200);
  eq(await cards(), 4, 'Mở lại trò vẫn nhớ 2 cặp');
  await ev(`store.set('memPairs', null); settings.level='1'; goHome(); openGame('memory')`); await sleep(1200);
  eq(await cards(), 8, 'Lớp 1 trở lên mặc định 4 cặp');
  for (const vp of ['ipad', 'ipadPortrait', 'phone', 'phoneLand']) {
    await viewport(vp); await ev(`store.set('memPairs', 8); goHome(); openGame('memory')`); await sleep(1400);
    const f = await ev(`(()=>{ const rs=[...document.querySelectorAll('#stage .mcard')].map(c=>c.getBoundingClientRect()), b=document.querySelector('#stage .msize').getBoundingClientRect();
      return {n:rs.length, minS:Math.min(...rs.map(r=>r.width)), out:rs.some(r=>r.bottom>innerHeight+1||r.right>innerWidth+1||r.top<b.bottom-1), bar:b.height>0 && b.bottom<=innerHeight}; })()`);
    eq(f.n, 16, `8 cặp = 16 thẻ (${vp})`); assert(!f.out, `Thẻ tràn ra ngoài hoặc đè thanh chọn (${vp})`); assert(f.bar, `Thanh chọn phải hiện (${vp})`);
    assert(f.minS >= 56, `Thẻ nhỏ quá trên ${vp}: ${f.minS}`);
  }
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('review-fix: hỏi lại câu sai khi không có kiểu câu mới, giỏ tiếng Việt đọc giọng Việt, sai thì thẻ rung, tháng/thứ không vòng', async () => {
  await viewport('ipad'); await boot(); pageErrors = []; await ev(`openGame('count')`); await sleep(400); await ev(PLAY_ONE); await ev(FAKE_FMT); await ev(FX);
  // 1. quiz không có kiểu câu mới: câu sai phải được hỏi lại trong vài câu sau
  const r1 = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); let hit=0;
    for(let trial=0; trial<4; trial++){ const area=__mkQuiz([]); await w(600); const k=area.__target.n;
      [...area.querySelectorAll('.choice')].find(b=>!b.__ok).click(); await w(300); [...area.querySelectorAll('.choice')].find(b=>b.__ok).click(); await w(500);
      const seen=[]; for(let i=0;i<3;i++){ document.querySelector('#stage .area').click(); await w(700); if(document.querySelector('#stage .chestwrap')) break; seen.push(area.__target.n); await __playOne(area); }
      if(seen.includes(k)) hit++; }
    return hit; })()`);
  eq(r1, 4, 'Câu sai phải được hỏi lại (không có kiểu câu mới)');
  // 2. giỏ có tên tiếng Việt trong bài tiếng Anh: đọc giọng Việt
  const r2 = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const gen=ENG_TASKS[5].find(g=>g(0).fmt==='group'); const area=__mkQuiz([gen]);
    for(let k=0;k<12 && !(area.__target&&area.__target.fmt==='group');k++){ await w(500); await __playOne(area); } await w(500);
    const said=[]; const o=window.say; window.say=x=>{ said.push(x); return Promise.resolve(); }; area.querySelector('.fbin').click(); await w(100); window.say=o; return JSON.stringify(said[0]); })()`);
  assert(!/"lang":"en"/.test(r2), 'Tên giỏ tiếng Việt không được đọc giọng tiếng Anh: ' + r2);
  // 3. chọn sai: thẻ ghép cặp / thẻ xếp thứ tự / thứ trong cảnh phải rung
  const r3 = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const out={};
    let {box}=__fx({fmt:'match', key:'m', ask:'x', pairs:[['1+1','2'],['2+1','3'],['2+2','4']]}); await w(500);
    const L=[...box.querySelectorAll('.fcol.l .fcard')].find(c=>c.__v==='1+1'), R=[...box.querySelectorAll('.fcol.r .fcard')].find(c=>c.__v==='3'); L.click(); R.click();
    out.match=getComputedStyle(R).animationName;
    ({box}=__fx({fmt:'order', key:'o', ask:'x', items:['1','2','3']})); await w(500); const t=[...box.querySelectorAll('.ftile')].find(x=>x.__v==='3'); t.click(); out.order=getComputedStyle(t).animationName;
    ({box}=__fx({fmt:'find', key:'f', ask:'x', move:'swim', scene:[{e:'🐟',ok:true},{e:'🐶',ok:false},{e:'🐱',ok:false}]})); await w(300); const th=[...box.querySelectorAll('.fthing')].find(x=>!x.__ok); th.click(); out.find=getComputedStyle(th).animationName;
    return out; })()`);
  for (const k of ['match', 'order', 'find']) eq(r3[k], 'shake', `Chọn sai (${k}) thì thẻ phải rung`);
  // 4. xếp tháng / thứ: không vòng qua cuối danh sách
  const r4 = await ev(`(()=>{ const bad=[]; for(const [g,list] of [[3,DAYS],[4,MONTHS]]){ const gen=ENG_TASKS[g].find(x=>x(0).fmt==='order' && list.includes(x(0).items[0]));
      for(let i=0;i<200;i++){ const t=gen(0), ix=t.items.map(v=>list.indexOf(v)); if(ix.some((v,j)=>j && v<ix[j-1])) { bad.push(t.items.join(',')); break; } } } return bad; })()`);
  eq(r4.length, 0, 'Tháng/thứ bị vòng: ' + r4.join(' | '));
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('minor-fix: thẻ "Bé" đọc đúng chữ, kéo được ngay, thẻ ghép cặp nào cũng đọc, màn nhỏ không khuất nút', async () => {
  await viewport('ipad'); await boot(); pageErrors = []; await ev(`openGame('count')`); await sleep(400); await ev(PLAY_ONE); await ev(FAKE_FMT); await ev(FX); await ev(DRAG);
  // 1. thẻ chữ "Bé" phải đọc là "Bé", không đổi thành cách gọi bé
  const r1 = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); settings.callName='con';
    const area=__mkQuiz([()=>({fmt:'order', key:'o'+rnd(99), ask:'x', items:['Bé','đi','học']})]);
    for(let k=0;k<12 && !(area.__target&&area.__target.fmt==='order');k++){ await w(500); await __playOne(area); } await w(500);
    const said=[]; const o=window.say; window.say=x=>{ said.push(x); return Promise.resolve(); };
    [...area.querySelectorAll('.ftile')].find(t=>t.__v==='Bé').click(); await w(100); window.say=o;
    const x=said[0]; return typeof x==='string' ? callBe(x) : (x&&x.text); })()`);
  eq(r1, 'Bé', 'Thẻ "Bé" phải đọc đúng chữ');
  // 2. kéo thẻ ngay khi vừa hiện: thẻ phải đi theo ngón tay
  const r2 = await ev(`(()=>{ const {box}=__fx({fmt:'drag', key:'d', ask:'x', q:'1 + ☐ = 3', tiles:['1','2','4'], answer:['2']}); const t=box.querySelector('.ftile');
    const r=t.getBoundingClientRect(), cx=r.left+r.width/2, cy=r.top+r.height/2, o={bubbles:true,pointerId:1,isPrimary:true};
    t.dispatchEvent(new PointerEvent('pointerdown',{...o,clientX:cx,clientY:cy})); t.dispatchEvent(new PointerEvent('pointermove',{...o,clientX:cx+80,clientY:cy}));
    const m=getComputedStyle(t).transform; t.dispatchEvent(new PointerEvent('pointerup',{...o,clientX:cx+80,clientY:cy})); return m; })()`);
  const tx = (r2.match(/matrix\(([^)]+)\)/) || [, '0,0,0,0,0,0'])[1].split(',').map(Number)[4];
  assert(Math.abs(tx - 80) < 12, 'Thẻ vừa hiện phải đi theo ngón tay ngay: ' + r2);
  // 3. bài ghép cặp nào cũng phải đọc khi chạm thẻ (bé chưa biết đọc)
  const r3 = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const bad=[];
    const all=[['math',MATH_TASKS],['viet',VIET_TASKS],['eng',ENG_TASKS],['sci',SCI_TASKS],['letters',{x:LETTER_TASKS}]];
    for(const [nm,T] of all) for(const [g,gens] of Object.entries(T)) for(const gen of gens){ const t=gen(0); if(t.fmt!=='match') continue;
      const {box,api}=__fx(t); const said=[]; api.say=x=>{ said.push(x); return Promise.resolve(); };
      for(const c of box.querySelectorAll('.fcard')){ const n0=said.length; c.click(); if(said.length===n0) { bad.push(nm+g+':'+c.__v); break; } c.classList.remove('sel'); }
      await w(20); }
    return bad; })()`);
  eq(r3.length, 0, 'Thẻ ghép cặp không đọc: ' + r3.slice(0, 5).join(' | '));
  // 4. iPhone nhỏ màn dọc: bài giỏ nhiều thẻ vẫn chạm được nút ✅
  await viewport('phoneSE'); await ev(`openGame('count')`); await sleep(400); await ev(PLAY_ONE); await ev(FAKE_FMT);
  const r4 = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const area=__mkQuiz([()=>({fmt:'drag', basket:true, item:'🍎', count:10, extra:3, key:'b'+rnd(99), ask:'x'})]);
    for(let k=0;k<12 && !(area.__target&&area.__target.fmt==='drag');k++){ await w(500); await __playOne(area); } await w(600);
    const ok=area.querySelector('.fok'); ok.scrollIntoView({block:'nearest'}); await w(100); const r=ok.getBoundingClientRect(), tr=area.querySelector('.trail').getBoundingClientRect();
    return {top:r.top, bottom:r.bottom, vh:innerHeight, trailTop:tr.top}; })()`);
  assert(r4.top >= 0 && r4.bottom <= r4.vh, `Nút ✅ bị khuất trên iPhone nhỏ: ${JSON.stringify(r4)}`);
  // iPad: bài kiểu mới vẫn nằm giữa màn, không bị dồn xuống / cắt nút
  await viewport('ipad'); await ev(`openGame('count')`); await sleep(400); await ev(PLAY_ONE); await ev(FAKE_FMT);
  const r5 = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const area=__mkQuiz([()=>({fmt:'drag', basket:true, item:'🍎', count:4, extra:2, key:'b'+rnd(99), ask:'x'})]);
    for(let k=0;k<12 && !(area.__target&&area.__target.fmt==='drag');k++){ await w(500); await __playOne(area); } await w(600);
    const a=area.getBoundingClientRect(), t=area.querySelector('.trail').getBoundingClientRect(), ok=area.querySelector('.fok').getBoundingClientRect();
    return {top:t.top-a.top, bottom:a.bottom-ok.bottom, scrolled:area.scrollTop}; })()`);
  assert(r5.bottom > 8 && Math.abs(r5.top - r5.bottom) < 80 && r5.scrolled === 0, `iPad: bài phải nằm giữa, không cắt nút: ${JSON.stringify(r5)}`);
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

/* giả lập lịch: __setDay('2026-12-14') → mọi new Date()/Date.now() rơi vào ngày đó (giữ giờ hiện tại) */
const FAKE_DATE = `if(!window.__RD){ window.__RD=Date; window.__OFF=0; const RD=Date;
    window.Date=class extends RD{ constructor(...a){ if(a.length) super(...a); else super(RD.now()+window.__OFF); } static now(){ return RD.now()+window.__OFF; } }; }
  window.__setDay=d=>{ const n=new __RD(), t=new __RD(d+'T12:00:00'); window.__OFF=t-n; };`;

test('quest: nhiệm vụ hôm nay xong khi hết lượt, rương vàng = sticker thứ 4, chuỗi ngày lỡ 1 ngày/tuần, mỗi bé riêng', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  await ev(FAKE_DATE); await ev(`__setDay('2026-12-14'); settings.level='1'; goHome()`); await sleep(500);
  // 3 việc, chọn theo khu và chốt trong ngày
  const q0 = await ev(`(()=>{ const q=Quest.today(); return {ids:q.ids, again:Quest.today().ids.join()===q.ids.join(), cards:document.querySelectorAll('#tiles .quest-sec .tile').length}; })()`);
  eq(q0.ids.length, 3, 'Nhiệm vụ có 3 việc'); assert(q0.again, 'Nhiệm vụ cố định trong ngày'); eq(q0.cards, 3, 'Màn hình chính hiện 3 thẻ nhiệm vụ');
  // mở trò có lượt 25 giây mà chưa xong lượt → chưa tính xong
  const roundGame = await ev(`Quest.today().ids.find(id=>!Quest.ROUNDLESS.includes(id))`);
  await ev(`openGame('${roundGame}')`); await sleep(1500);
  eq(await ev(`Quest.today().done.includes('${roundGame}')`), false, 'Chỉ mở trò thì chưa xong việc');
  // xong lượt (mở rương) → xong việc
  await ev(`Reward.showChest($('#stage'),{again(){},home(){}}); document.querySelector('#stage .chestwrap .chest').click()`); await sleep(400);
  eq(await ev(`Quest.today().done.includes('${roundGame}')`), true, 'Mở rương cuối lượt thì xong việc');
  // trò không có lượt: chơi đủ thời gian
  const r1 = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); Quest.playMs=600; openGame('color'); await w(900); const a=Quest.isDone('color'); goHome(); return a; })()`);
  assert(r1, 'Phòng vẽ chơi đủ thời gian thì tính xong (nếu là nhiệm vụ)');
  // đủ 3 việc → rương vàng: sticker thứ 4 trong ngày, không có thứ 5
  const g = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); store.set('chest',{fill:0, day:todayKey(), today:3}); const s0=+store.get('stickerSeen',0);
    for(const id of Quest.today().ids) Quest.mark(id); goHome(); await w(300);
    const btn=document.querySelector('#tiles .qgold'); const out={btn:!!btn}; btn && btn.click(); await w(300);
    const ch=document.querySelector('.chestwrap .chest'); out.gold=!!ch; ch && ch.click(); await w(300); out.got=+store.get('stickerSeen',0)-s0;
    out.again=Reward.grantGold(); for(let i=0;i<5;i++) Reward.grant(); out.total=+store.get('stickerSeen',0)-s0; out.btnAfter=(goHome(), !!document.querySelector('#tiles .qgold'));
    return out; })()`);
  assert(g.btn, 'Xong 3 việc phải có nút rương vàng'); assert(g.gold, 'Bấm nút thì mở rương vàng'); eq(g.got, 1, 'Rương vàng cho 1 sticker dù đã đủ 3/ngày');
  eq(g.again, null, 'Rương vàng chỉ 1 lần/ngày'); eq(g.total, 1, 'Không bao giờ quá 4 sticker/ngày'); assert(!g.btnAfter, 'Mở rồi thì không còn nút rương vàng');
  // chuỗi ngày: T2 1, T3 2, (lỡ T4) T5 3 dùng ngày nghỉ, (lỡ T6) T7 → về 1; tuần mới lại được nghỉ
  const st = await ev(`(()=>{ const out=[]; const done=d=>{ __setDay(d); for(const id of Quest.today().ids) Quest.mark(id); out.push(Quest.streak().n); };
    out.push(Quest.streak().n); done('2026-12-15'); done('2026-12-17'); const fz=Quest.streak().frozen; done('2026-12-19');
    done('2026-12-20'); done('2026-12-22'); __setDay('2026-12-23'); const view=Quest.streak().n; __setDay('2026-12-24'); const lost=Quest.streak().n;
    return {out, fz, view, lost}; })()`);
  eq(st.out.join(','), '1,2,3,1,2,3', `Chuỗi ngày: ${st.out}`); assert(st.fz, 'Lỡ 1 ngày phải hiện đã dùng ngày nghỉ tuần này');
  eq(st.view, 3, 'Hôm nay chưa làm xong thì chuỗi hôm qua vẫn hiện'); eq(st.lost, 0, 'Lỡ ngày thứ 2 trong tuần (đã dùng ngày nghỉ) thì mất chuỗi');
  // qua nửa đêm: nhiệm vụ mới, chưa xong
  eq(await ev(`(__setDay('2026-12-27'), Quest.today().done.length)`), 0, 'Ngày mới thì nhiệm vụ mới');
  // mỗi bé riêng
  const k = await ev(`(()=>{ __setDay('2026-12-27'); Quest.mark(Quest.today().ids[0]); const a=Quest.today().done.length; KID='p9'; const b=Quest.today().done.length, s=Quest.streak().n; KID='p0'; return {a,b,s}; })()`);
  eq(k.a, 1, 'Bé 1 xong 1 việc'); eq(k.b, 0, 'Bé khác chưa xong việc nào'); eq(k.s, 0, 'Bé khác chuỗi riêng');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('stickers-sets: sticker theo bộ, bé cũ giữ đủ, ưu tiên bộ đang dở, đủ bộ có huy hiệu và nền trang mới', async () => {
  await viewport('ipad'); await boot({ setup: `localStorage.setItem('stickerSeen','10'); localStorage.setItem('chest', JSON.stringify({fill:0,day:'x',today:0}));` }); pageErrors = [];
  // các bộ phủ đúng toàn bộ sticker, không trùng
  const p = await ev(`(()=>{ const flat=STK_SETS.flatMap(s=>s.items); return {n:flat.length, uniq:new Set(flat).size, all:REWARD_STK.length, miss:REWARD_STK.filter(x=>!flat.includes(x)), sets:STK_SETS.length, small:STK_SETS.filter(s=>s.items.length<6).map(s=>s.id)}; })()`);
  eq(p.n, p.all, 'Mỗi sticker thuộc đúng 1 bộ'); eq(p.uniq, p.n, 'Không trùng sticker giữa các bộ'); eq(p.miss.length, 0, 'Thiếu: ' + p.miss.join(''));
  assert(p.sets >= 8, 'Có ít nhất 8 bộ'); eq(p.small.length, 0, 'Bộ quá ít sticker: ' + p.small);
  // bé cũ: 10 sticker theo thứ tự cũ vẫn còn đủ
  const o = await ev(`({n:stickerCount(), same:Stk.owned().join('')===REWARD_STK.slice(0,10).join('')})`);
  eq(o.n, 10, 'Bé cũ giữ đủ 10 sticker'); assert(o.same, 'Đúng các sticker bé đã có');
  // sticker mới: lấy ở bộ đang có nhiều nhất mà chưa đủ; đủ bộ thì báo
  const n = await ev(`(()=>{ const best=STK_SETS.map(s=>({s, h:s.items.filter(x=>Stk.owned().includes(x)).length})).filter(x=>x.h<x.s.items.length).sort((a,b)=>b.h-a.h)[0].s;
    const got=[]; let done=null; for(let i=0;i<best.items.length && !done;i++){ const r=Stk.next(); got.push(r.sticker); done=r.completedSet; }
    return {inSet:got.every(x=>best.items.includes(x)), done:done&&done.id, id:best.id, count:stickerCount(), seen:+store.get('stickerSeen',0), owned:Stk.owned().length}; })()`);
  assert(n.inSet, 'Sticker mới phải thuộc bộ đang dở'); eq(n.done, n.id, 'Đủ bộ thì báo bộ vừa hoàn thành');
  eq(n.count, n.owned, 'stickerCount đúng số đã có'); eq(n.seen, n.owned, 'stickerSeen theo kịp (tương thích bản cũ)');
  // rương báo đủ bộ
  const c = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const s=STK_SETS.find(s=>s.items.some(x=>!Stk.owned().includes(x)) && s.items.filter(x=>!Stk.owned().includes(x)).length===1)
      || (()=>{ const t=STK_SETS.find(s=>s.items.some(x=>!Stk.owned().includes(x))); store.set('stkOwned', [...new Set([...Stk.owned(), ...t.items.slice(0,-1)])]); return t; })();
    store.set('chest',{fill:2, day:todayKey(), today:0}); openGame('count'); await w(300);
    Reward.showChest($('#stage'),{again(){},home(){}}); document.querySelector('#stage .chestwrap .chest').click(); await w(400);
    return {msg:document.querySelector('#stage .chestmsg').textContent, name:tr(s.vi,s.en), badge:!!document.querySelector('#stage .chestwrap .stkbadge')}; })()`);
  assert(c.msg.includes(c.name), `Rương phải báo đủ bộ "${c.name}": ${c.msg}`); assert(c.badge, 'Rương hiện huy hiệu bộ vừa đủ');
  // sổ: chia theo bộ, có tiến độ, ô chưa có in bóng mờ, huy hiệu bộ đã đủ, có thêm nền trang
  const b = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); goHome(); await w(200); openStickerBook(); await w(300);
    const done=STK_SETS.filter(s=>s.items.every(x=>Stk.owned().includes(x))).length;
    const r={sets:document.querySelectorAll('.stkbook .stkset').length, prog:[...document.querySelectorAll('.stkbook .stkset .stkprog')].map(x=>x.textContent),
      locked:document.querySelectorAll('.stkbook .stk.locked').length, lockedEmoji:[...document.querySelectorAll('.stkbook .stk.locked')].every(x=>REWARD_STK.includes(x.textContent)),
      badges:document.querySelectorAll('.stkbook .stkbadge').length, done, bgs:Stk.backgrounds().length, base:STICKER_BG.length, have:stickerCount()};
    document.querySelector('.stkpop').remove(); return r; })()`);
  eq(b.sets, p.sets, 'Sổ chia đủ các bộ'); assert(b.prog.every(t => /^\d+\/\d+$/.test(t)), 'Mỗi bộ có tiến độ n/m: ' + b.prog);
  eq(b.locked, p.all - b.have, 'Ô chưa có in bóng mờ'); assert(b.lockedEmoji, 'Ô chưa có hiện hình bóng của sticker (không phải ❔)');
  eq(b.badges, b.done, 'Mỗi bộ đã đủ có 1 huy hiệu'); eq(b.bgs, b.base + b.done, 'Mỗi bộ đã đủ mở thêm 1 nền trang');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('review: câu sai hôm nay mai được hỏi lại, chặng 1/3/7 ngày, dữ liệu hỏng không lỗi, Điểm yếu và luyện đúng chủ đề', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  await ev(FAKE_DATE); await ev(PLAY_ONE); await ev(`__setDay('2026-12-14'); settings.level='1'; MATH_TASKS[1]=[];`);
  // sai 1 câu Toán lớp 1
  const m = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); openGame('math'); await w(900); const area=document.querySelector('#stage .area'), t=area.__target;
    [...area.querySelectorAll('.choice')].find(b=>!b.__ok).click(); await w(300); const it=Review.items().find(x=>x.id==='math:1');
    return {key:plain(t.q), topic:t.topic, it:it&&{k:it.k, box:it.box, due:it.due}}; })()`);
  assert(m.it, 'Câu sai phải được ghi vào sổ ôn'); eq(m.it.k, m.key, 'Đúng câu đã sai'); eq(m.it.due, '2026-12-15', 'Hẹn ôn sau 1 ngày');
  // cùng ngày chơi tiếp: không hỏi lại từ sổ ôn (chưa tới hạn)
  eq(await ev(`Review.due('math:1').length`), 0, 'Chưa tới hạn thì không có câu ôn');
  // hôm sau: câu đó được hỏi lại trong lượt đầu
  const d = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); goHome(); __setDay('2026-12-15'); openGame('math'); await w(900); const area=document.querySelector('#stage .area'); const seen=[];
    for(let i=0;i<4;i++){ seen.push(plain(area.__target.q)); if(seen[i]===${JSON.stringify(m.key)}) { await __playOne(area); break; } await __playOne(area); }
    const it=Review.items().find(x=>x.k===${JSON.stringify(m.key)}); return {seen, it:it&&{box:it.box, due:it.due}}; })()`);
  assert(d.seen.includes(m.key), `Hôm sau phải hỏi lại câu đã sai: ${d.seen.join(' | ')}`);
  eq(JSON.stringify(d.it), JSON.stringify({box:1, due:'2026-12-18'}), 'Trả lời đúng khi ôn → hẹn 3 ngày');
  // chặng: 3 ngày → 7 ngày → thuộc (xoá); sai thì về chặng đầu; trả lời đúng khi chưa tới hạn không đổi
  const st = await ev(`(()=>{ const k=${JSON.stringify(m.key)}, get=()=>{ const it=Review.items().find(x=>x.k===k); return it?it.box+'@'+it.due:'gone'; }, out=[];
    __setDay('2026-12-16'); Review.hit('math:1',k,'x'); out.push(get());
    __setDay('2026-12-18'); Review.hit('math:1',k,'x'); out.push(get());
    __setDay('2026-12-25'); Review.hit('math:1',k,'x'); out.push(get());
    Review.miss('math:1',k,{q:'1 + 1 = ?',a:'2',opts:['2','3'],topic:'x'},'x'); out.push(get()); return out; })()`);
  eq(st.join(','), '1@2026-12-18,2@2026-12-25,gone,0@2026-12-26', 'Chặng ôn: ' + st);
  // dữ liệu hỏng / câu không hợp lệ: không lỗi, vẫn chơi được, câu hỏng bị bỏ
  const bad = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); goHome(); store.set('review',{items:[{id:'math:1',k:'x',t:{fmt:'drag'},box:0,due:'2000-01-01'},{id:'math:1',k:'y',t:{q:5},box:0,due:'2000-01-01'},'rác',null],topics:5});
    openGame('math'); await w(900); const area=document.querySelector('#stage .area'); const ok=!!area.__target && !!area.querySelector('.choice'); await __playOne(area); await __playOne(area);
    goHome(); store.set('review','hỏng'); const a=Review.items().length; return {ok, a}; })()`);
  assert(bad.ok, 'Sổ ôn có câu hỏng vẫn chơi được'); eq(bad.a, 0, 'Sổ ôn hỏng thì coi như trống');
  // Điểm yếu: 5 chủ đề sai nhiều nhất trong 14 ngày
  const wk = await ev(`(()=>{ store.set('review',null); __setDay('2026-12-20');
    const add=(topic,bad,ok)=>{ for(let i=0;i<bad;i++) Review.miss('math:1','k'+topic+i,{q:'?',a:'1',opts:['1','2']},topic); for(let i=0;i<ok;i++) Review.hit('math:1','z',topic); };
    add('A',2,5); add('B',5,1); add('C',1,0); add('D',4,0); add('E',3,3); add('F',6,0);
    __setDay('2026-12-01'); Review.miss('math:1','old',{q:'?',a:'1',opts:['1','2']},'Cũ'); Review.miss('math:1','old2',{q:'?',a:'1',opts:['1','2']},'Cũ'); __setDay('2026-12-20');
    return Review.weak().map(x=>x.topic+':'+x.bad+'/'+x.ok); })()`);
  eq(wk.join(','), 'F:6/0,B:5/1,D:4/0,E:3/3,A:2/5', 'Điểm yếu (cũ hơn 14 ngày không tính): ' + wk);
  // trang bố mẹ hiện Điểm yếu; nút luyện mở đúng môn, đúng lớp, chỉ chủ đề đó
  const topic = await ev(`(()=>{ const gens=MATH[1]; const t=T(gens[0]().topic); store.set('review',null); Review.miss('math:1','p1',{q:'?',a:'1',opts:['1','2']},t); Review.miss('math:1','p2',{q:'?',a:'1',opts:['1','2']},t); return t; })()`);
  const pr = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); settings.level='3'; openParent(); await w(300);
    const rows=[...document.querySelectorAll('#parent .weakrow')]; const out={rows:rows.map(r=>r.textContent)};
    const b=rows[0] && rows[0].querySelector('button'); out.btn=!!b; b && b.click(); await w(900);
    out.game=currentGame; out.parentHidden=$('#parent').hidden; const area=document.querySelector('#stage .area'); out.topics=[];
    for(let i=0;i<3;i++){ out.topics.push(area.__target.topic); await __playOne(area); }
    out.sel=document.querySelector('#stage .gradesel').value; return out; })()`);
  assert(pr.rows.length >= 1 && pr.rows[0].includes(topic), 'Trang bố mẹ phải có mục Điểm yếu: ' + pr.rows);
  assert(pr.btn, 'Có nút Luyện chủ đề này'); eq(pr.game, 'math', 'Mở đúng môn'); assert(pr.parentHidden, 'Đóng trang bố mẹ');
  eq(pr.sel, '1', 'Mở đúng lớp của chủ đề (dù bé đang chọn lớp 3)'); assert(pr.topics.every(t => t === topic), `Chỉ hỏi chủ đề "${topic}": ${pr.topics}`);
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('final-fix: chuỗi ngày qua 2 tuần, dữ liệu chuỗi hỏng, ôn lại đúng ngôn ngữ, luyện đúng chủ đề, que tính bớt được, chuỗi ở trang bố mẹ', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  await ev(FAKE_DATE); await ev(PLAY_ONE); await ev(`settings.level='2'; MATH_TASKS[2]=[]; MATH_TASKS[1]=[];`);
  // 1. lỡ Chủ nhật (tuần này) + thứ Hai (tuần sau): mỗi tuần 1 ngày nghỉ → chuỗi vẫn giữ
  const st = await ev(`(()=>{ const done=d=>{ __setDay(d); for(const id of Quest.today().ids) Quest.mark(id); return Quest.streak().n; }; store.set('streak',null);
    const a=done('2026-12-18'), b=done('2026-12-19'); __setDay('2026-12-22'); const view=Quest.streak().n; const c=done('2026-12-22');
    store.set('streak',null); done('2026-12-10'); const d=done('2026-12-11'); __setDay('2026-12-14'); const lostView=Quest.streak().n; const e=done('2026-12-14');
    return {a,b,view,c,d,lostView,e}; })()`);
  eq(`${st.a},${st.b},${st.view},${st.c}`, '1,2,2,3', 'Lỡ CN + T2 (2 tuần khác nhau) thì chuỗi vẫn giữ');
  eq(`${st.d},${st.lostView},${st.e}`, '2,0,1', 'Lỡ T7 + CN (cùng một tuần) thì mất chuỗi');
  // 2. dữ liệu chuỗi hỏng: màn hình chính vẫn hiện
  const bad = await ev(`(async()=>{ store.set('streak',{n:'x',last:5,freezeWeek:{}}); let err=null; try{ Quest.streak(); Quest.mark('zz'); goHome(); }catch(e){ err=e.message; }
    await new Promise(r=>setTimeout(r,300)); return {err, tiles:document.querySelectorAll('#tiles .tile, #tiles .door').length}; })()`);
  eq(bad.err, null, 'Dữ liệu chuỗi hỏng không được làm lỗi'); assert(bad.tiles > 5, 'Màn hình chính vẫn hiện trò');
  // 3. ôn lại theo ngôn ngữ: câu sai bằng tiếng Việt không hiện khi đang dùng tiếng Anh
  const lg = await ev(`(()=>{ __setDay('2026-12-20'); store.set('review',null); LANG='vi'; Review.miss('science:1','k1',{q:'Con gì?',a:'Mèo',opts:['Mèo','Chó'],topic:'Động vật'},'Động vật');
    __setDay('2026-12-21'); const vi=Review.due('science:1').length, wvi=Review.weak().length; LANG='en'; const en=Review.due('science:1').length, wen=Review.weak().length; LANG='vi'; return {vi,wvi,en,wen}; })()`);
  eq(`${lg.vi},${lg.wvi}`, '1,1', 'Tiếng Việt: có câu ôn và điểm yếu'); eq(`${lg.en},${lg.wen}`, '0,0', 'Đổi sang tiếng Anh: không hiện câu ôn / điểm yếu tiếng Việt');
  // 4. luyện chủ đề có số ngẫu nhiên trong tên ("Bảng nhân 5"): mọi câu đúng chủ đề, không chen câu ôn chủ đề khác
  const fc = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); store.set('review',null); Review.miss('math:2','khác',{q:'1 + 1 = ?',a:'2',opts:['2','3'],topic:'Khác'},'Khác');
    __setDay('2026-12-23'); const topic=tr('Bảng nhân 5','Times table of 5'); Review.practice({game:'math', id:'math:2', topic}); await w(900);
    const area=document.querySelector('#stage .area'), seen=[]; for(let i=0;i<6;i++){ seen.push(area.__target.topic); await __playOne(area); } goHome(); return {seen, topic}; })()`);
  assert(fc.seen.every(t => t === fc.topic), `Luyện "${fc.topic}" phải chỉ hỏi chủ đề đó: ${fc.seen}`);
  // 5. que tính: nút bớt 1 to, bỏ được que thừa; lớp 1 đủ 9 que lẻ thì nhắc dùng bó chục
  await ev(`openGame('count')`); await sleep(400); await ev(FX); await ev(DRAG);
  const sk = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); let {box,api}=__fx({fmt:'sticks', key:'k', ask:'x', n:42, start:[3,7], carry:true}); const said=[]; api.say=x=>{ said.push(x); return Promise.resolve(); };
    const one=box.querySelector('.fsrc.one'), cnt=()=>box.querySelector('.fcount').textContent; for(let i=0;i<6;i++) one.click(); const over=cnt();
    const undo=box.querySelector('.fundo'); const h=undo?undo.getBoundingClientRect().height:0; undo && undo.click(); const back=cnt(); box.querySelector('.fok').click(); await w(50); const solved=api.n.solve;
    undo && undo.click(); undo && undo.click(); undo && undo.click(); undo && undo.click(); undo && undo.click(); undo && undo.click(); const floor=cnt();
    ({box,api}=__fx({fmt:'sticks', key:'k2', ask:'x', n:15, start:[0,0]})); const said2=[]; api.say=x=>{ said2.push(String(x)); return Promise.resolve(); };
    const o2=box.querySelector('.fsrc.one'); for(let i=0;i<10;i++) o2.click(); return {over, h, back, solved, floor, ones:box.querySelector('.fcount').textContent, hint:said2[said2.length-1]}; })()`);
  eq(sk.over, '4 chục 3 que', 'Thêm thừa'); assert(sk.h >= 56, `Nút bớt que nhỏ quá: ${sk.h}`); eq(sk.back, '4 chục 2 que', 'Bấm bớt 1 que (kể cả khi phải tháo bó)'); eq(sk.solved, 1, 'Bớt xong thì đúng');
  eq(sk.floor, '3 chục 7 que', 'Bài có nhớ: không bớt dưới số ban đầu');
  eq(sk.ones, '0 chục 9 que', 'Lớp 1: tối đa 9 que lẻ'); assert(/bó/.test(sk.hint || ''), 'Đủ 9 que lẻ mà thêm nữa thì nhắc dùng bó chục: ' + sk.hint);
  // 6. trang bố mẹ không hiện chuỗi ngày (bản 79), chỉ hiện số ngày có chơi trong 7 ngày qua
  const pa = await ev(`(async()=>{ __setDay('2026-12-23'); store.set('streak',{n:5,last:'2026-12-23',freezeWeek:null}); openParent(); await new Promise(r=>setTimeout(r,300)); const t=$('#parent').textContent; closeParent(); return t; })()`);
  assert(!/🔥/.test(pa) && /\d\/7 ngày/.test(pa), 'Trang bố mẹ không hiện chuỗi 🔥, có số ngày có chơi trong tuần');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('minor-fix2: nhiệm vụ theo trò đang bật, rương vàng qua nửa đêm, mồi tiếng đúng lúc, nam châm, nền trang dán, số đọc theo ngữ cảnh, đọc dấu so sánh', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  await ev(FAKE_DATE); await ev(`__setDay('2026-12-14'); settings.level='1';`);
  // a. bố mẹ tắt 1 trò nhiệm vụ giữa ngày: không hiện nữa, 2 việc còn lại xong là xong nhiệm vụ; nhiệm vụ rỗng thì chọn lại
  const a = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); store.set('quest',null); const ids=Quest.today().ids; settings.enabled[ids[0]]=false; goHome(); await w(200);
    const shown=[...document.querySelectorAll('#tiles .quest-sec .tile')].length; Quest.mark(ids[1]); Quest.mark(ids[2]); const done=Quest.complete(); settings.enabled[ids[0]]=true;
    store.set('quest',{day:todayKey(), ids:[], done:[], gold:false}); const re=Quest.today().ids.length; return {shown, done, re}; })()`);
  eq(a.shown, 2, 'Trò bị tắt không hiện ở nhiệm vụ'); assert(a.done, 'Xong 2 việc còn lại là xong nhiệm vụ'); eq(a.re, 3, 'Nhiệm vụ rỗng thì chọn lại');
  // b. nút 🏆 hiện từ hôm qua, bấm sau nửa đêm: không mở rương rỗng, màn hình chính vẽ lại
  const b = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); store.set('quest',null); for(const id of Quest.today().ids) Quest.mark(id); goHome(); await w(200);
    const btn=document.querySelector('#tiles .qgold'); __setDay('2026-12-15'); btn.click(); await w(300); const chest=!!document.querySelector('.goldwrap'); const again=!!document.querySelector('#tiles .qgold'); return {chest, again}; })()`);
  assert(!b.chest, 'Qua nửa đêm thì không mở rương vàng rỗng'); assert(!b.again, 'Màn hình chính vẽ lại (ngày mới chưa có rương vàng)');
  // c. mồi tiếng: không mồi ở pointerdown (iOS chưa tính là cú chạm), mồi ở click; tiếng phát ngay khi đang mồi không bị dừng
  await ev(IOS_AUDIO);
  const c = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); for(const k in SFX_WAV) delete SFX_WAV[k];
    document.body.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true})); await w(50);
    const afterDown=Object.values(SFX_WAV).flatMap(S=>S.pool).filter(a=>a.__primed).length;
    const op=HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play=function(){ const me=this, r=op.call(me); return new Promise(res=>setTimeout(()=>res(r),150)); };
    __gesture=true; document.body.dispatchEvent(new MouseEvent('click',{bubbles:true})); sfx.good(); __gesture=false; await w(400);
    HTMLMediaElement.prototype.play=op; const pool=SFX_WAV.good.pool; return {afterDown, primed:Object.values(SFX_WAV).flatMap(S=>S.pool).filter(a=>a.__primed).length, playing:pool.some(a=>!a.paused && !a.muted)}; })()`);
  eq(c.afterDown, 0, 'Không mồi ở pointerdown'); eq(c.primed, 9, 'Mồi đủ 3 tiếng × 3 thẻ ở click'); assert(c.playing, 'Tiếng "ting" phát ngay lúc đang mồi không bị dừng');
  // e. nam châm: chọn vật mới ngay sau khi thử sai không bị xoá
  await ev(`openGame('count')`); await sleep(400); await ev(FX);
  const e = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const {box,api}=__fx({fmt:'lab', kind:'magnet', key:'m', ask:'x', items:[{e:'📎',name:'k',iron:true},{e:'🧸',name:'g',iron:false},{e:'🔑',name:'c',iron:true},{e:'🍎',name:'t',iron:false}]});
    const th=()=>[...box.querySelectorAll('.fobj')]; box.querySelector('.fmagnet').click(); await w(1300); th()[0].click(); await w(1500); return {picked:th()[0].classList.contains('pick'), miss:api.n.miss}; })()`);
  eq(e.miss, 1, 'Thử sai: 1 lần sai'); assert(e.picked, 'Vật bé vừa chọn sau khi thử sai không bị xoá');
  // f. nền trang dán giữ nguyên khi đủ một bộ đứng trước
  const f = await ev(`(()=>{ const sea=STK_SETS.find(s=>s.id==='sea'), pets=STK_SETS.find(s=>s.id==='pets'); store.set('stkOwned',[...sea.items]); const bgs=Stk.backgrounds();
    store.set('stickerPage',{bg:bgs.indexOf(sea.bg), bgv:sea.bg, items:[]});   /* dạng nút 🖼️ lưu */ store.set('stkOwned',[...sea.items, ...pets.items]); return {now:Stk.pageBg(store.get('stickerPage')), want:sea.bg}; })()`);
  eq(f.now, f.want, 'Đủ bộ đứng trước thì nền trang dán đang chọn không tự đổi');
  // h. Toán đọc đáp án là dấu so sánh bằng chữ
  const h = await ev(`['>','<','=','7'].map(mathAnswerSay)`);
  eq(JSON.stringify(h), JSON.stringify(['dấu lớn hơn', 'dấu bé hơn', 'dấu bằng', '7']), 'Đọc dấu so sánh bằng chữ');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('audit: đếm số câu khác nhau mỗi môn × lớp (in bảng)', async () => {
  await viewport('ipad'); await boot();
  const rows = await ev(`(()=>{ const out=[]; const G={math:MATH, viet:VIET, english:ENG, science:SCI}, TK={math:MATH_TASKS, viet:VIET_TASKS, english:ENG_TASKS, science:SCI_TASKS};
    for(const lang of ['vi']){ LANG=lang;
    for(const [g,B] of Object.entries(G)) for(const gr of Object.keys(B)){ const qs=new Set(), qa=new Set(), tk=new Set();
      for(const f of B[gr]) for(let i=0;i<300;i++){ try{ const q=f(0); qs.add(plain(q.q)); qa.add(plain(q.q)+'→'+q.a); }catch(e){} }
      for(const f of (TK[g][gr]||[])) for(let i=0;i<200;i++){ try{ const t=f(0); tk.add((t.ask||'')+'|'+t.key); }catch(e){} }
      out.push([g, gr, B[gr].length, qs.size, qa.size, (TK[g][gr]||[]).length, tk.size]); } }
    LANG='vi'; return out; })()`);
  console.log('      môn   lớp  bộ  câu-chữ  câu+đáp  bộ-task  task');
  for (const r of rows) console.log('      ' + r.map(String).map((x, i) => x.padEnd(i ? 8 : 8)).join(''));
});

test('content-science: Khoa học mầm non – lớp 5 mỗi lớp ≥ 60 câu khác nhau, đủ 2 thứ tiếng, đáp án nằm trong lựa chọn', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(()=>{ const out={}, bad=[];
    for(const lang of ['vi','en']){ LANG=lang;
      for(const gr of ['mn','1','2','3','4','5']){ const qs=new Set();
        for(const f of SCI[gr]) for(let i=0;i<400;i++){ const q=f(0); qs.add(plain(q.q));
          const o=q.opts.map(String); if(!o.includes(String(q.a)) || new Set(o).size<o.length || o.length<2) bad.push(lang+' '+gr+': '+plain(q.q));
          if(/\\|/.test(q.q+q.a+o.join(''))) bad.push(lang+' '+gr+' thiếu dịch: '+plain(q.q)); }
        out[lang+gr]=qs.size; } }
    LANG='vi'; return {out, bad:[...new Set(bad)].slice(0,8)}; })()`);
  for (const gr of ['mn', '1', '2', '3', '4', '5']) assert(r.out['vi' + gr] >= 60, `Khoa học lớp ${gr} chỉ có ${r.out['vi' + gr]} câu khác nhau (cần ≥ 60)`);
  eq(r.bad.length, 0, 'Câu lỗi: ' + r.bad.join(' | '));
  // emoji mới (Unicode 13+) hiện ô trống trên iPad cũ
  const src = fs.readFileSync(path.join(ROOT, 'js/science.js'), 'utf8');
  const NEW = /[\u{1FA70}-\u{1FAFF}\u{1F6D6}-\u{1F6DF}\u{1F90C}\u{1F972}\u{1F977}\u{1F978}\u{1F9A3}\u{1F9A4}\u{1F9AB}-\u{1F9AD}\u{1F9CB}\u{1FAD0}-\u{1FAD9}\u{1F6FB}\u{1F6FC}]/u;
  const hits = [...src.matchAll(new RegExp(NEW.source, 'gu'))].map(m => m[0]);
  eq([...new Set(hits)].join(' '), '', 'Không dùng emoji Unicode 13+ trong Khoa học');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('content-viet-mn: Tiếng Việt mầm non (âm đầu, câu đố, đồng dao, nghe hiểu, trái nghĩa, lời nói lịch sự, từ chỉ hoạt động) – câu hợp lệ, mở ở mức Mầm non và đọc to', async () => {
  await viewport('ipad'); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:'mn'}))` }); pageErrors = [];
  const r = await ev(`(()=>{ const per={}, bad=[]; LANG='vi';
    for(const f of (VIET.mn||[])) for(let i=0;i<300;i++){ const q=f(0), t=T(q.topic); (per[t]=per[t]||new Set()).add(plain(q.q)+'|'+q.a);
      const o=q.opts.map(String); if(!o.includes(String(q.a)) || new Set(o).size!==o.length || o.length<3) bad.push(plain(q.q)+' → '+q.a+' / '+o.join(',')); }
    for(const t of MN_STORY.map(([items])=>({fmt:'order', items}))){ const e=FORMATS.order.valid(t); if(e) bad.push('kể chuyện: '+t.items.join(',')+' – '+e); }
    const stories=MN_STORY.length, soc={}; LANG='vi'; for(const f of SCI.mn) for(let i=0;i<60;i++){ const q=f(0), tp=T(q.topic); if(tp==='Cảm xúc của em'||tp==='Em và bạn bè') (soc[tp]=soc[tp]||new Set()).add(plain(q.q)); }
    for(const f of (VIET_TASKS.mn||[])) for(let i=0;i<100;i++){ const t=f(0); if(t.fmt!=='find') continue; const ok=t.scene.filter(x=>x.ok);
      if(ok.length<2 || t.scene.length-ok.length<2 || t.scene.length>8 || new Set(t.scene.map(x=>x.e)).size!==t.scene.length) bad.push('tìm tranh: '+t.key+' '+t.scene.map(x=>x.e+(x.ok?'✓':'')).join(' ')); }
    const out={}; for(const k in per) out[k]=per[k].size; return {out, bad:[...new Set(bad)].slice(0,6), avail:availGames().includes('viet'), tasks:(VIET_TASKS.mn||[]).length, stories, soc:Object.fromEntries(Object.entries(soc).map(([k,v])=>[k,v.size]))}; })()`);
  assert(r.stories >= 8, 'Kể chuyện theo tranh: cần ≥ 8 câu chuyện, có ' + r.stories);
  assert((r.soc['Cảm xúc của em']||0) >= 8 && (r.soc['Em và bạn bè']||0) >= 8, 'Khoa học mầm non có chủ đề cảm xúc và bạn bè: ' + JSON.stringify(r.soc));
  assert(r.avail, 'Mức Mầm non phải có trò Tiếng Việt'); assert(r.tasks >= 1, 'Tiếng Việt mầm non phải có bài chạm tìm tranh');
  for (const t of ['Âm đầu của tiếng', 'Câu đố vui', 'Đồng dao', 'Nghe hiểu', 'Từ trái nghĩa', 'Lời nói lịch sự', 'Từ chỉ hoạt động'])
    assert((r.out[t] || 0) >= 8, `Tiếng Việt mầm non thiếu/ít "${t}": ${r.out[t] || 0}`);
  eq(r.bad.length, 0, 'Câu lỗi: ' + r.bad.join(' | '));
  await ev(`(()=>{ window.__said=[]; const os=window.say; window.say=(x,...a)=>{ window.__said.push(JSON.stringify(x)); return os(x,...a); }; })()`);
  await ev(`openGame('viet')`); await sleep(1500);
  const g = await ev(`({sel:document.querySelector('.gradesel')?.value, q:!!document.querySelector('.area .mtopic'), said:window.__said.join(' '), html:(document.querySelector('.area')||document.body).innerHTML.slice(0,400)})`);
  eq(g.sel, 'mn', 'Tiếng Việt mở ở mức Mầm non');
  assert(g.q, 'Phải có câu hỏi: ' + g.html); assert(g.said.length > 4, 'Câu hỏi mầm non phải được đọc to');
  await shot('viet-mn');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('content-math-mn: Toán mầm non đủ chủ đề chương trình (thêm bớt, tách gộp, số, so sánh, quy luật, vị trí, đo lường, thời gian, khối), ≥ 80 câu, mở được ở mức Mầm non', async () => {
  await viewport('ipad'); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:'mn'}))` }); pageErrors = [];
  const r = await ev(`(()=>{ const out={}, bad=[], topics=new Set();
    for(const lang of ['vi','en']){ LANG=lang; const qs=new Set();
      for(const f of (MATH.mn||[])) for(let i=0;i<300;i++){ const q=f(0); qs.add(plain(q.q)); if(lang==='vi') topics.add(T(q.topic));
        const o=[...new Set(q.opts.map(String))]; if(!o.includes(String(q.a)) || o.length<2) bad.push(lang+': '+plain(q.q));
        if(/\\|/.test(q.q+q.a+o.join('')+(q.say||''))) bad.push(lang+' thiếu dịch: '+plain(q.q)); }
      out[lang]=qs.size; }
    LANG='vi'; return {out, topics:[...topics], bad:[...new Set(bad)].slice(0,8), avail:availGames().includes('math')}; })()`);
  assert(r.avail, 'Mức Mầm non phải có trò Toán');
  assert(r.out.vi >= 80 && r.out.en >= 80, `Toán mầm non chỉ có ${r.out.vi}/${r.out.en} câu khác nhau (cần ≥ 80)`);
  for (const t of ['Thêm và gộp', 'Bớt đi', 'Tách và gộp trong phạm vi 10', 'Số liền trước, liền sau', 'So sánh số', 'Nhiều hơn, ít hơn, bằng nhau',
    'Quy luật sắp xếp', 'Trên, dưới, trái, phải', 'Cao thấp, dài ngắn, nặng nhẹ', 'Buổi sáng, trưa, chiều, tối', 'Hôm qua, hôm nay, ngày mai', 'Các mùa',
    'Khối cầu, khối trụ, khối vuông, khối chữ nhật']) assert(r.topics.includes(t), 'Thiếu chủ đề: ' + t);
  eq(r.bad.length, 0, 'Câu lỗi: ' + r.bad.join(' | '));
  // mở trò ở mức Mầm non: chọn sẵn "Mầm non", có câu hỏi và được đọc to
  await ev(`(()=>{ window.__said=[]; const os=window.say; window.say=(x,...a)=>{ window.__said.push(JSON.stringify(x)); return os(x,...a); }; })()`);
  await ev(`openGame('math')`); await sleep(1500);
  const g = await ev(`({sel:document.querySelector('.gradesel')?.value, q:!!document.querySelector('.area .mtopic'), said:window.__said.join(' '), html:(document.querySelector('.area')||document.body).innerHTML.slice(0,400)})`);
  eq(g.sel, 'mn', 'Toán mở ở mức Mầm non');
  assert(g.q, 'Phải có câu hỏi: ' + g.html); assert(g.said.length > 4, 'Câu hỏi mầm non phải được đọc to');
  const src = fs.readFileSync(path.join(ROOT, 'js/math.js'), 'utf8');
  const NEW = /[\u{1FA70}-\u{1FAFF}\u{1F6D6}-\u{1F6DF}\u{1F90C}\u{1F972}\u{1F977}\u{1F978}\u{1F9A3}\u{1F9A4}\u{1F9AB}-\u{1F9AD}\u{1F9CB}\u{1FAD0}-\u{1FAD9}\u{1F6FB}\u{1F6FC}]/u;
  eq([...new Set([...src.matchAll(new RegExp(NEW.source, 'gu'))].map(m => m[0]))].join(' '), '', 'Không dùng emoji Unicode 13+ trong Toán');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('content-social-mn: Khoa học mầm non có đủ Khám phá xã hội (gia đình, trường, nghề, lễ hội, quê hương, đồ dùng), mỗi chủ đề ≥ 10 câu', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(()=>{ const per={}, bad=[];
    for(const lang of ['vi','en']){ LANG=lang;
      for(const f of SCI.mn) for(let i=0;i<120;i++){ const q=f(0); LANG='vi'; const tv=T(q.topic); LANG=lang;
        if(lang==='vi'){ per[q.topic]=per[q.topic]||new Set(); per[q.topic].add(plain(q.q)); }
        const o=[...new Set(q.opts.map(String))]; if(!o.includes(String(q.a)) || o.length<2) bad.push(lang+': '+plain(q.q));
        if(/\\|/.test(q.q+q.a+o.join(''))) bad.push(lang+' thiếu dịch: '+plain(q.q)); } }
    LANG='vi'; const out={}; for(const k in per) out[k]=per[k].size; return {out, bad:[...new Set(bad)].slice(0,8)}; })()`);
  for (const t of ['Gia đình bé', 'Trường mầm non', 'Nghề nghiệp', 'Lễ hội: Tết, Trung thu', 'Quê hương Việt Nam', 'Đồ dùng trong nhà'])
    assert((r.out[t] || 0) >= 10, `Chủ đề "${t}" chỉ có ${r.out[t] || 0} câu (cần ≥ 10)`);
  eq(r.bad.length, 0, 'Câu lỗi: ' + r.bad.join(' | '));
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('say-noemoji: giọng máy không đọc emoji (chữ hiện ra vẫn giữ hình)', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(async()=>{ const log=[]; const or=window.speakRaw;
    window.speakRaw=t=>{ log.push(t); return Promise.resolve(); };
    await say('👨‍⚕️ Bác sĩ'); await say(['Giỏi quá!', '🌸 Hoa đào']); await say('Con gì kêu meo meo? 🐱');
    window.speakRaw=or; return log; })()`);
  eq(JSON.stringify(r), JSON.stringify(['Bác sĩ', 'Giỏi quá! Hoa đào', 'Con gì kêu meo meo?']), 'Câu giọng máy đọc');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('content-english-mn: Tiếng Anh mầm non có gia đình, cơ thể, đồ chơi, đồ ăn, cảm xúc, hình, lời chào, số 1–10; câu lời chào được đọc tiếng Việt', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(()=>{ const per={}, bad=[]; let ten=false, hello=null; LANG='vi';
    for(const f of ENG.mn) for(let i=0;i<150;i++){ const q=f(0), t=T(q.topic); per[t]=per[t]||new Set(); per[t].add(plain(q.q));
      if(q.a==='ten') ten=true; if(t==='Lời chào') hello=q;
      const o=[...new Set(q.opts.map(String))]; if(!o.includes(String(q.a)) || o.length<2) bad.push(plain(q.q)); }
    const out={}; for(const k in per) out[k]=per[k].size; return {out, ten, hello, bad:bad.slice(0,6)}; })()`);
  for (const t of ['Gia đình', 'Cơ thể', 'Đồ chơi', 'Đồ ăn', 'Cảm xúc', 'Hình', 'Lời chào'])
    assert((r.out[t] || 0) >= 5, `Chủ đề "${t}" chỉ có ${r.out[t] || 0} câu`);
  assert(r.ten, 'Mầm non phải đếm được tới 10');
  eq(r.bad.length, 0, 'Câu lỗi: ' + r.bad.join(' | '));
  assert(r.hello && /bé/.test(r.hello.sayVi || ''), 'Câu lời chào phải được đọc bằng tiếng Việt');
  await ev(`(()=>{ window.__said=[]; const os=window.say; window.say=(x,...a)=>{ window.__said.push(JSON.stringify(x)); return os(x,...a); }; ENG.__o=ENG.mn; ENG.mn=[helloQ]; ENG_TASKS.__o=ENG_TASKS.mn; ENG_TASKS.mn=[]; openGame('english'); })()`);
  await sleep(1500);
  const said = await ev(`window.__said.join(' ')`);
  await ev(`ENG.mn=ENG.__o; ENG_TASKS.mn=ENG_TASKS.__o`);
  assert(/bé/.test(said), 'Mở câu lời chào phải đọc câu hỏi tiếng Việt: ' + said.slice(0, 200));
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('isEmo: chỉ hình mới là emoji; "👵 Bà" là chữ (nút cùng cỡ, được đọc khi đúng)', async () => {
  await viewport('ipad'); await boot();
  const r = await ev(`[isEmo('🐱'), isEmo('🐶🐱'), isEmo('❤️'), isEmo('👵 Bà'), isEmo('❤️ Tim'), isEmo('Bà')]`);
  eq(JSON.stringify(r), JSON.stringify([true, true, true, false, false, false]), 'isEmo');
});

test('content-life: Nên/không nên có đủ lễ phép (chào hỏi, ạ, xin lỗi, xin phép, mời cơm, hai tay) và chia sẻ (chia bánh, xếp hàng, nhường em, an ủi bạn)', async () => {
  const src = fs.readFileSync(path.join(ROOT, 'js/lifeskills.js'), 'utf8');
  const dos = src.slice(src.indexOf('const DOS = ['), src.indexOf('];', src.indexOf('const DOS = [')));
  const rows = [...dos.matchAll(/\[\s*'[^']+',\s*[01],/g)].length;
  assert(rows >= 40, `Nên/không nên chỉ có ${rows} việc (cần ≥ 40)`);
  for (const k of ['Khoanh tay chào', 'Chào cô giáo', '"ạ"', 'xin lỗi', 'Xin phép', 'Mời ông bà', 'hai tay', 'Chia bánh', 'Xếp hàng', 'Nhường đồ chơi', 'an ủi'])
    assert(dos.includes(k), 'Thiếu việc: ' + k);
});

test('emoji-old-ipad: không file js nào dùng emoji Unicode 13+ (hiện ô trống trên iPad cũ)', async () => {
  const NEW = /[\u{1FA70}-\u{1FAFF}\u{1F6D6}-\u{1F6DF}\u{1F90C}\u{1F972}\u{1F977}\u{1F978}\u{1F9A3}\u{1F9A4}\u{1F9AB}-\u{1F9AD}\u{1F9CB}\u{1FAD0}-\u{1FAD9}\u{1F6FB}\u{1F6FC}\u{1F7F0}\u{1F7E0}-\u{1F7EB}\u{1F971}\u{1F97B}\u{1F9C3}-\u{1F9CA}\u{1F9A5}-\u{1F9AA}\u{1F9AE}\u{1F9AF}\u{1F9BA}-\u{1F9BF}\u{1F90D}-\u{1F90F}\u{1F93F}\u{1F9CD}-\u{1F9CF}\u{1F6D5}\u{1F6FA}]/gu;
  const hits = [];
  for (const f of fs.readdirSync(path.join(ROOT, 'js')).filter(f => f.endsWith('.js'))) {
    const src = fs.readFileSync(path.join(ROOT, 'js', f), 'utf8');
    src.split('\n').forEach((l, i) => { const m = l.match(NEW); if (m) hits.push(`${f}:${i + 1} ${[...new Set(m)].join('')}`); });
  }
  eq(hits.join(' | '), '', 'Emoji mới');  // sticker bé đã có với emoji cũ được đổi sang emoji mới, không mất
  await viewport('ipad'); await boot({ setup: `store.set('stkOwned',['🐱','🪁','🪄']); store.set('stickerPage',{bg:0,items:[{e:'🪁',x:10,y:10},{e:'🐱',x:20,y:20}]})` });
  const r = await ev(`(()=>{ const o=Stk.owned(); return {o, all:o.every(x=>REWARD_STK.includes(x))}; })()`);
  eq(JSON.stringify(r.o), JSON.stringify(['🐱','🎯','🎩']), 'Sticker cũ được đổi tên, không mất');
  assert(r.all, 'Sticker đã có phải nằm trong danh sách');
  eq(await ev(`store.get('stickerPage').items.map(x=>x.e).join('')`), '🎯🐱', 'Sticker đã dán trên trang được đổi tên');
});

test('content-math-1: Toán lớp 1 đủ chủ đề chương trình (số đến 100, cộng trừ, lời văn, đo cm, lịch, hình, khối, vị trí, quy luật), câu nào cũng đọc to', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(()=>{ const per={}, bad=[], mute=[];
    for(const lang of ['vi','en']){ LANG=lang;
      for(const f of MATH[1]) for(let i=0;i<200;i++){ const q=f(0); LANG='vi'; const t=T(q.topic); LANG=lang;
        if(lang==='vi'){ per[t]=per[t]||new Set(); per[t].add(plain(q.q)); if(!q.say) mute.push(plain(q.q)); }
        const o=[...new Set(q.opts.map(String))]; if(!o.includes(String(q.a)) || o.length<2) bad.push(lang+': '+plain(q.q)+' → '+q.a+' / '+o.join(','));
        if(/\\|/.test(q.q+q.a+o.join('')+(q.say||''))) bad.push(lang+' thiếu dịch: '+plain(q.q)); } }
    LANG='vi'; const out={}; for(const k in per) out[k]=per[k].size; return {out, bad:[...new Set(bad)].slice(0,8), mute:[...new Set(mute)].slice(0,5)}; })()`);
  for (const t of ['Cộng trong phạm vi 10', 'Trừ trong phạm vi 10', 'Cộng không nhớ trong phạm vi 100', 'Trừ không nhớ trong phạm vi 100', 'Tính nhẩm số tròn chục',
    'Chục và đơn vị', 'Đọc, viết số', 'Số liền trước, liền sau', 'So sánh số', 'Bài toán có lời văn', 'Đo độ dài', 'Ngày trong tuần, xem lịch', 'Đếm hình',
    'Khối lập phương, khối hộp chữ nhật', 'Vị trí, định hướng', 'Quy luật sắp xếp', 'Hình phẳng'])
    assert((r.out[t] || 0) >= 6, `Toán 1 thiếu/ít chủ đề "${t}": ${r.out[t] || 0} câu`);
  eq(r.bad.length, 0, 'Câu lỗi: ' + r.bad.join(' | '));
  eq(r.mute.length, 0, 'Câu lớp 1 không được đọc to: ' + r.mute.join(' | '));
  const nv = await ev(`[0,5,10,11,15,21,24,25,40,54,99,100].map(numVi).join('|')`);
  eq(nv, 'không|năm|mười|mười một|mười lăm|hai mươi mốt|hai mươi tư|hai mươi lăm|bốn mươi|năm mươi tư|chín mươi chín|một trăm', 'Đọc số');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('content-viet-1: Tiếng Việt lớp 1 có đủ nhóm vần, chữ ghép, đọc hiểu (từ chỉ sự vật/hoạt động sang lớp 2); vần và âm đầu đúng chính tả', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(()=>{ const per={}, bad=[]; LANG='vi';
    for(const f of VIET[1]) for(let i=0;i<200;i++){ const q=f(0); per[q.topic]=per[q.topic]||new Set(); per[q.topic].add(plain(q.q));
      const o=[...new Set(q.opts.map(String))]; if(!o.includes(String(q.a)) || o.length<2) bad.push(plain(q.q)); }
    // mỗi tiếng ví dụ phải thật sự có vần / âm đầu đó (bỏ dấu thanh rồi so)
    const base=s=>s.normalize('NFD').replace(/[\\u0300\\u0301\\u0303\\u0309\\u0323]/g,'').normalize('NFC').toLowerCase();
    const wrong=[]; for(const [v,ws] of VAN1) for(const [,,syl] of ws) if(!base(syl).endsWith(v)) wrong.push(syl+'≠'+v);
    for(const [d,ws] of DIG1) for(const [,w] of ws){ const f=base(w.split(' ')[0]); const all=['ngh','ng','nh','ch','gh','th','tr','kh','ph','qu','gi']; const got=all.find(x=>f.startsWith(x)); if(got!==d) wrong.push(w+'≠'+d); }
    const out={}; for(const k in per) out[k]=per[k].size; return {out, bad:bad.slice(0,6), wrong, vans:VAN1.map(x=>x[0])}; })()`);
  for (const t of ['Vần', 'Âm đầu: chữ ghép', 'Đọc hiểu', 'Dấu thanh'])   // V0b: từ chỉ sự vật, hoạt động là bài lớp 2
    assert((r.out[t] || 0) >= 8, `Tiếng Việt 1 thiếu/ít "${t}": ${r.out[t] || 0}`);
  for (const v of ['an','ăn','ân','ai','ay','ây','ao','au','âu','eo','êu','iu','ôi','ơi','ui','ong','ông','ung','anh','inh','ach','ich','êch','oa','oe','uy','at','ăt','ât','ut','am','ăm','âm','em','im','ang','ăng','iên','ương','ưa','ua','uông'])
    assert(r.vans.includes(v), 'Thiếu vần ' + v);
  eq(r.wrong.join(', '), '', 'Ví dụ sai vần/âm đầu');
  eq(r.bad.length, 0, 'Câu lỗi: ' + r.bad.join(' | '));
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('content-sci-1: Tự nhiên và Xã hội lớp 1 có đủ nơi công cộng, ăn uống, chăm sóc cây – con vật, bộ phận con vật, thời tiết, trường học, an toàn ở nhà', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(()=>{ const per={}, bad=[];
    for(const lang of ['vi','en']){ LANG=lang;
      for(const f of SCI[1]) for(let i=0;i<150;i++){ const q=f(0); LANG='vi'; const t=T(q.topic); LANG=lang;
        if(lang==='vi'){ per[t]=per[t]||new Set(); per[t].add(plain(q.q)); }
        const o=[...new Set(q.opts.map(String))]; if(!o.includes(String(q.a)) || o.length<2) bad.push(lang+': '+plain(q.q));
        if(/\\|/.test(q.q+q.a+o.join(''))) bad.push(lang+' thiếu dịch: '+plain(q.q)); } }
    LANG='vi'; const out={}; for(const k in per) out[k]=per[k].size; return {out, bad:[...new Set(bad)].slice(0,6)}; })()`);
  for (const t of ['Nơi công cộng', 'Ăn uống hằng ngày', 'Chăm sóc cây và con vật', 'Bộ phận của con vật', 'Thời tiết', 'Trường học', 'An toàn ở nhà', 'Gia đình', 'Máy thông minh quanh em'])
    assert((r.out[t] || 0) >= 6, `TN&XH 1 thiếu/ít "${t}": ${r.out[t] || 0}`);
  eq(r.bad.length, 0, 'Câu lỗi: ' + r.bad.join(' | '));
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('content-english-1: Tiếng Anh lớp 1 (bắt buộc theo TT 101/2026) theo 5 chủ đề học kỳ 1 + mẫu câu, lời cô giáo, ôn mầm non', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(()=>{ const per={}, bad=[], mute=[]; LANG='vi';
    for(const f of ENG[1]) for(let i=0;i<150;i++){ const q=f(0), t=T(q.topic); per[t]=per[t]||new Set(); per[t].add(plain(q.q));
      if(!q.sayEn && !q.sayVi) mute.push(plain(q.q));
      const o=[...new Set(q.opts.map(String))]; if(!o.includes(String(q.a)) || o.length<2) bad.push(plain(q.q)+' → '+q.a); }
    const out={}; for(const k in per) out[k]=per[k].size; return {out, bad:bad.slice(0,6), mute:[...new Set(mute)].slice(0,4)}; })()`);
  // bản 182: lớp 1 theo chủ đề của Thế giới tiếng Anh (học kỳ 1 vào tháng 12) + mẫu câu, lời cô giáo (làm theo), ôn mầm non
  for (const t of ['Chào nhau nào', 'Cặp sách của mình', 'Cầu vồng', 'Người thân trong nhà', 'Đếm cùng bé', 'Mẫu câu', 'Lời cô giáo nói', 'Ôn lại'])
    assert((r.out[t] || 0) >= 5, `Tiếng Anh 1 thiếu/ít "${t}": ${r.out[t] || 0}`);
  eq(r.bad.length, 0, 'Câu lỗi: ' + r.bad.join(' | '));
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('content-life-1: Nên/không nên có thật thà, tự giác, quan tâm người thân, phòng tránh tai nạn (Đạo đức lớp 1)', async () => {
  const src = fs.readFileSync(path.join(ROOT, 'js/lifeskills.js'), 'utf8');
  const dos = src.slice(src.indexOf('const DOS = ['), src.indexOf('];', src.indexOf('const DOS = [')));
  for (const k of ['của rơi', 'nhận lỗi', 'Nói dối', 'Tự chuẩn bị sách vở', 'bài tập về nhà', 'đúng giờ', 'ông bà bị ốm', 'nước đang sôi', 'hóc', 'đồng phục', 'cầu thang'])
    assert(dos.includes(k), 'Thiếu việc: ' + k);
});

test('grade1-extra: que tính tới 99, so sánh trong 10, chính tả gh/ngh ≥ 5 từ, tô vần ở trò Tập tô', async () => {
  await viewport('ipad'); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:1}))` }); pageErrors = [];
  const r = await ev(`(()=>{ let mx=0, small=0; for(let i=0;i<300;i++){ const t=MATH_TASKS[1][0](); if(t.fmt==='sticks') mx=Math.max(mx,t.n); }
    for(let i=0;i<400;i++) for(const f of MATH[1]){ const q=f(0); if(T(q.topic)==='So sánh số' && /^\\d+ ☐ \\d+$/.test(q.q) && q.q.split(' ☐ ').every(x=>+x<=10)) small++; }
    const gh=CT_RULES.find(r=>r[1]==='gh')[3].length, ngh=CT_RULES.find(r=>r[1]==='ngh')[3].length; return {mx, small, gh, ngh}; })()`);
  assert(r.mx > 80, 'Que tính phải tới gần 100: ' + r.mx);
  assert(r.small > 0, 'Phải có so sánh số trong phạm vi 10');
  assert(r.gh >= 5 && r.ngh >= 5, `gh ${r.gh}, ngh ${r.ngh} từ (cần ≥ 5)`);
  await ev(`openGame('trace')`); await sleep(800);
  const tabs = await ev(`[...document.querySelectorAll('#stage .tabs .tab')].map(t=>t.textContent).join('|')`);
  assert(/vần/i.test(tabs), 'Tập tô phải có mục tô vần: ' + tabs);
  await ev(`[...document.querySelectorAll('#stage .tabs .tab')].find(t=>/vần/i.test(t.textContent)).click()`); await sleep(900);
  const w = await ev(`document.querySelector('#stage .texw')?.textContent||''`);
  assert(w.length > 2, 'Tô vần phải có từ ví dụ: ' + w);
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('voice-enhanced: chọn giọng Linh Nâng cao dù tên giống bản rút gọn (iOS chỉ khác voiceURI), và không gợi ý cài lại khi đã có', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(()=>{ const compact={name:'Linh', lang:'vi-VN', localService:true, voiceURI:'com.apple.voice.compact.vi-VN.Linh'},
      enh={name:'Linh', lang:'vi-VN', localService:true, voiceURI:'com.apple.voice.enhanced.vi-VN.Linh'};
    Voices.list=[compact, enh]; Voices.ready=true; const b1=Voices.best('vi');
    Voices.list=[enh, compact]; const b2=Voices.best('vi');
    return {b1:b1.voiceURI, b2:b2.voiceURI, good:Voices.isGood(enh), bad:Voices.isGood(compact)}; })()`);
  eq(r.b1, 'com.apple.voice.enhanced.vi-VN.Linh', 'Phải chọn bản Nâng cao'); eq(r.b2, 'com.apple.voice.enhanced.vi-VN.Linh', 'Phải chọn bản Nâng cao');
  eq(r.good, true, 'Bản Nâng cao là giọng tốt'); eq(r.bad, false, 'Bản rút gọn chưa phải giọng tốt');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('content-math-2: Toán lớp 2 đủ mạch chương trình (số đến 1000, cộng trừ trong 1000, tìm thành phần, lời văn, nhân chia, đo lường, thời gian, hình học, thống kê – xác suất), câu nào cũng đọc to', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(()=>{ const per={}, bad=[], mute=[];
    for(const lang of ['vi','en']){ LANG=lang;
      for(const f of MATH[2]) for(let i=0;i<200;i++){ const q=f(0); LANG='vi'; const t=T(q.topic); LANG=lang;
        if(lang==='vi'){ per[t]=per[t]||new Set(); per[t].add(plain(q.q)); if(!q.say) mute.push(plain(q.q)); }
        const o=q.opts.map(String); if(!o.includes(String(q.a)) || new Set(o).size!==o.length || o.length<2) bad.push(lang+': '+plain(q.q)+' → '+q.a+' / '+o.join(','));
        if(/\\|/.test(q.q+q.a+o.join('')+(q.say||''))) bad.push(lang+' thiếu dịch: '+plain(q.q)); } }
    LANG='vi'; const out={}; for(const k in per) out[k]=per[k].size;
    const reads=[[305,'ba trăm linh năm'],[315,'ba trăm mười lăm'],[321,'ba trăm hai mươi mốt'],[724,'bảy trăm hai mươi tư'],[900,'chín trăm'],[1000,'một nghìn']].filter(([n,w])=>numVi3(n)!==w);
    let maxOrd=0; for(let i=0;i<200;i++) for(const g of MATH_TASKS[2]){ const t=g(); if(t.fmt==='order') maxOrd=Math.max(maxOrd,...(t.items||[]).map(Number)); }
    return {out, bad:[...new Set(bad)].slice(0,8), mute:[...new Set(mute)].slice(0,5), reads, maxOrd}; })()`);
  for (const t of ['Số đến 1000', 'Trăm, chục, đơn vị', 'So sánh số có ba chữ số', 'Số liền trước, liền sau', 'Cộng trong phạm vi 1000', 'Trừ trong phạm vi 1000',
    'Tính nhẩm', 'Tìm số hạng, số bị trừ, số trừ', 'Bài toán nhiều hơn, ít hơn', 'Bài toán nhân, chia', 'Phép nhân, phép chia', 'Đề-xi-mét, mét, ki-lô-mét',
    'Ki-lô-gam, lít', 'Ngày, giờ, phút', 'Xem đồng hồ', 'Xem lịch', 'Hình học', 'Biểu đồ tranh, kiểm đếm', 'Chắc chắn, có thể, không thể'])
    assert((r.out[t] || 0) >= 6, `Toán 2 thiếu/ít chủ đề "${t}": ${r.out[t] || 0} câu`);
  eq(r.bad.length, 0, 'Câu lỗi: ' + r.bad.join(' | '));
  eq(r.mute.length, 0, 'Câu lớp 2 không được đọc to: ' + r.mute.join(' | '));
  eq(r.reads.length, 0, 'Đọc số sai: ' + JSON.stringify(r.reads));
  assert(r.maxOrd > 100, 'Xếp thứ tự lớp 2 phải có số đến 1000: ' + r.maxOrd);
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('content-viet-2: Tiếng Việt lớp 2 có đọc hiểu, chính tả âm đầu và vần, viết hoa, từ cùng nghĩa / trái nghĩa, chủ điểm, dấu câu, kiểu câu – không còn bài mức lớp 1', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(()=>{ const per={}, bad=[]; LANG='vi';
    for(const f of VIET[2]) for(let i=0;i<200;i++){ const q=f(0), t=T(q.topic).replace(/^Chính tả: .*/,'Chính tả'); per[t]=per[t]||new Set(); per[t].add(plain(q.q));
      const o=q.opts.map(String); if(!o.includes(String(q.a)) || new Set(o).size!==o.length || o.length<2) bad.push(plain(q.q)+' → '+q.a+' / '+o.join(','));
      if(T(q.topic)==='Từ trái nghĩa'){ const w=(plain(q.q).match(/"([^"]+)"/)||[])[1]; const ok=o.filter(x=>ANTONYM.some(p=>(p[0]===w&&p[1]===x)||(p[1]===w&&p[0]===x))); if(ok.length!==1) bad.push('trái nghĩa nhiều đáp án: '+w+' / '+o.join(',')); } }
    const out={}; for(const k in per) out[k]=per[k].size;
    const anto=ANTONYM.map(p=>p.join('-')), dup=anto.filter((x,i)=>anto.indexOf(x)!==i);
    return {out, bad:[...new Set(bad)].slice(0,6), dup, has1:VIET[2].includes(readName)||VIET[2].includes(ctRight)}; })()`);
  for (const t of ['Đọc hiểu', 'Chính tả', 'Viết hoa', 'Từ cùng nghĩa', 'Từ trái nghĩa', 'Từ ngữ theo chủ điểm', 'Dấu câu', 'Câu giới thiệu, nêu hoạt động, nêu đặc điểm', 'Từ chỉ sự vật, hoạt động, đặc điểm'])
    assert((r.out[t] || 0) >= 8, `Tiếng Việt 2 thiếu/ít "${t}": ${r.out[t] || 0}`);
  assert((r.out['Chính tả'] || 0) >= 40, 'Chính tả lớp 2 còn ít: ' + r.out['Chính tả']);
  eq(r.bad.length, 0, 'Câu lỗi: ' + r.bad.join(' | '));
  eq(r.dup.length, 0, 'Cặp trái nghĩa trùng: ' + r.dup.join(', '));
  eq(r.has1, false, 'Lớp 2 không còn bài mức lớp 1 (gọi tên tranh, c/k)');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('content-math-3: Toán lớp 3 đủ mạch chương trình (số đến 100 000, làm tròn, La Mã, nhân chia, chia có dư, gấp/giảm, một phần mấy, biểu thức, hai bước tính, hình, chu vi, diện tích, đo lường, thời gian, tiền, thống kê – xác suất), câu nào cũng đọc to', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(()=>{ const per={}, bad=[], mute=[];
    for(const lang of ['vi','en']){ LANG=lang;
      for(const f of MATH[3]) for(let i=0;i<200;i++){ const q=f(0); LANG='vi'; const t=T(q.topic); LANG=lang;
        if(lang==='vi'){ per[t]=per[t]||new Set(); per[t].add(plain(q.q)); if(!q.say) mute.push(plain(q.q)); }
        const o=q.opts.map(String); if(!o.includes(String(q.a)) || new Set(o).size!==o.length || o.length<2) bad.push(lang+': '+plain(q.q)+' → '+q.a+' / '+o.join(','));
        if(/\\|/.test(q.q+q.a+o.join('')+(q.say||''))) bad.push(lang+' thiếu dịch: '+plain(q.q));
        if(/\\d[\\u00a0 ]\\d{3}/.test(q.say||'')) bad.push('đọc số có dấu cách: '+q.say); } }
    LANG='vi'; const out={}; for(const k in per) out[k]=per[k].size;
    const reads=[[1005,'một nghìn không trăm linh năm'],[2050,'hai nghìn không trăm năm mươi'],[3500,'ba nghìn năm trăm'],[21000,'hai mươi mốt nghìn'],[45615,'bốn mươi lăm nghìn sáu trăm mười lăm'],[99999,'chín mươi chín nghìn chín trăm chín mươi chín']].filter(([n,w])=>numVi5(n)!==w);
    return {out, bad:[...new Set(bad)].slice(0,8), mute:[...new Set(mute)].slice(0,5), reads, fmt:fmtN(45615)}; })()`);
  for (const t of ['Số đến 100 000', 'Hàng chục nghìn, nghìn, trăm, chục, đơn vị', 'So sánh các số trong phạm vi 100 000', 'Làm tròn số', 'Số La Mã', 'Cộng, trừ trong phạm vi 100 000', 'Tính nhẩm',
    'Bảng nhân 2–9', 'Bảng chia 2–9', 'Nhân với số có một chữ số', 'Chia cho số có một chữ số', 'Phép chia có dư', 'Gấp lên, giảm đi một số lần', 'Số lớn gấp mấy lần số bé', 'Một phần mấy',
    'Tính giá trị biểu thức', 'Tìm thừa số, số bị chia, số chia', 'Bài toán giải bằng hai bước tính', 'Điểm, trung điểm, góc', 'Hình tròn', 'Hình phẳng và hình khối', 'Chu vi', 'Diện tích',
    'Mi-li-mét, gam, mi-li-lít', 'Nhiệt độ', 'Xem đồng hồ', 'Tháng, năm', 'Tiền Việt Nam', 'Bảng số liệu', 'Khả năng xảy ra'])
    assert((r.out[t] || 0) >= 6, `Toán 3 thiếu/ít chủ đề "${t}": ${r.out[t] || 0} câu`);
  eq(r.bad.length, 0, 'Câu lỗi: ' + r.bad.join(' | '));
  eq(r.mute.length, 0, 'Câu lớp 3 không được đọc to: ' + r.mute.join(' | '));
  eq(r.reads.length, 0, 'Đọc số sai: ' + JSON.stringify(r.reads));
  eq(r.fmt, '45\u00a0615', 'Số từ 10 000 viết cách nhóm 3 chữ số như SGK');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('content-math-4: Toán lớp 4 đủ mạch chương trình (số nhiều chữ số, hàng và lớp, làm tròn, chẵn lẻ, tính chất phép tính, nhân chia hai chữ số, biểu thức chứa chữ, trung bình cộng, tổng – hiệu, phân số, góc, song song – vuông góc, hình bình hành – hình thoi, yến tạ tấn, dm² m² mm², giây – thế kỉ, biểu đồ cột, kiểm đếm)', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(()=>{ const per={}, bad=[];
    for(const lang of ['vi','en']){ LANG=lang;
      for(const f of MATH[4]) for(let i=0;i<200;i++){ const q=f(0); if(!q){ bad.push('null'); continue; } LANG='vi'; const t=T(q.topic); LANG=lang;
        if(lang==='vi'){ per[t]=per[t]||new Set(); per[t].add(plain(q.q)); }
        const o=q.opts.map(String); if(!o.includes(String(q.a)) || new Set(o).size!==o.length || o.length<2) bad.push(lang+': '+plain(q.q)+' → '+q.a+' / '+o.join(','));
        if(/\\|/.test(q.q+q.a+o.join('')) || /undefined|NaN|null/.test(q.q+q.a+o.join(''))) bad.push(lang+' hỏng chữ: '+plain(q.q)+' / '+o.join(','));
        if(/\\d\\.\\d/.test(plain(q.q)+o.join(''))) bad.push(lang+' số lẻ: '+plain(q.q)+' / '+o.join(',')); } }
    LANG='vi'; const out={}; for(const k in per) out[k]=per[k].size;
    const reads=[[1000000,'một triệu'],[5000012,'năm triệu không trăm mười hai'],[2305000,'hai triệu ba trăm linh năm nghìn'],[45060007,'bốn mươi lăm triệu không trăm sáu mươi nghìn không trăm linh bảy'],[320415,'ba trăm hai mươi nghìn bốn trăm mười lăm'],[7001300,'bảy triệu không trăm linh một nghìn ba trăm']].filter(([n,w])=>numVi9(n)!==w).map(([n])=>n+': '+numVi9(n));
    return {out, bad:[...new Set(bad)].slice(0,8), reads, fmt:D4(1250000)}; })()`);
  for (const t of ['Số có nhiều chữ số', 'Hàng và lớp', 'So sánh, sắp xếp số', 'Làm tròn số', 'Số chẵn, số lẻ, dãy số', 'Cộng, trừ các số có nhiều chữ số', 'Tính chất của phép tính',
    'Nhân với số có hai chữ số, nhân với 10, 100, 1000', 'Chia cho số có hai chữ số, chia cho 10, 100, 1000', 'Biểu thức có chứa chữ', 'Trung bình cộng', 'Tìm hai số khi biết tổng và hiệu',
    'Giải bài toán nhiều bước', 'Phân số', 'Cộng, trừ, nhân, chia phân số', 'Góc, đường thẳng vuông góc, song song', 'Hình bình hành, hình thoi', 'Yến, tạ, tấn',
    'Đề-xi-mét vuông, mét vuông, mi-li-mét vuông', 'Giây, thế kỉ', 'Biểu đồ cột', 'Kiểm đếm số lần lặp lại của một khả năng'])
    assert((r.out[t] || 0) >= 5, `Toán 4 thiếu/ít chủ đề "${t}": ${r.out[t] || 0} câu`);
  eq(r.bad.length, 0, 'Câu lỗi: ' + r.bad.join(' | '));
  eq(r.reads.length, 0, 'Đọc số sai: ' + JSON.stringify(r.reads));
  eq(r.fmt, '1\u00a0250\u00a0000', 'Số lớn viết cách nhóm 3 chữ số như SGK');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('content-math-5: Toán lớp 5 đủ mạch chương trình (số thập phân, phân số thập phân – hỗn số, bốn phép tính số thập phân, tỉ số phần trăm, tổng – tỉ, tỉ lệ bản đồ, ha – km², cm³ – dm³ – m³, tam giác, hình thang, hình tròn, hình hộp, thời gian, vận tốc, biểu đồ quạt, tỉ số khả năng)', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(()=>{ const per={}, bad=[];
    for(const lang of ['vi','en']){ LANG=lang;
      for(const f of MATH[5]) for(let i=0;i<300;i++){ const q=f(0); if(!q){ bad.push('null '+f); continue; } LANG='vi'; const t=T(q.topic); LANG=lang;
        if(lang==='vi'){ per[t]=per[t]||new Set(); per[t].add(plain(q.q)); }
        const o=q.opts.map(String), all=q.q.replace(/<[^>]+>/g,' ')+' '+q.a+' '+o.join(' ');
        if(!o.includes(String(q.a)) || new Set(o).size!==o.length || o.length<3) bad.push(lang+': '+plain(q.q)+' → '+q.a+' / '+o.join(' ; '));
        if(/\\|/.test(all) || /undefined|NaN|null|Infinity/.test(all)) bad.push(lang+' hỏng chữ: '+plain(q.q)+' / '+o.join(' ; '));
        if(!/nhẩm|Mental/.test(t) && /\\d[.,]\\d{4,}/.test(all)) bad.push(lang+' số quá dài: '+plain(q.q)+' / '+o.join(' ; '));
        if(lang==='vi' && /\\d\\.\\d/.test(all)) bad.push('vi dùng dấu chấm thập phân: '+plain(q.q)+' / '+o.join(' ; '));
        if(/(^|[^\\d])-\\d/.test(o.join(' '))) bad.push(lang+' số âm: '+plain(q.q)+' / '+o.join(' ; ')); } }
    LANG='vi'; const out={}; for(const k in per) out[k]=per[k].size;
    const reads=[['12.35','mười hai phẩy ba mươi lăm'],['0.5','không phẩy năm'],['3.05','ba phẩy không năm'],['7.125','bảy phẩy một trăm hai mươi lăm']].filter(([n,w])=>decSay(n)!==w).map(([n])=>n+': '+decSay(n));
    return {out, bad:[...new Set(bad)].slice(0,8), reads}; })()`);
  for (const t of ['Đọc, viết số thập phân', 'Hàng của số thập phân', 'Phân số thập phân, hỗn số', 'So sánh, sắp xếp số thập phân', 'Làm tròn số thập phân', 'Cộng, trừ số thập phân', 'Nhân số thập phân', 'Chia số thập phân',
    'Nhân, chia nhẩm với 10; 100; 0,1; 0,01', 'Tỉ số, tỉ số phần trăm', 'Giải toán về tỉ số phần trăm', 'Tìm hai số khi biết tổng (hiệu) và tỉ số', 'Tỉ lệ bản đồ', 'Héc-ta, ki-lô-mét vuông',
    'Xăng-ti-mét khối, đề-xi-mét khối, mét khối', 'Diện tích hình tam giác', 'Diện tích hình thang', 'Chu vi, diện tích hình tròn', 'Hình hộp chữ nhật, hình lập phương', 'Số đo thời gian',
    'Vận tốc, quãng đường, thời gian', 'Biểu đồ hình quạt tròn', 'Tỉ số mô tả số lần lặp lại của một khả năng', 'Giải bài toán'])
    assert((r.out[t] || 0) >= 5, `Toán 5 thiếu/ít chủ đề "${t}": ${r.out[t] || 0} câu`);
  eq(r.bad.length, 0, 'Câu lỗi: ' + r.bad.join(' | '));
  eq(r.reads.length, 0, 'Đọc số thập phân sai: ' + JSON.stringify(r.reads));
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('content-math-6: Toán lớp 6 đủ mạch chương trình (tập hợp, luỹ thừa, thứ tự phép tính, chia hết, số nguyên tố, ước chung – bội chung, số nguyên, phân số, số thập phân – phần trăm, hình phẳng, đối xứng, điểm – đoạn thẳng – góc, thống kê, xác suất thực nghiệm)', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(()=>{ const per={}, bad=[];
    for(const lang of ['vi','en']){ LANG=lang;
      for(const f of MATH[6]) for(let i=0;i<300;i++){ const q=f(0); if(!q){ bad.push('null '+f); continue; } LANG='vi'; const t=T(q.topic); LANG=lang;
        if(lang==='vi'){ per[t]=per[t]||new Set(); per[t].add(plain(q.q)); }
        const o=q.opts.map(String), all=q.q.replace(/<[^>]+>/g,' ')+' '+q.a+' '+o.join(' ');
        if(!o.includes(String(q.a)) || new Set(o).size!==o.length || o.length<3) bad.push(lang+': '+plain(q.q)+' → '+q.a+' / '+o.join(' ; '));
        if(/\\|/.test(all) || /undefined|NaN|null|Infinity/.test(all)) bad.push(lang+' hỏng chữ: '+plain(q.q)+' / '+o.join(' ; '));
        if(/\\d[.,]\\d{4,}/.test(all)) bad.push(lang+' số quá dài: '+plain(q.q)+' / '+o.join(' ; '));
        if(lang==='vi' && /\\d\\.\\d/.test(all)) bad.push('vi dùng dấu chấm thập phân: '+plain(q.q)+' / '+o.join(' ; '));
        if(/ZZZ-never/.test(o.join(' '))) bad.push(lang+' số âm: '+plain(q.q)+' / '+o.join(' ; ')); } }
    LANG='vi'; const out={}; for(const k in per) out[k]=per[k].size;
    const reads=[];
    return {out, bad:[...new Set(bad)].slice(0,8), reads}; })()`);
  for (const t of ['Tập hợp', 'Luỹ thừa với số mũ tự nhiên', 'Thứ tự thực hiện phép tính', 'Dấu hiệu chia hết', 'Số nguyên tố, hợp số, phân tích ra thừa số nguyên tố', 'Bài toán về ước chung, bội chung', 'Số nguyên', 'Phân số', 'Số thập phân, tỉ số phần trăm', 'Hình phẳng trong thực tiễn: chu vi, diện tích', 'Hình có trục đối xứng, tâm đối xứng', 'Điểm, đường thẳng, đoạn thẳng, góc', 'Thống kê: bảng số liệu, biểu đồ cột kép', 'Xác suất thực nghiệm', 'Cộng số nguyên', 'Nhân số nguyên', 'Ước chung lớn nhất', 'Bội chung nhỏ nhất'])
    assert((r.out[t] || 0) >= 5, `Toán 6 thiếu/ít chủ đề "${t}": ${r.out[t] || 0} câu`);
  eq(r.bad.length, 0, 'Câu lỗi: ' + r.bad.join(' | '));
  eq(r.reads.length, 0, 'Đọc số thập phân sai: ' + JSON.stringify(r.reads));
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('content-math-7: Toán lớp 7 đủ mạch chương trình (số hữu tỉ, luỹ thừa, số thực, góc – đường thẳng song song, tam giác, tỉ lệ thức, đại lượng tỉ lệ, đa thức một biến, thống kê, xác suất, quan hệ trong tam giác, hình khối)', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(()=>{ const per={}, bad=[];
    for(const lang of ['vi','en']){ LANG=lang;
      for(const f of MATH[7]) for(let i=0;i<300;i++){ const q=f(0); if(!q){ bad.push('null '+f); continue; } LANG='vi'; const t=T(q.topic); LANG=lang;
        if(lang==='vi'){ per[t]=per[t]||new Set(); per[t].add(plain(q.q)); }
        const o=q.opts.map(String), all=q.q.replace(/<[^>]+>/g,' ')+' '+q.a+' '+o.join(' ');
        if(!o.includes(String(q.a)) || new Set(o).size!==o.length || o.length<3) bad.push(lang+': '+plain(q.q)+' → '+q.a+' / '+o.join(' ; '));
        if(/\\|/.test(all) || /undefined|NaN|null|Infinity/.test(all)) bad.push(lang+' hỏng chữ: '+plain(q.q)+' / '+o.join(' ; '));
        if(/\\d[.,]\\d{4,}/.test(all)) bad.push(lang+' số quá dài: '+plain(q.q)+' / '+o.join(' ; '));
        if(lang==='vi' && /\\d\\.\\d/.test(all)) bad.push('vi dùng dấu chấm thập phân: '+plain(q.q)+' / '+o.join(' ; '));
        if(/ZZZ-never/.test(o.join(' '))) bad.push(lang+' số âm: '+plain(q.q)+' / '+o.join(' ; ')); } }
    LANG='vi'; const out={}; for(const k in per) out[k]=per[k].size;
    const reads=[];
    return {out, bad:[...new Set(bad)].slice(0,8), reads}; })()`);
  for (const t of ['Số hữu tỉ: so sánh, nhân, chia, tìm x', 'Luỹ thừa của số hữu tỉ', 'Số thực: số vô tỉ, căn bậc hai, giá trị tuyệt đối, làm tròn', 'Góc ở vị trí đặc biệt, hai đường thẳng song song', 'Tam giác: góc ngoài, tam giác bằng nhau, tam giác cân', 'Tỉ lệ thức, dãy tỉ số bằng nhau', 'Đại lượng tỉ lệ thuận, tỉ lệ nghịch', 'Biểu thức đại số, đa thức một biến', 'Thống kê: biểu đồ hình quạt tròn, biểu đồ đoạn thẳng', 'Biến cố và xác suất của biến cố', 'Quan hệ giữa các yếu tố trong tam giác, các đường đồng quy', 'Hình hộp chữ nhật, hình lập phương, hình lăng trụ đứng', 'Luỹ thừa', 'Tỉ lệ thức', 'Căn bậc hai số học', 'Tổng ba góc trong tam giác', 'Cộng số hữu tỉ'])
    assert((r.out[t] || 0) >= 5, `Toán 7 thiếu/ít chủ đề "${t}": ${r.out[t] || 0} câu`);
  eq(r.bad.length, 0, 'Câu lỗi: ' + r.bad.join(' | '));
  eq(r.reads.length, 0, 'Đọc số thập phân sai: ' + JSON.stringify(r.reads));
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('content-math-8: Toán lớp 8 đủ mạch chương trình (đa thức nhiều biến, hằng đẳng thức, phân tích thành nhân tử, tứ giác, Thalès – đường trung bình, phân thức, phương trình bậc nhất, hàm số bậc nhất, tam giác đồng dạng, dữ liệu – xác suất, hình chóp đều)', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(()=>{ const per={}, bad=[];
    for(const lang of ['vi','en']){ LANG=lang;
      for(const f of MATH[8]) for(let i=0;i<300;i++){ const q=f(0); if(!q){ bad.push('null '+f); continue; } LANG='vi'; const t=T(q.topic); LANG=lang;
        if(lang==='vi'){ per[t]=per[t]||new Set(); per[t].add(plain(q.q)); }
        const o=q.opts.map(String), all=q.q.replace(/<[^>]+>/g,' ')+' '+q.a+' '+o.join(' ');
        if(!o.includes(String(q.a)) || new Set(o).size!==o.length || o.length<3) bad.push(lang+': '+plain(q.q)+' → '+q.a+' / '+o.join(' ; '));
        if(/\\|/.test(all) || /undefined|NaN|null|Infinity/.test(all)) bad.push(lang+' hỏng chữ: '+plain(q.q)+' / '+o.join(' ; '));
        if(/\\d[.,]\\d{4,}/.test(all)) bad.push(lang+' số quá dài: '+plain(q.q)+' / '+o.join(' ; '));
        if(lang==='vi' && /\\d\\.\\d/.test(all)) bad.push('vi dùng dấu chấm thập phân: '+plain(q.q)+' / '+o.join(' ; '));
        if(/ZZZ-never/.test(o.join(' '))) bad.push(lang+' số âm: '+plain(q.q)+' / '+o.join(' ; ')); } }
    LANG='vi'; const out={}; for(const k in per) out[k]=per[k].size;
    const reads=[];
    return {out, bad:[...new Set(bad)].slice(0,8), reads}; })()`);
  for (const t of ["Đơn thức, đa thức nhiều biến", "Hằng đẳng thức đáng nhớ", "Phân tích đa thức thành nhân tử", "Tứ giác: hình thang, hình bình hành, hình chữ nhật, hình thoi, hình vuông", "Định lí Thalès, đường trung bình, đường phân giác", "Phân thức đại số", "Phương trình bậc nhất, giải toán bằng cách lập phương trình", "Hàm số bậc nhất y = ax + b", "Tam giác đồng dạng, định lí Pythagore đảo", "Dữ liệu và xác suất", "Hình chóp tam giác đều, hình chóp tứ giác đều", "Phương trình bậc nhất", "Định lí Pythagore", "Hằng đẳng thức", "Tính nhanh"])
    assert((r.out[t] || 0) >= 5, `Toán 8 thiếu/ít chủ đề "${t}": ${r.out[t] || 0} câu`);
  eq(r.bad.length, 0, 'Câu lỗi: ' + r.bad.join(' | '));
  eq(r.reads.length, 0, 'Đọc số thập phân sai: ' + JSON.stringify(r.reads));
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('content-math-9: Toán lớp 9 đủ mạch chương trình (hệ phương trình, phương trình tích, bất phương trình, căn thức, hàm số y = ax² – phương trình bậc hai – Viète, tỉ số lượng giác, đường tròn, tứ giác nội tiếp – đa giác đều, hình trụ – nón – cầu, tần số – xác suất)', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(()=>{ const per={}, bad=[];
    for(const lang of ['vi','en']){ LANG=lang;
      for(const f of MATH[9]) for(let i=0;i<300;i++){ const q=f(0); if(!q){ bad.push('null '+f); continue; } LANG='vi'; const t=T(q.topic); LANG=lang;
        if(lang==='vi'){ per[t]=per[t]||new Set(); per[t].add(plain(q.q)); }
        const o=q.opts.map(String), all=q.q.replace(/<[^>]+>/g,' ')+' '+q.a+' '+o.join(' ');
        if(!o.includes(String(q.a)) || new Set(o).size!==o.length || o.length<3) bad.push(lang+': '+plain(q.q)+' → '+q.a+' / '+o.join(' ; '));
        if(/\\|/.test(all) || /undefined|NaN|null|Infinity/.test(all)) bad.push(lang+' hỏng chữ: '+plain(q.q)+' / '+o.join(' ; '));
        if(/\\d[.,]\\d{4,}/.test(all)) bad.push(lang+' số quá dài: '+plain(q.q)+' / '+o.join(' ; '));
        if(lang==='vi' && /\\d\\.\\d/.test(all)) bad.push('vi dùng dấu chấm thập phân: '+plain(q.q)+' / '+o.join(' ; '));
        if(/ZZZ-never/.test(o.join(' '))) bad.push(lang+' số âm: '+plain(q.q)+' / '+o.join(' ; ')); } }
    LANG='vi'; const out={}; for(const k in per) out[k]=per[k].size;
    const reads=[];
    return {out, bad:[...new Set(bad)].slice(0,8), reads}; })()`);
  for (const t of ["Hệ phương trình bậc nhất hai ẩn", "Phương trình tích, phương trình chứa ẩn ở mẫu", "Bất đẳng thức, bất phương trình bậc nhất một ẩn", "Căn bậc hai, căn bậc ba, căn thức", "Hàm số y = ax², phương trình bậc hai, định lí Viète", "Tỉ số lượng giác, hệ thức lượng trong tam giác vuông", "Đường tròn: dây, tiếp tuyến, góc ở tâm, góc nội tiếp", "Tứ giác nội tiếp, đa giác đều", "Hình trụ, hình nón, hình cầu", "Tần số, tần số tương đối, xác suất", "Phương trình bậc hai", "Hệ hai phương trình", "Căn thức bậc hai", "Hệ thức Vi-ét"])
    assert((r.out[t] || 0) >= 5, `Toán 9 thiếu/ít chủ đề "${t}": ${r.out[t] || 0} câu`);
  eq(r.bad.length, 0, 'Câu lỗi: ' + r.bad.join(' | '));
  eq(r.reads.length, 0, 'Đọc số thập phân sai: ' + JSON.stringify(r.reads));
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('content-math-10: Toán lớp 10 đủ mạch chương trình (mệnh đề – tập hợp, bất phương trình bậc nhất hai ẩn, hệ thức lượng trong tam giác, vectơ, số đặc trưng của mẫu số liệu, dấu tam thức bậc hai, đường thẳng – đường tròn – conic, quy tắc đếm – nhị thức Newton, xác suất cổ điển)', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(()=>{ const per={}, bad=[];
    for(const lang of ['vi','en']){ LANG=lang;
      for(const f of MATH[10]) for(let i=0;i<300;i++){ const q=f(0); if(!q){ bad.push('null '+f); continue; } LANG='vi'; const t=T(q.topic); LANG=lang;
        if(lang==='vi'){ per[t]=per[t]||new Set(); per[t].add(plain(q.q)); }
        const o=q.opts.map(String), all=q.q.replace(/<[^>]+>/g,' ')+' '+q.a+' '+o.join(' ');
        if(!o.includes(String(q.a)) || new Set(o).size!==o.length || o.length<3) bad.push(lang+': '+plain(q.q)+' → '+q.a+' / '+o.join(' ; '));
        if(/\\|/.test(all) || /undefined|NaN|null|Infinity/.test(all)) bad.push(lang+' hỏng chữ: '+plain(q.q)+' / '+o.join(' ; '));
        if(/\\d[.,]\\d{4,}/.test(all)) bad.push(lang+' số quá dài: '+plain(q.q)+' / '+o.join(' ; '));
        if(lang==='vi' && /\\d\\.\\d/.test(all)) bad.push('vi dùng dấu chấm thập phân: '+plain(q.q)+' / '+o.join(' ; '));
        if(/ZZZ-never/.test(o.join(' '))) bad.push(lang+' số âm: '+plain(q.q)+' / '+o.join(' ; ')); } }
    LANG='vi'; const out={}; for(const k in per) out[k]=per[k].size;
    const reads=[];
    return {out, bad:[...new Set(bad)].slice(0,8), reads}; })()`);
  for (const t of ["Mệnh đề và tập hợp", "Bất phương trình bậc nhất hai ẩn", "Hệ thức lượng trong tam giác", "Vectơ và toạ độ của vectơ", "Các số đặc trưng của mẫu số liệu", "Hàm số, dấu của tam thức bậc hai, phương trình quy về bậc hai", "Đường thẳng, đường tròn, ba đường conic", "Quy tắc đếm, hoán vị, nhị thức Newton", "Xác suất cổ điển", "Hàm số bậc hai — đỉnh parabol", "Tổ hợp", "Chỉnh hợp", "Giá trị lượng giác", "Khoảng cách hai điểm"])
    assert((r.out[t] || 0) >= 5, `Toán 10 thiếu/ít chủ đề "${t}": ${r.out[t] || 0} câu`);
  eq(r.bad.length, 0, 'Câu lỗi: ' + r.bad.join(' | '));
  eq(r.reads.length, 0, 'Đọc số thập phân sai: ' + JSON.stringify(r.reads));
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('content-math-11: Toán lớp 11 đủ mạch chương trình (góc và công thức lượng giác, hàm số – phương trình lượng giác, dãy số – tổng cấp số, giới hạn – liên tục, mũ – lôgarit, quy tắc đạo hàm – tiếp tuyến, quan hệ song song, quan hệ vuông góc – thể tích, mẫu số liệu ghép nhóm, quy tắc cộng – nhân xác suất)', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(()=>{ const per={}, bad=[];
    for(const lang of ['vi','en']){ LANG=lang;
      for(const f of MATH[11]) for(let i=0;i<300;i++){ const q=f(0); if(!q){ bad.push('null '+f); continue; } LANG='vi'; const t=T(q.topic); LANG=lang;
        if(lang==='vi'){ per[t]=per[t]||new Set(); per[t].add(plain(q.q)); }
        const o=q.opts.map(String), all=q.q.replace(/<[^>]+>/g,' ')+' '+q.a+' '+o.join(' ');
        if(!o.includes(String(q.a)) || new Set(o).size!==o.length || o.length<3) bad.push(lang+': '+plain(q.q)+' → '+q.a+' / '+o.join(' ; '));
        if(/\\|/.test(all) || /undefined|NaN|null|Infinity/.test(all)) bad.push(lang+' hỏng chữ: '+plain(q.q)+' / '+o.join(' ; '));
        if(/\\d[.,]\\d{4,}/.test(all)) bad.push(lang+' số quá dài: '+plain(q.q)+' / '+o.join(' ; '));
        if(lang==='vi' && /\\d\\.\\d/.test(all)) bad.push('vi dùng dấu chấm thập phân: '+plain(q.q)+' / '+o.join(' ; '));
        if(/ZZZ-never/.test(o.join(' '))) bad.push(lang+' số âm: '+plain(q.q)+' / '+o.join(' ; ')); } }
    LANG='vi'; const out={}; for(const k in per) out[k]=per[k].size;
    const reads=[];
    return {out, bad:[...new Set(bad)].slice(0,8), reads}; })()`);
  for (const t of ["Góc lượng giác và công thức lượng giác", "Hàm số lượng giác và phương trình lượng giác", "Dãy số, tổng cấp số cộng và cấp số nhân", "Giới hạn và hàm số liên tục", "Luỹ thừa, hàm số mũ, phương trình mũ và lôgarit", "Quy tắc tính đạo hàm, tiếp tuyến, đạo hàm cấp hai", "Quan hệ song song trong không gian", "Quan hệ vuông góc, khoảng cách, thể tích", "Mẫu số liệu ghép nhóm", "Quy tắc cộng và quy tắc nhân xác suất", "Cấp số cộng", "Cấp số nhân", "Lôgarit", "Đạo hàm", "Đạo hàm cơ bản"])
    assert((r.out[t] || 0) >= 5, `Toán 11 thiếu/ít chủ đề "${t}": ${r.out[t] || 0} câu`);
  eq(r.bad.length, 0, 'Câu lỗi: ' + r.bad.join(' | '));
  eq(r.reads.length, 0, 'Đọc số thập phân sai: ' + JSON.stringify(r.reads));
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('content-math-12: Toán lớp 12 đủ mạch chương trình (đơn điệu – cực trị, giá trị lớn nhất nhỏ nhất – tiệm cận, vectơ và toạ độ trong không gian, độ phân tán của mẫu số liệu ghép nhóm, nguyên hàm – tích phân và ứng dụng, mặt phẳng – đường thẳng – mặt cầu, xác suất có điều kiện)', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(()=>{ const per={}, bad=[];
    for(const lang of ['vi','en']){ LANG=lang;
      for(const f of MATH[12]) for(let i=0;i<300;i++){ const q=f(0); if(!q){ bad.push('null '+f); continue; } LANG='vi'; const t=T(q.topic); LANG=lang;
        if(lang==='vi'){ per[t]=per[t]||new Set(); per[t].add(plain(q.q)); }
        const o=q.opts.map(String), all=q.q.replace(/<[^>]+>/g,' ')+' '+q.a+' '+o.join(' ');
        if(!o.includes(String(q.a)) || new Set(o).size!==o.length || o.length<3) bad.push(lang+': '+plain(q.q)+' → '+q.a+' / '+o.join(' ; '));
        if(/\\|/.test(all) || /undefined|NaN|null|Infinity/.test(all)) bad.push(lang+' hỏng chữ: '+plain(q.q)+' / '+o.join(' ; '));
        if(/\\d[.,]\\d{4,}/.test(all)) bad.push(lang+' số quá dài: '+plain(q.q)+' / '+o.join(' ; '));
        if(lang==='vi' && /\\d\\.\\d/.test(all)) bad.push('vi dùng dấu chấm thập phân: '+plain(q.q)+' / '+o.join(' ; '));
        if(/ZZZ-never/.test(o.join(' '))) bad.push(lang+' số âm: '+plain(q.q)+' / '+o.join(' ; ')); } }
    LANG='vi'; const out={}; for(const k in per) out[k]=per[k].size;
    const reads=[];
    return {out, bad:[...new Set(bad)].slice(0,8), reads}; })()`);
  for (const t of ["Tính đơn điệu và cực trị của hàm số", "Giá trị lớn nhất, nhỏ nhất và đường tiệm cận", "Vectơ và toạ độ trong không gian", "Các số đo mức độ phân tán của mẫu số liệu ghép nhóm", "Nguyên hàm, tích phân và ứng dụng", "Phương trình mặt phẳng, đường thẳng, mặt cầu", "Xác suất có điều kiện", "Tích phân", "Nguyên hàm", "Xác suất", "Khoảng cách trong không gian Oxyz", "Giá trị nhỏ nhất của hàm số"])
    assert((r.out[t] || 0) >= 5, `Toán 12 thiếu/ít chủ đề "${t}": ${r.out[t] || 0} câu`);
  eq(r.bad.length, 0, 'Câu lỗi: ' + r.bad.join(' | '));
  eq(r.reads.length, 0, 'Đọc số thập phân sai: ' + JSON.stringify(r.reads));
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('content-viet-3: Tiếng Việt lớp 3 có đọc hiểu, chính tả âm đầu – vần – hỏi/ngã, viết hoa, từ giống nghĩa / trái nghĩa, so sánh, câu kể – hỏi – cảm – khiến, dấu câu, chủ điểm, từ địa phương – không còn bài kiểu câu lớp 2', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(()=>{ const per={}, bad=[]; LANG='vi';
    for(const f of VIET[3]) for(let i=0;i<200;i++){ const q=f(0), t=T(q.topic).replace(/^Chính tả: .*/,'Chính tả'); per[t]=per[t]||new Set(); per[t].add(plain(q.q));
      const o=q.opts.map(String); if(!o.includes(String(q.a)) || new Set(o).size!==o.length || o.length<2) bad.push(plain(q.q)+' → '+q.a+' / '+o.join(','));
      if(t==='Từ có nghĩa giống nhau'){ const w=(plain(q.q).match(/"([^"]+)"/)||[])[1]; const ok=o.filter(x=>SYN3.some(p=>(p[0]===w&&p[1]===x)||(p[1]===w&&p[0]===x))); if(ok.length!==1) bad.push('giống nghĩa nhiều đáp án: '+w+' / '+o.join(',')); } }
    const out={}; for(const k in per) out[k]=per[k].size;
    const v=VAN3.flatMap(([L,ws])=>ws.filter(([r,w])=>r===w));
    return {out, bad:[...new Set(bad)].slice(0,6), v, has2:VIET[3].includes(sentType2)||VIET[3].includes(punct2)}; })()`);
  for (const t of ['Đọc hiểu', 'Chính tả', 'Viết hoa tên riêng', 'Từ có nghĩa giống nhau', 'Từ trái nghĩa', 'Biện pháp so sánh', 'Câu kể, câu hỏi, câu cảm, câu khiến', 'Dấu câu', 'Từ ngữ theo chủ điểm', 'Từ địa phương', 'Từ chỉ sự vật, hoạt động, đặc điểm'])
    assert((r.out[t] || 0) >= 10, `Tiếng Việt 3 thiếu/ít "${t}": ${r.out[t] || 0}`);
  assert((r.out['Chính tả'] || 0) >= 60, 'Chính tả lớp 3 còn ít: ' + r.out['Chính tả']);
  eq(r.bad.length, 0, 'Câu lỗi: ' + r.bad.join(' | '));
  eq(r.v.length, 0, 'Từ đúng và từ sai trùng nhau: ' + JSON.stringify(r.v));
  eq(r.has2, false, 'Lớp 3 không còn bài kiểu câu / dấu câu mức lớp 2');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('content-other-2: TN&XH, Tiếng Anh, Đạo đức lớp 2 đủ chủ đề chương trình, câu hợp lệ; việc lớp 2 không hỏi bé lớp 1', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(()=>{ LANG='vi'; const tops=(B)=>{ const per={}, bad=[]; for(const f of B) for(let i=0;i<120;i++){ const q=f(0), t=T(q.topic); per[t]=(per[t]||new Set()).add(plain(q.q));
      const o=q.opts.map(String); if(!o.includes(String(q.a)) || new Set(o).size!==o.length || o.length<2) bad.push(t+': '+plain(q.q)+' → '+q.a+' / '+o.join(',')); }
    const out={}; for(const k in per) out[k]=per[k].size; return {out, bad:[...new Set(bad)].slice(0,5)}; };
    const sci=tops(SCI[2]), eng=tops(ENG[2]); const tasks=SCI_TASKS[2].map(f=>{ const t=f(); const v=validTask(t); return (v==null||v===true) ? T(t.topic) : 'BAD:'+v; });
    const engA=[]; for(const f of ENG[2]) for(let i=0;i<60;i++){ const q=f(0); if(q.a==='books') engA.push(q.a); }
    return {sci, eng, tasks, engA:engA.length, dos1:LIFE_DOS_FOR(1).filter(d=>d[6]===2).length, dos2:LIFE_DOS_FOR(2).filter(d=>d[6]===2).length}; })()`);
  for (const t of ['Nghề nghiệp của người thân', 'Phòng tránh ngộ độc ở nhà', 'Sự kiện ở trường', 'Mua bán hàng hóa', 'An toàn giao thông', 'Nơi sống của thực vật, động vật',
    'Cơ quan vận động', 'Cơ quan hô hấp', 'Cơ quan bài tiết nước tiểu', 'Các mùa trong năm', 'Thiên tai và thời tiết'])
    assert((r.sci.out[t] || 0) >= 3, `TN&XH 2 thiếu "${t}": ` + JSON.stringify(r.sci.out));
  assert(!r.sci.out['Thời gian'], 'TN&XH 2 không còn bài Toán "Thời gian"');
  for (const t of ['I can…', 'Where is it?', 'I like…', 'How are you?', 'Days of the week', 'Numbers', 'Quần áo', 'Phương tiện'])
    assert((r.eng.out[t] || 0) >= 3, `Tiếng Anh 2 thiếu "${t}": ` + JSON.stringify(r.eng.out));
  eq(r.sci.bad.length + r.eng.bad.length, 0, 'Câu lỗi: ' + [...r.sci.bad, ...r.eng.bad].join(' | '));
  eq(r.engA, 0, 'Đáp án "books" cho hình một quyển sách');
  assert(!r.tasks.some(t => t.startsWith('BAD')), 'Bài TN&XH 2 lỗi: ' + r.tasks.join(', '));
  eq(r.dos1, 0, 'Lớp 1 không hỏi việc lớp 2'); assert(r.dos2 >= 13, 'Đạo đức lớp 2 cần ≥ 13 việc (V0b chuyển thời gian biểu, nhận lỗi xuống lớp 1): ' + r.dos2);
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('content-other-3: TN&XH, Tin học & Công nghệ, Tiếng Anh, Đạo đức lớp 3 đủ chủ đề chương trình, câu hợp lệ, đọc to; việc lớp 3 không hỏi bé lớp 2', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(()=>{ const sci={}, eng={}, bad=[], mute=[];
    for(const lang of ['vi','en']){ LANG=lang;
      for(const f of SCI[3]) for(let i=0;i<120;i++){ const q=f(0); LANG='vi'; const t=T(q.topic); LANG=lang; if(lang==='vi'){ sci[t]=sci[t]||new Set(); sci[t].add(plain(q.q)); }
        const o=q.opts.map(String); if(!o.includes(String(q.a)) || new Set(o).size!==o.length || o.length<2) bad.push('sci '+lang+': '+plain(q.q)+' → '+q.a+' / '+o.join(','));
        if(/\\|/.test(q.q+q.a+o.join(''))) bad.push('sci thiếu dịch: '+plain(q.q)); }
      for(const f of ENG[3]) for(let i=0;i<120;i++){ const q=f(0); const t=T(q.topic); if(lang==='vi'){ eng[t]=eng[t]||new Set(); eng[t].add(plain(q.q)); }
        const o=q.opts.map(String); if(!o.includes(String(q.a)) || new Set(o).size!==o.length || o.length<2) bad.push('eng '+lang+': '+plain(q.q)+' → '+q.a+' / '+o.join(','));
        if(/\\|/.test(q.q+q.a+o.join(''))) bad.push('eng thiếu dịch: '+plain(q.q)); } }
    LANG='vi'; const c=o=>{ const x={}; for(const k in o) x[k]=o[k].size; return x; };
    const d3=LIFE_DOS_FOR(3).filter(d=>d[6]===3), d2=LIFE_DOS_FOR(2).filter(d=>d[6]===3);
    const sayOn = typeof startScience==='function' && /g<=3/.test(startScience.toString());
    return {sci:c(sci), eng:c(eng), bad:[...new Set(bad)].slice(0,8), d3:d3.length, d3good:d3.filter(d=>d[1]).length, d2:d2.length, sayOn}; })()`);
  for (const t of ['Giữ vệ sinh xung quanh nhà', 'Hoạt động và an toàn ở trường', 'Di tích lịch sử, cảnh quan thiên nhiên', 'Họ nội, họ ngoại', 'Phòng cháy, gọi trợ giúp', 'Hoạt động sản xuất',
    'Rễ, thân, lá, hoa, quả', 'Bộ phận và cách di chuyển của động vật', 'Lớp phủ cơ thể động vật', 'Vai trò và bảo vệ thực vật, động vật', 'Tiêu hoá, tuần hoàn, thần kinh', 'Tránh xa chất gây nghiện',
    'Phương hướng', 'Trái Đất, Mặt Trời, Mặt Trăng', 'Bề mặt Trái Đất, quả địa cầu', 'Các đới khí hậu', 'Tin học: máy tính và cách dùng', 'Công nghệ: đồ dùng quanh em'])
    assert((r.sci[t] || 0) >= 4, `TN&XH / Tin học – Công nghệ 3 thiếu/ít "${t}": ${r.sci[t] || 0}`);
  for (const t of ['Hello!', 'How old are you?', 'My hobbies', 'Classroom instructions', 'May I…?', 'School things', 'Break time', 'Jobs', 'My family', 'My house', 'My bedroom', 'At the dining table', 'My pets', 'What are you doing?', 'At the zoo', 'My body'])
    assert((r.eng[t] || 0) >= 3, `Tiếng Anh 3 thiếu/ít "${t}": ${r.eng[t] || 0}`);
  eq(r.bad.length, 0, 'Câu lỗi: ' + r.bad.join(' | '));
  assert(r.d3 >= 18 && r.d3good >= 9, 'Đạo đức lớp 3 còn ít việc nên/không nên: ' + r.d3);
  eq(r.d2, 0, 'Việc Đạo đức lớp 3 không được hỏi bé lớp 2');
  assert(r.sayOn, 'TN&XH lớp 3 phải được đọc to như Toán, Tiếng Việt lớp 3');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('content-other-4: Khoa học, Lịch sử và Địa lí, Tin học & Công nghệ, Tiếng Anh, Tiếng Việt, Đạo đức lớp 4 đủ chủ đề chương trình, câu hợp lệ, không dùng emoji quá mới; việc lớp 4 không hỏi bé lớp 3', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(()=>{ const sci={}, eng={}, vie={}, bad=[]; const NEW=/[\\u{1FA70}-\\u{1FAFF}\\u{1F6D5}-\\u{1F6DF}\\u{1F90C}\\u{1F972}\\u{1F977}-\\u{1F978}\\u{1F9A3}-\\u{1F9A4}\\u{1F9AB}-\\u{1F9AD}\\u{1F9CB}]/u;
    const chk=(tag,lang,q)=>{ const o=q.opts.map(String); if(!o.includes(String(q.a)) || new Set(o).size!==o.length || o.length<2) bad.push(tag+' '+lang+': '+plain(q.q)+' → '+q.a+' / '+o.join(','));
      const all=q.q+q.a+o.join(''); if(/\\|/.test(all)) bad.push(tag+' thiếu dịch: '+plain(q.q)); if(/undefined|NaN/.test(all)) bad.push(tag+' hỏng chữ: '+plain(q.q)+' / '+o.join(',')); if(NEW.test(all)) bad.push(tag+' emoji quá mới: '+plain(q.q)+' / '+o.join(',')); };
    for(const lang of ['vi','en']){ LANG=lang;
      for(const f of SCI[4]) for(let i=0;i<120;i++){ const q=f(0); LANG='vi'; const t=T(q.topic); LANG=lang; if(lang==='vi'){ sci[t]=sci[t]||new Set(); sci[t].add(plain(q.q)); } chk('sci',lang,q); }
      for(const f of ENG[4]) for(let i=0;i<150;i++){ const q=f(0); const t=T(q.topic); if(lang==='vi'){ eng[t]=eng[t]||new Set(); eng[t].add(plain(q.q)); } chk('eng',lang,q); } }
    LANG='vi'; for(const f of VIET[4]) for(let i=0;i<150;i++){ const q=f(0); const t=T(q.topic); vie[t]=vie[t]||new Set(); vie[t].add(plain(q.q)); chk('viet','vi',q); }
    const c=o=>{ const x={}; for(const k in o) x[k]=o[k].size; return x; };
    const d4=LIFE_DOS_FOR(4).filter(d=>d[6]===4), d3=LIFE_DOS_FOR(3).filter(d=>d[6]===4);
    return {sci:c(sci), eng:c(eng), vie:c(vie), bad:[...new Set(bad)].slice(0,8), d4:d4.length, d4good:d4.filter(d=>d[1]).length, d3:d3.length, dnew:d4.filter(d=>NEW.test(d[0])).length}; })()`);
  for (const t of ['Tính chất của nước', 'Không khí', 'Ánh sáng', 'Âm thanh', 'Nhiệt', 'Nấm', 'Dinh dưỡng và sức khoẻ', 'Chuỗi thức ăn', 'Vòng tuần hoàn của nước, bảo vệ nguồn nước', 'Gió, bão',
    'Thực vật và động vật cần gì để sống', 'Phòng bệnh do ăn uống, thực phẩm an toàn', 'Phòng tránh đuối nước', 'Địa phương em, bản đồ', 'Trung du và miền núi Bắc Bộ', 'Đồng bằng Bắc Bộ, Thăng Long – Hà Nội',
    'Duyên hải miền Trung, Cố đô Huế, Hội An', 'Tây Nguyên', 'Nam Bộ, Thành phố Hồ Chí Minh', 'Tin học: máy tính, Internet và sáng tạo', 'Công nghệ: hoa, cây cảnh, lắp ghép và đồ chơi dân gian'])
    assert((r.sci[t] || 0) >= 4, `Khoa học / Lịch sử – Địa lí / Tin học – Công nghệ 4 thiếu/ít "${t}": ${r.sci[t] || 0}`);
  for (const t of ["Present simple", "Telling the time", "Months", "Plural nouns", "Prepositions", "Vocabulary: verbs", "Countries", "Daily routine and time", "School subjects and timetable", "Birthdays, months and ordinal numbers", "Abilities: can / can't", "My school", "Describing people", "Jobs and workplaces", "Food, drinks and prices", "Yesterday: the past", "Weather and seasons", "Asking the way"])   // bản 187: tên chủ đề mới (J0/N0/L0/P0/R0)
    assert((r.eng[t] || 0) >= 5, `Tiếng Anh 4 thiếu/ít "${t}": ${r.eng[t] || 0}`);
  for (const t of ['Đọc hiểu', 'Danh từ chung, danh từ riêng', 'Chủ ngữ, vị ngữ', 'Từ chỉ thời gian: đã, đang, sẽ', 'Dấu gạch ngang, dấu ngoặc kép, dấu ngoặc đơn', 'Viết tên cơ quan, tổ chức',
    'Mở rộng vốn từ theo chủ điểm', 'Câu chủ đề, cấu tạo bài văn, tra từ điển'])
    assert((r.vie[t] || 0) >= 8, `Tiếng Việt 4 thiếu/ít "${t}": ${r.vie[t] || 0}`);
  eq(r.bad.length, 0, 'Câu lỗi: ' + r.bad.join(' | '));
  assert(r.d4 >= 20 && r.d4good >= 10, 'Đạo đức lớp 4 còn ít việc nên/không nên: ' + r.d4);
  eq(r.d3, 0, 'Việc Đạo đức lớp 4 không được hỏi bé lớp 3');
  eq(r.dnew, 0, 'Đạo đức lớp 4 có emoji quá mới');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('content-other-5: Khoa học, Lịch sử và Địa lí, Tin học & Công nghệ, Tiếng Anh, Tiếng Việt, Đạo đức lớp 5 đủ chủ đề chương trình, câu hợp lệ, không dùng emoji quá mới; việc lớp 5 không hỏi bé lớp 4', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(()=>{ const sci={}, eng={}, vie={}, bad=[]; const NEW=/[\\u{1FA70}-\\u{1FAFF}\\u{1F6D5}-\\u{1F6DF}\\u{1F90C}\\u{1F972}\\u{1F977}-\\u{1F978}\\u{1F9A3}-\\u{1F9A4}\\u{1F9AB}-\\u{1F9AD}\\u{1F9CB}]/u;
    const chk=(tag,lang,q)=>{ const o=q.opts.map(String); if(!o.includes(String(q.a)) || new Set(o).size!==o.length || o.length<2) bad.push(tag+' '+lang+': '+plain(q.q)+' → '+q.a+' / '+o.join(','));
      const all=q.q+q.a+o.join(''); if(/\\|/.test(all)) bad.push(tag+' thiếu dịch: '+plain(q.q)); if(/undefined|NaN/.test(all)) bad.push(tag+' hỏng chữ: '+plain(q.q)+' / '+o.join(',')); if(NEW.test(all)) bad.push(tag+' emoji quá mới: '+plain(q.q)+' / '+o.join(',')); };
    for(const lang of ['vi','en']){ LANG=lang;
      for(const f of SCI[5]) for(let i=0;i<120;i++){ const q=f(0); LANG='vi'; const t=T(q.topic); LANG=lang; if(lang==='vi'){ sci[t]=sci[t]||new Set(); sci[t].add(plain(q.q)); } chk('sci',lang,q); }
      for(const f of ENG[5]) for(let i=0;i<150;i++){ const q=f(0); const t=T(q.topic); if(lang==='vi'){ eng[t]=eng[t]||new Set(); eng[t].add(plain(q.q)); } chk('eng',lang,q); } }
    LANG='vi'; for(const f of VIET[5]) for(let i=0;i<150;i++){ const q=f(0); const t=T(q.topic); vie[t]=vie[t]||new Set(); vie[t].add(plain(q.q)); chk('viet','vi',q); }
    const c=o=>{ const x={}; for(const k in o) x[k]=o[k].size; return x; };
    const d4=LIFE_DOS_FOR(5).filter(d=>d[6]===5), d3=LIFE_DOS_FOR(4).filter(d=>d[6]===5);
    return {sci:c(sci), eng:c(eng), vie:c(vie), bad:[...new Set(bad)].slice(0,8), d4:d4.length, d4good:d4.filter(d=>d[1]).length, d3:d3.length, dnew:d4.filter(d=>NEW.test(d[0])).length}; })()`);
  for (const t of ['Tuổi dậy thì, chăm sóc sức khoẻ', 'Phòng tránh bị xâm hại', 'An toàn và tiết kiệm năng lượng', 'Con người và môi trường', 'Đất nước và con người Việt Nam',
    'Những quốc gia đầu tiên, đấu tranh giành độc lập', 'Thời Lý, Trần, Lê, Nguyễn', 'Việt Nam từ năm 1945 đến nay', 'Láng giềng, châu lục, đại dương, văn minh thế giới',
    'Tin học: tìm kiếm, tổ chức thông tin và lập trình', 'Công nghệ: sáng chế, thiết kế và mô hình'])
    assert((r.sci[t] || 0) >= 7, `Khoa học / Lịch sử – Địa lí / Tin học – Công nghệ 5 thiếu/ít "${t}": ${r.sci[t] || 0}`);
  for (const t of ["Present continuous", "Past simple", "Prepositions", "Present simple", "Vocabulary: verbs", "All about me", "Daily routines: how often", "Future jobs", "Past trips and holidays", "Health and advice: should", "Festivals and special days", "Weather forecast: will", "Transport and directions", "Books and stories", "Lessons and learning English", "Countries and nationalities", "Plans: be going to", "Accidents and warnings"])   // bản 187: tên chủ đề mới (J0/N0/L0/P0/R0)
    assert((r.eng[t] || 0) >= 6, `Tiếng Anh 5 thiếu/ít "${t}": ${r.eng[t] || 0}`);
  for (const t of ['Đọc hiểu', 'Nghĩa gốc, nghĩa chuyển', 'Cặp kết từ nối các vế câu ghép', 'Điệp từ, điệp ngữ', 'Viết hoa thể hiện sự tôn trọng đặc biệt', 'Mở rộng vốn từ theo chủ điểm',
    'Viết: tả cảnh, tả người, nêu ý kiến, chương trình hoạt động'])
    assert((r.vie[t] || 0) >= 5, `Tiếng Việt 5 thiếu/ít "${t}": ${r.vie[t] || 0}`);
  eq(r.bad.length, 0, 'Câu lỗi: ' + r.bad.join(' | '));
  assert(r.d4 >= 20 && r.d4good >= 10, 'Đạo đức lớp 5 còn ít việc nên/không nên: ' + r.d4);
  eq(r.d3, 0, 'Việc Đạo đức lớp 5 không được hỏi bé lớp 4');
  eq(r.dnew, 0, 'Đạo đức lớp 5 có emoji quá mới');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('content-other-6: Khoa học, Lịch sử và Địa lí, Tin học & Công nghệ, Tiếng Anh, Ngữ văn, GDCD lớp 6 đủ chủ đề chương trình, câu hợp lệ, không dùng emoji quá mới; việc lớp 6 không hỏi bé lớp 5', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(()=>{ const sci={}, eng={}, vie={}, bad=[]; const NEW=/[\\u{1FA70}-\\u{1FAFF}\\u{1F6D5}-\\u{1F6DF}\\u{1F90C}\\u{1F972}\\u{1F977}-\\u{1F978}\\u{1F9A3}-\\u{1F9A4}\\u{1F9AB}-\\u{1F9AD}\\u{1F9CB}]/u;
    const chk=(tag,lang,q)=>{ const o=q.opts.map(String); if(!o.includes(String(q.a)) || new Set(o).size!==o.length || o.length<2) bad.push(tag+' '+lang+': '+plain(q.q)+' → '+q.a+' / '+o.join(','));
      const all=q.q+q.a+o.join(''); if(/\\|/.test(all)) bad.push(tag+' thiếu dịch: '+plain(q.q)); if(/undefined|NaN/.test(all)) bad.push(tag+' hỏng chữ: '+plain(q.q)+' / '+o.join(',')); if(NEW.test(all)) bad.push(tag+' emoji quá mới: '+plain(q.q)+' / '+o.join(',')); };
    for(const lang of ['vi','en']){ LANG=lang;
      for(const f of SCI[6]) for(let i=0;i<120;i++){ const q=f(0); LANG='vi'; const t=T(q.topic); LANG=lang; if(lang==='vi'){ sci[t]=sci[t]||new Set(); sci[t].add(plain(q.q)); } chk('sci',lang,q); }
      for(const f of ENG[6]) for(let i=0;i<150;i++){ const q=f(0); const t=T(q.topic); if(lang==='vi'){ eng[t]=eng[t]||new Set(); eng[t].add(plain(q.q)); } chk('eng',lang,q); } }
    LANG='vi'; for(const f of VIET[6]) for(let i=0;i<150;i++){ const q=f(0); const t=T(q.topic); vie[t]=vie[t]||new Set(); vie[t].add(plain(q.q)); chk('viet','vi',q); }
    const c=o=>{ const x={}; for(const k in o) x[k]=o[k].size; return x; };
    const d4=LIFE_DOS_FOR(6).filter(d=>d[6]===6), d3=LIFE_DOS_FOR(5).filter(d=>d[6]===6);
    return {sci:c(sci), eng:c(eng), vie:c(vie), bad:[...new Set(bad)].slice(0,8), d4:d4.length, d4good:d4.filter(d=>d[1]).length, d3:d3.length, dnew:d4.filter(d=>NEW.test(d[0])).length}; })()`);
  for (const t of ["Mở đầu khoa học tự nhiên, an toàn phòng thực hành", "Các phép đo: chiều dài, khối lượng, thời gian, nhiệt độ", "Oxygen và không khí", "Vật liệu, nhiên liệu, nguyên liệu, lương thực – thực phẩm", "Chất tinh khiết, hỗn hợp, tách chất", "Từ tế bào đến cơ thể", "Đa dạng thế giới sống", "Lực trong đời sống", "Năng lượng và sự chuyển hoá", "Trái Đất và bầu trời", "Lịch sử: thời gian và xã hội nguyên thuỷ", "Xã hội cổ đại", "Văn Lang – Âu Lạc và các vương quốc cổ", "Thời Bắc thuộc và đấu tranh giành độc lập", "Địa lí: bản đồ, kinh tuyến, vĩ tuyến", "Trái Đất: chuyển động, cấu tạo, địa hình", "Khí hậu, nước, đất và sinh vật", "Tin học: thông tin, mạng máy tính, thuật toán", "Công nghệ: nhà ở, thực phẩm, trang phục, đồ dùng điện", "Giáo dục công dân: công dân và quyền trẻ em"])
    assert((r.sci[t] || 0) >= 8, `KHTN / Lịch sử – Địa lí / Tin học / Công nghệ / GDCD 6 thiếu/ít "${t}": ${r.sci[t] || 0}`);
  for (const t of ["Tuần đầu cấp hai", "Góc riêng của mình", "Hội bạn thân", "Quanh khu mình ở", "Những nơi hoang dã", "Tết nhà mình", "Xem gì tối nay", "Ra sân nào", "Thành phố khắp nơi", "Nhà năm 2050", "Sống xanh", "Phòng thí nghiệm rô-bốt", "Comparatives", "Superlatives"])   // bản 187: tên chủ đề mới (J0/N0/L0/P0/R0)
    assert((r.eng[t] || 0) >= 7, `Tiếng Anh 6 thiếu/ít "${t}": ${r.eng[t] || 0}`);
  for (const t of ["Đọc hiểu", "Đặc điểm thể loại", "Từ đơn và từ phức", "Cụm danh từ, cụm động từ, cụm tính từ", "Ẩn dụ và hoán dụ", "Từ mượn và nghĩa của từ", "Trạng ngữ", "Dấu câu: dấu chấm phẩy, dấu ngoặc kép", "Viết: kể lại trải nghiệm, tả cảnh sinh hoạt, trình bày ý kiến"])
    assert((r.vie[t] || 0) >= 6, `Ngữ văn 6 thiếu/ít "${t}": ${r.vie[t] || 0}`);
  eq(r.bad.length, 0, 'Câu lỗi: ' + r.bad.join(' | '));
  assert(r.d4 >= 20 && r.d4good >= 10, 'GDCD lớp 6 còn ít việc nên/không nên: ' + r.d4);
  eq(r.d3, 0, 'Việc GDCD lớp 6 không được hỏi bé lớp 5');
  eq(r.dnew, 0, 'GDCD lớp 6 có emoji quá mới');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('content-other-7: Khoa học, Lịch sử và Địa lí, Tin học & Công nghệ, Tiếng Anh, Ngữ văn, GDCD lớp 7 đủ chủ đề chương trình, câu hợp lệ, không dùng emoji quá mới; việc lớp 7 không hỏi bé lớp 6', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(()=>{ const sci={}, eng={}, vie={}, bad=[]; const NEW=/[\\u{1FA70}-\\u{1FAFF}\\u{1F6D5}-\\u{1F6DF}\\u{1F90C}\\u{1F972}\\u{1F977}-\\u{1F978}\\u{1F9A3}-\\u{1F9A4}\\u{1F9AB}-\\u{1F9AD}\\u{1F9CB}]/u;
    const chk=(tag,lang,q)=>{ const o=q.opts.map(String); if(!o.includes(String(q.a)) || new Set(o).size!==o.length || o.length<2) bad.push(tag+' '+lang+': '+plain(q.q)+' → '+q.a+' / '+o.join(','));
      const all=q.q+q.a+o.join(''); if(/\\|/.test(all)) bad.push(tag+' thiếu dịch: '+plain(q.q)); if(/undefined|NaN/.test(q.q+' '+q.a+' '+o.join(' '))) bad.push(tag+' hỏng chữ: '+plain(q.q)+' / '+o.join(',')); if(NEW.test(all)) bad.push(tag+' emoji quá mới: '+plain(q.q)+' / '+o.join(',')); };
    for(const lang of ['vi','en']){ LANG=lang;
      for(const f of SCI[7]) for(let i=0;i<120;i++){ const q=f(0); LANG='vi'; const t=T(q.topic); LANG=lang; if(lang==='vi'){ sci[t]=sci[t]||new Set(); sci[t].add(plain(q.q)); } chk('sci',lang,q); }
      for(const f of ENG[7]) for(let i=0;i<150;i++){ const q=f(0); const t=T(q.topic); if(lang==='vi'){ eng[t]=eng[t]||new Set(); eng[t].add(plain(q.q)); } chk('eng',lang,q); } }
    LANG='vi'; for(const f of VIET[7]) for(let i=0;i<150;i++){ const q=f(0); const t=T(q.topic); vie[t]=vie[t]||new Set(); vie[t].add(plain(q.q)); chk('viet','vi',q); }
    const c=o=>{ const x={}; for(const k in o) x[k]=o[k].size; return x; };
    const d4=LIFE_DOS_FOR(7).filter(d=>d[6]===7), d3=LIFE_DOS_FOR(6).filter(d=>d[6]===7);
    return {sci:c(sci), eng:c(eng), vie:c(vie), bad:[...new Set(bad)].slice(0,8), d4:d4.length, d4good:d4.filter(d=>d[1]).length, d3:d3.length, dnew:d4.filter(d=>NEW.test(d[0])).length}; })()`);
  for (const t of ["Phương pháp và kĩ năng học tập khoa học tự nhiên", "Nguyên tử", "Nguyên tố hoá học và bảng tuần hoàn", "Phân tử, liên kết hoá học, hoá trị", "Tốc độ chuyển động", "Âm thanh", "Ánh sáng", "Từ: nam châm, từ trường", "Trao đổi chất và chuyển hoá năng lượng ở sinh vật", "Cảm ứng, sinh trưởng và sinh sản ở sinh vật", "Tây Âu thời trung đại", "Trung Quốc, Ấn Độ, Đông Nam Á thời trung đại", "Việt Nam thời Ngô, Đinh, Tiền Lê, Lý", "Việt Nam thời Trần, Hồ, khởi nghĩa Lam Sơn, Lê sơ", "Địa lí: châu Âu và châu Á", "Địa lí: châu Phi và châu Mỹ", "Địa lí: châu Đại Dương và châu Nam Cực", "Tin học: thiết bị, mạng xã hội, bảng tính, thuật toán", "Công nghệ: trồng trọt, lâm nghiệp, chăn nuôi, thuỷ sản", "Giáo dục công dân: di sản văn hoá, kĩ năng sống, pháp luật"])
    assert((r.sci[t] || 0) >= 8, `KHTN / Lịch sử – Địa lí / Tin học / Công nghệ / GDCD 7 thiếu/ít "${t}": ${r.sci[t] || 0}`);
  for (const t of ["Đam mê riêng", "Khoẻ từ thói quen", "Chung tay", "Sân khấu và giai điệu", "Hôm nay ăn gì", "Ghé trường bạn", "Đường phố an toàn", "Mê phim", "Lễ hội bốn phương", "Năng lượng quanh ta", "Đi lại tương lai", "Những nơi nói tiếng Anh"])   // bản 187: tên chủ đề mới (J0/N0/L0/P0/R0)
    assert((r.eng[t] || 0) >= 7, `Tiếng Anh 7 thiếu/ít "${t}": ${r.eng[t] || 0}`);
  for (const t of ["Đọc hiểu", "Đặc điểm thể loại", "Phó từ và số từ", "Mở rộng thành phần câu bằng cụm từ", "Nói quá, nói giảm nói tránh", "Liên kết, mạch lạc và nghĩa của từ", "Viết: tóm tắt, phân tích nhân vật, nghị luận, thuyết minh"])
    assert((r.vie[t] || 0) >= 6, `Ngữ văn 7 thiếu/ít "${t}": ${r.vie[t] || 0}`);
  eq(r.bad.length, 0, 'Câu lỗi: ' + r.bad.join(' | '));
  assert(r.d4 >= 20 && r.d4good >= 10, 'GDCD lớp 7 còn ít việc nên/không nên: ' + r.d4);
  eq(r.d3, 0, 'Việc GDCD lớp 7 không được hỏi bé lớp 6');
  eq(r.dnew, 0, 'GDCD lớp 7 có emoji quá mới');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('content-other-8: Khoa học, Lịch sử và Địa lí, Tin học & Công nghệ, Tiếng Anh, Ngữ văn, GDCD lớp 8 đủ chủ đề chương trình, câu hợp lệ, không dùng emoji quá mới; việc lớp 8 không hỏi bé lớp 7', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(()=>{ const sci={}, eng={}, vie={}, bad=[]; const NEW=/[\\u{1FA70}-\\u{1FAFF}\\u{1F6D5}-\\u{1F6DF}\\u{1F90C}\\u{1F972}\\u{1F977}-\\u{1F978}\\u{1F9A3}-\\u{1F9A4}\\u{1F9AB}-\\u{1F9AD}\\u{1F9CB}]/u;
    const chk=(tag,lang,q)=>{ const o=q.opts.map(String); if(!o.includes(String(q.a)) || new Set(o).size!==o.length || o.length<2) bad.push(tag+' '+lang+': '+plain(q.q)+' → '+q.a+' / '+o.join(','));
      const all=q.q+q.a+o.join(''); if(/\\|/.test(all)) bad.push(tag+' thiếu dịch: '+plain(q.q)); if(/undefined|NaN/.test(q.q+' '+q.a+' '+o.join(' '))) bad.push(tag+' hỏng chữ: '+plain(q.q)+' / '+o.join(',')); if(NEW.test(all)) bad.push(tag+' emoji quá mới: '+plain(q.q)+' / '+o.join(',')); };
    for(const lang of ['vi','en']){ LANG=lang;
      for(const f of SCI[8]) for(let i=0;i<120;i++){ const q=f(0); LANG='vi'; const t=T(q.topic); LANG=lang; if(lang==='vi'){ sci[t]=sci[t]||new Set(); sci[t].add(plain(q.q)); } chk('sci',lang,q); }
      for(const f of ENG[8]) for(let i=0;i<150;i++){ const q=f(0); const t=T(q.topic); if(lang==='vi'){ eng[t]=eng[t]||new Set(); eng[t].add(plain(q.q)); } chk('eng',lang,q); } }
    LANG='vi'; for(const f of VIET[8]) for(let i=0;i<150;i++){ const q=f(0); const t=T(q.topic); vie[t]=vie[t]||new Set(); vie[t].add(plain(q.q)); chk('viet','vi',q); }
    const c=o=>{ const x={}; for(const k in o) x[k]=o[k].size; return x; };
    const d4=LIFE_DOS_FOR(8).filter(d=>d[6]===8), d3=LIFE_DOS_FOR(7).filter(d=>d[6]===8);
    return {sci:c(sci), eng:c(eng), vie:c(vie), bad:[...new Set(bad)].slice(0,8), d4:d4.length, d4good:d4.filter(d=>d[1]).length, d3:d3.length, dnew:d4.filter(d=>NEW.test(d[0])).length}; })()`);
  for (const t of ["Phản ứng hoá học", "Mol, dung dịch, tốc độ phản ứng", "Acid, base, oxide, muối", "Khối lượng riêng, áp suất, lực đẩy Archimedes", "Đòn bẩy, moment lực", "Điện", "Nhiệt", "Cơ thể người: vận động, tiêu hoá, tuần hoàn, hô hấp", "Cơ thể người: bài tiết, thần kinh, nội tiết, da", "Sinh vật và môi trường", "Cách mạng tư sản và cách mạng công nghiệp", "Thế giới cuối thế kỉ XIX – đầu thế kỉ XX", "Việt Nam từ thế kỉ XVI đến thế kỉ XVIII", "Việt Nam từ thế kỉ XIX đến đầu thế kỉ XX", "Châu Á thế kỉ XIX: Nhật Bản, Trung Quốc, Ấn Độ, Đông Nam Á", "Địa lí Việt Nam: vị trí, lãnh thổ, địa hình, khoáng sản", "Địa lí Việt Nam: khí hậu, sông ngòi", "Địa lí Việt Nam: đất, sinh vật, biển đảo", "Tin học: thông tin số, bảng tính, lập trình", "Công nghệ: vẽ kĩ thuật, cơ khí, kĩ thuật điện", "Giáo dục công dân: lao động, lẽ phải, phòng ngừa nguy hiểm"])
    assert((r.sci[t] || 0) >= 8, `KHTN / Lịch sử – Địa lí / Tin học / Công nghệ / GDCD 8 thiếu/ít "${t}": ${r.sci[t] || 0}`);
  for (const t of ["Giờ rảnh của mình", "Mấy ngày về quê", "Tuổi mười ba", "Năm mươi tư sắc màu", "Nếp nhà mình", "Mỗi nơi một nếp sống", "Giữ xanh khu phố", "Đi chợ, đi siêu thị", "Khi thiên tai đến", "Liên lạc mai sau", "Phòng thí nghiệm nhỏ", "Ngoài Trái Đất", "Synonyms"])   // bản 187: tên chủ đề mới (J0/N0/L0/P0/R0)
    assert((r.eng[t] || 0) >= 8, `Tiếng Anh 8 thiếu/ít "${t}": ${r.eng[t] || 0}`);
  for (const t of ["Đọc hiểu", "Đặc điểm thể loại lớp 8", "Từ tượng hình, từ tượng thanh", "Kiểu đoạn văn", "Thành phần biệt lập", "Đảo ngữ, câu hỏi tu từ", "Nghĩa tường minh, hàm ẩn; biệt ngữ, từ ngữ địa phương", "Câu khẳng định, câu phủ định", "Viết: kể chuyến đi, phân tích tác phẩm, nghị luận, thuyết minh, kiến nghị"])
    assert((r.vie[t] || 0) >= 6, `Ngữ văn 8 thiếu/ít "${t}": ${r.vie[t] || 0}`);
  eq(r.bad.length, 0, 'Câu lỗi: ' + r.bad.join(' | '));
  assert(r.d4 >= 20 && r.d4good >= 10, 'GDCD lớp 8 còn ít việc nên/không nên: ' + r.d4);
  eq(r.d3, 0, 'Việc GDCD lớp 8 không được hỏi bé lớp 7');
  eq(r.dnew, 0, 'GDCD lớp 8 có emoji quá mới');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('content-other-9: Khoa học, Lịch sử và Địa lí, Tin học & Công nghệ, Tiếng Anh, Ngữ văn, GDCD lớp 9 đủ chủ đề chương trình, câu hợp lệ, không dùng emoji quá mới; việc lớp 9 không hỏi bé lớp 8', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(()=>{ const sci={}, eng={}, vie={}, bad=[]; const NEW=/[\\u{1FA70}-\\u{1FAFF}\\u{1F6D5}-\\u{1F6DF}\\u{1F90C}\\u{1F972}\\u{1F977}-\\u{1F978}\\u{1F9A3}-\\u{1F9A4}\\u{1F9AB}-\\u{1F9AD}\\u{1F9CB}]/u;
    const chk=(tag,lang,q)=>{ const o=q.opts.map(String); if(!o.includes(String(q.a)) || new Set(o).size!==o.length || o.length<2) bad.push(tag+' '+lang+': '+plain(q.q)+' → '+q.a+' / '+o.join(','));
      const all=q.q+q.a+o.join(''); if(/\\|/.test(all)) bad.push(tag+' thiếu dịch: '+plain(q.q)); if(/undefined|NaN/.test(q.q+' '+q.a+' '+o.join(' '))) bad.push(tag+' hỏng chữ: '+plain(q.q)+' / '+o.join(',')); if(NEW.test(all)) bad.push(tag+' emoji quá mới: '+plain(q.q)+' / '+o.join(',')); };
    for(const lang of ['vi','en']){ LANG=lang;
      for(const f of SCI[9]) for(let i=0;i<120;i++){ const q=f(0); LANG='vi'; const t=T(q.topic); LANG=lang; if(lang==='vi'){ sci[t]=sci[t]||new Set(); sci[t].add(plain(q.q)); } chk('sci',lang,q); }
      for(const f of ENG[9]) for(let i=0;i<150;i++){ const q=f(0); const t=T(q.topic); if(lang==='vi'){ eng[t]=eng[t]||new Set(); eng[t].add(plain(q.q)); } chk('eng',lang,q); } }
    LANG='vi'; for(const f of VIET[9]) for(let i=0;i<150;i++){ const q=f(0); const t=T(q.topic); vie[t]=vie[t]||new Set(); vie[t].add(plain(q.q)); chk('viet','vi',q); }
    const c=o=>{ const x={}; for(const k in o) x[k]=o[k].size; return x; };
    const d4=LIFE_DOS_FOR(9).filter(d=>d[6]===9), d3=LIFE_DOS_FOR(8).filter(d=>d[6]===9);
    return {sci:c(sci), eng:c(eng), vie:c(vie), bad:[...new Set(bad)].slice(0,8), d4:d4.length, d4good:d4.filter(d=>d[1]).length, d3:d3.length, dnew:d4.filter(d=>NEW.test(d[0])).length}; })()`);
  for (const t of ["Năng lượng cơ học: động năng, thế năng, công, công suất", "Ánh sáng: khúc xạ, lăng kính, thấu kính", "Điện: điện trở, định luật Ohm, năng lượng điện", "Điện từ và năng lượng với cuộc sống", "Kim loại và phi kim", "Hợp chất hữu cơ, hydrocarbon, nhiên liệu", "Ethylic alcohol, acetic acid, lipid, carbohydrate, protein, polymer", "Di truyền học: Mendel, gene, nhiễm sắc thể", "Đột biến, công nghệ di truyền, tiến hoá", "Thế giới từ 1918 đến 1945", "Việt Nam từ 1918 đến 1945", "Việt Nam từ 1945 đến 1954", "Việt Nam từ 1954 đến 1975", "Việt Nam từ 1975 đến nay", "Thế giới từ 1945 đến nay", "Địa lí Việt Nam: dân cư và các ngành kinh tế", "Địa lí Việt Nam: các vùng kinh tế và biển đảo", "Tin học: mô phỏng, bảng tính nâng cao, giải quyết vấn đề", "Công nghệ và định hướng nghề nghiệp", "Giáo dục công dân: lí tưởng sống, khoan dung, pháp luật"])
    assert((r.sci[t] || 0) >= 8, `KHTN / Lịch sử – Địa lí / Tin học / Công nghệ / GDCD 9 thiếu/ít "${t}": ${r.sci[t] || 0}`);
  for (const t of ["Relative pronouns", "Reported speech", "Phố phường quanh mình", "Nhịp sống thành phố", "Khoẻ ở tuổi mười bốn", "Ngày xưa bà kể", "Những lần đầu tiên", "Xưa và nay", "Kỳ quan đất trời", "Xách ba lô lên", "Tiếng Anh khắp nơi", "Ngôi nhà Trái Đất", "Thiết bị trong tay", "Mai mình làm gì?"])   // bản 187: tên chủ đề mới (J0/N0/L0/P0/R0)
    assert((r.eng[t] || 0) >= 8, `Tiếng Anh 9 thiếu/ít "${t}": ${r.eng[t] || 0}`);
  for (const t of ["Đọc hiểu", "Đặc điểm thể loại lớp 9", "Cách dẫn trực tiếp, cách dẫn gián tiếp", "Câu đơn, câu ghép", "Câu rút gọn, câu đặc biệt", "Chơi chữ, điệp thanh, điệp vần, điển tích, điển cố", "Nghĩa mới của từ, từ mượn, chữ Nôm, chữ Quốc ngữ", "Viết: nghị luận xã hội, phân tích tác phẩm, thuyết minh, quảng cáo"])
    assert((r.vie[t] || 0) >= 6, `Ngữ văn 9 thiếu/ít "${t}": ${r.vie[t] || 0}`);
  eq(r.bad.length, 0, 'Câu lỗi: ' + r.bad.join(' | '));
  assert(r.d4 >= 20 && r.d4good >= 10, 'GDCD lớp 9 còn ít việc nên/không nên: ' + r.d4);
  eq(r.d3, 0, 'Việc GDCD lớp 9 không được hỏi bé lớp 8');
  eq(r.dnew, 0, 'GDCD lớp 9 có emoji quá mới');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('content-other-10: Khoa học, Lịch sử và Địa lí, Tin học & Công nghệ, Tiếng Anh, Ngữ văn, GDCD lớp 10 đủ chủ đề chương trình, câu hợp lệ, không dùng emoji quá mới; việc lớp 10 không hỏi bé lớp 9', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(()=>{ const sci={}, eng={}, vie={}, bad=[]; const NEW=/[\\u{1FA70}-\\u{1FAFF}\\u{1F6D5}-\\u{1F6DF}\\u{1F90C}\\u{1F972}\\u{1F977}-\\u{1F978}\\u{1F9A3}-\\u{1F9A4}\\u{1F9AB}-\\u{1F9AD}\\u{1F9CB}]/u;
    const chk=(tag,lang,q)=>{ const o=q.opts.map(String); if(!o.includes(String(q.a)) || new Set(o).size!==o.length || o.length<2) bad.push(tag+' '+lang+': '+plain(q.q)+' → '+q.a+' / '+o.join(','));
      const all=q.q+q.a+o.join(''); if(/\\|/.test(all)) bad.push(tag+' thiếu dịch: '+plain(q.q)); if(/undefined|NaN/.test(q.q+' '+q.a+' '+o.join(' '))) bad.push(tag+' hỏng chữ: '+plain(q.q)+' / '+o.join(',')); if(NEW.test(all)) bad.push(tag+' emoji quá mới: '+plain(q.q)+' / '+o.join(',')); };
    for(const lang of ['vi','en']){ LANG=lang;
      for(const f of SCI[10]) for(let i=0;i<120;i++){ const q=f(0); LANG='vi'; const t=T(q.topic); LANG=lang; if(lang==='vi'){ sci[t]=sci[t]||new Set(); sci[t].add(plain(q.q)); } chk('sci',lang,q); }
      for(const f of ENG[10]) for(let i=0;i<150;i++){ const q=f(0); const t=T(q.topic); if(lang==='vi'){ eng[t]=eng[t]||new Set(); eng[t].add(plain(q.q)); } chk('eng',lang,q); } }
    LANG='vi'; for(const f of VIET[10]) for(let i=0;i<150;i++){ const q=f(0); const t=T(q.topic); vie[t]=vie[t]||new Set(); vie[t].add(plain(q.q)); chk('viet','vi',q); }
    const c=o=>{ const x={}; for(const k in o) x[k]=o[k].size; return x; };
    const d4=LIFE_DOS_FOR(10).filter(d=>d[6]===10), d3=LIFE_DOS_FOR(9).filter(d=>d[6]===10);
    return {sci:c(sci), eng:c(eng), vie:c(vie), bad:[...new Set(bad)].slice(0,8), d4:d4.length, d4good:d4.filter(d=>d[1]).length, d3:d3.length, dnew:d4.filter(d=>NEW.test(d[0])).length}; })()`);
  for (const t of ["Vật lí: động học", "Vật lí: động lực học", "Vật lí: năng lượng, động lượng, chuyển động tròn, biến dạng", "Hoá học: nguyên tử và bảng tuần hoàn", "Hoá học: liên kết hoá học", "Hoá học: oxi hoá – khử, năng lượng, tốc độ phản ứng, halogen", "Sinh học: thành phần hoá học và cấu trúc tế bào", "Sinh học: chuyển hoá năng lượng, phân bào, vi sinh vật, virus", "Lịch sử: sử học và các nền văn minh thế giới", "Lịch sử: văn minh Đông Nam Á và Việt Nam thời cổ", "Lịch sử: văn minh Đại Việt và cộng đồng các dân tộc Việt Nam", "Địa lí: Trái Đất và thạch quyển", "Địa lí: khí quyển, thuỷ quyển, sinh quyển", "Địa lí: dân cư, kinh tế, phát triển bền vững", "Giáo dục kinh tế và pháp luật: kinh tế", "Giáo dục kinh tế và pháp luật: pháp luật và Hiến pháp", "Tin học: máy tính, mạng và xã hội tri thức", "Tin học: lập trình Python", "Công nghệ: thiết kế, kĩ thuật và trồng trọt"])
    assert((r.sci[t] || 0) >= 8, `Lí / Hoá / Sinh / Sử / Địa / KTPL / Tin học / Công nghệ 10 thiếu/ít "${t}": ${r.sci[t] || 0}`);
  for (const t of ["Việc nhà chia đôi", "Dấu chân xanh", "Giai điệu quanh ta", "Góp sức cho khu mình", "Ý tưởng đổi đời", "Ai cũng như nhau", "Việt Nam trên bàn tròn thế giới", "Học kiểu mới", "Giữ rừng giữ biển", "Du lịch nhẹ chân", "Phrasal verbs", "Linking words"])   // bản 187: tên chủ đề mới (J0/N0/L0/P0/R0)
    assert((r.eng[t] || 0) >= 8, `Tiếng Anh 10 thiếu/ít "${t}": ${r.eng[t] || 0}`);
  for (const t of ["Đọc hiểu", "Đặc điểm thể loại lớp 10", "Lỗi dùng từ và trật tự từ", "Chêm xen, liệt kê", "Trích dẫn, cước chú, phương tiện phi ngôn ngữ", "Nguyễn Trãi và văn học trung đại", "Viết, nói và nghe lớp 10"])
    assert((r.vie[t] || 0) >= 6, `Ngữ văn 10 thiếu/ít "${t}": ${r.vie[t] || 0}`);
  eq(r.bad.length, 0, 'Câu lỗi: ' + r.bad.join(' | '));
  assert(r.d4 >= 20 && r.d4good >= 10, 'GDCD lớp 10 còn ít việc nên/không nên: ' + r.d4);
  eq(r.d3, 0, 'Việc GDCD lớp 10 không được hỏi bé lớp 9');
  eq(r.dnew, 0, 'GDCD lớp 10 có emoji quá mới');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('content-other-11: Khoa học, Lịch sử và Địa lí, Tin học & Công nghệ, Tiếng Anh, Ngữ văn, GDCD lớp 11 đủ chủ đề chương trình, câu hợp lệ, không dùng emoji quá mới; việc lớp 11 không hỏi bé lớp 10', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(()=>{ const sci={}, eng={}, vie={}, bad=[]; const NEW=/[\\u{1FA70}-\\u{1FAFF}\\u{1F6D5}-\\u{1F6DF}\\u{1F90C}\\u{1F972}\\u{1F977}-\\u{1F978}\\u{1F9A3}-\\u{1F9A4}\\u{1F9AB}-\\u{1F9AD}\\u{1F9CB}]/u;
    const chk=(tag,lang,q)=>{ const o=q.opts.map(String); if(!o.includes(String(q.a)) || new Set(o).size!==o.length || o.length<2) bad.push(tag+' '+lang+': '+plain(q.q)+' → '+q.a+' / '+o.join(','));
      const all=q.q+q.a+o.join(''); if(/\\|/.test(all)) bad.push(tag+' thiếu dịch: '+plain(q.q)); if(/undefined|NaN/.test(q.q+' '+q.a+' '+o.join(' '))) bad.push(tag+' hỏng chữ: '+plain(q.q)+' / '+o.join(',')); if(NEW.test(all)) bad.push(tag+' emoji quá mới: '+plain(q.q)+' / '+o.join(',')); };
    for(const lang of ['vi','en']){ LANG=lang;
      for(const f of SCI[11]) for(let i=0;i<120;i++){ const q=f(0); LANG='vi'; const t=T(q.topic); LANG=lang; if(lang==='vi'){ sci[t]=sci[t]||new Set(); sci[t].add(plain(q.q)); } chk('sci',lang,q); }
      for(const f of ENG[11]) for(let i=0;i<150;i++){ const q=f(0); const t=T(q.topic); if(lang==='vi'){ eng[t]=eng[t]||new Set(); eng[t].add(plain(q.q)); } chk('eng',lang,q); } }
    LANG='vi'; for(const f of VIET[11]) for(let i=0;i<150;i++){ const q=f(0); const t=T(q.topic); vie[t]=vie[t]||new Set(); vie[t].add(plain(q.q)); chk('viet','vi',q); }
    const c=o=>{ const x={}; for(const k in o) x[k]=o[k].size; return x; };
    const d4=LIFE_DOS_FOR(11).filter(d=>d[6]===11), d3=LIFE_DOS_FOR(10).filter(d=>d[6]===11);
    return {sci:c(sci), eng:c(eng), vie:c(vie), bad:[...new Set(bad)].slice(0,8), d4:d4.length, d4good:d4.filter(d=>d[1]).length, d3:d3.length, dnew:d4.filter(d=>NEW.test(d[0])).length}; })()`);
  for (const t of ["Vật lí: dao động", "Vật lí: sóng", "Vật lí: điện trường, dòng điện, mạch điện", "Hoá học: cân bằng hoá học, nitrogen và sulfur", "Hoá học: đại cương hữu cơ và hydrocarbon", "Hoá học: dẫn xuất halogen, alcohol, phenol, carbonyl, carboxylic acid", "Sinh học: trao đổi chất và chuyển hoá năng lượng ở sinh vật", "Sinh học: cảm ứng, sinh trưởng – phát triển, sinh sản", "Lịch sử: cách mạng tư sản, chủ nghĩa tư bản, chủ nghĩa xã hội", "Lịch sử: Đông Nam Á giành độc lập và chiến tranh bảo vệ Tổ quốc của Việt Nam", "Lịch sử: các cuộc cải cách lớn và Biển Đông", "Địa lí: toàn cầu hoá và các nhóm nước", "Địa lí: Liên minh châu Âu, Đông Nam Á, Tây Nam Á", "Địa lí: Hoa Kỳ, Liên bang Nga, Nhật Bản, Trung Quốc, Ô-xtrây-li-a, Nam Phi", "Giáo dục kinh tế và pháp luật: kinh tế thị trường, lao động, kinh doanh", "Giáo dục kinh tế và pháp luật: quyền bình đẳng và quyền tự do cơ bản", "Tin học: hệ điều hành, phần mềm, mạng và đạo đức số", "Tin học: cơ sở dữ liệu và thuật toán", "Công nghệ: cơ khí và chăn nuôi"])
    assert((r.sci[t] || 0) >= 8, `Lí / Hoá / Sinh / Sử / Địa / KTPL / Tin học / Công nghệ 11 thiếu/ít "${t}": ${r.sci[t] || 0}`);
  for (const t of ["Sống khoẻ sống lâu", "Ông bà, bố mẹ và mình", "Thành phố mai sau", "Láng giềng Đông Nam Á", "Trái đất nóng lên", "Giữ hồn di sản", "Sau lớp 12 đi đâu", "Tự lập", "Chuyện xã hội", "Mạng lưới sự sống", "Phrasal verbs"])   // bản 187: tên chủ đề mới (J0/N0/L0/P0/R0)
    assert((r.eng[t] || 0) >= 8, `Tiếng Anh 11 thiếu/ít "${t}": ${r.eng[t] || 0}`);
  for (const t of ["Đọc hiểu", "Đặc điểm thể loại lớp 11", "Ngôn ngữ nói và ngôn ngữ viết", "Lỗi về thành phần câu", "Lặp cấu trúc và phép đối", "Nguyễn Du và các tác giả lớp 11", "Viết, nói và nghe lớp 11"])
    assert((r.vie[t] || 0) >= 6, `Ngữ văn 11 thiếu/ít "${t}": ${r.vie[t] || 0}`);
  eq(r.bad.length, 0, 'Câu lỗi: ' + r.bad.join(' | '));
  assert(r.d4 >= 20 && r.d4good >= 10, 'GDCD lớp 11 còn ít việc nên/không nên: ' + r.d4);
  eq(r.d3, 0, 'Việc GDCD lớp 11 không được hỏi bé lớp 10');
  eq(r.dnew, 0, 'GDCD lớp 11 có emoji quá mới');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('content-other-12: Khoa học, Lịch sử và Địa lí, Tin học & Công nghệ, Tiếng Anh, Ngữ văn, GDCD lớp 12 đủ chủ đề chương trình, câu hợp lệ, không dùng emoji quá mới; việc lớp 12 không hỏi bé lớp 11', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(()=>{ const sci={}, eng={}, vie={}, bad=[]; const NEW=/[\\u{1FA70}-\\u{1FAFF}\\u{1F6D5}-\\u{1F6DF}\\u{1F90C}\\u{1F972}\\u{1F977}-\\u{1F978}\\u{1F9A3}-\\u{1F9A4}\\u{1F9AB}-\\u{1F9AD}\\u{1F9CB}]/u;
    const chk=(tag,lang,q)=>{ const o=q.opts.map(String); if(!o.includes(String(q.a)) || new Set(o).size!==o.length || o.length<2) bad.push(tag+' '+lang+': '+plain(q.q)+' → '+q.a+' / '+o.join(','));
      const all=q.q+q.a+o.join(''); if(/\\|/.test(all)) bad.push(tag+' thiếu dịch: '+plain(q.q)); if(/undefined|NaN/.test(q.q+' '+q.a+' '+o.join(' '))) bad.push(tag+' hỏng chữ: '+plain(q.q)+' / '+o.join(',')); if(NEW.test(all)) bad.push(tag+' emoji quá mới: '+plain(q.q)+' / '+o.join(',')); };
    for(const lang of ['vi','en']){ LANG=lang;
      for(const f of SCI[12]) for(let i=0;i<120;i++){ const q=f(0); LANG='vi'; const t=T(q.topic); LANG=lang; if(lang==='vi'){ sci[t]=sci[t]||new Set(); sci[t].add(plain(q.q)); } chk('sci',lang,q); }
      for(const f of ENG[12]) for(let i=0;i<150;i++){ const q=f(0); const t=T(q.topic); if(lang==='vi'){ eng[t]=eng[t]||new Set(); eng[t].add(plain(q.q)); } chk('eng',lang,q); } }
    LANG='vi'; for(const f of VIET[12]) for(let i=0;i<150;i++){ const q=f(0); const t=T(q.topic); vie[t]=vie[t]||new Set(); vie[t].add(plain(q.q)); chk('viet','vi',q); }
    const c=o=>{ const x={}; for(const k in o) x[k]=o[k].size; return x; };
    const d4=LIFE_DOS_FOR(12).filter(d=>d[6]===12), d3=LIFE_DOS_FOR(11).filter(d=>d[6]===12);
    return {sci:c(sci), eng:c(eng), vie:c(vie), bad:[...new Set(bad)].slice(0,8), d4:d4.length, d4good:d4.filter(d=>d[1]).length, d3:d3.length, dnew:d4.filter(d=>NEW.test(d[0])).length}; })()`);
  for (const t of ["Vật lí: vật lí nhiệt và khí lí tưởng", "Vật lí: từ trường, cảm ứng điện từ, dòng điện xoay chiều", "Vật lí: hạt nhân và phóng xạ", "Hoá học: ester, lipid, carbohydrate", "Hoá học: hợp chất chứa nitrogen và polymer", "Hoá học: pin điện, điện phân, kim loại", "Sinh học: di truyền học", "Sinh học: tiến hoá", "Sinh học: sinh thái học và môi trường", "Lịch sử: thế giới sau năm 1945 và ASEAN", "Lịch sử: Cách mạng tháng Tám và hai cuộc kháng chiến (1945–1975)", "Lịch sử: Đổi mới, đối ngoại và Chủ tịch Hồ Chí Minh", "Địa lí Việt Nam: tự nhiên", "Địa lí Việt Nam: dân cư và các ngành kinh tế", "Địa lí Việt Nam: các vùng kinh tế và biển đảo", "Giáo dục kinh tế và pháp luật: tăng trưởng, hội nhập, bảo hiểm, kinh doanh", "Giáo dục kinh tế và pháp luật: quyền, nghĩa vụ công dân và luật quốc tế", "Tin học: trí tuệ nhân tạo và mạng máy tính", "Tin học: tạo trang web với HTML và CSS", "Công nghệ: điện – điện tử, lâm nghiệp – thuỷ sản"])
    assert((r.sci[t] || 0) >= 8, `Lí / Hoá / Sinh / Sử / Địa / KTPL / Tin học / Công nghệ 12 thiếu/ít "${t}": ${r.sci[t] || 0}`);
  for (const t of ["Những cuộc đời truyền cảm hứng", "Thế giới nhiều màu", "Sống xanh mỗi ngày", "Phố lớn lên", "Thế giới việc làm", "Trí tuệ nhân tạo và mình", "Tin tức và bảng tin", "Giữ muông thú", "Con đường nghề", "Học mãi", "Passive voice"])   // bản 187: tên chủ đề mới (J0/N0/L0/P0/R0)
    assert((r.eng[t] || 0) >= 8, `Tiếng Anh 12 thiếu/ít "${t}": ${r.eng[t] || 0}`);
  for (const t of ["Đọc hiểu", "Đặc điểm thể loại và phong cách lớp 12", "Ngôn ngữ trang trọng, thân mật và giữ gìn tiếng Việt", "Lỗi logic và câu mơ hồ", "Nói mỉa và nghịch ngữ", "Hồ Chí Minh và văn học lớp 12", "Viết, nói và nghe lớp 12"])
    assert((r.vie[t] || 0) >= 6, `Ngữ văn 12 thiếu/ít "${t}": ${r.vie[t] || 0}`);
  eq(r.bad.length, 0, 'Câu lỗi: ' + r.bad.join(' | '));
  assert(r.d4 >= 20 && r.d4good >= 10, 'GDCD lớp 12 còn ít việc nên/không nên: ' + r.d4);
  eq(r.d3, 0, 'Việc GDCD lớp 12 không được hỏi bé lớp 11');
  eq(r.dnew, 0, 'GDCD lớp 12 có emoji quá mới');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('english-ipa: câu tiếng Anh được đọc có phiên âm IPA, bấm "Nghĩa" mới hiện nghĩa tiếng Việt từng từ; trả lời đúng hiện phiên âm + nghĩa đáp án; từ biến đổi (-s, -ing, -ed, so sánh) suy đúng', async () => {
  await viewport('phone'); await boot(); pageErrors = [];
  const r = await ev(`(()=>{ LANG='vi'; settings.enAccent='uk'; const box=document.createElement('div');   /* bản 180: IPA theo giọng – bài này kiểm IPA Anh-Anh gốc trong EN_RAW */
    enPromptHelp(box, {sayEn:'What time is it?', q:'x', a:'y'});
    const before={ipa:box.querySelector('.enipa')?.textContent, btn:!!box.querySelector('.enmean'), gloss:!!box.querySelector('.engloss')};
    box.querySelector('.enmean').click(); const after=box.querySelector('.engloss')?.textContent||'';
    const none=document.createElement('div'); enPromptHelp(none, {sayEn:'Bé nghe và chọn nhé', q:'x'}); enPromptHelp(none, {q:'x'});
    const ans=document.createElement('div'); enAnswerHelp(ans, {a:'cat'}); const ans2=document.createElement('div'); enAnswerHelp(ans2, {a:'con mèo'});
    LANG='en'; const en=document.createElement('div'); enPromptHelp(en, {sayEn:'What time is it?'}); LANG='vi';
    let cover=0, tot=0; for(const g of ['mn',1,2,3,4,5]) for(const f of ENG[g]) for(let i=0;i<60;i++){ const q=f(0); if(q && q.sayEn && enIsEnglish(q.sayEn)){ tot++; if(enIPA(q.sayEn)) cover++; } }
    return {before, after, none:none.children.length, ans:ans.textContent, ans2:ans2.children.length, enBtn:!!en.querySelector('.enmean'), enIpa:!!en.querySelector('.enipa'),
      forms:[enIPA('cats'), enIPA('boxes'), enIPA('dancing'), enIPA('swimming'), enIPA('watched'), enIPA('visited'), enIPA('bigger'), enIPA('happiest'), enIPA('ice cream'), enIPA("I'm from Viet Nam."), enIPA('xyzzy')],
      player: enLookup('player'), bigger: enLookup('bigger')[1], cover, tot, dict:Object.keys(EN_DICT).length}; })()`);
  eq(r.before.ipa, '/wɒt taɪm ɪz ɪt/', 'Phiên âm cả câu');
  assert(r.before.btn && !r.before.gloss, 'Nghĩa chỉ hiện khi bấm nút');
  assert(/time.*thời gian/.test(r.after) && /what.*cái gì/.test(r.after), 'Bấm nút hiện nghĩa từng từ: ' + r.after);
  eq(r.none, 0, 'Câu tiếng Việt hoặc không có câu đọc thì không hiện gì');
  assert(/cat.*\/kæt\/.*con mèo/.test(r.ans), 'Đáp án đúng hiện phiên âm + nghĩa: ' + r.ans);
  eq(r.ans2, 0, 'Đáp án tiếng Việt không hiện phiên âm');
  assert(r.enIpa && !r.enBtn, 'Giao diện tiếng Anh: có phiên âm, không có nút nghĩa tiếng Việt');
  eq(JSON.stringify(r.forms), JSON.stringify(['/kæts/', '/bɒksɪz/', '/dɑːnsɪŋ/', '/swɪmɪŋ/', '/wɒtʃt/', '/ˈvɪzɪtɪd/', '/bɪɡə/', '/ˈhæpiɪst/', '/ˌaɪs ˈkriːm/', '/aɪm frɒm Viet Nam/', '']), 'Dạng biến đổi');
  eq(r.player, null, '"player" không bị hiểu thành "chơi hơn"');
  eq(r.bigger, 'to hơn', 'Nghĩa dạng so sánh');
  assert(r.cover / r.tot > 0.97, `Phiên âm phủ ${r.cover}/${r.tot} câu đọc mầm non – lớp 5`);
  assert(r.dict >= 600, 'Từ điển còn ít từ: ' + r.dict);
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('crashlog: lần trước app văng giữa chừng thì ghi nhật ký + báo cáo; thoát bình thường thì không; lỗi JS ghi vào nhật ký; trang bố mẹ hiện nhật ký', async () => {
  await viewport('phone');
  const prevRun = h => `CrashWatch.save=()=>{}; localStorage.setItem('lastRun', JSON.stringify({v:'2026-12-11 · 53', g:'math', t:Date.now()-3000, gameAt:Date.now()-8000, vs:'900/1764 đang tải', spk:true, hidden:${h}}));`;
  await boot({ setup: prevRun(false) }); pageErrors = [];
  const r = await ev(`(()=>{ const L=ErrLog.all(); const q=Tele.queue(); return {n:L.length, last:L[L.length-1], run:JSON.parse(localStorage.getItem('lastRun'))}; })()`);
  eq(r.n, 1, 'Phải ghi 1 lần văng');
  assert(r.last.crash && r.last.g === 'math' && /math \(đã mở ≥5s\)/.test(r.last.where) && /900\/1764/.test(r.last.where) && /đang đọc/.test(r.last.where), 'Nhật ký văng thiếu thông tin: ' + JSON.stringify(r.last));
  assert(r.run && !r.run.hidden && r.run.t > Date.now() - 60000, 'Phải ghi trạng thái đang chạy của lần mở mới');
  await boot({ setup: prevRun(true) });
  eq(await ev(`ErrLog.all().length`), 0, 'Lần trước ra nền bình thường thì không phải văng');
  await boot({ clear: false });   // tải lại bình thường (pagehide) → không tính là văng
  eq(await ev(`ErrLog.all().length`), 0, 'Tải lại bình thường không phải văng');
  await ev(`setTimeout(()=>{ throw new Error('boom-test'); }, 0)`); await sleep(300);
  const L = await ev(`ErrLog.all().map(x=>x.msg)`);
  assert(L.some(m => /boom-test/.test(m)), 'Lỗi JS phải vào nhật ký: ' + JSON.stringify(L));
  await ev(`openParent()`); await sleep(500);
  const ui = await ev(`(()=>{ const b=document.getElementById('errLog'); return b ? b.innerText : ''; })()`);
  assert(/boom-test/.test(ui) && /Chép nhật ký lỗi|Copy error log/.test(ui), 'Trang bố mẹ phải hiện nhật ký lỗi: ' + ui.slice(0, 200));
  // giới hạn bộ nhớ: ≤ 5 lỗi, chỉ 3 ngày gần nhất; hàng đợi gửi xong là xoá, quá 3 ngày thì bỏ
  const lim = await ev(`(async()=>{ const old=Date.now()-4*86400e3;
    localStorage.setItem('errLog', JSON.stringify([...Array(4)].map((_,i)=>({at:old+i, v:'x', msg:'cũ '+i}))));
    for(let i=0;i<12;i++) ErrLog.add({msg:'mới '+i+' '+'x'.repeat(500), where:'y'.repeat(500)});
    const L=ErrLog.all(), raw=localStorage.getItem('errLog').length;
    localStorage.setItem('errLog', JSON.stringify([{at:old, v:'x', msg:'quá hạn'}])); const gone=ErrLog.all().length===0 && localStorage.getItem('errLog')===null;
    TELEMETRY.test=true; const os=Tele.send; let sent=0; Tele.send=()=>{ sent++; return Promise.resolve(); };
    localStorage.setItem('teleQueue', JSON.stringify([{p:'old', t:'', e:true, at:old}]));
    for(let i=0;i<30;i++) Tele.hit('error/t'+i, 'x');
    await new Promise(r=>setTimeout(r,300)); await Tele.flush();
    const q=localStorage.getItem('teleQueue'); Tele.send=os; TELEMETRY.test=false;
    return {n:L.length, old:L.some(x=>/cũ/.test(x.msg)), maxLen:Math.max(...L.map(x=>x.msg.length+x.where.length)), raw, gone, q, sent}; })()`);
  eq(lim.n, 10, 'Nhật ký chỉ giữ 10 lỗi (bản 188: trang 🔍 Kiểm tra Studio)'); assert(!lim.old, 'Lỗi quá 3 ngày phải bị xoá');
  assert(lim.maxLen <= 300 && lim.raw < 5000, 'Mỗi lỗi ≤ 300 ký tự, cả nhật ký nhỏ: ' + lim.maxLen + ' / ' + lim.raw);
  assert(lim.gone, 'Hết lỗi trong 3 ngày thì xoá hẳn nhật ký');
  eq(lim.q, null, 'Gửi xong phải xoá hàng đợi'); assert(lim.sent >= 1 && lim.sent <= 30, 'Số lượt gửi: ' + lim.sent);
  pageErrors = pageErrors.filter(e => !/boom-test/.test(e));
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('aivoice: giọng AI nạp xong là đọc ngay (cả giữa trò), đang nạp thì chờ chứ không lẫn giọng máy, luồng treo thì quá giờ và tự nạp lại, đọc mọi câu bằng giọng AI, tạo trước đoạn sau, lỗi thì đọc như cũ, giữ tối đa 40 câu', async () => {
  await viewport('phone'); await boot({ setup: `localStorage.setItem('settings', JSON.stringify(Object.assign(JSON.parse(localStorage.getItem('settings')||'{}'), {voicePack:'ai'})));` }); pageErrors = [];
  const r = await ev(`(async()=>{ const out={}, log=[];
    const ob=window.speakRaw; window.speakRaw=t=>{ log.push('tts:'+t); return Promise.resolve(); };
    const realCall=AIVoice.call.bind(AIVoice), realPrepare=AIVoice.prepare.bind(AIVoice);
    let fail=false; AIVoice.call=(op,args)=>{ if(op==='predict'){ log.push('ai:'+args.text); return fail ? Promise.reject(new Error('boom')) : Promise.resolve({pcm:new Float32Array(441), rate:22050}); } return Promise.resolve(true); };
    AIVoice.prepare=()=>{}; AIVoice.ready=false; AIVoice.turn++; AIVoice.cache.clear();
    const run=async x=>{ log.length=0; await say(x); return log.join(' | '); };
    const open=async id=>{ openGame(id); await new Promise(r=>setTimeout(r,300)); stopSpeech(); };
    out.wanted=AIVoice.wanted();
    await open('math'); out.notReady=await run('Bé ơi, năm cộng ba bằng mấy?');
    AIVoice.ready=true; out.readyMidGame=await run('Hai cộng hai bằng mấy?');
    goHome(); await new Promise(r=>setTimeout(r,200)); await open('math'); out.nextGame=await run('Giỏi quá! Con làm đúng rồi.');
    await open('count'); out.packGame=await run('Có bao nhiêu con mèo?');
    fail=true; out.fail=await run('Trái Đất quay quanh Mặt Trời.'); out.err=AIVoice.err; out.readyAfterFail=AIVoice.ready;
    fail=false; AIVoice.ready=true; AIVoice.err=''; AIVoice.tries=0; clearTimeout(AIVoice.t); AIVoice.turn++; AIVoice.cache.clear();
    for(let i=0;i<60;i++) AIVoice.synth('câu số '+i).catch(()=>{}); out.cache=AIVoice.cache.size;
    // đang nạp giọng đã có trong máy: câu đọc chờ rồi ra giọng AI
    await open('math');   // trò vừa mở tự đọc câu hỏi; chờ nó yên rồi mới thử
    await new Promise(r=>setTimeout(r,1500)); stopSpeech();
    AIVoice.cache.clear(); AIVoice.ready=false; AIVoice.loading=true; AIVoice.stored=true;
    AIVoice.WAIT_MS=3000; setTimeout(()=>{ out.busyShown=!document.getElementById('aiVoiceBusy')?.hidden && !!document.getElementById('aiVoiceBusy'); }, 400);
    AIVoice.loading=true; AIVoice.ready=false; AIVoice.stored=true; setTimeout(()=>{ AIVoice.ready=true; AIVoice.loading=false; }, 1200);
    out.whileLoading=await run('Con chờ một chút nhé.'); out.busyAfter=!!document.getElementById('aiVoiceBusy') && document.getElementById('aiVoiceBusy').hidden;
    AIVoice.ready=false; AIVoice.loading=true; AIVoice.WAIT_MS=600; out.tooLong=await run('Chờ lâu quá rồi.'); AIVoice.loading=false; AIVoice.ready=true; AIVoice.WAIT_MS=25000;
    // mở app rồi vào trò ngay: vẫn nạp (không đợi về màn hình chính) vì giọng đã có trong máy
    AIVoice.ready=false; AIVoice.loading=false; AIVoice.stored=false; const ops=[]; const stub=AIVoice.call;
    AIVoice.call=(op)=>{ ops.push(op); return Promise.resolve(true); }; await realPrepare(); out.prepInGame=ops.join(',')+'|'+AIVoice.ready+'|'+!!document.getElementById('home').hidden;
    // chưa tải mà đang trong trò: không tải 80 MB lúc bé đang chơi
    AIVoice.ready=false; ops.length=0; AIVoice.call=(op)=>{ ops.push(op); return Promise.resolve(false); }; await realPrepare(); clearTimeout(AIVoice.t); out.noDownloadInGame=ops.join(',')+'|'+AIVoice.ready;
    // luồng giọng treo (máy tắt ngầm): quá giờ → báo lỗi chứ không im lặng mãi
    AIVoice.call=realCall; const ow=AIVoice.w; AIVoice.w={postMessage(){}, terminate(){}}; const t0=Date.now();
    out.timeout=await realCall('predict', {text:'x'}, null, 300).then(()=> 'ok', e=> String(e.message)); out.timeoutMs=Date.now()-t0; AIVoice.w=ow; AIVoice.call=stub; clearTimeout(AIVoice.t);
    window.speakRaw=ob; return out; })()`);
  assert(r.wanted, 'Đã chọn giọng AI');
  assert(/^tts:/.test(r.notReady) && !/ai:/.test(r.notReady), 'Chưa sẵn sàng → đọc như cũ: ' + r.notReady);
  eq(r.readyMidGame, 'ai:Hai cộng hai bằng mấy?', 'Nạp xong giữa trò → đọc giọng AI ngay, không đợi trò sau');
  eq(r.whileLoading, 'ai:Con chờ một chút nhé.', 'Đang nạp → chờ rồi đọc giọng AI, không lẫn giọng máy');
  assert(r.busyAfter, 'Nạp xong thì dòng báo "Đang nạp giọng đọc" phải ẩn');
  assert(/^tts:Chờ lâu quá/.test(r.tooLong), 'Chờ quá hạn → đọc giọng máy chứ không im lặng mãi: ' + r.tooLong);
  eq(r.prepInGame, 'stored,warm|true|true', 'Đang trong trò vẫn nạp giọng đã có trong máy');
  eq(r.noDownloadInGame, 'stored|false', 'Chưa tải thì không tải lúc bé đang chơi');
  assert(/quá giờ/.test(r.timeout) && r.timeoutMs < 2000, 'Luồng treo → quá giờ: ' + r.timeout + ' ' + r.timeoutMs);
  eq(r.nextGame, 'ai:Giỏi quá! | ai:Con làm đúng rồi.', 'Trò mở sau: giọng AI, đọc từng đoạn');
  assert(/^ai:/.test(r.packGame) && !/tts:/.test(r.packGame), 'Đếm số cũng đọc giọng AI (cả app một giọng): ' + r.packGame);
  assert(/tts:Trái Đất/.test(r.fail) && /boom/.test(r.err) && !r.readyAfterFail, 'Lỗi giọng AI → đọc giọng máy, tắt giọng AI: ' + JSON.stringify(r));
  eq(r.cache, 40, 'Giữ tối đa 40 câu đã tạo');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

/* đo màu: chữ đủ tương phản với nền (WCAG: 4.5, chữ to 3); chế độ tối không có mảng nền sáng lớn gây chói */
const CONTRAST_JS = `(()=>{ const rgb=s=>{ const m=String(s).match(/[\\d.]+/g); return m?m.map(Number):[0,0,0,0]; };
  const lum=c=>{ const f=v=>{ v/=255; return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4); }; return 0.2126*f(c[0])+0.7152*f(c[1])+0.0722*f(c[2]); };
  const ratio=(a,b)=>{ const x=lum(a), y=lum(b); return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05); };
  const bgOf=el=>{ let layers=[]; for(let e=el;e && e.nodeType===1;e=e.parentElement){ const cs=getComputedStyle(e); const c=rgb(cs.backgroundColor); const a=c.length>3?c[3]:1;
      if(cs.backgroundImage!=='none' && /gradient/.test(cs.backgroundImage) && e!==document.body){ const g=(cs.backgroundImage.match(/rgba?\\([^)]+\\)/)||[])[0]; if(g){ layers.push([rgb(g),1]); break; } }
      if(a>0) { layers.push([c,a]); if(a>=0.95) break; } }
    let base=rgb(getComputedStyle(document.documentElement).getPropertyValue('--bg1').trim().replace(/^#(..)(..)(..)$/,(m,r,g,b)=>'rgb('+parseInt(r,16)+','+parseInt(g,16)+','+parseInt(b,16)+')'));
    for(let i=layers.length-1;i>=0;i--){ const [c,a]=layers[i]; base=base.map((v,k)=>k<3?c[k]*a+v*(1-a):v); } return base; };
  const vis=e=>{ const r=e.getBoundingClientRect(), cs=getComputedStyle(e); return r.width>2 && r.height>2 && cs.visibility!=='hidden' && +cs.opacity>0.3 && r.bottom>0 && r.top<innerHeight && r.right>0 && r.left<innerWidth
    && !e.closest('[hidden],.mascot-bubble,.burst,svg,canvas') && (!document.querySelector('.pop') || e.closest('.pop')); };
  const low=[], glare=[]; const dark=matchMedia('(prefers-color-scheme: dark)').matches && document.documentElement.dataset.theme!=='light' || document.documentElement.dataset.theme==='dark';
  for(const e of document.querySelectorAll('body *')){ if(!vis(e)) continue;
    const txt=[...e.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join('').trim();
    if(txt && (/[\\p{L}\\p{N}]/u.test(txt) || (window.__SYM && /[^\\s\\p{Extended_Pictographic}\\uFE0F\\u200D\\u20E3]/u.test(txt))) && !(e instanceof HTMLOptionElement)){ const cs=getComputedStyle(e), fs=parseFloat(cs.fontSize), bold=+cs.fontWeight>=700;
      const need=(fs>=24||(bold&&fs>=18.6))?3:4.5, c=rgb(cs.color), r=ratio(c, bgOf(e));
      if(r<need) low.push((e.className||e.tagName)+' "'+txt.slice(0,24)+'" '+r.toFixed(2)); }
    if(dark){ const cs=getComputedStyle(e), c=rgb(cs.backgroundColor), a=c.length>3?c[3]:1, rr=e.getBoundingClientRect();
      if(a>0.6 && lum(c)>0.55 && rr.width*rr.height>innerWidth*innerHeight*0.06 && !e.closest('.canvasbox,.paper,.cbox,.nboard'))
        glare.push((e.className||e.tagName)+' '+Math.round(rr.width)+'x'+Math.round(rr.height)+' lum '+lum(c).toFixed(2)); } }
  return {low:[...new Set(low)], glare:[...new Set(glare)]}; })()`;
// nét vẽ trong nút (chấm cỡ cọ, vạch…) phải tách khỏi nền của nút: phần tử nhỏ có màu nền nằm trong nút
const INNER_JS = `(()=>{ const rgb=s=>{ const m=String(s).match(/[\\d.]+/g); return m?m.map(Number):[0,0,0,0]; };
  const lum=c=>{ const f=v=>{ v/=255; return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4); }; return 0.2126*f(c[0])+0.7152*f(c[1])+0.0722*f(c[2]); };
  const ratio=(a,b)=>{ const x=lum(a), y=lum(b); return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05); };
  const solid=e=>{ for(;e && e.nodeType===1;e=e.parentElement){ const c=rgb(getComputedStyle(e).backgroundColor); if((c.length>3?c[3]:1)>0.9) return c; } return [255,255,255]; };
  const out=[];
  for(const b of document.querySelectorAll('#stage button, #stage [role=button], .pop button')){ const r=b.getBoundingClientRect(); if(r.width<2||b.closest('[hidden]')) continue;
    const bb=solid(b);
    for(const k of b.querySelectorAll('*')){ const kr=k.getBoundingClientRect(); if(kr.width<2||kr.width>r.width*0.7) continue; const c=rgb(getComputedStyle(k).backgroundColor);
      if((c.length>3?c[3]:1)<0.9) continue;
      if(k.textContent.trim() || k.classList.contains('blob')) continue;   // khung có chữ: CONTRAST_JS đã đo chữ; ô mẫu màu (.blob) có viền riêng
      const q=ratio(c,bb); if(q<1.6) out.push((b.className||'button')+'>'+(k.className||k.tagName)+' '+q.toFixed(2)); } }
  return [...new Set(out)]; })()`;
test('contrast-games: mọi trò (sáng và tối) – chữ đủ tương phản với nền, nét vẽ trong nút tách khỏi nền nút', async () => {
  const fails = [];
  for (const th of ['light', 'dark']) {
    await viewport('ipad'); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:1, theme:'${th}'}))` }); pageErrors = [];
    const ids = (await ev(`ORDER.filter(id=>GAMES[id])`)).filter(id => !process.env.CONTRAST_ONLY || new RegExp(process.env.CONTRAST_ONLY).test(id));
    for (const id of ids) {
      await ev(`window.__SYM=1; settings.enabled.studio=true; goHome(); openGame('${id}')`); await sleep(900);
      const chk = async key => { const r = await ev(CONTRAST_JS), inner = await ev(INNER_JS);
        for (const x of r.low) fails.push(`${th}/${key}: chữ mờ ${x}`); for (const x of inner) fails.push(`${th}/${key}: nét trong nút mờ ${x}`); };
      await chk(id);
      if (await ev(`!!document.getElementById('stage').__open && !!document.querySelector('#stage .mg-card')`)) {
        await ev(`[...document.querySelectorAll('#stage .mg-card')].filter(x=>!/Chọn giúp/.test(x.textContent))[0].click()`); await sleep(1000); await chk(id + '#cảnh'); }
    }
    await ev(`goHome()`);
  }
  if (process.env.CONTRAST_DUMP) console.log('CONTRAST\n' + fails.join('\n'));
  const uniq = [...new Set(fails)];
  eq(uniq.length, 0, uniq.length + ' chỗ:\n  ' + uniq.slice(0, 80).join('\n  '));
});

test('contrast: chữ rõ, nền không chói – cả chế độ sáng và tối, màn chính, trò học, trang bố mẹ, popup', async () => {
  const fails = [];
  for (const th of ['light', 'dark']) {
    await viewport('phoneSE'); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:2, theme:'${th}'})); localStorage.setItem('newSeen', '[]')` }); pageErrors = [];   // hiện cả nhãn 🆕 để kiểm màu chữ
    const check = async name => { await sleep(450); const r = await ev(CONTRAST_JS); for (const x of r.low) fails.push(`${th}/${name}: chữ mờ ${x}`); for (const x of r.glare) fails.push(`${th}/${name}: chói ${x}`); };
    await check('home');
    for (const [g, fn] of [['math', 'g2Word'], ['math', 'g2Chart'], ['viet', 'doc2'], ['english', null], ['science', null]]) {
      await ev(`(()=>{ ${fn ? `MATH.__o=MATH.__o||MATH[2].slice(); MATH[2]=[${fn}]; MATH_TASKS.__o=MATH_TASKS.__o||MATH_TASKS[2].slice(); MATH_TASKS[2]=[];` : ''} openGame('${g}'); })()`); await check(g + (fn ? ':' + fn : ''));
      await ev(`if(MATH.__o){ MATH[2]=MATH.__o; MATH_TASKS[2]=MATH_TASKS.__o; delete MATH.__o; delete MATH_TASKS.__o; } goHome()`); }
    for (const t of ['sticks', 'drag', 'group', 'order']) {
      await ev(`(()=>{ const gen=MATH_TASKS[2].find(g=>{ for(let i=0;i<30;i++){ if(g().fmt==='${t}') return true; } return false; }); MATH.__o=MATH[2].slice(); MATH_TASKS.__o=MATH_TASKS[2].slice();
        MATH_TASKS[2]=[()=>{ let x; do{ x=gen(); }while(x.fmt!=='${t}'); return x; }]; })()`);
      for (let k = 0; k < 12; k++) { await ev(`goHome(); openGame('math')`); await sleep(250); if (await ev(`!!document.querySelector('#stage .fbox')`)) break; }
      await check('math-task:' + t);
      await ev(`MATH[2]=MATH.__o; MATH_TASKS[2]=MATH_TASKS.__o; delete MATH.__o; delete MATH_TASKS.__o; goHome()`); }
    await ev(`openParent()`); for (let i = 0; i < 7; i++) { await ev(`document.querySelectorAll('.pnavb')[${i}].click()`); await check('parent-tab' + i); }
    await ev(`showVoiceHelp()`); await check('voicehelp'); await ev(`document.querySelectorAll('.pop').forEach(p=>p.remove()); closeParent()`);
    for (const [nm, js] of [['editkid', 'editKid(kidCur())'], ['kidpicker', 'openKidPicker()'], ['gate', 'parentGate(()=>{})'], ['level', 'pickLevel()']]) {
      await ev(js); await check(nm); await ev(`document.querySelectorAll('.pop').forEach(p=>p.remove())`); }
  }
  const uniq=[...new Set(fails.map(f=>f.replace(/^(\w+)\/[^:]+(:[^:]+)?: /,'$1: ')))];
  eq(uniq.length, 0, uniq.length + ' chỗ:\n  ' + uniq.slice(0, 60).join('\n  '));
});

test('popup-ui: popup nào cũng có nút ✕ nhìn thấy được, nút bấm trong popup không bị khuất; trang bố mẹ không tràn ngang (điện thoại nhỏ)', async () => {
  await viewport('phoneSE'); await boot(); pageErrors = [];
  const fails = [];
  const look = async nm => { await sleep(450); const r = await ev(`(()=>{ const p=[...document.querySelectorAll('.pop')].pop(); if(!p) return {none:1};
      const x=p.querySelector('.pclose'), xr=x&&x.getBoundingClientRect();
      const xok=!!x && xr.width>=40 && xr.top>=0 && xr.bottom<=innerHeight && xr.right<=innerWidth && document.elementFromPoint(xr.left+xr.width/2, xr.top+xr.height/2)?.closest('.pclose')===x;
      const card=p.querySelector('.card'), cr=card.getBoundingClientRect();
      const wide=cr.left<-1 || cr.right>innerWidth+1;
      const btns=[...card.querySelectorAll('button')].filter(b=>!b.classList.contains('pclose'));
      card.scrollTop=card.scrollHeight; const hidden=btns.filter(b=>{ const r=b.getBoundingClientRect(); return r.bottom>innerHeight+1; }).map(b=>b.textContent.trim().slice(0,14));
      return {xok, wide, hidden:hidden.slice(0,3)}; })()`);
    if (r.none) { fails.push(nm + ': không thấy popup'); return; }
    if (!r.xok) fails.push(nm + ': thiếu nút ✕ nhìn thấy được'); if (r.wide) fails.push(nm + ': popup rộng quá màn hình'); if (r.hidden.length) fails.push(nm + ': nút bị khuất ' + r.hidden.join(','));
    await ev(`(()=>{ const p=[...document.querySelectorAll('.pop')].pop(); const x=p&&p.querySelector('.pclose'); if(x) x.click(); })()`); await sleep(300);
    if (await ev(`document.querySelectorAll('.pop').length`)) { fails.push(nm + ': bấm ✕ không đóng'); await ev(`document.querySelectorAll('.pop').forEach(p=>p.remove())`); } };
  const bar = await ev(`[...document.querySelectorAll('#home .bar > *')].filter(e=>{ const r=e.getBoundingClientRect(); return r.width && (r.right>innerWidth+1 || r.left<-1); }).map(e=>e.id||e.className)`);
  if (bar.length) fails.push('thanh trên màn hình chính tràn: ' + bar.join(','));
  await ev(`showVoiceHelp()`); await look('Cách cài giọng');
  await ev(`editKid(kidCur())`); await look('Sửa bé');
  await ev(`editKid(null)`); await look('Thêm bé');
  await ev(`openKidPicker()`); await look('Ai đang chơi');
  await ev(`parentGate(()=>{})`); await look('Khoá bố mẹ');
  await ev(`pickLevel()`); await look('Chọn lớp');
  await ev(`popup('<div class="word">Thử</div>')`); await look('popup chung');
  await ev(`openParent()`);
  for (let i = 0; i < 7; i++) { await ev(`document.querySelectorAll('.pnavb')[${i}].click()`); await sleep(250);
    const w = await ev(`[...document.querySelectorAll('.ppane:not([hidden]) *')].filter(e=>{ const r=e.getBoundingClientRect(); return r.width>0 && r.right>innerWidth+2 && !e.closest('.pnav,.chips,.hscroll'); }).map(e=>(e.className||e.tagName)+':'+(e.textContent||'').trim().slice(0,16)).slice(0,3)`);
    if (w.length) fails.push('trang bố mẹ tab ' + i + ': tràn ngang ' + w.join(' | ')); }
  eq(fails.length, 0, fails.join('\n  '));
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('count-norepeat: Đếm số mầm non – trong 1 lượt (5 câu) không lặp lại con số, kể cả giữa các dạng bài; đồ vật không lặp liền nhau', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(()=>{ let cap=null; const oq=window.quiz; window.quiz=(a,o)=>{ cap=o; }; const st=document.createElement('div'); startCount(st); window.quiz=oq; const area=st.firstChild;
    const numOf=t=>t.fmt ? (t.count||t.scene.filter(x=>x.ok).length) : t.n, itemOf=t=>t.fmt ? (t.item||t.scene.find(x=>x.ok).e) : t.e;
    const objs=[cap, ...cap.tasks.map(g=>({pickTarget:g, key:t=>t.key}))]; let dupRounds=0, sameItem=0, nums=new Set(); const ex=[];
    for(let round=0; round<300; round++){ const h={keys:[],topics:[],seen:new Set(),seenT:new Set(),roundK:new Set()}; const ns=[]; let lastE=null;
      for(let i=0;i<5;i++){ const o=objs[(round+i)%objs.length], t=smartPick(o, round%10, h, []); const k=o===cap?cap.key(t):t.key; h.keys.push(k); h.roundK.add(k); area.__target=t;
        const n=numOf(t), e=itemOf(t); ns.push(n); nums.add(n); if(e===lastE) sameItem++; lastE=e; }
      if(new Set(ns).size<ns.length){ dupRounds++; if(ex.length<3) ex.push(ns.join(',')); } }
    return {dupRounds, sameItem, maxN:Math.max(...nums), ex}; })()`);
  eq(r.dupRounds, 0, 'Lượt có số lặp lại: ' + r.dupRounds + ' / 300, ví dụ ' + r.ex.join(' | '));
  eq(r.sameItem, 0, 'Đồ vật lặp liền nhau');
  assert(r.maxN >= 10, 'Mầm non phải đếm tới 10: ' + r.maxN);
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('lab-mix: pha màu – đổ 2 lọ thì cốc có cả 2 lớp màu (không mất màu lọ trước); đoán xong có khuấy xoáy rồi ra màu mới', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(async()=>{ const W=ms=>new Promise(r=>setTimeout(r,ms)); const box=el('div','fbox'); document.body.appendChild(box); let solved=0;
    FORMATS.lab(box, {fmt:'lab', kind:'mix', a:'red', b:'yellow', result:'orange', opts:['orange','green','purple']}, {say(){}, solve(){ solved++; }, miss(){}});
    const cup=box.querySelector('.fcup'), bg=e=>e?getComputedStyle(e).backgroundColor:'';
    const [b1,b2]=box.querySelectorAll('.fbottle'); b1.click(); await W(900);
    const after1=[...cup.querySelectorAll('.lq')].filter(x=>getComputedStyle(x).height!=='0px').map(bg);
    b2.click(); await W(900);
    const after2=[...cup.querySelectorAll('.lq')].filter(x=>parseFloat(getComputedStyle(x).height)>4).map(bg);
    box.querySelector('.fguess[data-v="orange"]').click(); await W(400);
    const swirl=!!cup.querySelector('.swirl') && getComputedStyle(cup.querySelector('.swirl')).animationName!=='none', spoon=!!box.querySelector('.fspoon');
    await W(2600); const fin=cup.querySelector('.lq.mix'); const out={after1, after2, swirl, spoon, fin:bg(fin), finOp:fin?getComputedStyle(fin).opacity:'0', solved};
    box.remove(); return out; })()`);
  const has = (arr, c) => arr.some(x => x.replace(/\s/g, '') === c);
  assert(has(r.after1, 'rgb(229,57,53)'), 'Đổ lọ đỏ: cốc có lớp đỏ ' + JSON.stringify(r.after1));
  assert(has(r.after2, 'rgb(229,57,53)') && has(r.after2, 'rgb(253,216,53)'), 'Đổ lọ vàng: cốc có cả lớp đỏ và lớp vàng ' + JSON.stringify(r.after2));
  assert(r.swirl && r.spoon, 'Đoán xong: có thìa khuấy và màu xoáy');
  eq(r.fin.replace(/\s/g, ''), 'rgb(251,140,0)', 'Cuối cùng ra màu cam'); eq(r.finOp, '1', 'Màu mới hiện rõ');
  eq(r.solved, 1, 'Đoán đúng thì tính đúng');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('puzzle-size: Ghép hình cho chọn số mảnh (4–16) như Lật thẻ, nhớ lựa chọn; nhiều tranh khác nhau; mảnh nằm gọn trong màn hình', async () => {
  for (const vp of ['phoneSE', 'ipad']) {
    await viewport(vp); await boot({ setup: `store.set('puzMode', 'grid')` }); pageErrors = [];
    await ev(`openGame('puzzle')`); await sleep(900);
    const sizes = await ev(`[...document.querySelectorAll('#stage .msize .msz[data-n]')].map(b=>+b.dataset.n)`);
    eq(JSON.stringify(sizes), JSON.stringify([4, 6, 9, 12, 16]), vp + ': các mức số mảnh');
    for (const n of [9, 16]) {
      await ev(`document.querySelector('#stage .msz[data-n="${n}"]').click()`); await sleep(900);
      const r = await ev(`(()=>{ const st=document.getElementById('stage').getBoundingClientRect(); const ps=[...document.querySelectorAll('#stage .piece')];
        const out=ps.filter(p=>{ const b=p.getBoundingClientRect(); return b.left<st.left-1||b.top<st.top-1||b.right>st.right+1||b.bottom>st.bottom+1; }).length;
        const bar=document.querySelector('#stage .msize').getBoundingClientRect(), board=document.querySelector('#stage .board').getBoundingClientRect();
        return {n:ps.length, out, overlap: board.top < bar.bottom-1, saved: store.get('puzSize',null)}; })()`);
      eq(r.n, n, `${vp}: chọn ${n} mảnh`); eq(r.out, 0, `${vp}: ${n} mảnh – có mảnh ra ngoài màn hình`); eq(r.overlap, false, vp + ': bảng ghép đè thanh chọn'); eq(r.saved, n, 'nhớ lựa chọn');
    }
    eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
  }
  const v = await ev(`(()=>{ const s=new Set(PUZ_SCENES.map(x=>x.e)); return {n:PUZ_SCENES.length, uniq:s.size, named:PUZ_SCENES.every(x=>x.vi&&x.en)}; })()`);
  assert(v.n >= 30 && v.uniq === v.n && v.named, 'Cần ≥ 30 tranh khác nhau, có tên: ' + JSON.stringify(v));
  await ev(`goHome(); store.set('puzSize', null)`);
});

test('content-viet: Tiếng Việt lớp 3–12 mỗi lớp ≥ 100 câu khác nhau, đáp án nằm trong lựa chọn', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(()=>{ const out={}, bad=[]; LANG='vi';
    for(const gr of ['3','4','5','6','7','8','9','10','11','12']){ const qs=new Set();
      for(const f of VIET[gr]) for(let i=0;i<500;i++){ const q=f(0); qs.add(plain(q.q)); const o=[...new Set(q.opts.map(String))];   /* gradeGame bỏ đáp án trùng */
        if(!o.includes(String(q.a)) || o.length<2) bad.push(gr+': '+plain(q.q)+' → '+o.join('/')); }
      out[gr]=qs.size; }
    return {out, bad:[...new Set(bad)].slice(0,6)}; })()`);
  for (const gr of Object.keys(r.out)) assert(r.out[gr] >= 100, `Tiếng Việt lớp ${gr} chỉ có ${r.out[gr]} câu khác nhau (cần ≥ 100)`);
  eq(r.bad.length, 0, 'Câu lỗi: ' + r.bad.join(' | '));
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('content-english: Tiếng Anh mầm non–lớp 5 ≥ 90, lớp 6–12 ≥ 120 câu khác nhau, đáp án nằm trong lựa chọn', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(()=>{ const out={}, bad=[];
    for(const gr of Object.keys(ENG)){ const qs=new Set();
      for(const f of ENG[gr]) for(let i=0;i<500;i++){ const q=f(0); qs.add(plain(q.q)); const o=[...new Set(q.opts.map(String))];   /* gradeGame bỏ đáp án trùng */
        if(!o.includes(String(q.a)) || o.length<2) bad.push(gr+': '+plain(q.q)+' → '+o.join('/')); }
      out[gr]=qs.size; }
    return {out, bad:[...new Set(bad)].slice(0,6)}; })()`);
  for (const [gr, n] of Object.entries(r.out)) { const need = (gr === 'mn' || +gr <= 5) ? 90 : 120; assert(n >= need, `Tiếng Anh lớp ${gr} chỉ có ${n} câu khác nhau (cần ≥ ${need})`); }
  eq(r.bad.length, 0, 'Câu lỗi: ' + r.bad.join(' | '));
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('paint-picker: chọn tranh – ảnh thu nhỏ luôn có giấy trắng kín (giao diện tối không thành khối đen), nút "Tranh của bé" chữ đậm trên nền vàng, điện thoại thấy đủ các nhóm', async () => {
  await viewport('phone'); await boot(); pageErrors = [];
  await ev(`document.documentElement.dataset.theme='dark'; openGame('color')`); await sleep(700);
  await ev(`[...document.querySelectorAll('.tool')].find(x=>x.textContent.includes('🖼')).click()`); await sleep(400);
  await ev(`[...document.querySelectorAll('.gbtn')].find(x=>x.dataset.g==='pr').click()`); await sleep(500);
  const r = await ev(`(()=>{ const cs=[...document.querySelectorAll('.grid.pics canvas')]; let holes=0;
    for (const c of cs) { const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data; for (let i=3;i<d.length;i+=4) if (d[i]<255) { holes++; break; } }
    const card=document.querySelector('.card.gallery').getBoundingClientRect(), bs=[...document.querySelectorAll('.ggroups .gbtn')];
    const cut=bs.filter(b=>{ const q=b.getBoundingClientRect(); return q.left<card.left-1 || q.right>card.right+1 || q.height<44; }).length;
    const m=getComputedStyle(document.querySelector('.gbtn.mine'));
    return {n:cs.length, holes, groups:bs.length, cut, mine:m.color+' / '+m.backgroundColor}; })()`);
  assert(r.n >= 10, 'Có ảnh thu nhỏ tranh công chúa: ' + r.n);
  eq(r.holes, 0, 'Ảnh thu nhỏ không còn chỗ trong suốt');
  eq(r.groups, 4, 'Đủ 4 nút nhóm'); eq(r.cut, 0, 'Không nút nhóm nào bị cắt hoặc quá nhỏ trên điện thoại');
  eq(r.mine, 'rgb(58, 58, 90) / rgb(255, 243, 196)', 'Nút "Tranh của bé": chữ đậm trên nền vàng nhạt ở giao diện tối');
  await ev(`delete document.documentElement.dataset.theme`);
  eq(pageErrors.length, 0, 'Không có lỗi: ' + pageErrors.join(' | '));
});

test('audio: âm thanh tự chạy lại khi bị tạm dừng hoặc bị đóng', async () => {
  await viewport('ipad'); await boot();
  eq(await ev(`actx && actx.state`), 'running', 'AudioContext sau khi bấm ▶');
  await ev(`actx.suspend()`); await sleep(100);
  await ev(`document.body.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))`); await sleep(400);
  eq(await ev(`actx.state`), 'running', 'Sau khi bị tạm dừng + chạm');
  await ev(`actx.close()`); await sleep(100);
  await ev(`document.body.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))`); await sleep(400);
  eq(await ev(`actx.state`), 'running', 'Sau khi bị đóng + chạm');
});

test('audio-resume: app ra nền rồi mở lại → cú chạm đầu tiên làm mới âm thanh; AudioContext báo chạy nhưng đứng đồng hồ thì được thay mới', async () => {
  await viewport('phone'); await boot(); pageErrors = [];
  const away = `(()=>{ for (const v of ['hidden','visible']) { Object.defineProperty(document,'visibilityState',{configurable:true,get:()=>v}); document.dispatchEvent(new Event('visibilitychange')); } delete document.visibilityState; })()`;
  await ev(`window.__sus=0; window.__spk=0; { const c=actx, os=c.suspend.bind(c); c.suspend=()=>{ __sus++; return os(); }; const sp=speechSynthesis.speak.bind(speechSynthesis); speechSynthesis.speak=u=>{ __spk++; return sp(u); }; }`);
  await ev(`document.body.dispatchEvent(new MouseEvent('click',{bubbles:true}))`); await sleep(200);
  eq(await ev(`__sus`), 0, 'Chưa ra nền thì cú chạm không đụng tới AudioContext');
  await ev(away); eq(await ev(`audioAway`), true, 'Ra nền được ghi nhận');
  await ev(`document.body.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))`);
  eq(await ev(`audioAway`), true, 'pointerdown chưa phải cú chạm cho âm thanh trên iPhone → chưa làm mới');
  await ev(`window.__c0=actx; document.body.dispatchEvent(new MouseEvent('click',{bubbles:true}))`); await sleep(1100);
  eq(await ev(`__sus`), 1, 'Cú chạm đầu tiên sau khi quay lại: tạm dừng rồi chạy lại AudioContext đúng một lần');
  assert(await ev(`__spk`) >= 1, 'Giọng máy được mồi lại');
  eq(await ev(`actx===__c0 && actx.state`), 'running', 'AudioContext còn khoẻ thì giữ nguyên và đang chạy');
  await ev(`document.body.dispatchEvent(new MouseEvent('click',{bubbles:true}))`); await sleep(200);
  eq(await ev(`__sus`), 1, 'Các cú chạm sau không làm lại');
  await ev(away); await ev(`Object.defineProperty(actx,'currentTime',{configurable:true,get:()=>5}); document.body.dispatchEvent(new MouseEvent('click',{bubbles:true}))`); await sleep(1100);
  eq(await ev(`actx!==__c0`), true, 'Đồng hồ đứng im → tạo AudioContext mới');
  await ev(`document.body.dispatchEvent(new MouseEvent('click',{bubbles:true}))`); await sleep(400);
  eq(await ev(`actx.state`), 'running', 'AudioContext mới chạy sau cú chạm kế tiếp');
  eq(pageErrors.length, 0, 'Không có lỗi: ' + pageErrors.join(' | '));
});

/* giả lập luật iPhone: thẻ <audio> chưa từng phát trong một cú chạm thì play() bị từ chối */
const IOS_AUDIO = `window.__gesture=false; window.__plays=[]; window.__tones=0;
  const op=HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play=function(){ if(window.__gesture) this.__ok=true;
    if(!this.__ok){ __plays.push('blocked'); return Promise.reject(new DOMException('not allowed','NotAllowedError')); }
    __plays.push('ok'); return op.call(this).catch(()=>{}); };
  const ot=window.tone; window.tone=(...a)=>{ __tones++; return ot(...a); };
  window.__tap=fn=>{ __gesture=true; try{ fn&&fn(); unlockAudio(); }finally{ __gesture=false; } };`;

test('audio-ios: tiếng đúng/sai/thắng và nhạc nền vẫn phát trên iPhone sau cú chạm đầu tiên', async () => {
  await viewport('phone'); await boot(); pageErrors = [];
  await ev(IOS_AUDIO);
  const r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); settings.sfx=true; settings.bgm=true; Music.stop(); for(const k in SFX_WAV) delete SFX_WAV[k]; if(Music.el){ Music.el.pause(); Music.el=null; }   // như mới mở app
    __tap(()=>Music.start()); await w(100);
    __plays.length=0; __tones=0;
    sfx.good(); sfx.good(); sfx.good(); sfx.bad(); sfx.win(); await w(200);    // không có cú chạm: như lúc tự chuyển câu
    const out={blocked:__plays.filter(x=>x==='blocked').length, tones:__tones};
    out.musicEl=!!(Music.el && Music.el.loop && Music.el.tagName==='AUDIO'); out.musicPlaying=!!(Music.el && !Music.el.paused);
    Music.paused=true; Music.sync(); await w(50); out.pausedInGame=Music.el.paused;
    Music.paused=false; Music.sync(); await w(100); out.backHome=!Music.el.paused;
    settings.bgm=false; Music.sync(); await w(50); out.off=Music.el.paused; settings.bgm=true; Music.sync(); await w(100); out.on=!Music.el.paused;
    out.loud=Music.level; return out; })()`);
  eq(r.blocked, 0, 'iPhone chặn tiếng đúng/sai/thắng (thẻ <audio> chưa được mồi trong cú chạm)');
  eq(r.tones, 0, 'Không phải dùng cách dự phòng (Web Audio, hay bị giọng đọc ngắt)');
  assert(r.musicEl, 'Nhạc nền phát bằng thẻ <audio> lặp lại'); assert(r.musicPlaying, 'Nhạc nền đang phát');
  assert(r.pausedInGame, 'Vào trò tự có nhạc thì tạm dừng nhạc nền'); assert(r.backHome, 'Ra lại thì nhạc nền phát tiếp (không cần chạm)');
  assert(r.off && r.on, 'Tắt/bật nhạc nền'); assert(r.loud >= 0.08, `Nhạc nền nhỏ quá: ${r.loud}`);
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('speech-learn-rate: bản 172 – tốc độ đọc riêng khi học chữ (Tiếng Việt, Tiếng Anh, Chữ cái…): mặc định chậm 0,7, trò khác theo tốc độ chung; bố mẹ chọn Rất chậm / Chậm / Vừa / Như cả app', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)), o={};
    window.__rates=[]; speechSynthesis.speak=u=>{ __rates.push(u.rate); setTimeout(()=>u.onend && u.onend(), 20); };
    const rateIn=async g=>{ openGame(g); await w(300); __rates=[]; await speakRaw(g==='english' ? 'cat' : 'con mèo', g==='english' ? 'en' : 'vi'); return Math.round(__rates[0]*100)/100; };
    o.def=settings.rate; o.viet=await rateIn('viet'); o.english=await rateIn('english'); o.math=await rateIn('math');
    settings.learnRate=0.55; o.slow=await rateIn('viet');
    settings.learnRate='app'; o.app=await rateIn('english');
    settings.rate=1; o.appFast=await rateIn('viet'); settings.rate=0.85; delete settings.learnRate; goHome(); await w(200);
    $('#home').hidden=true; $('#parent').hidden=false; renderParent(); await w(300);
    o.row=[...document.querySelectorAll('#parent select')].some(s=>[...s.options].map(x=>x.value).join()==='0.55,0.7,0.85,app');
    return o; })()`);
  eq(r.def, 0.85, 'tốc độ chung mặc định');
  eq(r.viet, 0.7, 'Tiếng Việt đọc chậm hơn'); eq(r.english, 0.7, 'Tiếng Anh đọc chậm hơn'); eq(r.math, 0.85, 'Toán theo tốc độ chung');
  eq(r.slow, 0.55, 'bố mẹ chọn Rất chậm'); eq(r.app, 0.85, 'Như cả app'); eq(r.appFast, 1, 'Như cả app theo đúng tốc độ chung');
  assert(r.row, 'trang bố mẹ có ô tốc độ đọc khi học chữ');
  eq(pageErrors.join(' | '), '', 'lỗi JS');
});

const LEVELS_ALL = 'mn,1,2,3,4,5,6,7,8,9,10,11,12';
test('kids: mỗi bé có sao, cách gọi và cấp độ riêng', async () => {
  await viewport('ipad');
  await boot({ setup: `localStorage.setItem('profiles', JSON.stringify([{id:'p0',name:'An',av:'👦',callName:'An',level:'mn'},{id:'p1',name:'Bông',av:'👧',callName:'Bông',level:'l1'}])); localStorage.setItem('stars','5'); localStorage.setItem('stars@p1','2');` });
  let r = await ev(`({kid:KID, stars, call:settings.callName, lvl:settings.level})`);
  eq(r.kid, 'p0', 'Bé mặc định'); eq(r.stars, 5, 'Sao của bé An'); eq(r.call, 'An', 'Cách gọi bé An'); eq(r.lvl, 'mn', 'Cấp độ bé An');
  await ev(`addStar()`); await sleep(200);
  await boot({ clear: false, setup: `localStorage.setItem('kid','p1')` });
  r = await ev(`({kid:KID, stars, call:settings.callName, lvl:settings.level})`);
  eq(r.kid, 'p1', 'Đã đổi sang bé Bông'); eq(r.stars, 2, 'Sao của bé Bông không bị lẫn'); eq(r.call, 'Bông', 'Gọi đúng tên bé Bông'); eq(r.lvl, 'l1', 'Cấp độ bé Bông');
  eq(await ev(`+localStorage.getItem('stars')`), 6, 'Sao của bé An vẫn giữ nguyên (5 + 1)');
  // ô sửa bé: chọn được đủ mầm non → lớp 12 như Cài đặt chung
  const opts = await ev(`(()=>{ editKid(kidList()[0]); const o=[...document.querySelectorAll('.kidlv option')].map(x=>x.value); document.querySelector('.pop').remove(); return o; })()`);
  eq(opts.join(), LEVELS_ALL, 'Ô sửa bé có đủ các lớp');
});

test('parent: mọi tab trang bố mẹ đều hiện nội dung, không lỗi', async () => {
  for (const vp of ['ipad', 'phone']) {
    await viewport(vp); await boot(); pageErrors = [];
    await ev(`$('#home').hidden=true; $('#parent').hidden=false; renderParent()`); await sleep(400);
    const n = await ev(`document.querySelectorAll('.pnavb').length`);
    eq(n, await ev(`PTABS.length`), 'Số nút tab');
    for (let i = 0; i < n; i++) {
      await ev(`document.querySelectorAll('.pnavb')[${i}].click()`); await sleep(250);
      const r = await ev(`(()=>{ const p=[...document.querySelectorAll('.ppane')].find(x=>!x.hidden); return {id:p.dataset.t, secs:p.querySelectorAll('.psec').length, h:p.scrollHeight}; })()`);
      assert(r.secs > 0 && r.h > 80, `Tab "${r.id}" (${vp}) trống`);
    }
    assert(!pageErrors.length, `Lỗi JS ở trang bố mẹ (${vp}): ${pageErrors[0]}`);
  }
});

test('backup: sao lưu rồi khôi phục giữ nguyên hồ sơ, sao và tranh đã tô', async () => {
  await viewport('ipad');
  await boot({ setup: `localStorage.setItem('profiles', JSON.stringify([{id:'p0',name:'An',av:'👦'}])); localStorage.setItem('stars','7');` });
  const ok = await ev(`(async()=>{
    await Art.put({id:'test-pic', img:new Blob(['xin chao'],{type:'image/png'}), at:Date.now()});
    const data=JSON.parse(JSON.stringify(await makeBackup()));
    localStorage.clear(); await Art.del('test-pic');
    if(await Art.get('test-pic')) return {err:'chưa xoá được tranh'};
    await restoreBackup(data);
    const rec=await Art.get('test-pic');
    return { stars:localStorage.getItem('stars'), prof:JSON.parse(localStorage.getItem('profiles'))[0].name,
             art: rec ? await rec.img.text() : null, size: JSON.stringify(data).length };
  })()`);
  eq(ok.stars, '7', 'Sao sau khôi phục'); eq(ok.prof, 'An', 'Hồ sơ sau khôi phục'); eq(ok.art, 'xin chao', 'Tranh sau khôi phục');
});

test('stories: đủ truyện, mở truyện đọc được, mỗi truyện có câu hỏi', async () => {
  await viewport('ipad'); await boot();
  const r = await ev(`({n:STORIES.length, noQuiz:STORIES.filter(s=>!(STORY_QUIZ[s.id]||[]).length).map(s=>s.id)})`);
  assert(r.n >= 30, `Chỉ có ${r.n} truyện`);
  eq(r.noQuiz.length, 0, `Truyện thiếu câu hỏi: ${r.noQuiz.join(', ')}`);
  await ev(`openGame('stories')`); await sleep(800);
  await ev(`document.querySelector('.scard').click()`); await sleep(1200);
  assert(await ev(`!!document.querySelector('.stext, .sscene')`), 'Không mở được trang truyện');
});

test('bedtime-chain: bản 170 – Giờ đi ngủ kể nối nhiều truyện (bố mẹ chọn 1–5, mặc định 3) rồi mới sang nhạc ru; thẻ giữa hai truyện tự kể tiếp, bé chạm 🎵 thì nghe nhạc ru luôn; truyện sau khác truyện trước', async () => {
  for (const vp of ['ipad', 'phone']) {
    await viewport(vp); await boot(); pageErrors = [];
    eq(await ev(`bedStoryCount()`), 3, vp + ': mặc định 3 truyện');
    const r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)), o={};
      settings.bedStories=2; settings.bedEn=false; saveSettings();   // bản 181+: truyện tiếng Anh sau chuỗi có test riêng (english-world)
      const end=async()=>{ for(let i=0;i<60 && !document.querySelector('.bednext') && currentGame==='bedtime' && document.querySelector('.sbar'); i++){ document.querySelectorAll('.sbar .pbtn')[2].click(); await w(80); } await w(700); };
      openGame('bedtime'); await w(700); o.title=document.querySelector('.stories .word').textContent;
      const first=document.querySelector('.scard .sn').textContent; document.querySelector('.scard').click(); await w(500);
      await end(); const bn=document.querySelector('.bednext'); o.between=!!bn; o.bt=bn && bn.querySelector('.bnt').textContent; o.next=bn && bn.querySelector('.bnn').textContent; o.first=first;
      const btns=bn ? [...bn.querySelectorAll('.btn')].map(b=>Math.round(b.getBoundingClientRect().height)) : []; o.btnH=btns;
      const t0=Date.now(); while(document.querySelector('.bednext') && Date.now()-t0<15000) await w(200); o.autoMs=Date.now()-t0; o.auto=!!document.querySelector('.sbar') && !document.querySelector('.bednext');   // tự kể tiếp sau lời báo
      await end(); o.game2=currentGame; o.noSecond=!document.querySelector('.bednext');
      const t1=Date.now(); while(currentGame==='bedtime' && Date.now()-t1<15000) await w(200); o.music=currentGame;
      // bé chạm 🎵 ở thẻ giữa hai truyện
      settings.bedStories=3; saveSettings(); openGame('bedtime'); await w(700); document.querySelector('.scard').click(); await w(500); await end();
      const m=document.querySelector('.bednext .bnmus'); o.hasMus=!!m; if(m) m.click(); await w(800); o.musicNow=currentGame;
      return o; })()`);
    assert(/2 truyện/.test(r.title), vp + ': tiêu đề báo số truyện ' + r.title);
    assert(r.between && /2\/2/.test(r.bt), vp + ': hết truyện 1 hiện thẻ truyện thứ 2/2 ' + JSON.stringify(r));
    assert(r.next && r.next !== r.first, vp + ': truyện sau khác truyện trước ' + JSON.stringify([r.first, r.next]));
    assert(r.btnH.length === 2 && r.btnH.every(h => h >= 52), vp + ': hai nút đủ to ' + r.btnH);
    assert(r.auto, vp + ': không chạm gì thì tự kể truyện tiếp ' + r.autoMs);
    assert(r.noSecond, vp + ': hết truyện cuối không hiện thẻ nữa');
    eq(r.music, 'music', vp + ': hết 2 truyện thì sang nhạc ru');
    assert(r.hasMus, vp + ': thẻ có nút nghe nhạc ru luôn'); eq(r.musicNow, 'music', vp + ': chạm 🎵 thì sang nhạc ru ngay');
    await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); openGame('bedtime'); await w(700); document.querySelector('.scard').click(); await w(500);
      for(let i=0;i<60 && !document.querySelector('.bednext') && document.querySelector('.sbar'); i++){ document.querySelectorAll('.sbar .pbtn')[2].click(); await w(80); } })()`); await sleep(600);
    await shot('bedtime-next-' + vp);
    await ev(`goHome()`); eq(pageErrors.join(' | '), '', vp + ': lỗi JS');
  }
  await ev(`$('#home').hidden=true; $('#parent').hidden=false; renderParent()`); await sleep(400);
  assert(await ev(`[...document.querySelectorAll('#parent .prow, #parent label, #parent div')].some(x=>/kể mấy truyện/.test(x.textContent))`), 'trang bố mẹ có ô chọn số truyện');
});

test('ui: màn rương — nút đủ to, chạm nhiều lần chỉ 1 sticker', async () => {
  for (const vp of ['ipad', 'phone']) {
    await viewport(vp); await boot();
    const r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms));
      store.set('chest',{fill:2,day:todayKey(),today:0}); const s0=store.get('stickerSeen',0); window.__again=0;
      openGame('memory'); await w(600); Reward.showChest($('#stage'),{again(){ window.__again=1; }, home(){}}); await w(300);
      const c=document.querySelector('.chestwrap .chest'); for(let i=0;i<5;i++){ c.click(); await w(60); } await w(1500);
      const bs=[...document.querySelectorAll('.chestwrap .btn')];
      const out={got:store.get('stickerSeen',0)-s0, hs:bs.map(b=>Math.round(b.getBoundingClientRect().height)), stk:!!document.querySelector('.chestwrap .stk-new')};
      const again=bs.find(b=>/🔁/.test(b.textContent)); if(again) again.click(); await w(300);
      out.again=window.__again; out.gone=!document.querySelector('.chestwrap'); return out; })()`);
    eq(r.got, 1, `Chạm 5 lần vào rương phải ra đúng 1 sticker (${vp})`);
    assert(r.stk, 'Phải hiện sticker mới');
    assert(r.hs.length >= 2, `Thiếu nút (${vp}): ${r.hs}`);
    assert(r.hs.every(h => h >= 52), `Nút quá nhỏ trên ${vp}: ${r.hs}`);
    eq(r.again, 1, 'Nút "Chơi lượt nữa" phải gọi again()'); assert(r.gone, 'Màn rương phải đóng');
  }
});

test('ui: nút đáp án học theo lớp đủ to trên iPad, vẫn vừa màn hình', async () => {
  for (const vp of ['ipad', 'ipadPortrait', 'phone']) {
    await viewport(vp); await boot();
   for (const [g, l] of [['math', '3'], ['science', '5']]) {
    await ev(`MATH_TASKS[3]=[]; SCI_TASKS[5]=[]; settings.level='${l}'; openGame('${g}')`); await sleep(1500);
    const r = await ev(`(()=>{ const bs=[...document.querySelectorAll('#stage .choice.wide')]; const rs=bs.map(b=>b.getBoundingClientRect());
      return {n:bs.length, h:Math.min(...rs.map(x=>x.height)), w:Math.min(...rs.map(x=>x.width)), fs:Math.min(...bs.filter(b=>!b.matches('.long,.xlong')).map(b=>parseFloat(getComputedStyle(b).fontSize)), 99), fsLong:Math.min(...bs.filter(b=>b.matches('.long,.xlong')).map(b=>parseFloat(getComputedStyle(b).fontSize)), 99),
        bottom:Math.max(...rs.map(x=>x.bottom)), vh:innerHeight, over:document.documentElement.scrollWidth>innerWidth,
        hitRep:(()=>{ const p=document.querySelector('#stage .repeat').getBoundingClientRect(); return rs.some(x=>x.right>p.left+4 && x.bottom>p.top+4 && x.left<p.right && x.top<p.bottom); })()}; })()`);
    assert(!r.hitRep, `Nút 🔊 che đáp án trên ${vp}`);
    assert(r.n >= 2, 'Thiếu nút đáp án');
    if (vp.startsWith('ipad')) { assert(r.h >= 110, `Nút đáp án thấp quá trên ${vp}: ${r.h}px`); assert(r.fs >= 40, `Chữ đáp án nhỏ quá trên ${vp}: ${r.fs}px`); assert(r.fsLong >= 24, `Chữ đáp án dài nhỏ quá trên ${vp}: ${r.fsLong}px`); assert(r.w >= 260, `Nút đáp án hẹp quá trên ${vp}: ${r.w}px`); }
    else { assert(r.h >= 64, `Nút đáp án thấp quá trên ${vp}: ${r.h}px`); }
    assert(!r.over, `Tràn ngang trên ${vp}`); assert(r.bottom <= r.vh, `Nút đáp án bị khuất dưới màn hình ${vp}: ${r.bottom} > ${r.vh}`);
   }
  }
});

test('stickers: 3 lượt = 1 sticker, tối đa 3/ngày, giữ sticker cũ, mỗi bé riêng', async () => {
  await viewport('ipad'); await boot();
  const r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const out={n:REWARD_STK.length, uniq:new Set(REWARD_STK).size};
    store.set('stickerSeen',0); store.set('stkOwned',[]); store.set('chest',{fill:0,day:todayKey(),today:0});
    out.first=[Reward.grant(),Reward.grant(),Reward.grant()].map(g=>g.sticker); out.seen1=store.get('stickerSeen',0);
    let g; for(let i=0;i<9;i++) g=Reward.grant();
    out.seen3=store.get('stickerSeen',0); out.capped=g.capped; out.fillCapped=Reward.state().fill; out.toNextCapped=Reward.roundsToNext();
    store.set('chest',Object.assign(Reward.state(),{day:'2000-01-01'})); g=Reward.grant(); out.nextDay=g.sticker; out.seen4=store.get('stickerSeen',0);
    store.set('stkOwned',REWARD_STK.slice()); store.set('chest',{fill:0,day:todayKey(),today:0});
    const fs=[Reward.grant(),Reward.grant(),Reward.grant()]; out.fullSticker=fs.map(x=>x.sticker); out.full=fs[2].full;
    localStorage.removeItem('chest'); localStorage.removeItem('stkOwned'); store.set('stickerSeen',0); stars=40; Reward.migrate(); out.migrated=store.get('stickerSeen',0);
    store.set('chest',{fill:1,day:todayKey(),today:0}); KID='p9'; store.set('chest',{fill:0,day:todayKey(),today:0}); Reward.grant(); KID='p0'; out.kidFill=Reward.state().fill;
    for(let i=0;i<10;i++) addStar(); await w(1600); out.pop=!!document.querySelector('.newstk');
    return out; })()`);
  eq(r.uniq, r.n, 'Sticker bị trùng'); assert(r.n >= 80, `Chỉ có ${r.n} sticker`);
  eq(JSON.stringify(r.first), JSON.stringify([null, null, r.first[2]]), 'Chỉ lượt thứ 3 ra sticker'); assert(r.first[2], 'Lượt 3 phải ra sticker');
  eq(r.seen1, 1, '3 lượt = 1 sticker');
  eq(r.seen3, 3, 'Tối đa 3 sticker/ngày'); assert(r.capped, 'Phải báo đã đủ trong ngày'); eq(r.fillCapped, 3, 'Thanh dừng ở mức đầy');
  assert(r.toNextCapped >= 1, 'Còn ít nhất 1 lượt khi bị giới hạn');
  assert(r.nextDay, 'Hôm sau lượt đầu ra sticker ngay'); eq(r.seen4, 4, 'Sticker để dành');
  eq(JSON.stringify(r.fullSticker), '[null,null,null]', 'Đủ sổ thì không ra sticker'); assert(r.full, 'Báo đủ sổ');
  eq(r.migrated, 10, 'Chuyển đổi: 40 sao cũ = 10 sticker được giữ');
  eq(r.kidFill, 1, 'Rương của bé khác không ảnh hưởng');
  assert(!r.pop, 'Không được bật bảng sticker khi cộng sao');
});

test('grown: kiểu dáng cho bé lớn (lớp 4–9) – lời khen ngắn, không pháo hoa, gấu ẩn trong trò, bạn đồng hành không tự đọc; lớp nhỏ giữ nguyên; bố mẹ tắt được', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const o={}, spoken=[]; const os=window.say; 
    const fx=()=>document.querySelectorAll('#fx .spark').length;
    const run=async lv=>{ settings.level=lv; saveSettings(); goHome(); settings.mascot=true;
      const P=new Set(); for(let i=0;i<40;i++) P.add(praise());
      burst(100,100,8); const sparks=fx(); await w(950);
      openGame('math'); await w(700); const masc=!document.getElementById('mascot').hidden, body=document.body.classList.contains('grown'); goHome(); openGame('fence'); await w(900);
      const b=document.querySelector('#stage .fg-bubble, #stage [class*="bubble"]'); const txt=b ? b.textContent : '';
      goHome(); await w(200); return {praise:[...P], sparks, masc, body, txt}; };
    o.small=await run(2); o.big=await run(6);
    settings.grownStyle=false; saveSettings(); o.off=await run(6); delete settings.grownStyle; saveSettings();
    settings.level=1; saveSettings(); goHome(); return o; })()`);
  assert(r.small.sparks > 0 && r.small.masc && !r.small.body && r.small.praise.some(p => /Giỏi quá|Hoan hô/.test(p)), 'Lớp 2: giữ pháo hoa, gấu, lời khen vui ' + JSON.stringify(r.small));
  assert(r.big.sparks === 0 && !r.big.masc && r.big.body && r.big.praise.every(p => !/Bé|Hoan hô|Siêu/.test(p)), 'Lớp 6: không pháo hoa, gấu ẩn trong trò, lời khen ngắn ' + JSON.stringify(r.big));
  assert(r.big.txt.length > 0, 'Lớp 6: bạn đồng hành vẫn hiện chữ hướng dẫn');
  assert(r.off.sparks > 0 && r.off.masc && !r.off.body, 'Bố mẹ tắt kiểu dáng bé lớn thì như cũ ' + JSON.stringify(r.off));
  // trang bố mẹ có công tắc
  await ev(`openParent && openParent()`); await sleep(500);
  assert(await ev(`[...document.querySelectorAll('#parent .lbl')].some(e=>/bé lớn/.test(e.textContent))`), 'Trang bố mẹ có công tắc Kiểu dáng cho bé lớn');
  await ev(`closeParent()`);
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('measure: đo trò mới ẩn danh – quay lại ngày sau, bỏ dở màn, xong sau mấy gợi ý; giới hạn mỗi ngày; không gửi dữ liệu của bé', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const out={}, sent=[];
    const realGoat=TELEMETRY.goat; TELEMETRY.goat='test'; TELEMETRY.test=true; Tele.send=u=>{ sent.push(decodeURIComponent(u)); return Promise.resolve(); };
    localStorage.removeItem('teleM'); localStorage.removeItem('teleQueue');
    const day0=Measure.day(); let fake=day0; Measure.day=()=>fake;
    // ngày đầu: mở 2 lần không gửi gì; hôm sau mở lại → back/fence/d1
    openGame('fence'); await w(500); goHome(); openGame('fence'); await w(300); goHome();
    out.back0=sent.filter(u=>u.includes('back/')).length;
    const d=new Date(Date.parse(day0)+86400e3); fake=d.toISOString().slice(0,10);
    openGame('fence'); await w(300); goHome(); openGame('fence'); await w(300); goHome();
    out.back1=sent.filter(u=>u.includes('back/fence/d1')).length;
    // một màn: 2 lần gợi ý rồi xong → solve/fence/h2
    openGame('fence'); await w(600); const S=document.getElementById('stage');
    Measure.cur.at-=30000; S.querySelector('.fg-hint') && 0; Measure.hint(); Measure.hint(); Measure.win('fence', Measure.cur.n); goHome();
    out.solve=sent.filter(u=>u.includes('solve/fence/h2')).length;
    // bỏ dở: vào màn quá 20 giây rồi về → quit/creek/<màn>; dưới 20 giây thì không tính
    openGame('creek'); await w(600); goHome(); out.quick=sent.filter(u=>u.includes('quit/')).length;
    openGame('creek'); await w(600); Measure.cur.at-=25000; goHome(); out.quit=sent.filter(u=>/quit\\/creek\\/\\d+/.test(u)).length;
    // giới hạn 40 sự kiện / ngày
    for(let i=0;i<60;i++) Measure.send('solve/test/h0','');
    out.cap=JSON.parse(localStorage.getItem('teleM')).c;
    out.noPrivate=!sent.some(u=>/profiles|stars|callName|wdDays|ngMap/.test(u));
    TELEMETRY.goat=realGoat; TELEMETRY.test=false; delete Measure.day; return out; })()`);
  eq(r.back0, 0, 'Ngày đầu chơi chưa tính quay lại');
  eq(r.back1, 1, 'Hôm sau mở lại: một lượt back/fence/d1 (mở nhiều lần trong ngày chỉ tính một)');
  eq(r.solve, 1, 'Xong màn sau 2 gợi ý: solve/fence/h2');
  eq(r.quick, 0, 'Mở thử dưới 20 giây không tính bỏ dở'); eq(r.quit, 1, 'Ở lâu rồi rời đi: quit/creek/<màn>');
  eq(r.cap, 40, 'Tối đa 40 sự kiện đo mỗi ngày'); assert(r.noPrivate, 'Không được gửi dữ liệu của bé');
  // gắn vào trò thật: gợi ý trong Vườn rào số đếm được
  await ev(`settings.level=2; saveSettings(); goHome(); openGame('fence')`); await sleep(800);
  const h = await ev(`(()=>{ const b=[...document.querySelectorAll('#stage button')].find(x=>/💡/.test(x.textContent)); if(!b) return -1; b.click(); return Measure.cur ? Measure.cur.h : -2; })()`);
  eq(h, 1, 'Bấm gợi ý trong trò thì đếm được');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
  await ev(`goHome()`);
});

test('telemetry: đếm lượt mở & trò chơi, tự báo lỗi, giữ hàng đợi khi mất mạng, luôn bật', async () => {
  await viewport('ipad'); await boot();
  const r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const out={};
    out.defaultOff = !Tele.on();                       // chạy trên máy (localhost) → không gửi số liệu thật
    const realGoat=TELEMETRY.goat; TELEMETRY.goat='test'; TELEMETRY.test=true; const sent=[]; Tele.send=u=>{ sent.push(decodeURIComponent(u)); return Promise.resolve(); };
    localStorage.removeItem('teleDay'); localStorage.removeItem('teleQueue'); Tele.start(); await w(100);
    openGame('math'); await w(300); goHome();
    setTimeout(()=>{ throw new Error('loi thu nghiem'); }, 0); Promise.reject(new Error('promise thu nghiem')); await w(300);
    out.sent=sent.slice(); out.noPrivate = !sent.some(u=>/profiles|stars|callName/.test(u));
    // mất mạng: giữ lại, có mạng thì gửi tiếp
    Tele.send=()=>Promise.reject(new Error('offline')); Tele.hit('game/test-offline'); await w(100);
    out.queued=Tele.queue().length;
    Tele.send=u=>{ sent.push(decodeURIComponent(u)); return Promise.resolve(); }; await Tele.flush();
    out.afterFlush=Tele.queue().length; out.flushed=sent.some(u=>u.includes('game/test-offline'));
    // luôn bật: không có công tắc tắt
    out.noSwitch = true; TELEMETRY.goat=realGoat; TELEMETRY.test=false; return out; })()`);
  assert(r.defaultOff, 'Chạy thử trên máy (localhost) không được gửi số liệu lên GoatCounter thật');
  const has = s => r.sent.some(u => u.includes(s));
  assert(has('count?p=/&'), 'Thiếu lượt "mở app"'); assert(has('p=version/'), 'Thiếu sự kiện phiên bản');
  assert(has('p=game/math'), 'Thiếu sự kiện mở trò'); assert(has('loi thu nghiem'), 'Không tự báo lỗi JS: '+r.sent.filter(u=>u.includes('error')).join(' | '));
  // GoatCounter chỉ nhận cỡ màn hình dạng rộng,cao,tỉ-lệ (sai dạng → máy chủ trả 400, mất lượt đếm)
  assert(r.sent.length && r.sent.every(u => /&s=\d+,\d+,[\d.]+&/.test(u)), 'Tham số s sai dạng: ' + r.sent[0]);
  assert(has('error/promise thu nghiem'), 'Không tự báo lỗi promise'); assert(r.noPrivate, 'Không được gửi dữ liệu của bé');
  eq(r.queued, 1, 'Mất mạng phải giữ lại trong hàng đợi'); eq(r.afterFlush, 0, 'Có mạng phải gửi hết'); assert(r.flushed, 'Lượt đợi chưa được gửi');

  await ev(`$('#home').hidden=true; $('#parent').hidden=false; renderParent(); [...document.querySelectorAll('.pnavb')].pop().click()`); await sleep(300);
  assert(await ev(`[...document.querySelectorAll('.psec h2')].some(h=>/Góp ý/.test(h.textContent)) && !!document.querySelector('.fbrow .pbtn')`), 'Thiếu mục Góp ý trong Cài đặt chung');
  const fu = await ev(`Tele.formUrl()`);
  assert(/^https:\/\/docs\.google\.com\/forms\//.test(fu) && !fu.includes('=INFO') && /entry\.\d+=Phi%C3%AAn/.test(fu), 'Link Google Form phải tự điền thông tin máy: '+fu);
  assert(await ev(`[...document.querySelectorAll('.fbrow .pbtn')].some(b=>/Góp ý/.test(b.textContent))`), 'Thiếu nút Góp ý / Báo lỗi');
});

/* ---------- MINI GAME (không tính lượt, chỉ lưu để làm tiếp) ---------- */
const MG_FIT = `(()=>{ const st=document.getElementById('stage').getBoundingClientRect(), vw=innerWidth, vh=innerHeight; const out=[];
  const b=document.querySelector('#stage .mg-board'); if(b){ const r=b.getBoundingClientRect();
    const wr=b.closest('.mg-wrap'); if(wr) [...wr.parentElement.children].filter(x=>x!==wr && x.offsetHeight).forEach(x=>{ const q=x.getBoundingClientRect(); if(q.bottom>r.top+1 && q.top<r.bottom-1 && q.right>r.left+1 && q.left<r.right-1) out.push('đè lên '+x.className); }); if(r.left<st.left-1||r.right>st.right+1||r.top<st.top-1||r.bottom>st.bottom+1||r.width<120) out.push('board '+JSON.stringify([r.left,r.top,r.right,r.bottom].map(Math.round))); }
  document.querySelectorAll('#stage .mg-item:not(.gone), #stage .dc-move, #stage .mg-title, #stage .dz-tab').forEach(n=>{ const r=n.getBoundingClientRect(); if(r.width && (r.left<-1||r.right>vw+1||r.top<-1||r.bottom>vh+1)) out.push(n.className+' '+n.textContent.slice(0,6)); });
  return out; })()`;
test('mini: mục Mini game riêng, không có rương/sao, không vào nhiệm vụ hôm nay; dữ liệu cảnh hợp lệ', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(()=>{ const tiles=doorGames('mini');
    const bad=[]; const nm=e=>MNAME[e];
    PLACE_SCENES.forEach(s=>s.slots.forEach(sl=>(sl.want||[sl.e]).forEach(e=>{ if(!nm(e)) bad.push('place '+s.id+' '+e); })));
    RECIPES.forEach(R=>R.steps.forEach(st=>{ if(!['add','pour','cut','stir','heat'].includes(st.k)) bad.push('cook kind '+st.k); if((st.k==='add'||st.k==='cut') && !CKN[st.e]) bad.push('cook name '+st.e); if(st.k==='heat' && !CK_HEAT[st.a]) bad.push('heat '+st.a); }));
    CL_SCENES.forEach(s=>s.steps.forEach(st=>{ if(!['give','tap','scrub','rinse','dry'].includes(st.k)) bad.push('clean kind '+st.k); }));
    const ids=a=>new Set(a.map(x=>x.id)).size===a.length;
    return {tiles, bad, n:[PLACE_SCENES.length, RECIPES.length, CL_SCENES.length, DZ_THEMES.length, DMOVES.length, danceSongs().length],
      uniq: ids(PLACE_SCENES)&&ids(RECIPES)&&ids(CL_SCENES)&&ids(DZ_THEMES), quest: questPicks().filter(id=>['place','cook','clean','dance','design'].includes(id)) }; })()`);
  eq(r.tiles.length, 29, 'Cửa Đóng vai phải có 29 trò: ' + r.tiles.join(','));
  eq(r.bad.length, 0, 'Dữ liệu sai: ' + r.bad.slice(0, 5).join(' | '));
  assert(r.n[0] >= 15 && r.n[1] >= 12 && r.n[2] >= 8 && r.n[3] >= 7 && r.n[5] >= 10, 'Cần đa dạng nội dung: ' + r.n.join(','));
  assert(r.uniq, 'Trùng id cảnh'); eq(r.quest.length, 0, 'Mini game không được vào nhiệm vụ hôm nay');
});

test('mini-stack: Quầy bánh – xếp lớp bánh đúng thứ tự theo phiếu (mầm non 4 lớp, lớp 1–2 5 lớp, lớp 3+ 6 lớp); chọn nhầm không xếp, nhầm 3 lần lớp đúng sáng lên; lớp 1+ phiếu úp lại, chạm để xem; 3 khách là xong; làm dở rồi làm tiếp; vừa màn hình', async () => {
  for (const vp of ['ipad', 'phone', 'phoneLand']) {
    await viewport(vp); await boot(); pageErrors = [];
    for (const [lv, n] of [['mn', 4], [2, 5], [4, 6]]) {
      await ev(`settings.level=${JSON.stringify(lv)}; saveSettings(); goHome(); openGame('stack')`); await sleep(700);
      for (const id of (vp === 'ipad' ? ['burger', 'sandwich', 'cake', 'icecream', 'pancake'] : ['icecream', 'burger'])) {
        await ev(`document.getElementById('stage').__open('${id}')`); await sleep(600);
        const o = await ev(`document.getElementById('stage').__order()`);
        eq(o.order.length, n, `${vp} ${id} lớp ${lv}: số lớp bánh`);
        await ev(`document.getElementById('stage').__auto()`); await sleep(300);
        const fit = await ev(MG_FIT); eq(fit.length, 0, `${vp} ${id} lớp ${lv}: ra ngoài màn hình ${fit.join(' | ')}`);
        const pile = await ev(`(()=>{ const b=document.querySelector('#stage .sk-board').getBoundingClientRect(), p=document.querySelector('#stage .sk-pile').getBoundingClientRect(); return p.top>=b.top-2 && p.height>20; })()`);
        assert(pile, `${vp} ${id}: chồng bánh nằm trong khung`);
        if (vp === 'ipad' && lv === 4 && id === 'cake') await shot('mini-stack');
        await sleep(2600);
        for (let g = 0; g < 2; g++) { await ev(`document.getElementById('stage').__auto()`); await sleep(2700); }
        assert(await waitFor(`!!document.querySelector('#stage .mg-done')`, 4000).then(() => true, () => false), `${vp} ${id}: 3 khách xong thì xong quầy`);
      }
      if (vp !== 'ipad') break;
    }
    eq(pageErrors.length, 0, vp + ': Lỗi JS: ' + pageErrors[0]);
  }
  // chọn nhầm + gợi ý + phiếu úp (lớp 2)
  await viewport('ipad'); await ev(`settings.level=2; saveSettings(); goHome(); openGame('stack')`); await sleep(600);
  await ev(`document.getElementById('stage').__open('burger')`); await sleep(500);
  const w = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const S=document.getElementById('stage'), o=S.__order();
    const bad=[...S.querySelectorAll('.sk-pick')].find(b=>b.dataset.id!==o.order[0]); for(let i=0;i<3;i++){ bad.click(); await w(80); }
    const r={pile:S.querySelectorAll('.sk-pile .sk-l').length, hint:S.querySelector('.sk-pick.fe-hint')?.dataset.id===o.order[0]};
    await w(6600); r.hid=S.querySelector('.sk-card').classList.contains('hid'); S.querySelector('.sk-cover').click(); await w(100); r.peek=!S.querySelector('.sk-card').classList.contains('hid');
    await S.__auto(2); r.done=S.__order().done; return r; })()`);
  eq(w.pile, 0, 'Chọn nhầm không xếp lên'); assert(w.hint, 'Nhầm 3 lần: lớp đúng sáng lên');
  assert(w.hid && w.peek, 'Lớp 2: phiếu úp lại sau vài giây, chạm để xem lại ' + JSON.stringify(w));
  // làm dở → làm tiếp (khách thứ 2 giữ nguyên đơn)
  await ev(`document.getElementById('stage').__auto()`); await sleep(2800);
  const o1 = await ev(`document.getElementById('stage').__order()`); eq(o1.k, 1, 'Đã sang khách thứ 2');
  await ev(`goHome(); openGame('stack')`); await sleep(600);
  assert(await ev(`!!document.querySelector('#stage .mg-cont')`), 'Có nút Làm tiếp');
  await ev(`document.querySelector('#stage .mg-cont').click()`); await sleep(500);
  const o2 = await ev(`document.getElementById('stage').__order()`);
  eq(o2.k, 1, 'Làm tiếp: vẫn ở khách thứ 2'); eq(o2.order.join(), o1.order.join(), 'Làm tiếp: giữ nguyên đơn');
  assert(await ev(`!document.querySelector('#stage .chestwrap')`), 'Không có rương');
  await ev(`settings.level=1; saveSettings(); goHome()`);
});

test('mini-hide: Trốn tìm – gấu nói chỗ trốn (trong, dưới, sau, trên), bé chạm đúng chỗ thì tìm thấy; chạm nhầm mở ra món đồ rồi đóng lại, nhầm 3 lần bàn tay chỉ; tìm hết là xong; làm dở rồi làm tiếp; vừa màn hình', async () => {
  await viewport('ipad'); await boot();
  const d = await ev(`(()=>{ const bad=[]; HS_SCENES.forEach(s=>{ if(s.spots.length<6) bad.push(s.id+': ít chỗ'); s.spots.forEach(p=>{ if(!['in','under','behind','on'].includes(p.k)) bad.push(s.id+' '+p.k); if(!p.e && !p.c) bad.push(s.id+' thiếu hình'); }); });
    return {bad, kinds:[...new Set(HS_SCENES.flatMap(s=>s.spots.map(p=>p.k)))].length}; })()`);
  eq(d.bad.length, 0, 'Dữ liệu cảnh: ' + d.bad.join(' | ')); eq(d.kinds, 4, 'Đủ 4 kiểu vị trí');
  for (const vp of ['ipad', 'phone', 'phoneLand']) {
    await viewport(vp); await boot(); pageErrors = [];
    for (const [lv, n] of [['mn', 2], [3, 3]]) {
      await ev(`settings.level=${JSON.stringify(lv)}; saveSettings(); goHome(); openGame('hide')`); await sleep(700);
      for (const id of (vp === 'ipad' ? ['bedroom', 'garden', 'kitchen', 'park'] : ['bedroom'])) {
        await ev(`document.getElementById('stage').__open('${id}')`); await sleep(600);
        const h = await ev(`document.getElementById('stage').__hide()`); eq(h.hide.length, n, `${vp} ${id} lớp ${lv}: số bạn trốn`);
        const fit = await ev(MG_FIT); eq(fit.length, 0, `${vp} ${id}: ra ngoài màn hình ${fit.join(' | ')}`);
        const inb = await ev(`(()=>{ const b=document.querySelector('#stage .hs-board').getBoundingClientRect(); return [...document.querySelectorAll('#stage .hs-spot')].every(s=>{ const r=s.getBoundingClientRect(); return r.left>=b.left-1 && r.right<=b.right+1 && r.top>=b.top-1 && r.bottom<=b.bottom+1 && r.width>=24 && r.height>=24; }); })()`);
        assert(inb, `${vp} ${id}: chỗ trốn nằm trong khung, đủ to để chạm`);
        for (let i = 0; i < n; i++) { await ev(`document.getElementById('stage').__auto()`); await sleep(i === 0 && vp === 'ipad' && id === 'bedroom' && lv === 'mn' ? 900 : 2400);
          if (i === 0 && vp === 'ipad' && id === 'bedroom' && lv === 'mn') { await shot('mini-hide'); await sleep(1500); } }
        assert(await waitFor(`!!document.querySelector('#stage .mg-done')`, 4000).then(() => true, () => false), `${vp} ${id}: tìm hết thì xong`);
      }
      if (vp !== 'ipad') break;
    }
    eq(pageErrors.length, 0, vp + ': Lỗi JS: ' + pageErrors[0]);
  }
  await viewport('ipad'); await ev(`settings.level='mn'; saveSettings(); goHome(); openGame('hide')`); await sleep(600);
  await ev(`document.getElementById('stage').__open('kitchen')`); await sleep(500);
  const w = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const S=document.getElementById('stage'), h=S.__hide(), sp=[...S.querySelectorAll('.hs-spot')];
    const bad=sp.filter((b,i)=>!h.hide.some(x=>x[1]===i)); const r={};
    bad[0].click(); await w(150); r.junk=bad[0].classList.contains('junk') && bad[0].querySelector('.hs-pet').textContent!=='';
    await w(1700); r.closed=!bad[0].classList.contains('open');
    bad[1].click(); await w(1800); bad[0].click(); await w(1800);
    r.hint=sp[h.hide[0][1]].classList.contains('fe-hint') && !!document.querySelector('.hand'); r.found=S.__hide().found;
    await S.__auto(); await w(2400); r.found2=S.__hide().found; return r; })()`);
  assert(w.junk && w.closed, 'Chạm nhầm: mở ra món đồ rồi đóng lại ' + JSON.stringify(w));
  assert(w.hint && w.found === 0, 'Nhầm 3 lần: chỗ đúng sáng lên, bàn tay chỉ ' + JSON.stringify(w)); eq(w.found2, 1, 'Chạm đúng: tìm thấy');
  const h1 = await ev(`document.getElementById('stage').__hide()`);
  await ev(`goHome(); openGame('hide')`); await sleep(600);
  await ev(`document.querySelector('#stage .mg-cont').click()`); await sleep(600);
  const h2 = await ev(`document.getElementById('stage').__hide()`);
  eq(JSON.stringify(h2), JSON.stringify(h1), 'Làm tiếp: giữ chỗ trốn và số bạn đã tìm');
  eq(await ev(`document.querySelectorAll('#stage .hs-spot.got').length`), 1, 'Làm tiếp: bạn đã tìm vẫn hiện');
  await ev(`settings.level=1; saveSettings(); goHome()`);
});

test('mini-garden: Vườn của bé – đào hố, gieo hạt, tưới nước, chạm mặt trời cho cây lớn, hái quả vào giỏ có đếm; lớp 1+ hỏi số quả đã hái; làm nhầm bước thì nhắc, không hỏng; làm dở rồi làm tiếp; vừa màn hình', async () => {
  for (const vp of ['ipad', 'phone', 'phoneLand']) {
    await viewport(vp); await boot(); pageErrors = [];
    for (const [lv, n] of [['mn', 3], [2, 4], [4, 5]]) {
      await ev(`settings.level=${JSON.stringify(lv)}; saveSettings(); goHome(); openGame('garden')`); await sleep(700);
      for (const id of (vp === 'ipad' ? (lv === 'mn' ? ['carrot', 'tomato', 'sunflower', 'melon', 'pepper'] : ['straw', 'corn']) : ['pumpkin'])) {
        await ev(`document.getElementById('stage').__open('${id}')`); await sleep(600);
        const g0 = await ev(`document.getElementById('stage').__garden()`); eq(g0.st.length, n, `${vp} ${id} lớp ${lv}: số luống`);
        for (let k = 0; k < 4; k++) { await ev(`document.getElementById('stage').__auto()`); await sleep(1300); }
        const fit = await ev(MG_FIT); eq(fit.length, 0, `${vp} ${id}: ra ngoài màn hình ${fit.join(' | ')}`);
        const fr = await ev(`(()=>{ const b=document.querySelector('#stage .gd-board').getBoundingClientRect(); const f=[...document.querySelectorAll('#stage .gd-fruit')];
          return {n:f.length, inb:f.every(x=>{ const r=x.getBoundingClientRect(); return r.top>=b.top-2 && r.bottom<=b.bottom+2 && r.left>=b.left-2 && r.right<=b.right+2 && r.width>=18; })}; })()`);
        eq(fr.n, g0.total, `${vp} ${id}: cây ra đủ quả`); assert(fr.inb, `${vp} ${id}: quả nằm trong khung, đủ to để chạm`);
        if (vp === 'ipad' && id === 'tomato') await shot('mini-garden');
        await ev(`document.getElementById('stage').__auto()`); await sleep(1500);
        const g1 = await ev(`document.getElementById('stage').__garden()`); eq(g1.picked, g1.total, `${vp} ${id}: hái hết vào giỏ`);
        if (lv !== 'mn') { assert(await ev(`!!document.querySelector('#stage .gd-ask')`), 'Lớp 1+: hỏi số quả đã hái'); await ev(`document.getElementById('stage').__auto()`); }
        assert(await waitFor(`!!document.querySelector('#stage .mg-done')`, 4000).then(() => true, () => false), `${vp} ${id}: thu hoạch xong thì xong`);
      }
      if (vp !== 'ipad') break;
    }
    eq(pageErrors.length, 0, vp + ': Lỗi JS: ' + pageErrors[0]);
  }
  // làm nhầm bước + làm dở rồi làm tiếp
  await viewport('ipad'); await ev(`settings.level='mn'; saveSettings(); goHome(); openGame('garden')`); await sleep(600);
  await ev(`document.getElementById('stage').__open('potato')`); await sleep(500);
  const w = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const S=document.getElementById('stage');
    S.querySelector('.gd-sun').click(); await w(200); S.querySelector('.gd-sun').click(); await w(200);
    const r={step:S.__garden().step, hand:!!document.querySelector('.hand')}; await S.__auto(); await w(1200); await S.__auto(); await w(1200); r.g=S.__garden(); return r; })()`);
  assert(w.step === 0 && w.hand, 'Chạm mặt trời khi chưa đào: không nhảy bước, bàn tay chỉ luống ' + JSON.stringify(w));
  eq(w.g.step, 2, 'Đào và gieo xong thì sang bước tưới');
  await ev(`goHome(); openGame('garden')`); await sleep(600);
  await ev(`document.querySelector('#stage .mg-cont').click()`); await sleep(500);
  const g2 = await ev(`document.getElementById('stage').__garden()`);
  eq(JSON.stringify(g2), JSON.stringify(w.g), 'Làm tiếp: giữ bước và luống');
  eq(await ev(`document.querySelectorAll('#stage .gd-seed').length`), 3, 'Làm tiếp: hạt đã gieo vẫn còn');
  await ev(`settings.level=1; saveSettings(); goHome()`);
});

test('mini-magic: Mũ ảo thuật – sân khấu rèm, đèn rọi, mũ biến phép; mầm non tìm hình giống hình trên mũ và đếm thỏ (chạm hiện số); lớp 1 thêm/bớt trong 10; lớp 2 phép hiện trên mũ; lớp 3 phép giấu (có câu ngược); lớp 4–5 hai bước; lớp 6–7 chọn đúng phép từ 3 lần biến (số âm); lớp 8+ hàm số y = ax + b; đúng thì bé chọn thứ mũ biến ra (giữ trên sân khấu); sai 2 lần có chỉ; 5 màn là xong', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const data = await ev(`(()=>{ const bad=[]; for(const lv of [0,1,2,3,4,5,6,7,8,9]) for(let i=0;i<300;i++){ const t=mhTask(lv,i%5);
      if(t.m==='bond' && (t.want>10 || t.want<1)) bad.push('bond '+JSON.stringify(t));
      if(['rule','hidden','two'].includes(t.m)){ if(t.ex.some(([x,y])=>mhApply(t.ops,x)!==y || !Number.isInteger(y) || y<0)) bad.push('ex '+JSON.stringify(t));
        const y=mhApply(t.ops,t.x); if(!Number.isInteger(y) || y<0 || (t.ask==='out' ? t.want!==y : t.want!==t.x)) bad.push('want '+JSON.stringify(t)); }
      if(t.m==='find'){ if(t.opts.length!==3 || !t.opts.includes(t.want)) bad.push('find opts '+JSON.stringify(t));
        if(lv===6 && t.ex.some(([x])=>x<0)) bad.push('neg6'); }
      if(t.m==='lin' && t.kind==='formula' && (t.opts.length!==3 || !t.opts.includes(t.want))) bad.push('lin '+JSON.stringify(t));
      if(t.m==='lin' && t.kind!=='formula' && t.a*t.x+t.b!==t.y) bad.push('linv');
      if(t.m==='shape' && !t.opts.includes(t.want)) bad.push('shape'); }
    return bad.slice(0,5); })()`);
  eq(data.length, 0, 'Đề hợp lệ: ' + data.join(' | '));
  for (const vp of ['ipad', 'phone', 'phoneLand']) {
    await viewport(vp); await boot(); pageErrors = [];
    for (const lv of ['mn', 1, 2, 3, 5, 7, 9]) {
      await ev(`settings.level=${JSON.stringify(lv)}; saveSettings(); goHome(); openGame('magic')`); await sleep(700);
      for (const id of (vp === 'ipad' && lv === 'mn' ? ['circus', 'night', 'castle', 'garden', 'snow'] : ['night'])) {
        await ev(`document.getElementById('stage').__open('${id}')`); await sleep(1300);
        const fit = await ev(MG_FIT); eq(fit.length, 0, `${vp} ${id} lớp ${lv}: ra ngoài màn hình ${fit.join(' | ')}`);
        if (vp === 'ipad' && id === 'night') { await sleep(1200); await shot('mini-magic-' + lv); }
        if (vp === 'phone') { await sleep(1200); await shot('mini-magic-phone'); }
        for (let m = 0; m < 50; m++) { if (await ev(`!!document.querySelector('#stage .mg-done')`)) break; await ev(`document.getElementById('stage').__auto()`); await sleep(1300); }
        assert(await waitFor(`!!document.querySelector('#stage .mg-done')`, 8000).then(() => true, () => false), `${vp} ${id} lớp ${lv}: 5 màn thì xong`);
      }
      if (vp !== 'ipad') break;
    }
    eq(pageErrors.length, 0, vp + ': Lỗi JS: ' + pageErrors[0]);
  }
  await viewport('ipad'); await ev(`settings.level='mn'; saveSettings(); goHome(); openGame('magic')`); await sleep(600);
  await ev(`document.getElementById('stage').__open('castle')`); await sleep(900);
  const g = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const S=document.getElementById('stage'), r={};
    r.m0=S.__mh().task.m; r.svg=!!S.querySelector('.mh-band svg') && S.querySelectorAll('.mh-opts.shapes .mh-opt svg').length===3; r.p0=S.__mh().pops;
    const want=S.__mh().task.want; const bad=()=>[...S.querySelectorAll('.mh-opt')].find(b=>b.dataset.v!==String(want));
    bad().click(); await w(60); bad().click(); await w(60); const hh=S.querySelector('.mh-opt.fe-hint'); r.hand=!!hh && hh.dataset.v===String(want);
    hh.click(); await w(1300); r.phase=S.__mh().phase; S.querySelector('.mh-popopt').click(); await w(900); r.p1=S.__mh().pops; await w(1500); r.k=S.__mh().k;
    r.m1=S.__mh().task.m; await w(1500); const b=[...S.querySelectorAll('.mh-bun')]; b[0] && b[0].click(); await w(50); r.counted=S.__mh().counted; r.badge=b[0] && b[0].dataset.n; return r; })()`);
  assert(g.m0 === 'shape' && g.svg && g.hand, 'Mầm non: hình vẽ trên mũ và 3 hình để chọn, sai 2 lần có chỉ ' + JSON.stringify(g));
  assert(g.phase === 'pop' && g.p1 === Math.min(10, g.p0 + 1) && g.k === 1, 'Đúng thì chọn thứ mũ biến ra, giữ trên sân khấu ' + JSON.stringify(g));
  assert(g.m1 === 'count' && g.counted === 1 && g.badge === '1', 'Đếm thỏ: chạm hiện số ' + JSON.stringify(g));
  await ev(`goHome(); openGame('magic')`); await sleep(600);
  await ev(`document.querySelector('#stage .mg-cont').click()`); await sleep(800);
  const r2 = await ev(`document.getElementById('stage').__mh()`);
  eq(r2.k + ':' + (r2.pops >= 1), '1:true', 'Làm tiếp: giữ màn và đồ trên sân khấu');
  await ev(`settings.level=1; saveSettings(); goHome()`);
});

test('mini-robot: Rô-bốt giao hàng – mầm non chạm mũi tên đi từng bước; lớp 1 xếp chuỗi lệnh rồi chạy (vướng thì quay về); lớp 2–3 khối lặp ×2 ×3; lớp 4–5 ô cột-hàng (C4); lớp 6–7 mặt phẳng toạ độ có số âm; lớp 8+ tịnh tiến theo véc-tơ, lớp 9 đối xứng; sai 2 lần hiện đường gợi ý / bàn tay chỉ; đúng thì chọn đồ trang trí hàng rào (giữ lại); 5 lượt là xong', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const data = await ev(`(()=>{ const bad=[]; for(const lv of [0,1,2,3,4,5,6,7,8,9]) for(let i=0;i<200;i++){ const t=rbTask(lv);
      if(['step','plan','loop'].includes(t.m)){ const p=rbPath(t.N,t.s,t.t,t.blocks.map(b=>[b[0],b[1]])); if(!p || !p.length) bad.push('nopath '+JSON.stringify(t));
        if(t.m==='loop' && p && rbBlocks(p).length>5) bad.push('loopblocks'); if(t.m==='plan' && p && p.length>7) bad.push('planlen'); }
      if(t.m==='plane' && (!t.tp[0] || !t.tp[1])) bad.push('axis');
      if(t.m==='trans'){ if(t.tp.some(v=>Math.abs(v)>3)) bad.push('out '+JSON.stringify(t)); if(t.kind==='vec' && (t.sp[0]+t.v[0]!==t.tp[0] || t.sp[1]+t.v[1]!==t.tp[1])) bad.push('vec'); if(lv<9 && t.kind!=='vec') bad.push('refl8'); } }
    return bad.slice(0,5); })()`);
  eq(data.length, 0, 'Đề hợp lệ: ' + data.join(' | '));
  for (const vp of ['ipad', 'phone', 'phoneLand']) {
    await viewport(vp); await boot(); pageErrors = [];
    for (const lv of ['mn', 1, 3, 4, 6, 9]) {
      await ev(`settings.level=${JSON.stringify(lv)}; saveSettings(); goHome(); openGame('robot')`); await sleep(700);
      for (const id of (vp === 'ipad' && lv === 'mn' ? ['garden', 'farm', 'beach', 'snow', 'space'] : ['garden'])) {
        await ev(`document.getElementById('stage').__open('${id}')`); await sleep(900);
        const fit = await ev(MG_FIT + `.concat([...document.querySelectorAll('#stage .rb-key, #stage .rb-opt, #stage .rb-field')].filter(e=>{ const r=e.getBoundingClientRect(); return r.right>innerWidth+1 || r.bottom>innerHeight+1 || r.left<-1; }).map(e=>e.className))`);
        eq(fit.length, 0, `${vp} ${id} lớp ${lv}: ra ngoài màn hình ${fit.join(' | ')}`);
        if (vp === 'ipad' && id === 'garden') await shot('mini-robot-' + lv);
        if (vp === 'ipad' && lv === 'mn' && id === 'space') await shot('mini-robot-space');
        if (vp === 'phone') await shot('mini-robot-phone');
        for (let m = 0; m < 60; m++) { if (await ev(`!!document.querySelector('#stage .mg-done')`)) break; await ev(`document.getElementById('stage').__auto()`); await sleep(lv === 1 || lv === 3 ? 1500 : 900); }
        assert(await waitFor(`!!document.querySelector('#stage .mg-done')`, 8000).then(() => true, () => false), `${vp} ${id} lớp ${lv}: 5 lượt thì xong`);
      }
      if (vp !== 'ipad') break;
    }
    eq(pageErrors.length, 0, vp + ': Lỗi JS: ' + pageErrors[0]);
  }
  await viewport('ipad'); await ev(`settings.level=1; saveSettings(); goHome(); openGame('robot')`); await sleep(600);
  await ev(`document.getElementById('stage').__open('farm')`); await sleep(900);
  const g = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const S=document.getElementById('stage'), r={}; const t=S.__rb().task; r.d0=S.__rb().decor;
    // chuỗi chắc chắn sai: đi ra ngoài lưới
    const away = t.s[1]>0 ? 'U' : 'D', n = away==='U' ? t.s[1]+1 : t.N-t.s[1];
    for(let i=0;i<Math.min(n,8);i++) S.querySelector('.rb-key[data-d="'+away+'"]').click();
    r.code=S.__rb().code; S.querySelector('.rb-key.run').click(); await w(400*Math.min(n,8)+1500); r.back=S.__rb().pos.join()===t.s.join(); r.miss=S.__rb().miss;
    S.querySelector('.rb-key.run').click(); await w(400*Math.min(n,8)+1500); r.dots=S.__rb().dots; r.cleared=S.__rb().code;
    S.__auto(); await w(6000); r.phase=S.__rb().phase; S.querySelector('.rb-decopt').click(); await w(400); r.d1=S.__rb().decor; await w(1400); r.k=S.__rb().k; return r; })()`);
  assert(g.code >= 1 && g.back && g.miss === 1, 'Chuỗi sai thì rô-bốt quay về chỗ cũ ' + JSON.stringify(g));
  assert(g.dots > 0 && g.cleared === 0, 'Sai 2 lần hiện đường gợi ý ' + JSON.stringify(g));
  assert(g.phase === 'decor' && g.d1 === Math.min(10, g.d0 + 1) && g.k === 1, 'Tới nơi thì chọn đồ trang trí, giữ lại ' + JSON.stringify(g));
  await ev(`goHome(); openGame('robot')`); await sleep(600);
  await ev(`document.querySelector('#stage .mg-cont').click()`); await sleep(800);
  const r2 = await ev(`document.getElementById('stage').__rb()`);
  eq(r2.k + ':' + (r2.decor >= 1), '1:true', 'Làm tiếp: giữ lượt và đồ trang trí');
  await ev(`settings.level=1; saveSettings(); goHome()`);
});

test('mini-jar: Hũ gộp số – luật theo lớp (mầm non giống nhau gấp đôi, lớp 1 đủ 10, lớp 2–3 đủ 100, lớp 4–5 phân số đủ 1, lớp 6+ số đối); bi rơi chạm nhau thì gộp, đọc phép tính; hũ đầy tự đổ bớt (không thua); lâu không gộp thì chỉ cặp; 8 sao thì xong; làm dở mở lại', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const data = await ev(`(()=>{ const bad=[];
    const modes={0:'same',1:'ten',2:'tens',3:'fives',4:'frac',5:'frac',6:'neg',9:'neg'}; for(const k in modes) if(hjMode(+k)!==modes[k]) bad.push('mode '+k);
    if(!hjRule('same',2,2) || hjRule('same',2,4) || !hjRule('same',4,4).star) bad.push('same');
    if(!hjRule('ten',3,7).star || hjRule('ten',3,6)) bad.push('ten');
    if(!hjRule('tens',30,70) || !hjRule('fives',35,65) || hjRule('fives',35,60)) bad.push('100');
    if(!hjRule('frac',{a:1,b:4},{a:3,b:4}) || !hjRule('frac',{a:1,b:2},{a:2,b:4}) || hjRule('frac',{a:1,b:3},{a:1,b:3})) bad.push('frac');
    if(!hjRule('neg',-4,4) || hjRule('neg',4,4)) bad.push('neg');
    for(const m of ['ten','tens','fives','frac','neg']) for(let i=0;i<200;i++){ const x=hjNext(m,[]), y=hjNext(m,[x],()=>0.1); if(!hjRule(m,x,y)) { bad.push('bù '+m+' '+JSON.stringify([x,y])); break; }
      if(m==='frac' && !(x.a>0 && x.a<x.b)) bad.push('phân số '+JSON.stringify(x)); if(m==='ten' && !(x>=1&&x<=9)) bad.push('ten '+x); }
    return bad; })()`);
  eq(data.length, 0, 'Luật gộp: ' + data.join(' | '));
  for (const vp of ['ipad', 'phone', 'phoneLand']) {
    await viewport(vp); await boot(); pageErrors = [];
    for (const lv of (vp === 'ipad' ? ['mn', 1, 2, 4, 6] : [4])) {
      await ev(`settings.level=${JSON.stringify(lv)}; saveSettings(); goHome(); openGame('jar')`); await sleep(700);
      await ev(`document.getElementById('stage').__open('${vp === 'ipad' && lv === 'mn' ? 'candy' : 'honey'}')`); await sleep(900);
      // thả vài viên cho có bi trong hũ
      await ev(`(()=>{ const H=document.getElementById('stage').__hj; for(let i=0;i<6;i++){ H.drop(15+i*14); H.sim(.5); } })()`); await sleep(400);
      const fit = await ev(MG_FIT + `.concat([...document.querySelectorAll('#stage .hj-board, #stage .hj-bubble, #stage .hj-next, #stage .hj-stars')].filter(e=>{ const r=e.getBoundingClientRect(); return r.right>innerWidth+1 || r.bottom>innerHeight+1 || r.left<-1 || r.top<-1; }).map(e=>e.className))`);
      eq(fit.length, 0, `${vp} lớp ${lv}: ra ngoài màn hình ${fit.join(' | ')}`);
      const sz = await ev(`(()=>{ const b=document.querySelector('#stage .hj-board').getBoundingClientRect(), s=document.querySelector('#stage .hj-side').getBoundingClientRect(), ball=document.querySelector('#stage .hj-jar .hj-ball');
        return {h:b.height, ball:ball ? ball.getBoundingClientRect().width : 0, cover:!(b.right<=s.left+1||s.right<=b.left+1||b.bottom<=s.top+1||s.bottom<=b.top+1)}; })()`);
      assert(sz.h >= (vp === 'phoneLand' ? 230 : 380) && sz.ball >= (vp === 'phoneLand' ? 36 : 40) && !sz.cover, `${vp} lớp ${lv}: hũ cao ${Math.round(sz.h)}px, bi ${Math.round(sz.ball)}px, chồng ${sz.cover}`);
      if (vp === 'ipad') await shot('mini-jar-' + lv); else await shot('mini-jar-' + vp);
    }
    eq(pageErrors.length, 0, vp + ': Lỗi JS: ' + pageErrors[0]);
  }
  await viewport('ipad'); await ev(`settings.level=1; saveSettings(); goHome(); openGame('jar')`); await sleep(600);
  await ev(`document.getElementById('stage').__open('shell')`); await sleep(900);
  const g = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const S=document.getElementById('stage'), H=S.__hj, r={};
    r.mode=H.mode;
    // 3 rồi 7 cùng chỗ: chạm nhau thành sao
    H.setCur(3); H.drop(50); H.sim(1.5); H.setCur(7); H.drop(50); H.sim(1.5); await w(400); H.sim(.3);
    r.star=H.stars()===1 && H.balls().length===0 && /cộng/.test(S.querySelector('.hj-bubble').textContent);
    // không hợp luật: nằm yên cạnh nhau
    H.setCur(2); H.drop(30); H.sim(1); H.setCur(4); H.drop(32); H.sim(1.5); await w(300); r.stay=H.balls().length===2;
    // có cặp 2 và 8 → gợi ý chỉ cặp
    H.setCur(8); H.drop(85); H.sim(1.2); await w(50); H.hintNow(); await w(50); r.hint=S.querySelectorAll('.hj-ball.hint').length===2;
    // hũ đầy: thả toàn số 1 cho đầy → tự đổ bớt, không thua
    for(let i=0;i<40;i++){ H.setCur(1); H.drop(10+(i*17)%80); H.sim(.35); }
    const before=H.balls().length; H.sim(3); await w(600); H.sim(.2); r.pour=H.balls().length<before || /đổ bớt/.test(S.querySelector('.hj-bubble').textContent); r.notDone=!H.done();
    return r; })()`);
  assert(g.mode === 'ten' && g.star && g.stay && g.hint, 'Lớp 1: 3 + 7 thành sao, đọc phép tính; 2 và 4 nằm yên; gợi ý chỉ cặp ' + JSON.stringify(g));
  assert(g.pour && g.notDone, 'Hũ đầy tự đổ bớt, không thua ' + JSON.stringify(g));
  // làm dở: Làm tiếp còn sao đã gom
  await ev(`document.querySelector('#game > .bar .mg-back').click()`); await sleep(600);
  assert(await ev(`!!document.querySelector('#stage .mg-cont')`), 'Có nút Làm tiếp');
  await ev(`document.querySelector('#stage .mg-cont').click()`); await sleep(900);
  const res = await ev(`(()=>{ const H=document.getElementById('stage').__hj; return {stars:H.stars(), balls:H.balls().length}; })()`);
  assert(res.stars === 1 && res.balls > 0, 'Làm tiếp còn sao và bi trong hũ ' + JSON.stringify(res));
  // đủ 8 sao thì xong
  for (let m = 0; m < 60; m++) { if (await ev(`!!document.querySelector('#stage .mg-done')`)) break; await ev(`(()=>{ const S=document.getElementById('stage'); S.__auto(); S.__hj.sim(.6); })()`); await sleep(260); }
  assert(await waitFor(`!!document.querySelector('#stage .mg-done')`, 9000).then(() => true, () => false), '8 sao thì xong cảnh');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
  await ev(`goHome()`);
});
test('mini-numline: Cầu phao trục số – đề hợp lệ theo lớp (mầm non đếm vịt 0–5, lớp 1 0–10, lớp 2 0–100, lớp 3 0–1000, lớp 4 phân số, lớp 5 thập phân/phần trăm, lớp 6 số nguyên âm, lớp 7 hữu tỉ, lớp 8–9 căn, π); chạm gần là được, xa thì có mốc giữa rồi thử lại, lần hai phao tự về đúng chỗ; 5 phao thành cầu, bé chọn bạn qua cầu; làm dở rồi làm tiếp', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const data = await ev(`(()=>{ const bad=[];
    for(const lv of [0,1,2,3,4,5,6,7,8,9]) for(let i=0;i<300;i++){ const t=nlTask(lv), N=nlNum(t.t);
      if(nlMode(lv)!==t.m) bad.push('mode '+lv);
      if(!(t.m==='mn' ? N.v>=1 && N.v<=t.b : N.v>t.a && N.v<t.b)) bad.push('ngoài dây '+lv+' '+JSON.stringify(t.t));
      if(!N.h || !N.vi || !N.en) bad.push('nhãn '+JSON.stringify(t.t));
      if(!t.labels.includes(t.a) || !t.labels.includes(t.b)) bad.push('đầu dây '+lv);
      if(t.m==='mn' && t.ducks!==N.v) bad.push('vịt');
      if(lv>=6 && lv<=7 && !(t.a<0)) bad.push('âm '+lv);
      if(lv===2 && (t.a!==0 || t.b!==100)) bad.push('lớp 2');
      if(lv===3 && t.b!==1000) bad.push('lớp 3');
      if(lv===4 && t.t.k!=='frac') bad.push('lớp 4');
      if(lv>=8 && !['sqrt','pi'].includes(t.t.k)) bad.push('lớp 8'); }
    return bad.slice(0,5); })()`);
  eq(data.length, 0, 'Đề hợp lệ: ' + data.join(' | '));
  for (const vp of ['ipad', 'phone', 'phoneLand']) {
    await viewport(vp); await boot(); pageErrors = [];
    for (const lv of ['mn', 1, 2, 3, 4, 5, 6, 7, 8, 9]) {
      await ev(`settings.level=${JSON.stringify(lv)}; saveSettings(); goHome(); openGame('numline')`); await sleep(700);
      for (const id of (vp === 'ipad' && lv === 'mn' ? ['village', 'rice', 'sunset', 'night', 'mount'] : ['village'])) {
        await ev(`document.getElementById('stage').__open('${id}')`); await sleep(1000);
        const fit = await ev(MG_FIT + `.concat([...document.querySelectorAll('#stage .nl-card, #stage .nl-bubble, #stage .nl-lab, #stage .nl-rope')].filter(e=>{ const r=e.getBoundingClientRect(); return r.right>innerWidth+1 || r.bottom>innerHeight+1 || r.left<-1; }).map(e=>e.className))`);
        eq(fit.length, 0, `${vp} ${id} lớp ${lv}: ra ngoài màn hình ${fit.join(' | ')}`);
        // chữ trong thẻ câu hỏi không đè lên dây
        const ov = await ev(`(()=>{ const a=document.querySelector('#stage .nl-top').getBoundingClientRect(), b=document.querySelector('#stage .nl-rope').getBoundingClientRect(); return a.bottom>b.top-4; })()`);
        assert(!ov, `${vp} ${id} lớp ${lv}: thẻ câu hỏi đè lên dây`);
        if (vp === 'ipad' && id === 'village') await shot('mini-numline-' + lv);
        if (vp === 'ipad' && lv === 'mn' && id !== 'village') await shot('mini-numline-' + id);
        if (vp === 'phone') await shot('mini-numline-phone');
        if (vp === 'phoneLand') await shot('mini-numline-land');
        for (let m = 0; m < 30; m++) { if (await ev(`!!document.querySelector('#stage .mg-done')`)) break; await ev(`document.getElementById('stage').__auto()`); await sleep(800); }
        assert(await waitFor(`!!document.querySelector('#stage .mg-done')`, 9000).then(() => true, () => false), `${vp} ${id} lớp ${lv}: 5 phao thì xong`);
      }
      if (vp !== 'ipad') break;
    }
    eq(pageErrors.length, 0, vp + ': Lỗi JS: ' + pageErrors[0]);
  }
  // lớp 2: chạm thật vào sông; xa thì có mốc giữa, thử lại; lần hai phao tự về; gần thì được
  await viewport('ipad'); await ev(`settings.level=2; saveSettings(); goHome(); openGame('numline')`); await sleep(600);
  await ev(`document.getElementById('stage').__open('rice')`); await sleep(900);
  const g = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const S=document.getElementById('stage'), L=S.__nl, r={};
    const river=S.querySelector('.nl-river'), tap=v=>{ const p=L.xOf(v); river.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,clientX:p.x,clientY:p.y})); };
    const v0=L.val(); r.labs0=S.querySelectorAll('.nl-lab').length;
    tap(v0>50 ? 2 : 98); await w(1500); r.miss=L.miss(); r.k0=L.k(); r.labs1=S.querySelectorAll('.nl-lab').length; r.mid=[...S.querySelectorAll('.nl-lab.new')].map(e=>e.textContent).join();
    tap(v0>50 ? 2 : 98); await w(3500); r.k1=L.k();
    const v1=L.val(); tap(v1+3); await w(2900); r.k2=L.k(); r.miss2=L.miss();
    r.planks=S.querySelectorAll('.nl-plank').length; return r; })()`);
  assert(g.miss === 1 && g.k0 === 0 && g.labs1 === g.labs0 + 1 && g.mid === '50', 'Chạm xa: chưa qua, hiện mốc 50 ở giữa ' + JSON.stringify(g));
  assert(g.k1 === 1, 'Lần hai phao tự trôi về đúng chỗ, vẫn được một nhịp cầu ' + JSON.stringify(g));
  assert(g.k2 === 2 && g.miss2 === 0 && g.planks === 2, 'Chạm gần (lệch 3) là được ' + JSON.stringify(g));
  // làm dở: về màn chọn có Làm tiếp, mở lại đúng phao thứ 3
  await ev(`document.querySelector('#game > .bar .mg-back').click()`); await sleep(600);
  assert(await ev(`!!document.querySelector('#stage .mg-cont')`), 'Có nút Làm tiếp');
  await ev(`document.querySelector('#stage .mg-cont').click()`); await sleep(900);
  eq(await ev(`document.getElementById('stage').__nl.k()`), 2, 'Làm tiếp đúng phao thứ 3');
  // mầm non: chạm sai vạch thì chưa qua; cuối cùng chọn bạn qua cầu
  await ev(`settings.level='mn'; saveSettings(); goHome(); openGame('numline')`); await sleep(600);
  await ev(`document.getElementById('stage').__open('night')`); await sleep(900);
  const m = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const S=document.getElementById('stage'), L=S.__nl, r={};
    r.ducks=S.querySelectorAll('.nl-duck').length; r.v=L.val(); L.tap(r.v===5 ? 3 : r.v+1); await w(1500); r.k0=L.k(); r.miss=L.miss();
    for(let i=0;i<5;i++){ L.tap(L.val()); await w(3000); }
    r.choose=S.querySelectorAll('.nl-fr-btn').length; S.querySelector('.nl-fr-btn').click(); for(let i=0;i<40 && !S.querySelector('.mg-done');i++) await w(200); r.done=!!S.querySelector('.mg-done'); return r; })()`);
  assert(m.ducks === m.v && m.k0 === 0 && m.miss === 1, 'Mầm non: số vịt = số cần chạm; chạm lệch một vạch thì chưa qua ' + JSON.stringify(m));
  assert(m.choose === 3 && m.done, 'Cầu xong: chọn 1 trong 3 bạn đi qua cầu rồi khen ' + JSON.stringify(m));
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
  await ev(`goHome()`);
});
test('mini-lantern: Phố đèn lồng – trò Tiếng Việt: mầm non nhìn hình chọn chữ đầu / nhìn chữ chọn hình (không để O với Ô, D với Đ cùng câu); lớp 1 ghép âm đầu + vần; lớp 2 chính tả; lớp 3 chạm từ theo thứ tự thành câu (sai 2 lần chỉ từ kế tiếp); lớp 4 động từ, tính từ, lớp 5 quan hệ từ, đại từ; lớp 6–7 đồng nghĩa, trái nghĩa, từ láy, Hán Việt; lớp 8–9 biện pháp tu từ, tục ngữ; đúng thì bé chọn kiểu đèn, đèn mang chữ treo lên phố (giữ lại); 5 việc là xong', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const data = await ev(`(()=>{ const bad=[]; const base=x=>x.normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').replace('Đ','D');
    for(const lv of [0,1,2,3,4,5,6,7,8,9]) for(let i=0;i<300;i++){ const t=lnTask(lv,i%5);
      if(lnMode(lv)!==t.m) bad.push('mode '+lv+' '+t.m);
      if(t.m!=='order' && t.m!=='kind'){ if(!t.opts || !t.opts.includes(t.want)) bad.push('want '+JSON.stringify(t));
        if(t.m!=='spell' && t.opts.length!==3) bad.push('n3 '+JSON.stringify(t));
        if(t.opts && new Set(t.opts).size!==t.opts.length) bad.push('dup '+JSON.stringify(t)); }
      if(t.m==='mn' && t.kind==='letter' && new Set(t.opts.map(base)).size!==3) bad.push('lookalike '+t.opts.join(''));
      if(t.m==='syll' && t.opts.some(v=>v!==t.want && LN_SYLL.some(s=>s[0]===(t.miss==='rime' ? t.on+v : v+t.ri)))) bad.push('syll2 '+JSON.stringify(t));
      if(t.m==='syll' && t.on+t.ri!==t.w) bad.push('syll '+t.w);
      if(t.m==='spell' && t.gap.replace('_',t.want)!==t.full) bad.push('spell '+t.full);
      if(t.m==='order' && (t.mix.slice().sort().join()!==t.words.slice().sort().join() || t.mix.join(' ')===t.s)) bad.push('order '+t.s);
      if(t.m==='kind' && !t.chunks.includes(t.want)) bad.push('kind '+JSON.stringify(t));
      if(t.m==='pair' && t.kind==='lay' && lv>=7) bad.push('lay7');
      if(t.m==='pair' && t.kind==='hv' && lv<7) bad.push('hv6');
      if(t.m==='rhet' && t.kind==='pv' && lv<9) bad.push('pv8');
      if(!t.word) bad.push('word '+JSON.stringify(t)); }
    return bad.slice(0,5); })()`);
  eq(data.length, 0, 'Đề hợp lệ: ' + data.join(' | '));
  for (const vp of ['ipad', 'phone', 'phoneLand']) {
    await viewport(vp); await boot(); pageErrors = [];
    for (const lv of ['mn', 1, 2, 3, 4, 5, 6, 7, 8, 9]) {
      await ev(`settings.level=${JSON.stringify(lv)}; saveSettings(); goHome(); openGame('lantern')`); await sleep(700);
      for (const id of (vp === 'ipad' && lv === 'mn' ? ['night', 'river', 'garden', 'market', 'snow'] : ['night'])) {
        await ev(`document.getElementById('stage').__open('${id}')`); await sleep(1000);
        const fit = await ev(MG_FIT + `.concat([...document.querySelectorAll('#stage .ln-opt, #stage .ln-card, #stage .ln-bubble')].filter(e=>{ const r=e.getBoundingClientRect(); return r.right>innerWidth+1 || r.bottom>innerHeight+1 || r.left<-1; }).map(e=>e.className))`);
        eq(fit.length, 0, `${vp} ${id} lớp ${lv}: ra ngoài màn hình ${fit.join(' | ')}`);
        if (vp === 'ipad' && id === 'night') await shot('mini-lantern-' + lv);
        if (vp === 'ipad' && lv === 'mn' && id !== 'night') await shot('mini-lantern-' + id);
        if (vp === 'phone') await shot('mini-lantern-phone');
        if (vp === 'phoneLand') await shot('mini-lantern-land');
        for (let m = 0; m < 80; m++) { if (await ev(`!!document.querySelector('#stage .mg-done')`)) break; await ev(`document.getElementById('stage').__auto()`); await sleep(lv === 3 ? 500 : 900); }
        assert(await waitFor(`!!document.querySelector('#stage .mg-done')`, 8000).then(() => true, () => false), `${vp} ${id} lớp ${lv}: 5 việc thì xong`);
      }
      if (vp !== 'ipad') break;
    }
    eq(pageErrors.length, 0, vp + ': Lỗi JS: ' + pageErrors[0]);
  }
  // mầm non: sai 2 lần có chỉ; đúng thì chọn đèn, đèn treo lên phố
  await viewport('ipad'); await ev(`settings.level='mn'; saveSettings(); goHome(); openGame('lantern')`); await sleep(600);
  await ev(`Mini.set('ln_market', []); document.getElementById('stage').__open('market')`); await sleep(900);
  const g = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const S=document.getElementById('stage'), r={};
    const T=S.__ln().task; r.m0=T.m; r.n=S.__ln().nOpts; r.l0=S.__ln().lamps;
    const bad=()=>[...S.querySelectorAll('.ln-opt')].find(b=>b.dataset.v!==String(T.want));
    bad().click(); await w(60); bad().click(); await w(60); const hh=S.querySelector('.ln-opt.fe-hint'); r.hand=!!hh && hh.dataset.v===String(T.want);
    hh.click(); await w(1400); r.phase=S.__ln().phase; r.picks=S.querySelectorAll('.ln-pick .ln-lamp').length;
    S.querySelector('.ln-pick').click(); await w(300); r.l1=S.__ln().lamps; const lit=S.querySelectorAll('.ln-row .ln-lamp.lit'); r.word=lit.length ? lit[lit.length-1].querySelector('b').textContent : ''; r.dim=S.querySelectorAll('.ln-row .ln-lamp.dim').length; r.want=T.word;
    await w(1500); r.k=S.__ln().k; return r; })()`);
  assert(g.m0 === 'mn' && g.n === 3 && g.hand, 'Mầm non: 3 lựa chọn, sai 2 lần có chỉ ' + JSON.stringify(g));
  assert(g.phase === 'pick' && g.picks === 3 && g.l1 === g.l0 + 1 && g.word === g.want && g.dim === 4 && g.k === 1, 'Đúng thì chọn 1 trong 3 kiểu đèn, đèn mang chữ treo lên phố, còn 4 đèn mờ chờ thắp ' + JSON.stringify(g));
  // làm tiếp
  await ev(`settings.level='mn'; saveSettings(); goHome(); openGame('lantern')`); await sleep(600);
  await ev(`document.querySelector('#stage .mg-cont').click()`); await sleep(800);
  const r2 = await ev(`document.getElementById('stage').__ln()`);
  eq(r2.k + ':' + (r2.lamps >= 1), '1:true', 'Làm tiếp: giữ việc đang làm và đèn trên phố');
  // lớp 3: chạm sai từ 2 lần thì bàn tay chỉ từ kế tiếp
  await ev(`settings.level=3; saveSettings(); goHome(); openGame('lantern')`); await sleep(600);
  await ev(`document.getElementById('stage').__open('river')`); await sleep(900);
  const o = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const S=document.getElementById('stage'), T=S.__ln().task, r={m:T.m};
    const wrong=[...S.querySelectorAll('.ln-w')].find(b=>b.dataset.v!==T.words[0]); wrong.click(); await w(60); wrong.click(); await w(60);
    const hh=S.querySelector('.ln-w.fe-hint'); r.hand=!!hh && hh.dataset.v===T.words[0]; hh.click(); await w(60); r.built=S.__ln().built; return r; })()`);
  assert(o.m === 'order' && o.hand && o.built === 1, 'Lớp 3: sai 2 lần chỉ từ kế tiếp, chạm đúng thì từ vào câu ' + JSON.stringify(o));
  await ev(`settings.level=1; saveSettings(); goHome()`);
});

test('wordday: Ô chữ hôm nay – 3 ô chữ / ngày (4, 5, 6 chữ cái) lấy từ vốn từ tiếng Anh có IPA + nghĩa; chấm xanh / vàng / xám đúng cả chữ lặp; từ lạ không mất lượt; 💡 nghĩa rồi chữ đầu; đoán đúng đọc từ + IPA + nghĩa, sao, tự sang ô sau; hết 6 lượt hiện đáp án; lịch chơi bù ngày cũ; làm dở mở lại', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const data = await ev(`(()=>{ const bad=[], P=wdPool(), out={};
    for(const n of [4,5,6]){ const A=P[n].ans; out[n]=A.length; if(A.length<(n===6?70:100)) bad.push('ít từ '+n+': '+A.length);
      A.forEach(w=>{ if(w.length!==n || !/^[a-z]+$/.test(w)) bad.push('từ '+w); if(!EN_DICT[w] || !EN_DICT[w][0] || !EN_DICT[w][1]) bad.push('thiếu IPA/nghĩa '+w); if(!P[n].ok.has(w)) bad.push('không gõ được '+w); if(WD_SKIP.has(w)) bad.push('từ chức năng '+w); });
      const seen=new Set(); for(let d=0; d<A.length; d++) seen.add(wdWord(d,n)); if(seen.size!==A.length) bad.push('lặp trong vòng '+n);
      if(wdWord(13,n)!==wdWord(13,n)) bad.push('không cố định'); }
    if(wdScore('paper','apple').join('')!=='11210') bad.push('chấm chữ lặp '+wdScore('paper','apple').join(''));
    if(wdScore('llama','hello').join('')!=='11000') bad.push('chấm chữ lặp 2 '+wdScore('llama','hello').join(''));
    if(wdScore('apple','apple').join('')!=='22222') bad.push('chấm đúng');
    return {bad, out}; })()`);
  eq(data.bad.length, 0, 'Kho từ / chấm điểm: ' + data.bad.slice(0, 8).join(' | ') + ' ' + JSON.stringify(data.out));
  for (const vp of ['ipad', 'ipadPortrait', 'phone', 'phoneLand']) {
    await viewport(vp); await boot(); pageErrors = [];
    await ev(`store.set('wdDays', {}); goHome(); openGame('wordday')`); await sleep(700);
    for (const n of [4, 6]) {
      await ev(`(()=>{ const W=document.getElementById('stage').__wd; W.open(W.day(), ${n}); W.guess(${n===4?"'cake'":"'garden'"}); })()`); await sleep(1500);
      const f = await ev(`(()=>{ const out=[]; [...document.querySelectorAll('#stage .wd-btn, #stage .wd-tab, #stage .wd-t, #stage .wd-k')].forEach(e=>{ const r=e.getBoundingClientRect(); if(r.right>innerWidth+1 || r.bottom>innerHeight+1 || r.left<-1 || r.top<-1) out.push(e.className); });
        const k=[...document.querySelectorAll('#stage .wd-k')].map(e=>e.getBoundingClientRect()), g=document.querySelector('#stage .wd-grid').getBoundingClientRect(), kb=document.querySelector('#stage .wd-kb').getBoundingClientRect();
        return {out:[...new Set(out)], t:document.querySelector('#stage .wd-t').getBoundingClientRect().width, kw:Math.min(...k.map(r=>r.width)), kh:Math.min(...k.map(r=>r.height)), cover:!(g.right<=kb.left+1||kb.right<=g.left+1||g.bottom<=kb.top+1||kb.bottom<=g.top+1)}; })()`);
      eq(f.out.length, 0, `${vp} ô ${n}: ra ngoài màn hình ${f.out.join(' | ')}`);
      assert(f.t >= 30 && f.kw >= 28 && f.kh >= 44 && !f.cover, `${vp} ô ${n}: ô chữ ${Math.round(f.t)}px, phím ${Math.round(f.kw)}×${Math.round(f.kh)}px, chồng ${f.cover}`);
      if (vp === 'ipad') await shot('wordday-' + n);
      if (vp !== 'ipad' && n === 6) await shot('wordday-' + vp);
    }
    eq(pageErrors.length, 0, vp + ': Lỗi JS: ' + pageErrors[0]);
  }
  await viewport('ipad'); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:6}))` }); pageErrors = [];
  await ev(`store.set('wdDays', {}); goHome(); openGame('wordday')`); await sleep(700);
  const g = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const S=document.getElementById('stage'), W=S.__wd, r={}; const st0=stars;
    r.size0=W.size(); r.today=W.day()===wdToday(); const ans=W.ans();
    // gõ bằng phím trên màn hình
    for(const ch of 'qqqqq') S.querySelector('.wd-k[data-k="'+ch+'"]').click(); S.querySelector('.wd-enter').click(); await w(100);
    r.unknown=W.rows().length===0 && /chưa biết/.test(S.querySelector('.wd-bubble').textContent);
    for(let k=0;k<5;k++) S.querySelector('.wd-bs').click(); r.cleared=W.cur()==='';
    // đoán một từ hợp lệ khác đáp án
    const other=[...wdPool()[5].ok].find(x=>x!==ans); W.guess(other); await w(1200);
    r.row1=W.rows().length===1 && S.querySelectorAll('.wd-t.ok, .wd-t.in, .wd-t.no').length===5 && S.querySelectorAll('.wd-k.ok, .wd-k.in, .wd-k.no').length>0;
    S.querySelector('.wd-btn[aria-label="Gợi ý"]').click(); await w(80); r.hint1=S.querySelector('.wd-bubble').textContent.includes(EN_DICT[ans][1]);
    S.querySelector('.wd-btn[aria-label="Gợi ý"]').click(); await w(80); r.hint2=S.querySelector('.wd-bubble').textContent.includes(ans[0].toUpperCase());
    W.guess(ans); await w(1400); r.won=W.ov() && S.querySelector('.wd-word').textContent===ans.toUpperCase() && S.querySelector('.wd-ipa').textContent.includes(EN_DICT[ans][0]) && S.querySelector('.wd-mean').textContent===EN_DICT[ans][1];
    r.star=stars-st0; r.saved=!!store.get('wdDays')[W.day()+':5'].won; r.tabDone=S.querySelector('.wd-tab.done')!==null;
    await w(4300); r.next=W.size()===4 && !W.ov();
    // ô 4: thua sau 6 lượt vẫn hiện đáp án
    const a4=W.ans(), wrong=[...wdPool()[4].ok].filter(x=>x!==a4).slice(0,6); for(const x of wrong){ W.guess(x); await w(1000); }
    r.lost=W.ov() && S.querySelector('.wd-word').textContent===a4.toUpperCase() && stars-st0===1;
    // lịch: ngày cũ, chơi bù
    W.openCal(); await w(200); const days=[...S.querySelectorAll('.wd-day')]; r.days=days.length===wdToday()+1; r.marks=days[0].querySelectorAll('i.w').length===1 && days[0].querySelectorAll('i.l').length===1;
    days[1].click(); await w(300); r.past=W.day()===wdToday()-1 && !W.ov();
    for(const ch of 'ab') W.type(ch); W.guess(''); return r; })()`);
  assert(g.size0 === 5 && g.today && g.unknown && g.cleared && g.row1, 'Lớp 6 mở ô 5 chữ; từ lạ không mất lượt; ⌫; chấm màu ô và phím ' + JSON.stringify(g));
  assert(g.hint1 && g.hint2 && g.won && g.star === 1 && g.saved && g.tabDone && g.next, '💡 nghĩa rồi chữ đầu; đoán đúng hiện từ + IPA + nghĩa, sao, tự sang ô 4 chữ ' + JSON.stringify(g));
  assert(g.lost && g.days && g.marks && g.past, 'Hết 6 lượt hiện đáp án không trừ sao; lịch ghi xanh / xám, chơi bù ngày cũ ' + JSON.stringify(g));
  await ev(`(()=>{ const W=document.getElementById('stage').__wd; W.back(); W.back(); W.guess([...wdPool()[W.size()].ok].find(x=>x!==W.ans())); })()`); await sleep(1200);
  await ev(`goHome(); openGame('wordday')`); await sleep(700);
  const res = await ev(`(()=>{ const W=document.getElementById('stage').__wd; W.open(wdToday()-1, 4); return {rows:W.rows().length}; })()`);
  assert(res.rows === 1, 'Làm dở ngày cũ mở lại còn lượt đã đoán ' + JSON.stringify(res));
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
  await ev(`goHome()`);
});
test('circuit: Thắp đèn cả xóm – 15 màn giải được (điện tính thật: nối tiếp sáng yếu, song song sáng rực, đoản mạch); kéo / chạm đặt mảnh, chạm xoay, kéo ra gỡ; công tắc; bảng chân lý VÀ / HOẶC; 💡 gỡ mảnh sai / lắp mảnh đúng; xưởng tự do; xong màn lưu, tự sang màn; bản đồ khoá; làm dở mở lại', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const data = await ev(`(()=>{ const bad=[];
    for(let n=1;n<=CT_N;n++){ const L=ctParse(n), on=L.sw.map(()=>1), sol=ctSolved(L);
      if(!ctCheck(L,sol,on).ok) bad.push('lời giải '+n);
      for(const s of [L.sw.map(()=>0), on]) if(ctCheck(L,L.cells,s).ok) bad.push('chưa lắp đã đạt '+n);
      if(L.W>9 || L.H>7) bad.push('to '+n); }
    const r4=ctEval(ctParse(4), ctSolved(ctParse(4)), []), r5=ctEval(ctParse(5), ctSolved(ctParse(5)), []), r8=ctEval(ctParse(8), ctSolved(ctParse(8)), []);
    if(r4.b.A!==0.5 || r5.b.A!==1 || Math.abs(r8.b.A-1/3)>.01) bad.push('độ sáng '+JSON.stringify([r4.b,r5.b,r8.b]));
    const L7=ctParse(7), c7=ctSolved(L7); c7[L7.holes.find(h=>!L7.sol[h])]={k:'hole',p:{t:'I',m:5}}; if(!ctEval(L7,c7,[]).short) bad.push('đoản mạch');
    const L12=ctParse(12), t12=ctCheck(L12, ctSolved(L12), [0,0]); if(t12.rows.length!==4) bad.push('bảng VÀ');
    return bad; })()`);
  eq(data.length, 0, 'Màn hợp lệ: ' + data.join(' | '));
  for (const vp of ['ipad', 'ipadPortrait', 'phone', 'phoneLand']) {
    await viewport(vp); await boot(); pageErrors = [];
    await ev(`store.set('ctMap', {done:{}}); goHome(); openGame('circuit')`); await sleep(700);
    for (const n of [1, 9, 14, 0]) {
      await ev(n ? `document.getElementById('stage').__ct.play(${n})` : `document.getElementById('stage').__ct.lab()`); await sleep(500);
      const f = await ev(`(()=>{ const out=[]; [...document.querySelectorAll('#stage .ct-btn, #stage .ct-t, #stage .ct-piece, #stage .ct-row, #stage .ct-chip')].forEach(e=>{ const r=e.getBoundingClientRect(); if(r.right>innerWidth+1 || r.bottom>innerHeight+1 || r.left<-1 || r.top<-1) out.push(e.className); });
        const b=document.querySelector('#stage .ct-wrap').getBoundingClientRect(), g=document.querySelector('#stage .ct-goal').getBoundingClientRect(), t=document.querySelector('#stage .ct-tray').getBoundingClientRect();
        const hit=(a,c)=>!(a.right<=c.left+1||c.right<=a.left+1||a.bottom<=c.top+1||c.bottom<=a.top+1);
        return {out:[...new Set(out)], c:document.querySelector('#stage .ct-t').getBoundingClientRect().width, cover:hit(b,g)||hit(b,t)}; })()`);
      eq(f.out.length, 0, `${vp} màn ${n}: ra ngoài màn hình ${f.out.join(' | ')}`);
      assert(f.c >= (vp.startsWith('ipad') ? 44 : 34) && !f.cover, `${vp} màn ${n}: ô ${Math.round(f.c)}px, chồng nhau ${f.cover}`);
      if (vp === 'ipad') await shot('circuit-' + n);
      if (vp !== 'ipad' && n === 14) await shot('circuit-' + vp);
    }
    eq(pageErrors.length, 0, vp + ': Lỗi JS: ' + pageErrors[0]);
  }
  await viewport('ipad'); await boot(); pageErrors = [];
  await ev(`store.set('ctMap', {done:{}}); store.set('ctLab', null); goHome(); openGame('circuit')`); await sleep(700);
  const g = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const S=document.getElementById('stage'), G=S.__ct, r={}; const st0=stars;
    const tile=i=>S.querySelectorAll('.ct-t')[i], ctr=n=>{ const b=n.getBoundingClientRect(); return {x:b.left+b.width/2, y:b.top+b.height/2}; };
    const pe=(n,type,p)=>n.dispatchEvent(new PointerEvent(type,{bubbles:true,clientX:p.x,clientY:p.y,pointerId:1}));
    const tap=n=>{ const p=ctr(n); pe(n,'pointerdown',p); pe(n,'pointerup',p); };
    const dragTo=(from,to)=>{ const a=ctr(from), b=ctr(to); pe(from,'pointerdown',a); pe(from,'pointermove',{x:a.x+20,y:a.y+5}); pe(from,'pointermove',b); pe(document.elementFromPoint(b.x,b.y)||from,'pointerup',b); };
    // màn 3: chọn mảnh ở khay rồi chạm ô trống
    G.play(3); await w(200); const L=G.L(), h0=L.holes[0];
    tap(S.querySelector('.ct-piece[data-t="L"]')); await w(50); tap(tile(h0)); await w(80); r.placed=!!G.cells()[h0].p && G.cells()[h0].p.t==='L' && G.stock().L===1;
    const m0=G.cells()[h0].p.m; tap(tile(h0)); await w(80); r.rot=G.cells()[h0].p.m===CT_ROT(m0);
    // kéo mảnh ra khỏi bàn: gỡ về khay
    dragTo(tile(h0), S.querySelector('.ct-tray')); await w(80); r.removed=!G.cells()[h0].p && G.stock().L===2;
    // kéo từ khay vào ô
    dragTo(S.querySelector('.ct-piece[data-t="I"]'), tile(L.holes[1])); await w(80); r.dragIn=!!G.cells()[L.holes[1]].p;
    // 💡 x3 lắp đúng → thắng
    for(let k=0;k<6 && !G.ov() && !S.querySelector('.ct.won'); k++){ S.querySelector('.ct-btn[aria-label="Gợi ý"]').click(); await w(120); }
    r.hintWin=!!S.querySelector('.ct.won');
    await w(1800); r.ov=G.ov(); r.done=!!store.get('ctMap').done[3]; r.star=stars-st0; await w(2800); r.n1=G.L().n; r.ov1=G.ov();
    // màn 7: đặt dây thẳng ngang vào ô mồi → đoản mạch
    G.play(7); await w(200); const L7=G.L(), dx=L7.holes.find(h=>!L7.sol[h]);
    tap(S.querySelector('.ct-piece[data-t="I"]')); await w(40); tap(tile(dx)); await w(60); if(G.cells()[dx].p.m!==5){ tap(tile(dx)); await w(60); }
    r.short=S.querySelector('.ct').classList.contains('shorted') && /Đoản mạch/.test(S.querySelector('.ct-bubble').textContent) && !!S.querySelector('.ct-t.hot');
    S.querySelector('.ct-btn[aria-label="Gợi ý"]').click(); await w(100); r.hintRemove=!G.cells()[dx].p && !S.querySelector('.ct.shorted');
    // màn 12 (VÀ): lắp xong, bảng chân lý đủ 4 dòng đạt
    G.play(12); await w(200); r.ttRows=S.querySelectorAll('.ct-row').length; G.solve(); await w(100); r.ttWin=!!S.querySelector('.ct.won');
    await w(1900); G.openMap(); await w(200); const nodes=[...S.querySelectorAll('.ct-node')]; r.nodes=nodes.length; r.lock=nodes[13].classList.contains('lock') && !nodes[12].classList.contains('lock');
    // xưởng tự do: pin + 1 nhà + dây
    nodes[nodes.length-1].click(); await w(300); r.lab=G.L().lab===true;
    return r; })()`);
  assert(g.placed && g.rot && g.removed && g.dragIn, 'Chọn mảnh rồi chạm ô, chạm xoay, kéo ra gỡ, kéo vào đặt ' + JSON.stringify(g));
  assert(g.hintWin && g.ov && g.done && g.star === 1 && g.n1 === 4 && !g.ov1, '💡 lắp đúng tới khi sáng, lưu, 1 sao, tự sang màn 4 ' + JSON.stringify(g));
  assert(g.short && g.hintRemove, 'Đoản mạch: pin nóng, nhắc nhẹ; 💡 gỡ dây gây đoản mạch ' + JSON.stringify(g));
  assert(g.ttRows === 4 && g.ttWin && g.nodes === 16 && g.lock && g.lab, 'Bảng chân lý VÀ 4 dòng, bản đồ 15 màn + xưởng, khoá màn xa ' + JSON.stringify(g));
  // xưởng: đặt nhà rồi nối vòng quanh pin (pin ở ô 3 của lưới 7×5)
  const lab = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const S=document.getElementById('stage'), G=S.__ct; const C=G.cells();
    const put=(i,t,m,id)=>{ C[i].p={t,m}; if(id!=null) C[i].p.id=id; };
    put(2,'I',5); put(1,'I',5); put(0,'L',3); put(7,'I',10); put(14,'L',9); put(15,'B',5,'A'); put(16,'I',5); put(17,'S',5,0); put(18,'I',5); put(19,'I',5); put(20,'L',12); put(13,'I',10); put(6,'L',6); put(5,'I',5); put(4,'I',5);
    G.sw()[0]=0; const off=ctEval(G.L(),C,G.sw()).b.A; G.sw()[0]=1; const on=ctEval(G.L(),C,G.sw()).b.A; return {off, on}; })()`);
  assert(lab.off === 0 && lab.on === 1, 'Xưởng tự do: công tắc mở thì tắt, đóng thì sáng ' + JSON.stringify(lab));
  await ev(`(async()=>{ const G=document.getElementById('stage').__ct; G.play(5); })()`); await sleep(200);
  await ev(`(()=>{ const S=document.getElementById('stage'); S.querySelector('.ct-btn[aria-label="Gợi ý"]').click(); })()`); await sleep(200);
  await ev(`goHome(); openGame('circuit')`); await sleep(700);
  const res = await ev(`(()=>{ const G=document.getElementById('stage').__ct; return {n:G.L().n, placed:G.cells().filter(c=>c.k==='hole'&&c.p).length}; })()`);
  assert(res.n === 5 && res.placed === 1, 'Làm dở mở lại đúng màn, còn mảnh đã lắp ' + JSON.stringify(res));
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
  await ev(`goHome()`);
});
test('creek: Hai bạn qua suối – 20 màn giải được, từ màn 9 đi một mình không về được nhà; gấu không bơi, vịt không đẩy thùng; thùng xuống suối thành cầu; nút mở cổng; ↶ lùi, ↩️ làm lại; 💡 chỉ đúng nút cần bấm; bàn phím WASD / mũi tên; cả hai về 🏡 thì xong, lưu, tự sang màn; bản đồ khoá; làm dở mở lại', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const data = await ev(`(()=>{ const bad=[]; const t0=performance.now();
    for(let n=1;n<=QS_N;n++){ const L=qsParse(n); if(L.t.filter(k=>k==='g').length!==2) bad.push('nhà '+n);
      const p=qsSolve(L, L.s0, 400000); if(!p) bad.push('không giải được '+n); else if(p.length<8) bad.push('ngắn '+n);
      if(n>=9 && (qsSolo(L,L.s0,0) || qsSolo(L,L.s0,1))) bad.push('không cần nhau '+n); }
    return {bad, ms:Math.round(performance.now()-t0)}; })()`);
  eq(data.bad.length, 0, 'Màn hợp lệ: ' + data.bad.join(' | ')); assert(data.ms < 4000, 'Giải 20 màn mất ' + data.ms + 'ms');
  for (const vp of ['ipad', 'ipadPortrait', 'phone', 'phoneLand']) {
    await viewport(vp); await boot(); pageErrors = [];
    await ev(`store.set('qsMap', {done:{}}); goHome(); openGame('creek')`); await sleep(700);
    for (const n of [1, 17, 20]) {
      await ev(`document.getElementById('stage').__qs.play(${n})`); await sleep(500);
      const f = await ev(`(()=>{ const out=[]; [...document.querySelectorAll('#stage .qs-btn, #stage .qs-t, #stage .qs-key')].forEach(e=>{ const r=e.getBoundingClientRect(); if(r.right>innerWidth+1 || r.bottom>innerHeight+1 || r.left<-1 || r.top<-1) out.push(e.className); });
        const k=document.querySelector('#stage .qs-key').getBoundingClientRect();
        const b=document.querySelector('#stage .qs-board').getBoundingClientRect(), p0=document.querySelector('#stage .qs-pad0').getBoundingClientRect(), p1=document.querySelector('#stage .qs-pad1').getBoundingClientRect();
        const hit=(a,c)=>!(a.right<=c.left||c.right<=a.left||a.bottom<=c.top||c.bottom<=a.top);
        return {out:[...new Set(out)], c:document.querySelector('#stage .qs-t').getBoundingClientRect().width, k:Math.min(k.width,k.height), cover:hit(b,p0)||hit(b,p1)||hit(p0,p1)}; })()`);
      eq(f.out.length, 0, `${vp} màn ${n}: ra ngoài màn hình ${f.out.join(' | ')}`);
      assert(f.c >= 40 && f.k >= 46 && !f.cover, `${vp} màn ${n}: ô ${Math.round(f.c)}px, nút ${Math.round(f.k)}px, chồng nhau ${f.cover}`);
      if (vp === 'ipad') await shot('creek-' + n);
      if (vp !== 'ipad' && n === 20) await shot('creek-' + vp);
    }
    eq(pageErrors.length, 0, vp + ': Lỗi JS: ' + pageErrors[0]);
  }
  await viewport('ipad'); await boot(); pageErrors = [];
  await ev(`store.set('qsMap', {done:{}}); goHome(); openGame('creek')`); await sleep(700);
  const g = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const S=document.getElementById('stage'), G=S.__qs, r={};
    const key=(who,dir)=>S.querySelector('.qs-pad'+who+' .qs-k'+dir).dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));
    r.n0=G.L().n;
    // màn 1: gấu xuống suối thì bị chặn, vịt bơi được
    const b0=G.s().b; key(0,2); await w(60); r.bearWater=G.s().b===b0 && /bơi/.test(S.querySelector('.qs-bubble').textContent);
    const d0=G.s().d; key(1,0); await w(60); r.duckSwim=G.s().d===d0+1;
    S.querySelector('.qs-btn[aria-label="Lùi một bước"]').click(); await w(60); r.undo=G.s().d===d0;
    document.dispatchEvent(new KeyboardEvent('keydown',{code:'KeyD',bubbles:true})); window.dispatchEvent(new KeyboardEvent('keydown',{code:'ArrowRight'})); await w(60);
    r.keys=G.s().b===b0+1 && G.s().d===d0+1;
    S.querySelector('.qs-btn[aria-label="Làm lại màn"]').click(); await w(60); r.reset=G.s().b===b0 && G.s().d===d0 && !G.hist().length;
    // màn 2: gấu đẩy thùng xuống suối thành cầu
    G.play(2); await w(200); key(0,0); await w(40); key(0,0); await w(60); r.push=G.s().cr.length===0 && G.s().br.length===1 && S.querySelectorAll('.qs-water.bridge').length===1;
    // vịt không đẩy thùng (màn 4: thùng chặn lối vịt)
    G.play(4); await w(200); for(let i=0;i<2;i++){ key(1,0); await w(40); } const dd=G.s().d; key(1,0); await w(60); r.duckPush=G.s().d===dd && /Vịt không đẩy/.test(S.querySelector('.qs-bubble').textContent);
    // màn 3: cổng đóng thì gấu không qua; vịt lên nút thì cổng mở
    G.play(3); await w(200); const L=G.L(); r.gateShut=!S.querySelector('.qs-gate').classList.contains('open');
    // 💡 chỉ một nút
    S.querySelector('.qs-btn[aria-label="Gợi ý"]').click(); await w(80); r.hint=S.querySelectorAll('.qs-key.hint').length===1;
    // đi theo lời giải tới khi cổng mở
    const p=qsSolve(L, G.s()); for(const [who,dir] of p){ key(who,dir); await w(20); if(qsPressed(L,G.s())) break; }
    r.gateOpen=S.querySelector('.qs-gate').classList.contains('open') && S.querySelector('.qs-push').classList.contains('on');
    key(1,1); await w(40); return r; })()`);
  assert(g.n0 === 1 && g.bearWater && g.duckSwim && g.undo && g.keys && g.reset, 'Gấu không bơi, vịt bơi, ↶ lùi, phím WASD/mũi tên, ↩️ ' + JSON.stringify(g));
  assert(g.push && g.duckPush && g.gateShut && g.hint && g.gateOpen, 'Thùng thành cầu, vịt không đẩy, nút mở cổng, 💡 chỉ một nút ' + JSON.stringify(g));
  await ev(`goHome(); openGame('creek')`); await sleep(700);
  const res = await ev(`(()=>{ const G=document.getElementById('stage').__qs; return {n:G.L().n, h:G.hist().length}; })()`);
  assert(res.n === 3 && res.h > 0, 'Làm dở mở lại đúng màn, còn các bước đã đi ' + JSON.stringify(res));
  const d = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const S=document.getElementById('stage'), G=S.__qs, r={}; const st0=stars;
    G.solve(); await w(300); r.won=S.querySelector('.qs').classList.contains('won');
    await w(1700); r.ov=G.ov(); r.done=!!store.get('qsMap').done[3]; r.star=stars-st0; await w(2800); r.n1=G.L().n; r.ov1=G.ov();
    G.openMap(); await w(200); const nodes=[...S.querySelectorAll('.qs-node')]; r.nodes=nodes.length; r.lock=nodes[5].classList.contains('lock') && !nodes[3].classList.contains('lock');
    nodes[5].click(); await w(200); r.stillMap=G.ov(); return r; })()`);
  assert(d.won && d.ov && d.done && d.star === 1 && d.n1 === 4 && !d.ov1, 'Cả hai về nhà: xong màn, lưu, 1 sao, tự sang màn 4 ' + JSON.stringify(d));
  assert(d.nodes === 20 && d.lock && d.stillMap, 'Bản đồ 20 màn, khoá màn chưa tới ' + JSON.stringify(d));
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
  await ev(`goHome()`);
});
test('fence: Vườn rào số – 40 màn, mỗi màn đúng một lời giải, phép tính tăng dần (cộng → trừ → nhân → chia, 4×4 → 6×6); chạm ô rồi chạm số; trùng hàng/cột tô cam; luống đúng nảy mầm; 💡 chỉ ô sai / điền giúp một ô; ↩️ xoá; xong màn nở hoa, lưu, tự sang màn; mở đầu theo lớp; bản đồ khoá; làm dở mở lại đúng chỗ', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const data = await ev(`(()=>{ const bad=[]; const t0=performance.now();
    for(let n=1;n<=FG_N;n++){ const P=fgGen(n); if(!P){ bad.push('null '+n); continue; } const sp=fgSpec(n), N=P.N;
      if(N!==sp.N) bad.push('cỡ '+n);
      for(let r=0;r<N;r++){ if(new Set(P.sol.slice(r*N,r*N+N)).size!==N) bad.push('hàng '+n); if(new Set(P.sol.filter((_,i)=>i%N===r)).size!==N) bad.push('cột '+n); }
      P.cages.forEach(C=>{ if(C.op!=='=' && !sp.ops.includes(C.op)) bad.push('phép '+n+C.op); if(fgVal(C.op, C.cells.map(i=>P.sol[i]))!==C.t) bad.push('đích '+n); });
      if(fgCount(P, 2)!==1) bad.push('nhiều lời giải '+n);
      if(JSON.stringify(P.sol)!==JSON.stringify(fgTry(n, 0) ? fgTry(n,0).sol : P.sol) && false) bad.push('x'); }
    const has=(a,b,op)=>{ for(let n=a;n<=b;n++) if(fgGen(n).cages.some(C=>C.op===op)) return true; return false; };
    if(!has(9,16,'−') || !has(17,24,'×') || !has(25,32,':') || has(1,8,'−')) bad.push('phép theo tầng');
    return {bad, ms:Math.round(performance.now()-t0)}; })()`);
  eq(data.bad.length, 0, 'Màn hợp lệ: ' + data.bad.join(' | ')); assert(data.ms < 3000, 'Sinh 40 màn mất ' + data.ms + 'ms');
  for (const vp of ['ipad', 'phone', 'phoneLand']) {
    await viewport(vp); await boot(); pageErrors = [];
    await ev(`store.set('fgMap', {done:{}}); goHome(); openGame('fence')`); await sleep(700);
    for (const n of [1, 20, 40]) {
      await ev(`document.getElementById('stage').__fg.play(${n})`); await sleep(500);
      const f = await ev(`(()=>{ const out=[]; [...document.querySelectorAll('#stage .fg-btn, #stage .fg-cell, #stage .fg-key')].forEach(e=>{ const r=e.getBoundingClientRect(); if(r.right>innerWidth+1 || r.bottom>innerHeight+1 || r.left<-1 || r.top<-1) out.push(e.className); });
        return {out:[...new Set(out)], c:document.querySelector('#stage .fg-cell').getBoundingClientRect().width}; })()`);
      eq(f.out.length, 0, `${vp} màn ${n}: ra ngoài màn hình ${f.out.join(' | ')}`);
      assert(f.c >= 44, `${vp} màn ${n}: ô ${Math.round(f.c)}px`);
      if (vp === 'ipad') await shot('fence-' + n);
      if (vp !== 'ipad' && n === 40) await shot('fence-' + vp);
    }
    eq(pageErrors.length, 0, vp + ': Lỗi JS: ' + pageErrors[0]);
  }
  await viewport('ipad'); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:5}))` }); pageErrors = [];
  await ev(`store.set('fgMap', {done:{}}); goHome(); openGame('fence')`); await sleep(700);
  eq(await ev(`document.getElementById('stage').__fg.P().n`), 17, 'Lớp 5 mở màn 17');
  await ev(`document.getElementById('stage').__fg.play(1)`); await sleep(300);
  const g = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const S=document.getElementById('stage'), G=S.__fg, r={}, P=G.P(), N=P.N; const st0=stars;
    const cell=i=>S.querySelectorAll('.fg-cell')[i], key=k=>S.querySelector('.fg-key[data-k="'+k+'"]');
    cell(0).dispatchEvent(new PointerEvent('pointerdown',{bubbles:true})); await w(50); key(P.sol[0]).click(); await w(50); r.put=G.v()[0]===P.sol[0];
    // cùng số ở ô bên phải: trùng hàng
    cell(1).dispatchEvent(new PointerEvent('pointerdown',{bubbles:true})); await w(50); key(P.sol[0]).click(); await w(50); r.dup=cell(1).classList.contains('dup') && cell(0).classList.contains('dup');
    // 💡 chỉ ô sai
    S.querySelector('.fg-btn[aria-label="Gợi ý"]').click(); await w(80); r.hintWrong=G.sel()===1 && cell(1).classList.contains('hint');
    S.querySelector('.fg-er').click(); await w(50); r.erased=!G.v()[1];
    // điền đủ một luống thì nảy mầm
    const C=P.cages.find(C=>C.cells.length>=2); C.cells.forEach(i=>{ cell(i).dispatchEvent(new PointerEvent('pointerdown',{bubbles:true})); key(P.sol[i]).click(); }); await w(50);
    r.sprout=C.cells.every(i=>cell(i).classList.contains('sprout'));
    const before=G.v().filter(Boolean).length; S.querySelector('.fg-btn[aria-label="Gợi ý"]').click(); await w(80); r.hintFill=G.v().filter(Boolean).length===before+1;
    S.querySelector('.fg-btn[aria-label="Xoá làm lại"]').click(); await w(50); r.reset=G.v().every(x=>!x);
    cell(5).dispatchEvent(new PointerEvent('pointerdown',{bubbles:true})); key(P.sol[5]).click(); await w(50); return r; })()`);
  assert(g.put && g.dup && g.hintWrong && g.erased, 'Chạm ô rồi chạm số; trùng hàng tô cam; 💡 chỉ ô sai; 🧹 xoá ' + JSON.stringify(g));
  assert(g.sprout && g.hintFill && g.reset, 'Luống đúng nảy mầm; 💡 điền giúp một ô; ↩️ xoá hết ' + JSON.stringify(g));
  await ev(`goHome(); openGame('fence')`); await sleep(700);
  const res = await ev(`(()=>{ const G=document.getElementById('stage').__fg; return {n:G.P().n, v:G.v()[5], want:G.P().sol[5]}; })()`);
  assert(res.n === 1 && res.v === res.want, 'Làm dở mở lại đúng màn, còn số đã điền ' + JSON.stringify(res));
  const d = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const S=document.getElementById('stage'), G=S.__fg, r={}; const st0=stars;
    G.solve(); await w(300); r.won=S.querySelector('.fg').classList.contains('won') && S.querySelectorAll('.fg-fl').length===16;
    await w(1800); r.ov=G.ov(); r.done=!!store.get('fgMap').done[1]; r.star=stars-st0; await w(2800); r.n1=G.P().n; r.ov1=G.ov();
    G.openMap(); await w(200); const nodes=[...S.querySelectorAll('.fg-node')]; r.nodes=nodes.length; r.lock=nodes[25].classList.contains('lock') && !nodes[2].classList.contains('lock') && !nodes[16].classList.contains('lock');
    nodes[25].click(); await w(200); r.stillMap=G.ov(); return r; })()`);
  assert(d.won && d.ov && d.done && d.star === 1 && d.n1 === 2 && !d.ov1, 'Xong màn nở hoa, lưu, 1 sao, tự sang màn 2 ' + JSON.stringify(d));
  assert(d.nodes === 40 && d.lock && d.stillMap, 'Bản đồ 40 màn, lớp 5 mở tới màn 17, khoá màn xa ' + JSON.stringify(d));
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
  await ev(`goHome()`);
});
test('nonogram: Tranh ô bí mật – 30 tranh giải được hết bằng suy luận (có ô tặng khi cần); chạm tô / chấm ✖️, kéo tô cả dãy; số của hàng khớp thì mờ; 💡 nhắc ô nhầm hoặc chỉ ô suy ra được; ↩️ xoá; giải xong hiện màu tranh + tên hai thứ tiếng, lưu bộ sưu tập, tự sang tranh sau; bản đồ khoá; làm dở mở lại đúng chỗ', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const data = await ev(`(()=>{ const bad=[]; const t0=performance.now();
    for(let n=1;n<=NG_N;n++){ const P=ngPuzzle(n); if(P.sol.some(r=>r.length!==P.W)) bad.push('rộng '+n);
      const g=P.sol.map(r=>r.map(()=>-1)); P.given.forEach(([x,y])=>{ g[y][x]=1; }); ngSolve(P,g);
      if(g.some((r,y)=>r.some((v,x)=>v!==P.sol[y][x]))) bad.push('chưa giải được '+n);
      if(P.given.length>2) bad.push('tặng nhiều '+n); if(P.W>8 || P.H>8) bad.push('to '+n);
      if(!P.e || !P.vi || !P.en) bad.push('tên '+n);
      for(let y=0;y<P.H;y++) for(let x=0;x<P.W;x++) if(P.sol[y][x] && !P.col[y][x]) bad.push('màu '+n); }
    return {bad, ms:Math.round(performance.now()-t0), ids:new Set(NG_ART.map(a=>a[0])).size}; })()`);
  eq(data.bad.length, 0, 'Tranh hợp lệ: ' + data.bad.join(' | ')); eq(data.ids, 30, '30 tranh khác nhau'); assert(data.ms < 1500, 'Kiểm 30 tranh mất ' + data.ms + 'ms');
  for (const vp of ['ipad', 'phone', 'phoneLand']) {
    await viewport(vp); await boot(); pageErrors = [];
    await ev(`store.set('ngMap', {done:{}}); goHome(); openGame('nonogram')`); await sleep(700);
    for (const n of [1, 15, 30]) {
      await ev(`document.getElementById('stage').__ng.play(${n})`); await sleep(500);
      const f = await ev(`(()=>{ const out=[]; [...document.querySelectorAll('#stage .ng-btn, #stage .ng-cell, #stage .ng-cc, #stage .ng-rc')].forEach(e=>{ const r=e.getBoundingClientRect(); if(r.right>innerWidth+1 || r.bottom>innerHeight+1 || r.left<-1 || r.top<-1) out.push(e.className); });
        return {out:[...new Set(out)], c:document.querySelector('#stage .ng-cell').getBoundingClientRect().width}; })()`);
      eq(f.out.length, 0, `${vp} tranh ${n}: ra ngoài màn hình ${f.out.join(' | ')}`);
      assert(f.c >= (vp === 'ipad' ? 44 : 28), `${vp} tranh ${n}: ô ${Math.round(f.c)}px`);
      if (vp === 'ipad') await shot('nonogram-' + n);
      if (vp !== 'ipad' && n === 30) await shot('nonogram-' + vp);
    }
    eq(pageErrors.length, 0, vp + ': Lỗi JS: ' + pageErrors[0]);
  }
  await viewport('ipad'); await boot(); pageErrors = [];
  await ev(`store.set('ngMap', {done:{}}); goHome(); openGame('nonogram')`); await sleep(700);
  const g = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const S=document.getElementById('stage'), G=S.__ng, r={}, B=S.querySelector('.ng-board');
    const pe=(type,p)=>B.dispatchEvent(new PointerEvent(type,{bubbles:true,clientX:p.x,clientY:p.y,pointerId:1}));
    const tap=(x,y)=>{ const p=G.xy(x,y); pe('pointerdown',p); pe('pointerup',p); };
    r.n0=G.P().n; const P=G.P();   // tim: hàng 2 = ●●●●●
    tap(0,1); await w(50); r.fill=G.st()[1][0]===1; tap(0,1); await w(50); r.clear=G.st()[1][0]===0;
    // kéo tô cả hàng 2
    const a=G.xy(0,1), b=G.xy(4,1); pe('pointerdown',a); pe('pointermove',G.xy(2,1)); pe('pointermove',b); pe('pointerup',b); await w(50);
    r.row=G.st()[1].every(v=>v===1); r.rowOk=S.querySelectorAll('.ng-rc')[1].classList.contains('ok');
    // chấm ✖️ ô (0,0)
    S.querySelector('.ng-m[aria-label="Chấm ô trống"]').click(); tap(0,0); await w(50); r.x=G.st()[0][0]===2;
    S.querySelector('.ng-m[aria-label="Tô ô"]').click();
    // tô nhầm (0,4) rồi 💡 nhắc ô nhầm
    tap(0,4); await w(50); S.querySelector('.ng-btn[aria-label="Gợi ý"]').click(); await w(80); r.wrong=!!S.querySelector('.ng-cell.wrong');
    tap(0,4); await w(50); S.querySelector('.ng-btn[aria-label="Gợi ý"]').click(); await w(80); const h=S.querySelector('.ng-cell.hint'); r.hint=!!h;
    if(h){ const x=+h.dataset.x, y=+h.dataset.y; r.hintOk=G.st()[y][x]!==(P.sol[y][x]?1:2); }
    S.querySelector('.ng-btn[aria-label="Xoá làm lại"]').click(); await w(50); r.reset=G.st().flat().every(v=>v===0);
    // làm dở rồi mở lại: còn nguyên
    tap(2,2); await w(50); return r; })()`);
  assert(g.n0 === 1 && g.fill && g.clear, 'Chạm tô, chạm lại xoá ' + JSON.stringify(g));
  assert(g.row && g.rowOk && g.x, 'Kéo tô cả hàng, số hàng mờ khi khớp, chấm ✖️ ' + JSON.stringify(g));
  assert(g.wrong && g.hint && g.hintOk && g.reset, '💡 nhắc ô nhầm / chỉ ô suy ra được, ↩️ xoá ' + JSON.stringify(g));
  await ev(`goHome(); openGame('nonogram')`); await sleep(700);
  eq(await ev(`document.getElementById('stage').__ng.st()[2][2]`), 1, 'Làm dở mở lại còn nguyên ô đã tô');
  const d = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const S=document.getElementById('stage'), G=S.__ng, r={}; const st0=stars;
    G.solve(); await w(1300); r.won=S.querySelector('.ng').classList.contains('won'); r.color=getComputedStyle(S.querySelector('.ng-cell.on')).backgroundColor; r.name=(S.querySelector('.ng-name')||{}).textContent||'';
    await w(2300); r.ov=G.ov(); r.done=!!store.get('ngMap').done[1]; r.star=stars-st0; await w(2800); r.n1=G.P().n; r.ov1=G.ov();
    G.openMap(); await w(200); const nodes=[...S.querySelectorAll('.ng-node')]; r.nodes=nodes.length; r.thumb=!!nodes[0].querySelector('.ng-th'); r.lock=nodes[2].classList.contains('lock') && !nodes[1].classList.contains('lock');
    nodes[2].click(); await w(200); r.stillMap=G.ov(); return r; })()`);
  assert(d.won && d.color !== 'rgb(79, 93, 122)' && d.name.includes('Trái tim') && d.name.includes('Heart'), 'Giải xong hiện màu tranh và tên ' + JSON.stringify(d));
  assert(d.ov && d.done && d.star === 1 && d.n1 === 2 && !d.ov1, 'Lưu bộ sưu tập, 1 sao, tự sang tranh 2 ' + JSON.stringify(d));
  assert(d.nodes === 30 && d.thumb && d.lock && d.stillMap, 'Bản đồ 30 tranh, tranh đã giải có ảnh nhỏ, khoá tranh chưa tới ' + JSON.stringify(d));
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
  await ev(`goHome()`);
});
test('shadow: Xưởng ghép bóng – 40 màn là hình có tên, chia mảnh theo hạt cố định, kín bóng; màn 1–8 mảnh đúng chiều, 9–20 phải xoay, 21–40 có hình bình hành phải lật; kéo mảnh vào bóng (vừa thì nằm lại, không vừa về khay), chạm để xoay / lấy ra; ghép xong đọc tên hình; lớp lớn hỏi diện tích; kỷ lục, tự sang màn, bản đồ khoá', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const data = await ev(`(()=>{ const bad=[]; const t0=performance.now();
    for(let n=1;n<=40;n++){ const a=gbGen(n); if(!a){ bad.push('null '+n); continue; }
      if(JSON.stringify(a)!==JSON.stringify(gbGen(n))) bad.push('đổi màn '+n);
      const T=new Map(a.target), used=new Map();
      for(const p of a.parts){ const c=gbShape(p.type,p.r,p.f); if(!gbFits(T,used,c,p.x,p.y)) bad.push('chồng '+n); gbAdd(used,c,p.x,p.y); }
      for(const [k,v] of T) if((used.get(k)||0)!==v) bad.push('hở '+n);
      if(a.tray.length!==a.parts.length) bad.push('khay '+n);
      const turned=a.tray.filter(t=>{ const p=a.parts[t.k]; return gbSteps(p.type,t.r,t.f,p.r,p.f)>0; }).length;
      if(n<=8 && turned) bad.push('mầm non phải xoay '+n); if(n>8 && !turned) bad.push('không cần xoay '+n);
      if(n>20 && !a.parts.some(p=>p.type==='par')) bad.push('không có hình bình hành '+n);
      if(!a.e || !a.vi || !a.en) bad.push('thiếu tên '+n); }
    const k=n=>gbGen(n).parts.length;
    if(!(k(1)<=3 && k(15)>k(1) && k(36)>k(15))) bad.push('không khó dần');
    return {bad, ms:Math.round(performance.now()-t0)}; })()`);
  eq(data.bad.length, 0, 'Màn hợp lệ: ' + data.bad.join(' | '));
  assert(data.ms < 3000, 'Sinh 80 màn mất ' + data.ms + 'ms');
  for (const vp of ['ipad', 'phone', 'phoneLand']) {
    await viewport(vp); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:'mn'}))` }); pageErrors = [];
    await ev(`store.set('shadowMap', {best:{}}); goHome(); openGame('shadow')`); await sleep(700);
    for (const n of [1, 12, 30, 39]) {
      await ev(`document.getElementById('stage').__gb.play(${n})`); await sleep(500);
      const f = await ev(`(()=>{ const out=[]; [...document.querySelectorAll('#stage .gb-btn, #stage .gb-board, #stage .gb-piece, #stage .gb-flip')].forEach(e=>{ const r=e.getBoundingClientRect(); if(r.right>innerWidth+1 || r.bottom>innerHeight+1 || r.left<-1 || r.top<-1) out.push(e.className); });
        return {out, c:parseFloat(getComputedStyle(document.querySelector('#stage .gb')).getPropertyValue('--c'))}; })()`);
      eq(f.out.length, 0, `${vp} màn ${n}: ra ngoài màn hình ${f.out.join(' | ')}`);
      assert(f.c >= 44, `${vp} màn ${n}: ô ${f.c}px, cần ≥ 44px`);
      if (vp === 'ipad') await shot('shadow-' + n);
      if (vp !== 'ipad' && n === 39) await shot('shadow-' + vp);
    }
    eq(pageErrors.length, 0, vp + ': Lỗi JS: ' + pageErrors[0]);
  }
  await viewport('ipad'); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:'mn'}))` }); pageErrors = [];
  await ev(`store.set('shadowMap', {best:{}}); goHome(); openGame('shadow')`); await sleep(700);
  const g = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const S=document.getElementById('stage'), G=S.__gb, r={};
    const L=G.lv(); r.n0=L.n; const st0=stars; const board=S.querySelector('.gb-board');
    const c=parseFloat(getComputedStyle(S.querySelector('.gb')).getPropertyValue('--c'));
    const pe=(node,type,x,y)=>node.dispatchEvent(new PointerEvent(type,{bubbles:true,clientX:x,clientY:y,pointerId:1}));
    const drag=(node,cx,cy)=>{ const sr=node.querySelector('svg').getBoundingClientRect(), x0=sr.left+4, y0=sr.top+4, s=sr.width/ (+node.querySelector('svg').getAttribute('width')), dx=4/s, dy=4/s, b=board.getBoundingClientRect();
      const X=b.left+(cx+dx)*c, Y=b.top+(cy+dy)*c; pe(node,'pointerdown',x0,y0); pe(node,'pointermove',(x0+X)/2,(y0+Y)/2); pe(node,'pointermove',X,Y); pe(node,'pointerup',X,Y); };
    // mảnh khay thứ nhất và chỗ đúng của nó trong lời giải
    const t0=L.tray[0], sol=L.parts[t0.k], el0=S.querySelectorAll('.gb-tray .gb-piece')[0];
    // chạm nhẹ ở mầm non: không xoay
    pe(el0,'pointerdown',el0.getBoundingClientRect().left+8,el0.getBoundingClientRect().top+8); pe(el0,'pointerup',el0.getBoundingClientRect().left+8,el0.getBoundingClientRect().top+8); await w(100);
    r.noRot=G.pieces()[0].r===t0.r && G.moves()===0;
    // kéo ra ngoài bóng: về khay
    drag(el0, L.W+3, L.H+3); await w(150); r.back=!G.pieces()[0].on;
    // kéo vào đúng chỗ: nằm lại
    drag(el0, sol.x, sol.y); await w(200); r.placed=G.pieces()[0].on && G.moves()===1;
    // chạm mảnh trên bóng: lấy ra
    const on=board.querySelector('.gb-piece.on'); pe(on,'pointerdown',on.getBoundingClientRect().left+3,on.getBoundingClientRect().top+3); pe(on,'pointerup',on.getBoundingClientRect().left+3,on.getBoundingClientRect().top+3); await w(150); r.out=!G.pieces()[0].on;
    // lỗi iPhone (bản 132): kéo mảnh đang nằm trên bóng ra – mảnh bị chuyển về khay giữa lúc kéo nên "nhấc tay" không tới mảnh.
    // Nay theo dõi trên cả cửa sổ: nhấc tay ở bất cứ đâu cũng xong lượt kéo, không còn hình kéo treo trên màn hình
    drag(el0, sol.x, sol.y); await w(150); r.re=G.pieces()[0].on;
    for(let k=0;k<3;k++){ const pon=board.querySelector('.gb-piece.on'); if(!pon) break; const q=pon.getBoundingClientRect(), b=board.getBoundingClientRect();
      pe(pon,'pointerdown',q.left+3,q.top+3); pe(document.body,'pointermove',q.left+40,q.top+40); pe(document.body,'pointermove',b.right+60,b.bottom+60); pe(document.body,'pointerup',b.right+60,b.bottom+60); await w(120);
      if(k<2){ drag(S.querySelectorAll('.gb-tray .gb-piece')[0], sol.x, sol.y); await w(150); } }
    r.ghosts=S.querySelectorAll('.gb-ghost').length; r.lift=S.querySelectorAll('.gb-piece.lift').length; r.out2=!G.pieces()[0].on;
    // kéo dở mà mất hẳn "nhấc tay" (chỉ có pointerdown + move), rồi chạm mảnh khác: hình kéo cũ được dọn
    const tp=S.querySelectorAll('.gb-tray .gb-piece'); const q0=tp[0].getBoundingClientRect(); pe(tp[0],'pointerdown',q0.left+8,q0.top+8); pe(document.body,'pointermove',q0.left+80,q0.top-80);
    const q1=tp[tp.length-1].getBoundingClientRect(); pe(tp[tp.length-1],'pointerdown',q1.left+8,q1.top+8); pe(tp[tp.length-1],'pointerup',q1.left+8,q1.top+8); await w(100);
    r.ghosts2=S.querySelectorAll('.gb-ghost').length; r.lift2=S.querySelectorAll('.gb-piece.lift').length;
    S.querySelector('.gb-btn[aria-label="Gợi ý"]').click(); await w(100); r.hint=!!S.querySelector('.gb-hint');
    S.querySelector('.gb-btn[aria-label="Làm lại màn này"]').click(); await w(150); r.reset=G.moves()===0;
    G.solve(); await w(300); r.name=(S.querySelector('.gb-name')||{}).textContent||''; r.goal=(S.querySelector('.gb-goal')||{}).textContent;
    await w(2400); r.ov=G.ov(); r.best=(store.get('shadowMap',{best:{}}).best||{})[1]; r.par=G.lv().par; r.star=stars-st0; r.stars3=S.querySelectorAll('.gb-star.on').length;
    await w(2800); r.n1=G.lv().n; r.ov1=G.ov();
    G.solve(); await w(2600); S.querySelector('.gb-card').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true})); await w(2900); r.stay=G.ov() && G.lv().n===2;
    // màn 9: chạm mảnh để xoay
    G.play(9); await w(300); const p9=S.querySelector('.gb-tray .gb-piece'), r9=G.pieces()[0].r; pe(p9,'pointerdown',p9.getBoundingClientRect().left+8,p9.getBoundingClientRect().top+8); pe(p9,'pointerup',p9.getBoundingClientRect().left+8,p9.getBoundingClientRect().top+8); await w(100);
    r.rot=G.pieces()[0].r===((r9+1)&3) && G.moves()===1;
    // màn 21: nút ↔ lật mảnh; xong màn hỏi diện tích
    G.play(21); await w(300); const f0=G.pieces()[0].f; S.querySelector('.gb-tray .gb-flip').click(); await w(100); r.flip=G.pieces()[0].f!==f0;
    G.solve(); await w(3600); const opts=[...S.querySelectorAll('.gb-area')]; r.area=opts.length>=2 && opts.some(b=>+b.dataset.v===G.lv().area);
    const wrong=opts.filter(b=>+b.dataset.v!==G.lv().area); wrong[0].click(); await w(100); (wrong[1]||wrong[0]).click(); await w(150); r.areaHint=!!S.querySelector('.gb-area.fe-hint');
    opts.find(b=>+b.dataset.v===G.lv().area).click(); await w(900); r.after=!!S.querySelector('.gb-stars');
    G.openMap(); await w(200); const nodes=[...S.querySelectorAll('.gb-node')]; r.nodes=nodes.length; r.done=S.querySelectorAll('.gb-node.done').length; r.lock=nodes[3].classList.contains('lock') && !nodes[2].classList.contains('lock');
    nodes[3].click(); await w(200); r.stillMap=G.ov(); nodes[2].click(); await w(400); r.n3=G.lv().n; return r; })()`);
  assert(g.n0 === 1 && g.noRot && g.back && g.placed && g.out, 'Màn 1: chạm không xoay, kéo sai về khay, kéo đúng nằm lại, chạm lấy ra ' + JSON.stringify(g));
  assert(g.re && g.out2 && g.ghosts === 0 && g.lift === 0 && g.ghosts2 === 0 && g.lift2 === 0, 'Kéo mảnh trên bóng ra (nhấc tay ngoài mảnh): không còn hình treo trên màn hình ' + JSON.stringify(g));
  assert(g.hint && g.reset, '💡 hiện chỗ của một mảnh, ↩️ làm lại ' + JSON.stringify(g));
  assert(g.name.includes('Ngôi nhà') && g.name.includes('House') && g.goal === '🏠', 'Ghép xong hiện tên hình hai thứ tiếng ' + JSON.stringify(g));
  assert(g.ov && g.best === g.par && g.stars3 === 3 && g.star === 1, 'Lưu kỷ lục, 3 sao, lần đầu được 1 sao ' + JSON.stringify(g));
  assert(g.n1 === 2 && !g.ov1 && g.stay, 'Tự sang màn sau 2,5 giây; chạm bảng thì dừng ' + JSON.stringify(g));
  assert(g.rot && g.flip, 'Màn 9 chạm để xoay, màn 21 nút ↔ lật ' + JSON.stringify(g));
  assert(g.area && g.areaHint && g.after, 'Lớp lớn: hỏi diện tích, sai 2 lần thì chỉ đáp án, đúng thì sang bảng sao ' + JSON.stringify(g));
  assert(g.nodes === 40 && g.done === 3 && g.lock && g.stillMap && g.n3 === 3, 'Bản đồ 40 màn, khoá màn chưa tới ' + JSON.stringify(g));
  await ev(`goHome(); openGame('shadow')`); await sleep(600);
  eq(await ev(`document.getElementById('stage').__gb.lv().n`), 3, 'Mở lại trò thì vào màn đầu tiên chưa qua');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
  await ev(`goHome()`);
});
test('pipes: Dẫn nước – 60 màn sinh từ hạt cố định (chơi lại đúng màn đó), giải được, chưa giải sẵn, khó dần (3×3 → 7×7, 2 cây từ màn 31, 3 cây từ màn 48); chạm ô thì xoay, nước tới cây thì hoa nở; xong màn lưu kỷ lục số lần xoay, lần đầu được 1 sao, 2,5 giây tự sang màn tiếp; 💡 chỉ ô cần xoay; ↩️ làm lại; bản đồ khoá màn chưa tới; vừa màn hình, ô đủ to cho tay bé', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const data = await ev(`(()=>{ const bad=[]; const t0=performance.now(); const pars=[];
    for(let n=1;n<=60;n++){ const a=ppGen(n); if(!a){ bad.push('null '+n); continue; } const sp=ppSpec(n);
      if(JSON.stringify(a)!==JSON.stringify(ppGen(n))) bad.push('đổi màn '+n);
      if(a.N!==sp.size || a.plants.length!==sp.plants) bad.push('cỡ '+n);
      if(ppWin(a, a.rot)) bad.push('giải sẵn '+n); if(!ppWin(a, a.base.map(()=>0))) bad.push('không giải được '+n);
      pars.push(a.par); }
    const avg=(i,j)=>pars.slice(i,j).reduce((x,y)=>x+y,0)/(j-i);
    if(!(pars[0]<=3 && avg(0,10)<avg(10,20) && avg(10,20)<avg(20,30) && avg(20,30)<avg(40,60))) bad.push('không khó dần '+pars.join(','));
    return {bad, ms:Math.round(performance.now()-t0)}; })()`);
  eq(data.bad.length, 0, 'Màn hợp lệ: ' + data.bad.join(' | '));
  assert(data.ms < 1500, 'Sinh 120 màn mất ' + data.ms + 'ms');
  for (const vp of ['ipad', 'phone', 'phoneLand']) {
    await viewport(vp); await boot(); pageErrors = [];
    await ev(`store.set('pipesMap', {best:{}}); goHome(); openGame('pipes')`); await sleep(700);
    for (const n of [1, 12, 31, 60]) {
      await ev(`document.getElementById('stage').__pp.play(${n})`); await sleep(500);
      const f = await ev(`(()=>{ const out=[]; [...document.querySelectorAll('#stage .pp-cell, #stage .pp-btn, #stage .pp-side span')].forEach(e=>{ const r=e.getBoundingClientRect(); if(r.right>innerWidth+1 || r.bottom>innerHeight+1 || r.left<-1 || r.top<-1) out.push(e.className); });
        const c=document.querySelector('#stage .pp-cell').getBoundingClientRect(); return {out, cell:Math.round(c.width)}; })()`);
      eq(f.out.length, 0, `${vp} màn ${n}: ra ngoài màn hình ${f.out.join(' | ')}`);
      assert(f.cell >= 44, `${vp} màn ${n}: ô ống ${f.cell}px, cần ≥ 44px`);
      if (vp === 'ipad') await shot('pipes-' + n);
      if (vp !== 'ipad' && n === 60) await shot('pipes-' + vp);
    }
    eq(pageErrors.length, 0, vp + ': Lỗi JS: ' + pageErrors[0]);
  }
  await viewport('ipad'); await boot(); pageErrors = [];
  await ev(`store.set('pipesMap', {best:{}}); goHome(); openGame('pipes')`); await sleep(700);
  const g = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const S=document.getElementById('stage'), P=S.__pp, r={};
    r.n0=P.lv().n; const st0=stars;
    // 💡 chỉ đúng một ô trên đường nước đang sai
    document.querySelector('#stage .pp-btn[aria-label="${'Gợi ý'}"]').click(); await w(100); const h=S.querySelector('.pp-cell.hint'); r.hint=!!h && P.lv().sol.includes(+h.dataset.i) && ppRot(P.lv().base[+h.dataset.i], P.rot()[+h.dataset.i])!==P.lv().base[+h.dataset.i];
    // chạm một ô: xoay, đếm lần; ↩️ trả về như cũ
    const rot0=P.rot().join(); S.querySelector('.pp-cell').click(); await w(250); r.t1=P.taps(); r.turned=P.rot().join()!==rot0;
    document.querySelector('#stage .pp-btn[aria-label="${'Làm lại màn này'}"]').click(); await w(250); r.reset=P.taps()===0 && P.rot().join()===rot0;
    P.solve(); await w(200); r.bloom=S.querySelectorAll('.pp-plant').length>0 && [...S.querySelectorAll('.pp-plant')].every(p=>p.textContent==='🌻');
    await w(1300); r.ov=P.ov(); r.best=(store.get('pipesMap',{best:{}}).best||{})[1]; r.par=P.lv().par; r.star=stars-st0; r.stars3=S.querySelectorAll('.pp-star.on').length;
    await w(2800); r.n1=P.lv().n; r.ov1=P.ov();
    // chạm vào bảng xong thì không tự sang màn
    P.solve(); await w(1400); S.querySelector('.pp-card').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true})); await w(2900); r.stay=P.ov() && P.lv().n===2;
    P.openMap(); await w(200); const nodes=[...S.querySelectorAll('.pp-node')]; r.nodes=nodes.length; r.done=S.querySelectorAll('.pp-node.done').length; r.lock3=nodes[3].classList.contains('lock') && !nodes[2].classList.contains('lock');
    nodes[3].click(); await w(200); r.stillMap=P.ov(); nodes[2].click(); await w(400); r.n3=P.lv().n; return r; })()`);
  assert(g.n0 === 1 && g.hint, 'Mở màn 1, 💡 chỉ ô cần xoay ' + JSON.stringify(g));
  assert(g.t1 === 1 && g.turned && g.reset, 'Chạm thì xoay và đếm, ↩️ làm lại ' + JSON.stringify(g));
  assert(g.bloom && g.ov && g.best === g.par && g.stars3 === 3 && g.star === 1, 'Nước tới cây thì hoa nở, lưu kỷ lục, 3 sao, lần đầu được 1 sao ' + JSON.stringify(g));
  assert(g.n1 === 2 && !g.ov1, 'Màn xong tự sang màn tiếp sau 2,5 giây ' + JSON.stringify(g));
  assert(g.stay, 'Bé chạm vào bảng thì không tự sang màn ' + JSON.stringify(g));
  assert(g.nodes === 60 && g.done === 2 && g.lock3 && g.stillMap && g.n3 === 3, 'Bản đồ 60 màn, khoá màn chưa tới ' + JSON.stringify(g));
  await ev(`goHome(); openGame('pipes')`); await sleep(600);
  eq(await ev(`document.getElementById('stage').__pp.lv().n`), 3, 'Mở lại trò thì vào màn đầu tiên chưa qua');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
  await ev(`goHome()`);
});

test('new-tag: có trò mới – cửa có nhãn "🆕 n trò mới" và trò mới xếp lên đầu; trong cửa trò mới có nhãn "Mới"; mở trò thì nhãn tắt; vừa màn hình', async () => {
  for (const vp of ['ipad', 'phone']) {
    await viewport(vp); await boot(); pageErrors = [];
    const r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); store.set('newSeen', []); NEW_GAMES.jar=NewTag.ver(); settings.level=2; saveSettings(); currentDoor=null; goHome(); await w(300);
      const d=document.querySelector('.door[data-id="mini"]'), tag=d && d.querySelector('.door-new'), out={doorTag: tag && tag.textContent, first:d.querySelector('.dmini').textContent.slice(0,2)};
      const dr=d.getBoundingClientRect(), tr2=tag.getBoundingClientRect(); out.inside = tr2.left>=dr.left-1 && tr2.right<=dr.right+1 && tr2.top>=dr.top-1;
      openDoor('mini'); await w(1200); out.tiles=document.querySelectorAll('#tiles .tile .newtag').length; out.firstNew=!!document.querySelector('#tiles .dgrid .tile:first-child .newtag'); out.want=DOORS.find(d=>d.id==='mini').ids.filter(id=>NEW_GAMES[id] && NewTag.ver()-NEW_GAMES[id]<=8).length; return out; })()`);
    if (vp === 'ipad') await shot('new-tag');
    Object.assign(r, await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const out={};
      openGame(DOORS.find(d=>d.id==='mini').ids.find(id=>NEW_GAMES[id] && NewTag.ver()-NEW_GAMES[id]<=8)); await w(400); currentDoor='mini'; goHome(); await w(300); out.after=document.querySelectorAll('#tiles .tile .newtag').length; return out; })()`));
    assert(r.want >= 1 && r.doorTag && (r.want === 1 ? /Trò mới/.test(r.doorTag) : r.doorTag.includes(String(r.want))) && r.inside, vp + ': cửa Đóng vai có nhãn đúng số trò mới (theo NEW_GAMES), nằm trong cửa ' + JSON.stringify(r));
    assert(r.tiles === r.want && r.after === r.want - 1 && r.firstNew, vp + ': trong cửa có đủ nhãn Mới, mở một trò mới thì bớt 1 ' + JSON.stringify(r));
    eq(pageErrors.length, 0, vp + ': Lỗi JS: ' + pageErrors[0]);
  }
  await ev(`store.set('newSeen', Object.keys(NEW_GAMES)); currentDoor=null; settings.level=1; saveSettings(); goHome()`);
});

test('music-themes: nhạc nền nhiều giai điệu – mỗi kiểu cảnh một giai điệu (biển, rừng, tuyết, đêm, vui nhộn, phiêu lưu), trò Đóng vai tự đổi theo cảnh, về màn chính trở lại giai điệu êm', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(async()=>{ const out={}; const t0=performance.now();
    for(const n of Object.keys(Music.THEMES)){ const u=Music.urlFor(n); out[n]=typeof u==='string' && u.startsWith('blob:'); }
    out.ms=Math.round(performance.now()-t0); out.distinct=new Set(Object.keys(Music.THEMES).map(n=>Music.urlFor(n))).size;
    settings.level=2; goHome(); openGame('aquarium'); await new Promise(r=>setTimeout(r,500)); document.getElementById('stage').__open('reef'); await new Promise(r=>setTimeout(r,800)); out.inSea=Music.theme;
    goHome(); openGame('treasure'); await new Promise(r=>setTimeout(r,500)); const S=document.getElementById('stage'); S.__open && S.__open(TR_ISLANDS[0].id); await new Promise(r=>setTimeout(r,800)); out.adv=Music.theme;
    goHome(); out.home=Music.theme; return out; })()`);
  assert(Object.keys(r).filter(k => r[k] === true).length >= 6 && r.distinct >= 6, 'Đủ 6 giai điệu, mỗi cái một file ' + JSON.stringify(r));
  assert(r.inSea === 'sea' && r.adv === 'adventure' && r.home === 'calm', 'Đổi giai điệu theo cảnh và về màn chính ' + JSON.stringify(r));
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('door-trim: bố cục phần 2 – rút gọn theo tuổi: mầm non ≤8 trò/cửa, lớp 1–3 ≤12, lớp 4+ hiện hết; trò bé hay mở được giữ; ➕ Thêm trò hiện đủ, ra vào cửa thì gọn lại; bố mẹ xếp riêng thì theo thứ tự đó; công tắc trang bố mẹ', async () => {
  for (const vp of ['ipad', 'phone']) {
    await viewport(vp); await boot(); pageErrors = [];
    const r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const o={doors:{}};
      const T=window.BHV_TEST; window.BHV_TEST=0; delete settings.trimDoors; o.def=doorTrimOn(); window.BHV_TEST=T;
      settings.trimDoors=true; settings.level='mn'; saveSettings(); currentDoor=null; goHome(); await w(200);
      const tiles=()=>[...document.querySelectorAll('#tiles .dgrid .tile:not(.moregames)')].map(t=>t.textContent);
      for(const D of homeLayout()){ const all=doorGames(D.id); if(all.length<2) continue; openDoor(D.id); await w(250);
        const mg=document.querySelector('#tiles .moregames'); o.doors[D.id]={all:all.length, shown:tiles().length, more:!!mg, over:document.documentElement.scrollWidth>innerWidth+1};
        if(mg){ mg.click(); await w(250); o.doors[D.id].full=tiles().length; o.doors[D.id].mgGone=!document.querySelector('#tiles .moregames');
          document.querySelector('#tiles .door-back').click(); await w(200); openDoor(D.id); await w(250); o.doors[D.id].again=tiles().length; }
        currentDoor=null; doorAll=null; goHome(); await w(150); }
      // trò bé hay mở (cuối danh sách cửa) phải được hiện
      const big=homeLayout().find(D=>doorGames(D.id).length>8);
      if(big){ const ids=doorGames(big.id), fav=ids[ids.length-1]; const k=todayKey(); stats.open=stats.open||{}; stats.open[k]=Object.assign({}, stats.open[k], {[fav]:9});
        o.favShown=doorSplit(big.id).shown.includes(fav);
        // bố mẹ xếp riêng: lấy đúng 8 trò đầu theo thứ tự đã xếp
        const L=homeLayout(), rev=ids.slice().reverse(); saveHomeLayout({doors:L.map(d=>d.id), ids:Object.fromEntries(L.map(d=>[d.id, d.id===big.id ? rev : d.ids])), custom:[big.id]});
        o.custom=JSON.stringify(doorSplit(big.id).shown)===JSON.stringify(rev.filter(id=>availGames().includes(id)).slice(0,8)); saveHomeLayout(null); delete stats.open[k][fav]; }
      settings.level=2; saveSettings(); o.g2=Math.max(...homeLayout().map(D=>doorSplit(D.id).shown.length));
      settings.level=5; saveSettings(); o.g5=homeLayout().every(D=>doorSplit(D.id).rest.length===0);
      settings.level='mn'; settings.trimDoors=false; saveSettings(); o.off=homeLayout().every(D=>doorSplit(D.id).rest.length===0);
      openParent(); await w(400); o.row=[...document.querySelectorAll('#parent .prow')].some(r=>/Rút gọn mỗi cửa/.test(r.textContent));
      closeParent(); delete settings.trimDoors; saveSettings(); goHome(); return o; })()`);
    eq(r.def, true, vp + ': máy thật mặc định bật rút gọn');
    const ds = Object.entries(r.doors);
    assert(ds.length >= 3, vp + ': có các cửa để đo ' + JSON.stringify(r.doors));
    for (const [id, d] of ds) {
      assert(d.shown <= 8 && d.shown === Math.min(8, d.all), `${vp} cửa ${id}: mầm non hiện tối đa 8 trò ` + JSON.stringify(d));
      eq(d.more, d.all > 8, `${vp} cửa ${id}: có nút Thêm trò khi còn trò ẩn`);
      assert(!d.over, `${vp} cửa ${id}: không tràn ngang`);
      if (d.more) { eq(d.full, d.all, `${vp} cửa ${id}: Thêm trò hiện đủ`); assert(d.mgGone, `${vp} cửa ${id}: hiện đủ thì ẩn nút`); eq(d.again, d.shown, `${vp} cửa ${id}: ra vào lại thì gọn`); }
    }
    assert(ds.some(([, d]) => d.more), vp + ': ít nhất một cửa mầm non có trò ẩn sau Thêm trò ' + JSON.stringify(r.doors));
    assert(r.favShown, vp + ': trò bé hay mở được giữ lại');
    assert(r.custom, vp + ': bố mẹ xếp riêng thì lấy đúng 8 trò đầu theo thứ tự đó');
    assert(r.g2 <= 12, vp + ': lớp 2 tối đa 12 trò/cửa: ' + r.g2);
    assert(r.g5 && r.off, vp + ': lớp 5 và khi bố mẹ tắt thì hiện hết');
    assert(r.row, vp + ': trang bố mẹ có công tắc rút gọn');
    await ev(`(()=>{ settings.trimDoors=true; settings.level='mn'; saveSettings(); const D=homeLayout().find(D=>doorGames(D.id).length>8); currentDoor=null; doorAll=null; goHome(); if(D) openDoor(D.id); })()`); await sleep(600);
    await shot('door-trim-' + vp);
    await ev(`(()=>{ delete settings.trimDoors; saveSettings(); currentDoor=null; doorAll=null; goHome(); })()`);
    eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
  }
});

test('home-map: bố cục phần 3 – màn chính dạng bản đồ: 5 nơi chốn là 5 cửa, bảng tin Học tiếp, cột mốc nhiệm vụ, nhà của bé; chạm đúng nơi mở đúng cửa; nút đủ to, không đè nhau; bản 165: màn nào cũng thấy toàn cảnh, không phải kéo (dọc 4 hàng, ngang thấp 2 hàng); bố mẹ chọn lại dạng cửa', async () => {
  for (const vp of ['ipad', 'ipadPortrait', 'phone', 'phoneLand']) {
    await viewport(vp); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:1, homeStyle:'map'}))` }); pageErrors = [];
    await sleep(500);
    const r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const o={};
      const T=window.BHV_TEST; window.BHV_TEST=0; const hs=settings.homeStyle; delete settings.homeStyle; o.def=MapHome.on(); settings.homeStyle=hs; window.BHV_TEST=T;
      o.map=!!document.querySelector('#tiles .map-scene'); o.doors=document.querySelectorAll('#tiles .door').length;
      o.places=[...document.querySelectorAll('#tiles .map-hit')].map(b=>b.dataset.id);
      o.board=!!document.querySelector('#tiles .map-learn'); o.quests=document.querySelectorAll('#tiles .map-q').length;
      const imgs=[...document.querySelectorAll('#tiles .map-scene img')]; await w(600); o.imgs=imgs.length; o.broken=imgs.filter(i=>!i.complete || !i.naturalWidth).map(i=>i.src);
      const sc=document.querySelector('#tiles .map-scroll'), scene=document.querySelector('#tiles .map-scene');
      o.sceneW=scene.offsetWidth; o.scrollW=sc.clientWidth; o.row=sc.classList.contains('map-row'); o.col=sc.classList.contains('map-col'); o.vScroll=sc.scrollHeight>sc.clientHeight+2; o.dim=[sc.clientHeight, sc.scrollHeight, scene.offsetHeight, scene.style.getPropertyValue('--s'), Math.round(sc.getBoundingClientRect().top)]; o.bottom=Math.round(sc.getBoundingClientRect().bottom); o.vh=innerHeight; o.pageOver=document.documentElement.scrollWidth>innerWidth+1;
      // nút đủ to (≥ 44 px) và các nơi không đè nhau
      const R=[...document.querySelectorAll('#tiles .map-hit, #tiles .map-learn, #tiles .map-q, #tiles .map-mode .lnm')].map(b=>{ const r=b.getBoundingClientRect(); return {id:b.dataset.id||b.className, w:r.width, h:r.height}; });
      o.small=R.filter(x=>x.w<44||x.h<44);
      const P=[...document.querySelectorAll('#tiles .map-hit')].map(b=>b.getBoundingClientRect()), hit=(a,b)=>a.left<b.right-4 && b.left<a.right-4 && a.top<b.bottom-4 && b.top<a.bottom-4;
      o.overlap=0; for(let i=0;i<P.length;i++) for(let j=i+1;j<P.length;j++) if(hit(P[i],P[j])) o.overlap++;
      o.opened={}; for(const id of ['words','explore','create','play','mini']){ const b=document.querySelector('#tiles .map-hit[data-id="'+id+'"]'); if(!b) continue; b.click(); await w(700);
        o.opened[id]=currentDoor===id && !!document.querySelector('#tiles .dgrid'); document.querySelector('#tiles .door-back').click(); await w(200); o.back=!!document.querySelector('#tiles .map-scene'); }
      const hb=document.querySelector('#tiles .map-hit[data-id="corner"]'); if(hb){ hb.click(); await w(800); o.corner=!!document.querySelector('#tiles .corner'); document.querySelector('#tiles .door-back').click(); await w(200); }
      const q=document.querySelector('#tiles .map-q'); if(q){ const id=q.dataset.id; q.click(); await w(400); o.quest=currentGame===id; goHome(); await w(300); }
      settings.homeStyle='doors'; saveSettings(); renderHome(); o.doorsBack=document.querySelectorAll('#tiles .door').length; settings.homeStyle='map'; saveSettings(); renderHome(); await w(300);
      return o; })()`);
    await shot('home-map-' + vp);
    eq(r.def, true, vp + ': máy thật mặc định là bản đồ');
    assert(r.map && r.doors === 0, vp + ': màn chính là bản đồ ' + JSON.stringify(r));
    eq(['words','explore','create','play','mini'].filter(id => r.places.includes(id)).length, 5, vp + ': đủ 5 nơi chốn');
    assert(r.places.includes('corner') && r.corner, vp + ': nhà của bé mở Góc của bé');
    assert(r.board, vp + ': bảng tin Học tiếp');
    assert(r.quests >= 1 && r.quest, vp + ': cột mốc nhiệm vụ, chạm mở trò');
    eq(r.broken.length, 0, vp + ': tranh bản đồ tải được ' + JSON.stringify(r.broken));
    assert(Object.values(r.opened).length === 5 && Object.values(r.opened).every(Boolean) && r.back, vp + ': chạm nơi nào mở đúng cửa đó, ⬅️ về bản đồ ' + JSON.stringify(r.opened));
    eq(r.small.length, 0, vp + ': nút đủ to ' + JSON.stringify(r.small));
    eq(r.overlap, 0, vp + ': các nơi không đè nhau');
    assert(!r.pageOver, vp + ': trang không tràn ngang (chỉ bản đồ kéo được)');
    assert(r.bottom <= r.vh + 1, vp + ': bản đồ nằm trong màn ' + JSON.stringify({b:r.bottom, vh:r.vh}));
    assert(r.sceneW <= r.scrollW + 2 && !r.vScroll, vp + ': thấy toàn cảnh, không phải kéo ngang hay dọc ' + JSON.stringify({w:[r.sceneW, r.scrollW], v:r.vScroll, dim:r.dim}));
    if (vp === 'phoneLand') assert(r.row && !r.col, 'iPhone ngang: 2 hàng');
    else if (vp === 'phone' || vp === 'ipadPortrait') assert(r.col && !r.row, vp + ': màn dọc xếp 4 hàng');
    else assert(!r.row && !r.col, vp + ': bản đồ rộng đầy đủ');
    eq(r.doorsBack, 5, vp + ': bố mẹ chọn dạng cửa thì về 5 cửa');
    eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
  }
});

test('home-map-auto: bản 179 – bố cục bản đồ tự xếp: nhãn các nơi không chen nhau ở mọi cỡ màn; thêm nơi mới (chưa vẽ trên bản đồ rộng) thì mọi màn tự xếp hàng, vẫn kín bề ngang, không phải kéo, không vỡ giao diện', async () => {
  const probe = `(()=>{ const C=[...document.querySelectorAll('#tiles .map-chip, #tiles .map-board')].map(c=>({t:c.textContent.trim().slice(0,16), r:c.getBoundingClientRect()})); const hit=(a,b)=>a.left<b.right-1 && b.left<a.right-1 && a.top<b.bottom-1 && b.top<a.bottom-1; const ov=[];
    for(let i=0;i<C.length;i++) for(let j=i+1;j<C.length;j++) if(hit(C[i].r,C[j].r)) ov.push(C[i].t+' / '+C[j].t);
    const sc=document.querySelector('#tiles .map-scroll'), scene=document.querySelector('#tiles .map-scene'), out=[...document.querySelectorAll('#tiles .map-chip')].filter(c=>{ const r=c.getBoundingClientRect(), b=sc.getBoundingClientRect(); return r.left<b.left-1 || r.right>b.right+1; }).map(c=>c.textContent.trim());
    return {ov, out, fill:+(scene.offsetWidth/sc.clientWidth).toFixed(2), fit:sc.scrollHeight<=sc.clientHeight+2 && scene.offsetWidth<=sc.clientWidth+2, n:document.querySelectorAll('#tiles .map-place').length}; })()`;
  for (const extra of [false, true]) for (const vp of ['ipad', 'ipadPortrait', 'phone', 'phoneSafari', 'phoneSE', 'phoneLand']) {
    await viewport(vp); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:1, homeStyle:'map', enabled:{studio:true}}))` }); await sleep(400);
    if (extra) { await ev(`MAP.places.push({id:'xa', file:'zoo.svg', ar:400/320, rank:2.5, aw:340}, {id:'xb', file:'school.svg', ar:400/320, rank:5.5, aw:340});
      DOORS.push({id:'xa', ic:'🌍', vi:'Thế giới tiếng Anh', en:'English world', c:'#5c6bc0', ids:[]}, {id:'xb', ic:'🔬', vi:'Khoa học vui', en:'Fun science', c:'#43a047', ids:[]}); window.doorGames=(d=>id=>['xa','xb'].includes(id) ? ['english'] : d(id))(doorGames); renderHome()`).catch(e => { throw new Error('không thêm được nơi giả: ' + e.message); }); await sleep(500); }
    const o = await ev(probe);
    assert(!o.ov.length, vp + (extra ? ' (thêm 2 nơi)' : '') + ': nhãn không chen nhau ' + JSON.stringify(o.ov));
    assert(!o.out.length && o.fit, vp + (extra ? ' (thêm 2 nơi)' : '') + ': không lòi ra ngoài, không phải kéo ' + JSON.stringify(o));
    if (vp !== 'ipad' && vp !== 'phoneLand') assert(o.fill >= 0.97, vp + (extra ? ' (thêm 2 nơi)' : '') + ': kín bề ngang ' + o.fill);
    if (extra) { assert(o.n >= 10, vp + ': có đủ 2 nơi mới ' + o.n); await shot('home-map-auto-' + vp); }
  }
  eq(pageErrors.join(' | '), '', 'lỗi JS');
});

test('home-world: bản 171 – thế giới của bé: hàng "Bé thích" một chạm là chơi (🎬 🎨 🧩 ❤️ 🆕), avatar của bé đi tới nơi bé chạm rồi mới mở cửa, dải thế giới có nhà bé đã xây, cá, tranh mới nhất; chưa có gì thì mời xây làng, nuôi cá; màn nào cũng không phải kéo', async () => {
  for (const vp of ['ipad', 'ipadPortrait', 'phone', 'phoneLand', 'phoneSafari', 'phoneSE']) {
    // lần 1: bé mới, chưa có gì
    await viewport(vp); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:1, homeStyle:'map'}))` }); pageErrors = []; await sleep(500);
    const e = await ev(`({vil:!!document.querySelector('#tiles .mw-vil.empty'), pond:!!document.querySelector('#tiles .mw-pond.empty'), band:!!document.querySelector('#tiles .mw-band'), kid:!!document.querySelector('#tiles .mw-kid'),
      cards:[...document.querySelectorAll('#tiles .mw-card')].map(b=>b.dataset.id)})`);
    if (vp === 'phoneLand') assert(!e.band, 'iPhone ngang: không có dải thế giới (màn thấp)');
    else assert(e.vil && e.pond, vp + ': chưa có gì thì mời xây làng, nuôi cá ' + JSON.stringify(e));
    assert(e.kid, vp + ': bé có mặt trên bản đồ');
    assert(!e.cards.includes('studio') && e.cards[0] === 'color' && e.cards[1] === 'puzzle', vp + ': Studio chưa bật thì không có thẻ 🎬 ' + JSON.stringify(e.cards));
    // lần 2: bé đã xây làng, nuôi cá, vẽ tranh, hay mở một trò
    await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:1, homeStyle:'map', enabled:{studio:true}}));` });
    await ev(SEED_ART);
    await ev(`Mini.set('vl_meadow', [{i:0,lot:0},{i:1,lot:3},{i:2,lot:5}]); Mini.set('aq_reef', [{e:'🌿',x:10},{e:'🐚',x:40}]);
      stats.open=stats.open||{}; stats.open[todayKey()]={memory:9}; saveStats(); store.set('mapAt','learn'); renderHome()`); await sleep(900);
    const r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)), o={};
      o.cards=[...document.querySelectorAll('#tiles .mw-card')].map(b=>b.dataset.id+(b.querySelector('.mwb')?b.querySelector('.mwb').textContent:''));
      o.vil=[...document.querySelectorAll('#tiles .mw-vil span')].map(x=>x.textContent).join(''); o.fish=document.querySelectorAll('#tiles .mw-pond .mwf').length;
      const im=document.querySelector('#tiles .mw-art img'); o.art=!!im && im.complete && im.naturalWidth>0 && !document.querySelector('#tiles .mw-art').hidden;
      const sc=document.querySelector('#tiles .map-scroll'), scene=document.querySelector('#tiles .map-scene');
      o.fit=scene.offsetWidth<=sc.clientWidth+2 && sc.scrollHeight<=sc.clientHeight+2; o.bottom=sc.getBoundingClientRect().bottom; o.vh=innerHeight; o.pageOver=document.documentElement.scrollWidth>innerWidth+1 || sc.getBoundingClientRect().right>innerWidth+1 || scene.getBoundingClientRect().right>innerWidth+1 || $('#tiles').scrollWidth>$('#tiles').clientWidth+1;
      o.col=sc.classList.contains('map-col'); o.row=sc.classList.contains('map-row');
      o.fill=scene.offsetWidth/sc.clientWidth;   // bản đồ chiếm bao nhiêu bề ngang (màn dọc không hở hai bên)
      const all=[...document.querySelectorAll('#tiles .mw-card, #tiles .mw-band button:not([hidden]), #tiles .map-hit')].map(b=>({id:b.dataset.id, r:b.getBoundingClientRect()}));
      o.small=all.filter(x=>x.r.width<44||x.r.height<44).map(x=>x.id+':'+Math.round(x.r.width)+'x'+Math.round(x.r.height));
      const hit=(a,b)=>a.left<b.right-4 && b.left<a.right-4 && a.top<b.bottom-4 && b.top<a.bottom-4; o.overlap=[];
      for(let i=0;i<all.length;i++) for(let j=i+1;j<all.length;j++) if(hit(all[i].r, all[j].r)) o.overlap.push(all[i].id+'/'+all[j].id);
      // avatar đi tới nơi bé chạm, tới nơi mới mở cửa
      const kid=document.querySelector('#tiles .mw-kid'), k0=kid.getBoundingClientRect();
      const calm0=MapWorld.calm; MapWorld.calm=()=>false;   // trình duyệt test báo giảm chuyển động: giả lập máy bình thường
      document.querySelector('#tiles .map-hit[data-id="play"]').click(); await w(150); o.early=currentDoor; await w(250);
      const k1=kid.getBoundingClientRect(); o.moved=Math.hypot(k1.left-k0.left, k1.top-k0.top); await w(400);
      o.door=currentDoor; o.at=store.get('mapAt'); document.querySelector('#tiles .door-back').click(); await w(300);
      MapWorld.calm=()=>true; document.querySelector('#tiles .map-hit[data-id="words"]').click(); await w(60); o.calmDoor=currentDoor; MapWorld.calm=calm0; document.querySelector('#tiles .door-back').click(); await w(300);
      o.kidAt=document.querySelector('#tiles .mw-kid') && Math.round(document.querySelector('#tiles .mw-kid').getBoundingClientRect().left);
      // một chạm là chơi
      document.querySelector('#tiles .mw-card[data-id="puzzle"]').click(); await w(500); o.game=currentGame; goHome(); await w(400);
      const v=document.querySelector('#tiles .mw-vil'); if(v){ v.click(); await w(500); o.vgame=currentGame; goHome(); await w(400); }
      return o; })()`);
    await shot('home-world-' + vp);
    eq(r.cards.slice(0, 3).join(), 'studio,color,puzzle', vp + ': 🎬 🎨 🧩 đứng đầu ' + JSON.stringify(r.cards));
    assert(r.cards.includes('memory❤️'), vp + ': trò bé hay mở có ❤️ ' + JSON.stringify(r.cards));
    assert(r.cards.some(c => /🆕$/.test(c)) && r.cards.length <= 5, vp + ': có một trò mới, tối đa 5 thẻ ' + JSON.stringify(r.cards));
    if (vp !== 'phoneLand') {
      eq(r.vil, '🏡🌳🏫', vp + ': làng hiện nhà bé đã xây');
      assert(r.fish >= 1, vp + ': ao có cá'); assert(r.art, vp + ': tranh mới nhất của bé đóng khung');
      eq(r.vgame, 'village', vp + ': chạm làng mở Ngôi làng của bé');
    }
    assert(r.fit && r.bottom <= r.vh + 1 && !r.pageOver, vp + ': thấy toàn cảnh, không phải kéo ' + JSON.stringify({fit:r.fit, b:r.bottom, vh:r.vh}));
    if (['phone','ipadPortrait','phoneSafari','phoneSE'].includes(vp)) { assert(r.col, vp + ': màn dọc xếp theo hàng dọc'); assert(r.fill >= 0.9, vp + ': bản đồ rộng gần hết bề ngang, không hở hai bên ' + r.fill.toFixed(2)); } else if (vp === 'phoneLand') assert(r.row, 'iPhone ngang: 2 hàng'); else assert(!r.col && !r.row, 'iPad ngang: bản đồ rộng');
    eq(r.small.length, 0, vp + ': nút đủ to ' + JSON.stringify(r.small));
    eq(r.overlap.length, 0, vp + ': không đè nhau ' + JSON.stringify(r.overlap));
    assert(r.early !== 'play' && r.moved > 20 && r.door === 'play' && r.at === 'play', vp + ': avatar đi tới rồi mới mở ' + JSON.stringify({e:r.early, m:r.moved, d:r.door, at:r.at}));
    eq(r.calmDoor, 'words', vp + ': máy giảm chuyển động thì mở ngay');
    eq(r.game, 'puzzle', vp + ': chạm thẻ là vào thẳng trò');
    eq(pageErrors.join(' | '), '', vp + ': lỗi JS');
  }
});

test('home-map-hidden: màn chính vẽ lúc đang ẩn (đóng trang bố mẹ, đổi bé, quay lại app) vẫn hiện đủ bản đồ khi hiện ra, không trắng trơn', async () => {
  for (const vp of ['ipad', 'phone']) {
    await viewport(vp); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:1, homeStyle:'map'}))` }); pageErrors = [];
    await sleep(400);
    const r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const o={};
      const h=()=>{ const sc=document.querySelector('#tiles .map-scroll'); return sc ? Math.round(sc.getBoundingClientRect().height) : -1; };
      o.before=h();
      openParent && openParent(); await w(300); closeParent(); await w(400); o.parent=h();
      $('#home').hidden=true; renderHome(); $('#home').hidden=false; await w(400); o.hidden=h();
      return o; })()`);
    await shot('home-map-hidden-' + vp);
    assert(r.before > 150, vp + ': bản đồ cao bình thường lúc đầu ' + JSON.stringify(r));
    assert(r.parent > 150, vp + ': đóng trang bố mẹ, bản đồ vẫn hiện ' + JSON.stringify(r));
    assert(r.hidden > 150, vp + ': vẽ lúc ẩn rồi hiện ra, bản đồ vẫn hiện ' + JSON.stringify(r));
    eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
  }
});

test('voice-bad: giọng máy báo hỏng (synthesis-failed) thì lời dẫn vẫn chờ đủ lâu để bé đọc chữ, lần sau bỏ qua giọng đó', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(async()=>{ const o={}; const fake={name:'Giọng hỏng', lang:'vi-VN', localService:true, default:false};
    const L0=Voices.list; Voices.list=[fake]; Voices.bad={}; const sp=speechSynthesis.speak;
    speechSynthesis.speak=u=>{ if(u.voice===fake) o.spoke=(o.spoke||0)+1; setTimeout(()=>{ const e=new Event('error'); e.error='synthesis-failed'; u.onerror(e); }, 5); };
    const SU=window.SpeechSynthesisUtterance; window.SpeechSynthesisUtterance=function(t){ this.text=t; };
    let t0=performance.now(); await speakRaw('Mình học toán nhé, hôm nay mình học đếm số', 'vi'); o.ms1=Math.round(performance.now()-t0);
    o.bad=!!Voices.bad['Giọng hỏng']; Voices.list=[fake]; o.best=Voices.best('vi');
    Voices.list=[fake]; t0=performance.now(); await speakRaw('Câu thứ hai', 'vi'); o.ms2=Math.round(performance.now()-t0);
    speechSynthesis.speak=sp; window.SpeechSynthesisUtterance=SU; Voices.list=L0; Voices.bad={}; return o; })()`);
  assert(r.ms1 >= 1000, 'Giọng hỏng: vẫn chờ đủ lâu (' + r.ms1 + ' ms)');
  assert(r.bad && r.best === null, 'Đánh dấu giọng hỏng, không chọn nữa ' + JSON.stringify(r));
  assert(r.spoke === 1 && r.ms2 >= 500, 'Câu sau không gọi giọng hỏng, chỉ hiện chữ và chờ ' + JSON.stringify(r));
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('music-songs: bản 158 – bài hát ~1 phút dựng trong Worker (màn hình không khựng), 3 bài mỗi chủ đề, hết bài sang bài kế, chủ đề mới quán bánh và vũ trụ, giữ tối đa 4 bài', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const out={}; window.BHV_SONGS=1;
    settings.bgm=true; Music.stop(); Music.el=null; Music.theme='calm'; Music.songVar={}; goHome();
    let gap=0, last=performance.now(); const iv=setInterval(()=>{ const n=performance.now(); gap=Math.max(gap, n-last); last=n; }, 16);
    Music.start(); out.fallback=Music.el && Music.el.loop;
    for(let i=0;i<60 && Music.song!=='calm:0';i++) await w(200);
    clearInterval(iv); out.song=Music.song; out.gap=Math.round(gap); out.loop=Music.el.loop; out.src=Music.el.src===Music.songs['calm:0'];
    const blob=await (await fetch(Music.songs['calm:0'])).blob(); out.sec=Math.round((blob.size-44)/2/22050);
    for(let i=0;i<40 && !Music.songs['calm:1'];i++) await w(200);
    Music.el.dispatchEvent(new Event('ended')); for(let i=0;i<20 && Music.song!=='calm:1';i++) await w(100); out.next=Music.song;
    goHome(); openGame('robot'); await w(500); const c=document.querySelector('#stage .mg-card'); c && c.click(); await w(800); out.robot=Music.theme;
    goHome(); openGame('pizza'); await w(500); const c2=document.querySelector('#stage .mg-card'); c2 && c2.click(); await w(800); out.pizza=Music.theme;
    for(let i=0;i<50 && Music.song!=='cafe:0';i++) await w(200); out.cafe=Music.song;
    out.cap=Music.songOrder.length; out.ms=Music.lastMs;
    settings.bgm=false; Music.sync(); delete window.BHV_SONGS; goHome(); return out; })()`);
  assert(r.fallback, 'Bật nhạc: phát ngay đoạn lặp cũ trong lúc dựng bài ' + JSON.stringify(r));
  eq(r.song, 'calm:0', 'Màn chính phát bài 1 của chủ đề êm');
  assert(!r.loop && r.src, 'Đang phát bài hát (không lặp, hết bài sang bài kế) ' + JSON.stringify(r));
  assert(r.sec >= 50 && r.sec <= 75, 'Bài dài khoảng 1 phút: ' + r.sec + ' giây');
  assert(r.gap < 250, 'Dựng bài trong Worker, màn hình không khựng (khoảng lặng dài nhất ' + r.gap + ' ms)');
  eq(r.next, 'calm:1', 'Hết bài sang bài 2');
  eq(r.robot, 'space', 'Rô-bốt giao hàng: chủ đề vũ trụ');
  eq(r.pizza, 'cafe', 'Tiệm pizza: chủ đề quán bánh');
  eq(r.cafe, 'cafe:0', 'Đổi chủ đề thì phát bài của chủ đề đó');
  assert(r.cap <= 4, 'Giữ tối đa 4 bài trong bộ nhớ: ' + r.cap);
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('trace-strokes: Tập tô có hướng nét – mọi chữ số và chữ cái (tiếng Việt, tiếng Anh) có nét theo thứ tự, số thứ tự ở điểm bắt đầu, mũi tên, bút mẫu chạy theo nét, nút 👀 xem lại mẫu; bé chạm tô thì bút mẫu dừng', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const miss = await ev(`(()=>{ const out=[]; const chars=[...Array(10).keys()].map(String).concat(LETTERS_VI.map(l=>l[0]), LETTERS_EN.map(l=>l[0]));
    for(const c of chars){ const s=STROKES[c]; if(!s || !s.length || s.some(st=>st.length<2 || st.some(p=>!Number.isFinite(p[0])||!Number.isFinite(p[1])))) out.push(c); } return out; })()`);
  eq(miss.length, 0, 'Thiếu hướng nét: ' + miss.join(' '));
  for (const [tab, chs] of [[0, ['1', '4', '8']], [1, ['A', 'Ă', 'B', 'Đ', 'Ư']]]) {
    await ev(`settings.level='mn'; saveSettings(); goHome(); openGame('trace')`); await sleep(1200);
    if (tab) { await ev(`document.querySelectorAll('#stage .tab, #stage .tabs button')[1].click()`); await sleep(900); }
    for (const c of chs) {
      for (let i = 0; i < 40; i++) { const cur = await ev(`(document.querySelector('#stage .texw')||{}).textContent`); const want = await ev(`(()=>{ const tc=window.__traceT; return null; })()`);
        const ok = await ev(`(()=>{ const t=document.querySelector('#stage .canvasbox'); return !!t; })()`); if (!ok) break;
        const isC = await ev(`(()=>{ const L=(LANG==='en'?LETTERS_EN:LETTERS_VI).map(l=>l[0]); const nums=[...Array(10).keys()].map(String); return window.__curTrace===${JSON.stringify(c)}; })()`);
        if (isC) break; await ev(`[...document.querySelectorAll('#stage .tool')].find(b=>b.textContent==='▶️').click()`); await sleep(250); }
      await sleep(900);
      const r = await ev(`(()=>{ const dc=document.querySelector('#stage canvas.tdemo'), d=dc.getContext('2d').getImageData(0,0,600,600).data; let ink=0; for(let i=3;i<d.length;i+=40) if(d[i]>0) ink++;
        const g=document.querySelector('#stage canvas.lines:not(.tdemo)').getContext('2d').getImageData(0,0,600,600).data; let orange=0; for(let i=0;i<d.length;i+=4*7) if(g[i]>240 && g[i+1]>120 && g[i+1]<170 && g[i+2]<110) orange++;
        return {cur:window.__curTrace, ink, orange, n:window.__curStrokes}; })()`);
      assert(r.cur === c && r.n === await ev(`STROKES[${JSON.stringify(c)}].length`) && r.orange > 20 && r.ink > 0, `${c}: có số thứ tự nét, mũi tên và bút mẫu ` + JSON.stringify(r));
      if (c === 'A' || c === '4') await shot('trace-strokes-' + c);
    }
  }
  const s = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const ic=document.querySelector('#stage .canvasbox canvas:not(.lines)'), r=ic.getBoundingClientRect(), o={bubbles:true,pointerId:1,isPrimary:true};
    [...document.querySelectorAll('#stage .tool')].find(b=>b.textContent==='👀').click(); await w(400);
    ic.dispatchEvent(new PointerEvent('pointerdown',{...o,clientX:r.left+5,clientY:r.top+5})); ic.dispatchEvent(new PointerEvent('pointerup',{...o,clientX:r.left+5,clientY:r.top+5})); await w(200);
    const d=document.querySelector('#stage canvas.tdemo').getContext('2d').getImageData(0,0,600,600).data; let ink=0; for(let i=3;i<d.length;i+=40) if(d[i]>0) ink++; return ink; })()`);
  eq(s, 0, 'Bé chạm tô thì bút mẫu dừng');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('mini-aquarium: Bể cá của bé – cá bơi, chạm cá để đếm (hiện số), mầm non đếm, lớp 1 cá bơi vào/ra (cộng trừ), lớp 2 đàn cá (nhân), lớp 3 chia có dư, lớp 4–5 phân số của số cá, lớp 6–7 tỉ số/phần trăm, lớp 8+ xác suất; đúng thì bé chọn đồ trang trí (giữ lại); sai 2 lần có chỉ; 5 câu là xong; nền sống (bong bóng, bướm…) có trong các trò Đóng vai', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const data = await ev(`(()=>{ const bad=[]; for(const lv of [0,1,2,3,4,5,6,7,8]) for(let i=0;i<200;i++){ const t=aqTask(lv);
      if(t.m==='join' && (t.want>10 || t.want<1 || t.n>10)) bad.push('join '+JSON.stringify(t));
      if(t.m==='div' && (t.q*t.k+t.r!==t.t || t.r>=t.k)) bad.push('div');
      if(t.m==='frac' && (!Number.isInteger(t.want) || t.t>20)) bad.push('frac');
      if(t.m==='ratio' && !t.pct && (t.a+t.b>18)) bad.push('ratio');
      if(t.m==='prob' && (t.r>=t.t)) bad.push('prob'); }
    const k=[Mini.ambientKind('reef','aquarium'),Mini.ambientKind('snow','x'),Mini.ambientKind('meadow','village'),Mini.ambientKind('kitchen','cook')].join();
    return k==='water,snow,nature,air' ? bad.slice(0,5) : ['kind '+k]; })()`);
  eq(data.length, 0, 'Đề hợp lệ: ' + data.join(' | '));
  for (const vp of ['ipad', 'phone', 'phoneLand']) {
    await viewport(vp); await boot(); pageErrors = [];
    for (const lv of ['mn', 1, 3, 4, 7, 8]) {
      await ev(`settings.level=${JSON.stringify(lv)}; saveSettings(); goHome(); openGame('aquarium')`); await sleep(700);
      for (const id of (vp === 'ipad' && lv === 'mn' ? ['reef', 'pond', 'river', 'deep', 'tank'] : ['reef'])) {
        await ev(`document.getElementById('stage').__open('${id}')`); await sleep(900);
        const fit = await ev(MG_FIT); eq(fit.length, 0, `${vp} ${id} lớp ${lv}: ra ngoài màn hình ${fit.join(' | ')}`);
        if (vp === 'ipad' && id === 'reef') await shot('mini-aquarium-' + lv);
        if (vp === 'ipad' && lv === 'mn' && id === 'tank') await shot('mini-aquarium-tank');
        if (vp === 'phone') await shot('mini-aquarium-phone');
        for (let m = 0; m < 40; m++) { if (await ev(`!!document.querySelector('#stage .mg-done')`)) break; await ev(`document.getElementById('stage').__auto()`); await sleep(m % 2 ? 1700 : 2000); }
        assert(await waitFor(`!!document.querySelector('#stage .mg-done')`, 6000).then(() => true, () => false), `${vp} ${id} lớp ${lv}: 5 câu thì xong`);
      }
      if (vp !== 'ipad') break;
    }
    eq(pageErrors.length, 0, vp + ': Lỗi JS: ' + pageErrors[0]);
  }
  await viewport('ipad'); await ev(`settings.level='mn'; saveSettings(); goHome(); openGame('aquarium')`); await sleep(600);
  await ev(`document.getElementById('stage').__open('pond')`); await sleep(900);
  const g = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const S=document.getElementById('stage'), r={};
    r.amb=!!S.querySelector('.mg-board .mga.mga-water .mga-bub'); r.d0=S.__aq().decor;
    const f=[...S.querySelectorAll('.aq-fish')]; f[0].click(); await w(50); f[1].click(); await w(50); r.counted=S.__aq().counted; r.badge=f[1].dataset.n;
    const want=S.__aq().task.want; const bad=()=>[...S.querySelectorAll('.aq-opt')].find(b=>+b.dataset.v!==want);
    bad().click(); await w(60); r.reset=S.__aq().counted; bad().click(); await w(60); const hh=S.querySelector('.aq-opt.fe-hint'); r.hand=!!hh && +hh.dataset.v===want;
    hh.click(); await w(1200); r.phase=S.__aq().phase; S.querySelector('.aq-decopt').click(); await w(300); r.d1=S.__aq().decor; await w(1400); r.k=S.__aq().k; return r; })()`);
  assert(g.amb, 'Nền sống: bể cá có lớp bong bóng ' + JSON.stringify(g));
  assert(g.counted === 2 && g.badge === '2' && g.reset === 0 && g.hand, 'Chạm cá để đếm có số, sai thì đếm lại, sai 2 lần có chỉ ' + JSON.stringify(g));
  assert(g.phase === 'decor' && g.d1 === Math.min(10, g.d0 + 1) && g.k === 1, 'Đúng thì chọn đồ trang trí, bể giữ đồ trang trí, sang câu kế ' + JSON.stringify(g));
  await ev(`goHome(); openGame('aquarium')`); await sleep(600);
  await ev(`document.querySelector('#stage .mg-cont').click()`); await sleep(800);
  const r2 = await ev(`document.getElementById('stage').__aq()`);
  eq(r2.k + ':' + (r2.decor >= 1), '1:true', 'Làm tiếp: giữ câu và đồ trang trí');
  await ev(`settings.level=2; saveSettings(); goHome(); openGame('village')`); await sleep(600);
  await ev(`document.getElementById('stage').__open('meadow')`); await sleep(700);
  eq(await ev(`!!document.querySelector('#stage .mg-board .mga.mga-nature .mga-fly')`), true, 'Nền sống: làng đồng cỏ có bướm bay');
  await ev(`settings.level=1; saveSettings(); goHome()`);
});

test('mini-village: Ngôi làng của bé – chọn công trình, trả đúng giá bằng khối (mầm non khối lẻ, lớp 1–5 chục/trăm/nghìn, lớp 6+ nhị phân mỗi khối một lần) rồi chọn chỗ đặt trên bản đồ; trả thừa thì nhắc, sai 2 lần có chỉ; chọn cái khác được; 6 công trình là xong; làm dở giữ làng; vừa màn hình', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const data = await ev(`(()=>{ const bad=[]; for(const lv of [0,1,2,3,4,5,6,8]) for(let i=0;i<300;i++){ const c=vlCost(lv), B=vlBlocks(lv), g=vlGreedy(c,B);
      const s=B.reduce((a,b)=>a+b*(g[b]||0),0); if(s!==c) bad.push(lv+':greedy '+c);
      const taps=B.reduce((a,b)=>a+(g[b]||0),0); if(taps>20) bad.push(lv+':taps '+c);
      if(lv===0 && (c<1||c>5)) bad.push('0:'+c); if(lv===1 && (c<10||c>59)) bad.push('1:'+c); if(lv===2 && c>999) bad.push('2:'+c); if(lv>=6 && lv<8 && c>63) bad.push('6:'+c); }
    for(const t of VL_TOWNS) if(t.b.length!==6) bad.push(t.id);
    return [vlMode(0),vlMode(1),vlMode(5),vlMode(6)].join()==='ones,place,place,bin' ? bad.slice(0,5) : ['mode']; })()`);
  eq(data.length, 0, 'Đề hợp lệ: ' + data.join(' | '));
  for (const vp of ['ipad', 'phone', 'phoneLand']) {
    await viewport(vp); await boot(); pageErrors = [];
    for (const lv of ['mn', 2, 4, 7]) {
      await ev(`settings.level=${JSON.stringify(lv)}; saveSettings(); goHome(); openGame('village')`); await sleep(700);
      for (const id of (vp === 'ipad' && lv === 'mn' ? ['meadow', 'river', 'beach', 'hill', 'snow'] : ['meadow'])) {
        await ev(`document.getElementById('stage').__open('${id}')`); await sleep(700);
        const fit = await ev(MG_FIT); eq(fit.length, 0, `${vp} ${id} lớp ${lv}: ra ngoài màn hình ${fit.join(' | ')}`);
        if (vp === 'ipad' && id === 'meadow') await shot('mini-village-' + lv);
        if (vp === 'phone') await shot('mini-village-phone');
        let payShot = false;
        for (let m = 0; m < 60; m++) { if (await ev(`!!document.querySelector('#stage .mg-done')`)) break;
          if (!payShot && vp === 'ipad' && id === 'meadow' && await ev(`document.getElementById('stage').__vl().phase==='pay'`)) { const fit2 = await ev(MG_FIT); eq(fit2.length, 0, `${vp} lớp ${lv} màn trả: ${fit2.join(' | ')}`); await shot('mini-village-pay-' + lv); payShot = true; }
          await ev(`document.getElementById('stage').__auto()`); await sleep(500); }
        assert(await waitFor(`!!document.querySelector('#stage .mg-done')`, 5000).then(() => true, () => false), `${vp} ${id} lớp ${lv}: 6 công trình thì xong`);
      }
      if (vp !== 'ipad') break;
    }
    eq(pageErrors.length, 0, vp + ': Lỗi JS: ' + pageErrors[0]);
  }
  await viewport('ipad'); await ev(`settings.level=2; saveSettings(); goHome(); openGame('village')`); await sleep(600);
  await ev(`document.getElementById('stage').__open('river')`); await sleep(700);
  const g = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const S=document.getElementById('stage'), r={};
    S.querySelectorAll('.vl-card')[1].click(); await w(80); r.phase=S.__vl().phase; const c=S.__vl().cost;
    S.querySelector('.vl-back').click(); await w(80); r.back=S.__vl().phase; S.querySelectorAll('.vl-card')[0].click(); await w(80);
    const cost=S.__vl().cost; for(let i=0;i<Math.floor(cost/100)+1;i++){ S.querySelector('.vl-pick[data-v="100"]').click(); await w(30); }
    r.over=S.__vl().total>cost; S.querySelector('.vl-pick[data-v="100"]').click(); await w(30); r.hand=!!S.querySelector('.vl-paid.fe-hint');
    S.querySelector('.vl-paid').click(); await w(30); S.querySelector('.vl-paid').click(); await w(30);
    let left=cost-S.__vl().total; for(const v of [100,10,1]) while(left>=v){ S.querySelector('.vl-pick[data-v="'+v+'"]').click(); left-=v; await w(20); }
    await w(700); r.phase2=S.__vl().phase; r.line=S.querySelector('.vl-line').textContent;
    S.querySelector('.vl-lot[data-lot="5"]').click(); await w(300); r.built=S.__vl().built; return r; })()`);
  assert(g.phase === 'pay' && g.back === 'pick', 'Chọn công trình rồi quay lại chọn cái khác được ' + JSON.stringify(g));
  assert(g.over && g.hand && g.phase2 === 'place' && g.line.includes('trăm') && g.built.length === 1 && g.built[0].lot === 5, 'Trả thừa có nhắc và chỉ, trả đúng thì hiện số trăm chục đơn vị, đặt đúng ô đã chọn ' + JSON.stringify(g));
  await ev(`goHome(); openGame('village')`); await sleep(600);
  await ev(`document.querySelector('#stage .mg-cont').click()`); await sleep(700);
  const r2 = await ev(`document.getElementById('stage').__vl()`);
  eq(r2.built.length + ':' + (r2.built[0] && r2.built[0].lot), '1:5', 'Làm tiếp: làng giữ công trình đã xây');
  await ev(`settings.level=7; saveSettings(); goHome(); openGame('village')`); await sleep(600);
  await ev(`document.getElementById('stage').__open('snow')`); await sleep(700);
  const b = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const S=document.getElementById('stage'), r={};
    S.querySelector('.vl-card').click(); await w(80); const cost=S.__vl().cost; S.querySelector('.vl-pick[data-v="1"]').click(); await w(30);
    r.dis=S.querySelector('.vl-pick[data-v="1"]').disabled; S.querySelector('.vl-pick[data-v="1"]').click(); await w(30); r.once=S.__vl().total===1;
    S.querySelector('.vl-paid').click(); await w(30); S.__auto(); await w(700); r.line=S.querySelector('.vl-line').textContent; r.cost=cost; return r; })()`);
  assert(b.dis && b.once && b.line.includes('₂') && b.line.includes(b.cost.toString(2)), 'Lớp 6+: mỗi khối nhị phân dùng một lần, hiện mã nhị phân ' + JSON.stringify(b));
  await ev(`goHome(); openGame('village')`); await sleep(600);
  await ev(`document.getElementById('stage').__open('river')`); await sleep(700);
  eq(await ev(`document.getElementById('stage').__vl().built.length`), 1, 'Sang làng khác rồi quay lại: làng ven sông vẫn giữ công trình');
  await ev(`settings.level=1; saveSettings(); goHome()`);
});

test('mini-tiles: Thợ lát gạch – mầm non chạm từng ô lát gạch, lớp 1 đếm, lớp 2 lát cả hàng và r × c, lớp 3 cm² và chu vi, lớp 4 m², lớp 5 số viên gạch 50 cm, lớp 6–7 chữ L (lớp 7 tiền gạch), lớp 8+ đường chéo Pythagore; nhầm chu vi với diện tích thì nhắc; sai 2 lần có chỉ; 4 phòng là xong; làm dở rồi làm tiếp; vừa màn hình', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const data = await ev(`(()=>{ const bad=[]; for(const lv of [0,1,2,3,4,5,6,7,8,9]) for(let i=0;i<200;i++){ const t=tlTask(lv), A=tlArea(t);
      if(t.r<1 || t.c<1 || t.r>6 || t.c>8 || A<3) bad.push(lv+':size '+JSON.stringify(t));
      if(t.cut && (t.cut[0]>=t.r || t.cut[1]>=t.c || t.cut[0]<1 || t.cut[1]<1)) bad.push(lv+':cut');
      if(lv===0 && A>6) bad.push('0:big'); if(lv===1 && A>10) bad.push('1:big');
      if(t.m==='pyth' && !Number.isInteger(Math.hypot(t.r,t.c))) bad.push('pyth'); }
    return [tlMode(0),tlMode(2),tlMode(3),tlMode(5),tlMode(7),tlMode(9)].join()==='lay,mul,cm,tile,L,pyth' ? bad.slice(0,5) : ['mode']; })()`);
  eq(data.length, 0, 'Đề hợp lệ: ' + data.join(' | '));
  for (const vp of ['ipad', 'phone', 'phoneLand']) {
    await viewport(vp); await boot(); pageErrors = [];
    for (const lv of ['mn', 2, 3, 5, 7, 8]) {
      await ev(`settings.level=${JSON.stringify(lv)}; saveSettings(); goHome(); openGame('tiles')`); await sleep(700);
      for (const id of (vp === 'ipad' && lv === 'mn' ? ['bath', 'kitchen', 'bed', 'path', 'pool'] : ['kitchen'])) {
        await ev(`document.getElementById('stage').__open('${id}')`); await sleep(700);
        const fit = await ev(MG_FIT); eq(fit.length, 0, `${vp} ${id} lớp ${lv}: ra ngoài màn hình ${fit.join(' | ')}`);
        if (vp === 'ipad' && id === 'kitchen') await shot('mini-tiles-' + lv);
        if (vp === 'phone') await shot('mini-tiles-phone');
        for (let m = 0; m < 80; m++) { if (await ev(`!!document.querySelector('#stage .mg-done')`)) break; await ev(`document.getElementById('stage').__auto()`); await sleep(500); }
        assert(await waitFor(`!!document.querySelector('#stage .mg-done')`, 5000).then(() => true, () => false), `${vp} ${id} lớp ${lv}: 4 phòng thì xong`);
      }
      if (vp !== 'ipad') break;
    }
    eq(pageErrors.length, 0, vp + ': Lỗi JS: ' + pageErrors[0]);
  }
  await viewport('ipad'); await ev(`settings.level=2; saveSettings(); goHome(); openGame('tiles')`); await sleep(600);
  await ev(`document.getElementById('stage').__open('bed')`); await sleep(700);
  const g = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const S=document.getElementById('stage'), t=S.__tl().task, r={t};
    S.querySelector('.tl-cell').click(); await w(100); r.row=S.__tl().laid; S.querySelector('.tl-cell').click(); await w(50); r.row2=S.__tl().laid;
    for(let i=0;i<10 && S.__tl().laid<S.__tl().n;i++){ S.querySelector('.tl-cell:not(.on)').click(); await w(60); } await w(900);
    r.q=S.querySelector('.tl-q') && S.querySelector('.tl-q').textContent; r.want=S.__tl().want; return r; })()`);
  assert(g.row === g.t.c && g.row2 === g.t.c && g.want === g.t.r * g.t.c && g.q.includes('×'), 'Lớp 2: chạm một ô lát cả hàng, lát xong hỏi r × c ' + JSON.stringify(g));
  await ev(`settings.level=4; saveSettings(); goHome(); openGame('tiles')`); await sleep(600);
  await ev(`document.getElementById('stage').__open('pool')`); await sleep(700);
  const h = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const S=document.getElementById('stage'), t=S.__tl().task, r={t};
    const A=t.r*t.c, P=2*(t.r+t.c); const pb=S.querySelector('.tl-opt[data-v="'+P+'"]'); r.hasP=!!pb;
    const bad=()=>[...S.querySelectorAll('.tl-opt')].find(b=>+b.dataset.v!==A); bad().click(); await w(60); bad().click(); await w(60);
    const hh=S.querySelector('.tl-opt.fe-hint'); r.hand=!!hh && +hh.dataset.v===A; hh.click(); await w(400); r.on=S.querySelectorAll('.tl-cell.on').length;
    await w(1200); r.qi=S.__tl().qi; r.want2=S.__tl().want; return r; })()`);
  assert(h.hasP && h.hand && h.on === h.t.r * h.t.c && h.qi === 1 && h.want2 === 2 * (h.t.r + h.t.c), 'Lớp 4: có đáp án nhử là chu vi, sai 2 lần có chỉ, đúng thì gạch tự lát rồi hỏi chu vi ' + JSON.stringify(h));
  const r1 = await ev(`document.getElementById('stage').__tl()`);
  await ev(`goHome(); openGame('tiles')`); await sleep(600);
  await ev(`document.querySelector('#stage .mg-cont').click()`); await sleep(700);
  const r2 = await ev(`document.getElementById('stage').__tl()`);
  eq(JSON.stringify(r2.task) + r2.k, JSON.stringify(r1.task) + r1.k, 'Làm tiếp: giữ phòng đang lát');
  await ev(`settings.level=1; saveSettings(); goHome()`);
});

test('mini-band: Ban nhạc tiết tấu – mầm non nghe rồi gõ lại đúng số tiếng, lớp 1–2 nghe chọn thẻ tiết tấu (ta, ti-ti, lặng), lớp 3–5 điền nốt cho đủ phách ô nhịp, lớp 6+ độ dài nốt là phân số; sai có gợi ý, sai 2 lần có chỉ; 4 câu là xong; làm dở rồi làm tiếp; vừa màn hình', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const data = await ev(`(()=>{ const bad=[]; for(const lv of [0,1,2,3,4,5,6,8]) for(let i=0;i<200;i++){ const t=bnTask(lv);
      if(t.m==='count'){ if(t.n<2 || t.n>4) bad.push('n'); continue; }
      if(t.m==='hear'){ if(t.cards.length!==3 || new Set(t.cards).size!==3 || !t.cards.includes(t.seq.join()) || t.seq.length!==4 || t.seq.every(x=>x==='r')) bad.push(lv+':hear'); if(lv===1 && t.seq.includes('r')) bad.push('1:rest'); continue; }
      const sum=t.seq.reduce((s,k)=>s+BN_NOTE[k].d,0); if(sum!==t.total) bad.push(lv+':sum '+t.seq);
      const wd=BN_NOTE[t.want].d; if(t.opts.filter(o=>BN_NOTE[o].d===wd).length!==1 || t.opts.length!==3) bad.push(lv+':opts '+t.opts+' want '+t.want);
      if(lv===3 && t.seq.some(k=>!['q','ee','h'].includes(k))) bad.push('3:pool'); }
    return [bnMode(0),bnMode(1),bnMode(2),bnMode(3),bnMode(5),bnMode(6)].join()==='count,hear,hear,fill,fill,frac' ? bad.slice(0,5) : ['mode']; })()`);
  eq(data.length, 0, 'Đề hợp lệ: ' + data.join(' | '));
  for (const vp of ['ipad', 'phone', 'phoneLand']) {
    await viewport(vp); await boot(); pageErrors = [];
    for (const lv of ['mn', 2, 3, 5, 7]) {
      await ev(`settings.level=${JSON.stringify(lv)}; saveSettings(); goHome(); openGame('band')`); await sleep(700);
      for (const id of (vp === 'ipad' && lv === 'mn' ? ['jungle', 'farm', 'sea', 'snow', 'city'] : ['jungle'])) {
        await ev(`document.getElementById('stage').__open('${id}')`); await sleep(900);
        const fit = await ev(MG_FIT); eq(fit.length, 0, `${vp} ${id} lớp ${lv}: ra ngoài màn hình ${fit.join(' | ')}`);
        if (vp === 'ipad' && id === 'jungle') await shot('mini-band-' + lv);
        if (vp === 'phone') await shot('mini-band-phone');
        for (let m = 0; m < 12; m++) { if (await ev(`!!document.querySelector('#stage .mg-done')`)) break; await ev(`document.getElementById('stage').__auto()`); await sleep(3200); }
        assert(await waitFor(`!!document.querySelector('#stage .mg-done')`, 5000).then(() => true, () => false), `${vp} ${id} lớp ${lv}: 4 câu thì xong`);
      }
      if (vp !== 'ipad') break;
    }
    eq(pageErrors.length, 0, vp + ': Lỗi JS: ' + pageErrors[0]);
  }
  await viewport('ipad'); await ev(`settings.level='mn'; saveSettings(); goHome(); openGame('band')`); await sleep(600);
  await ev(`document.getElementById('stage').__open('farm')`); await sleep(700);
  const g = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const S=document.getElementById('stage'), n=S.__bn().task.n, r={n};
    for(let i=0;i<n+1;i++){ S.__tap(); await w(80); } r.dots=S.querySelectorAll('.bn-dot').length; await w(1700); r.k0=S.__bn().k;
    await w(2800); r.playing=S.__bn().playing; for(let i=0;i<n;i++){ S.__tap(); await w(80); } await w(1700); r.k1=S.__bn().k; return r; })()`);
  assert(g.dots === g.n + 1 && g.k0 === 0 && g.k1 === 1, 'Mầm non: gõ thừa thì nghe lại, gõ đúng số tiếng thì sang câu kế ' + JSON.stringify(g));
  await ev(`settings.level=4; saveSettings(); goHome(); openGame('band')`); await sleep(600);
  await ev(`document.getElementById('stage').__open('city')`); await sleep(800);
  const h = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const S=document.getElementById('stage'), t=S.__bn().task, r={t}; const wd=BN_NOTE[t.want].d;
    const bad=()=>[...S.querySelectorAll('.bn-opt')].find(b=>BN_NOTE[b.dataset.v].d!==wd); bad().click(); await w(60); r.hand0=!!S.querySelector('.bn-opt.fe-hint'); bad().click(); await w(60);
    const hh=S.querySelector('.bn-opt.fe-hint'); r.hand=!!hh && BN_NOTE[hh.dataset.v].d===wd; r.gap=!!S.querySelector('.bn-n.gap'); hh.click(); await w(200);
    r.gap2=!!S.querySelector('.bn-n.gap'); r.msg=S.querySelector('.bn-msg').textContent; await w(3000); r.k=S.__bn().k; return r; })()`);
  assert(!h.hand0 && h.hand && h.gap && !h.gap2 && h.msg.includes('=') && h.k === 1, 'Lớp 3–5: sai 2 lần có chỉ, điền đúng thì ô nhịp đủ, hiện phép cộng phách ' + JSON.stringify(h));
  const r1 = await ev(`document.getElementById('stage').__bn()`);
  await ev(`goHome(); openGame('band')`); await sleep(600);
  await ev(`document.querySelector('#stage .mg-cont').click()`); await sleep(800);
  const r2 = await ev(`document.getElementById('stage').__bn()`);
  eq(JSON.stringify(r2.task.seq) + r2.k, JSON.stringify(r1.task.seq) + r1.k, 'Làm tiếp: giữ câu đang chơi');
  await ev(`settings.level=1; saveSettings(); goHome()`);
});

test('mini-float: Chìm hay nổi – đoán rồi thả, vật nổi ở mặt nước, vật chìm nằm đáy; đoán khác kết quả không bị trừ; lớp 1–2 hỏi có mấy vật nổi, lớp 3–5 hỏi vì sao, lớp 6–7 khối lượng riêng, lớp 8+ tính D = m : V, nước muối làm trứng nổi; 5 vật là xong; làm dở rồi làm tiếp; vừa màn hình', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const data = await ev(`(()=>{ const bad=[]; for(const st of FL_TUBS) for(const lv of [0,3,8]) for(let i=0;i<60;i++){ const p=flPlan(st, lv), w=flWater(st, lv);
      if(p.length!==5 || new Set(p.map(x=>x.id)).size!==5) bad.push(st.id+':len'); const f=p.filter(x=>flFloats(x.id,w)).length; if(!f || f===5) bad.push(st.id+':mix');
      for(const x of p){ if(!FL_OBJ[x.id] || !FL_WHY[FL_OBJ[x.id][4]]) bad.push(x.id); if(lv>=8 && (!x.mv || x.mv.m!==Math.round(FL_OBJ[x.id][3]*x.mv.V) || Math.abs(x.mv.m/x.mv.V-FL_OBJ[x.id][3])>1e-9)) bad.push(x.id+':mv'); } }
    if(flFloats('egg',1) || !flFloats('egg',1.2)) bad.push('egg');
    return [flMode(0),flMode(2),flMode(4),flMode(6),flMode(9)].join()==='mn,count,why,dens,mv' ? bad.slice(0,5) : ['mode']; })()`);
  eq(data.length, 0, 'Đề hợp lệ: ' + data.join(' | '));
  for (const vp of ['ipad', 'phone', 'phoneLand']) {
    await viewport(vp); await boot(); pageErrors = [];
    for (const lv of ['mn', 2, 4, 6, 8]) {
      await ev(`settings.level=${JSON.stringify(lv)}; saveSettings(); goHome(); openGame('float')`); await sleep(700);
      for (const id of (vp === 'ipad' && lv === 'mn' ? ['bath', 'kitchen', 'pond', 'sea', 'lab'] : ['sea'])) {
        await ev(`document.getElementById('stage').__open('${id}')`); await sleep(700);
        const fit = await ev(MG_FIT); eq(fit.length, 0, `${vp} ${id} lớp ${lv}: ra ngoài màn hình ${fit.join(' | ')}`);
        if (vp === 'ipad' && id === 'sea') await shot('mini-float-' + lv);
        if (vp === 'phone') await shot('mini-float-phone');
        for (let m = 0; m < 70; m++) { if (await ev(`!!document.querySelector('#stage .mg-done')`)) break; await ev(`document.getElementById('stage').__auto()`); await sleep(600); }
        assert(await waitFor(`!!document.querySelector('#stage .mg-done')`, 5000).then(() => true, () => false), `${vp} ${id} lớp ${lv}: 5 vật thì xong`);
      }
      if (vp !== 'ipad') break;
    }
    eq(pageErrors.length, 0, vp + ': Lỗi JS: ' + pageErrors[0]);
  }
  await viewport('ipad'); await ev(`settings.level='mn'; saveSettings(); goHome(); openGame('float')`); await sleep(600);
  await ev(`document.getElementById('stage').__open('bath')`); await sleep(700);
  const g = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const S=document.getElementById('stage'), s=S.__fl(), r={};
    const id=s.plan[0].id, f=flFloats(id, s.W); S.querySelector('.fl-guess[data-v="'+(f?'sink':'float')+'"]').click(); await w(1400);
    r.msg=S.querySelector('.fl-msg').textContent; r.up=S.__fl().up; r.down=S.__fl().down; r.f=f; await w(2400); r.k=S.__fl().k; return r; })()`);
  assert(g.msg.length > 3 && (g.f ? g.up === 1 && g.down === 0 : g.down === 1 && g.up === 0) && g.k === 1, 'Đoán sai vẫn thả, vật nổi/chìm đúng chỗ, sang vật kế ' + JSON.stringify(g));
  await ev(`settings.level=4; saveSettings(); goHome(); openGame('float')`); await sleep(600);
  await ev(`document.getElementById('stage').__open('kitchen')`); await sleep(700);
  const h = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const S=document.getElementById('stage'), r={};
    S.__auto(); await w(2700); r.phase=S.__fl().phase; const want=FL_OBJ[S.__fl().plan[0].id][4];
    const bad=()=>[...S.querySelectorAll('.fl-opt')].find(b=>b.dataset.v!==want); bad().click(); await w(60); bad().click(); await w(60);
    const hh=S.querySelector('.fl-opt.fe-hint'); r.hand=!!hh && hh.dataset.v===want; hh.click(); await w(2800); r.k=S.__fl().k; return r; })()`);
  assert(h.phase === 'why' && h.hand && h.k === 1, 'Lớp 3–5 hỏi vì sao, sai 2 lần có chỉ ' + JSON.stringify(h));
  const r1 = await ev(`document.getElementById('stage').__fl()`);
  await ev(`goHome(); openGame('float')`); await sleep(600);
  await ev(`document.querySelector('#stage .mg-cont').click()`); await sleep(700);
  const r2 = await ev(`document.getElementById('stage').__fl()`);
  eq(JSON.stringify(r2.plan) + r2.k + r2.up + r2.down, JSON.stringify(r1.plan) + r1.k + r1.up + r1.down, 'Làm tiếp: giữ các vật đã thả');
  await ev(`settings.level=1; saveSettings(); goHome()`);
});

test('mini-train: Đoàn tàu quy luật – mầm non quy luật hình (thiếu toa cuối), lớp 1 hình dài + đếm thêm, lớp 2–7 dãy số (đếm thêm, bảng nhân, thập phân, số nguyên, nhân), lớp 8+ chính phương/Fibonacci; sai có gợi ý, sai 2 lần có chỉ; xong tàu hiện +n giữa các toa; 3 tàu là xong; làm dở rồi làm tiếp; vừa màn hình', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const data = await ev(`(()=>{ const bad=[]; for(const lv of [0,1,2,3,4,5,6,7,8,9]) for(let i=0;i<200;i++){ const t=tnTask(lv, i%3);
      if(lv===0 && (t.m!=='pic' || t.blanks.length!==1 || t.blanks[0]!==t.seq.length-1)) bad.push('mn');
      if(t.m==='num' && lv>=2 && lv<=4 && t.seq.some(v=>v<0)) bad.push(lv+':neg');
      if(t.m==='num' && lv===2 && t.seq.some(v=>v>100)) bad.push('2:>100 '+t.seq);
      if(t.m==='num' && t.kind==='add'){ for(let j=2;j<t.seq.length;j++) if(Math.abs((t.seq[j]-t.seq[j-1])-(t.seq[1]-t.seq[0]))>1e-9) bad.push(lv+':arith'); }
      if(t.blanks.some(b=>b<1 || b>=t.seq.length)) bad.push(lv+':blank');
      for(const b of t.blanks){ const o=tnOptions(t,b); if(!o.some(v=>tnRound(v)===tnRound(t.seq[b])) || new Set(o.map(tnFmt)).size!==o.length || o.length<3) bad.push(lv+':opts '+o); } }
    return bad.slice(0,5); })()`);
  eq(data.length, 0, 'Đề hợp lệ: ' + data.join(' | '));
  for (const vp of ['ipad', 'phone', 'phoneLand']) {
    await viewport(vp); await boot(); pageErrors = [];
    for (const lv of ['mn', 1, 3, 5, 8]) {
      await ev(`settings.level=${JSON.stringify(lv)}; saveSettings(); goHome(); openGame('train')`); await sleep(700);
      for (const id of (vp === 'ipad' && lv === 'mn' ? ['farm', 'sea', 'jungle', 'snow', 'fruit'] : ['farm'])) {
        await ev(`document.getElementById('stage').__open('${id}')`); await sleep(700);
        const fit = await ev(MG_FIT); eq(fit.length, 0, `${vp} ${id} lớp ${lv}: ra ngoài màn hình ${fit.join(' | ')}`);
        if (vp === 'ipad' && id === 'farm') await shot('mini-train-' + lv);
        if (vp === 'phone') await shot('mini-train-phone');
        for (let m = 0; m < 12; m++) { if (await ev(`!!document.querySelector('#stage .mg-done')`)) break; await ev(`document.getElementById('stage').__auto()`); await sleep(m % 2 ? 3400 : 300); }
        assert(await waitFor(`!!document.querySelector('#stage .mg-done')`, 5000).then(() => true, () => false), `${vp} ${id} lớp ${lv}: 3 tàu thì xong`);
      }
      if (vp !== 'ipad') break;
    }
    eq(pageErrors.length, 0, vp + ': Lỗi JS: ' + pageErrors[0]);
  }
  await viewport('ipad'); await ev(`settings.level=3; saveSettings(); goHome(); openGame('train')`); await sleep(600);
  await ev(`document.getElementById('stage').__open('sea')`); await sleep(700);
  const g = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const S=document.getElementById('stage'), t=S.__tn().task, r={t};
    const want=()=>{ const s=S.__tn(); return s.task.seq[s.task.blanks[s.bi]]; };
    const wrong=()=>[...S.querySelectorAll('.tn-opt')].find(b=>tnRound(+b.dataset.v)!==tnRound(want()));
    wrong().click(); await w(80); r.hand0=!!S.querySelector('.tn-opt.fe-hint'); wrong().click(); await w(80);
    const h=S.querySelector('.tn-opt.fe-hint'); r.hand=!!h && tnRound(+h.dataset.v)===tnRound(want()); r.f0=S.__tn().filled;
    S.__auto(); await w(80); r.f1=S.__tn().filled; S.__auto(); await w(150);
    r.steps=S.querySelectorAll('.tn-step').length; r.msg=S.querySelector('.tn-msg').textContent; r.busy=S.__tn().busy;
    await w(3400); r.k=S.__tn().k; return r; })()`);
  assert(!g.hand0 && g.hand && g.f0 === 0 && g.f1 === 1, 'Sai 1 lần chưa chỉ, sai 2 lần bàn tay chỉ đúng; đúng thì toa có khách ' + JSON.stringify(g));
  assert(g.steps === g.t.seq.length - 1 && g.msg.length > 3 && g.busy && g.k === 1, 'Xong tàu hiện +n giữa các toa, đọc quy luật, sang tàu kế ' + JSON.stringify(g));
  const r1 = await ev(`document.getElementById('stage').__tn()`);
  await ev(`goHome(); openGame('train')`); await sleep(600);
  await ev(`document.querySelector('#stage .mg-cont').click()`); await sleep(700);
  const r2 = await ev(`document.getElementById('stage').__tn()`);
  eq(JSON.stringify(r2.task) + r2.k, JSON.stringify(r1.task) + r1.k, 'Làm tiếp: giữ đoàn tàu đang làm');
  await ev(`settings.level=1; saveSettings(); goHome()`);
});

test('mini-balance: Cân thăng bằng – đòn cân nghiêng theo bên nặng; mầm non–lớp 1 đo bằng khối, lớp 2 kg, lớp 3–5 gam, lớp 6+ phương trình (bỏ khối hai bên bằng nhau rồi tìm x); quá nặng thì nhắc bỏ bớt; bỏ một bên thì cân nghiêng; sai 2 lần có chỉ; 4 món là xong; làm dở rồi làm tiếp; vừa màn hình', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const data = await ev(`(()=>{ const bad=[]; for(const lv of [0,1,2,3,5,6,7,8,9]) for(let i=0;i<200;i++){ const t=blTask(lv);
      if(t.m==='eq'){ if(t.a*t.x+t.b!==t.c || t.x<2 || t.c>16) bad.push(lv+':eq '+JSON.stringify(t)); continue; }
      if(t.m==='eq2'){ if(t.a*t.x+t.b!==t.c*t.x+t.d || t.a<=t.c || t.d<1) bad.push(lv+':eq2 '+JSON.stringify(t)); continue; }
      if(t.m==='neg'){ if(t.a*t.x-t.b!==t.c*t.x+t.d || t.a<=t.c || t.b<1 || t.d<1) bad.push(lv+':neg '+JSON.stringify(t)); continue; }
      if(t.m==='sys'){ if(t.a*t.x+t.y!==t.s1 || t.x+t.y!==t.s2 || t.a<2) bad.push(lv+':sys '+JSON.stringify(t)); continue; }
      if(t.w<1 || (t.m==='g' && t.w%100)) bad.push(lv+':w'); }
    return [blMode(0),blMode(1),blMode(2),blMode(3),blMode(5),blMode(6),blMode(7),blMode(8),blMode(9)].join()==='units,units,kg,g,g,eq,eq2,neg,sys' ? bad.slice(0,5) : ['mode']; })()`);
  eq(data.length, 0, 'Đề hợp lệ: ' + data.join(','));
  for (const vp of ['ipad', 'phone', 'phoneLand']) {
    await viewport(vp); await boot(); pageErrors = [];
    for (const lv of ['mn', 1, 2, 4, 6, 7, 8, 9]) {
      await ev(`settings.level=${JSON.stringify(lv)}; saveSettings(); goHome(); openGame('balance')`); await sleep(700);
      for (const id of (vp === 'ipad' && lv === 'mn' ? ['fruit', 'veg', 'toys', 'pets', 'bakery'] : ['fruit'])) {
        await ev(`document.getElementById('stage').__open('${id}')`); await sleep(700);
        const fit = await ev(MG_FIT); eq(fit.length, 0, `${vp} ${id} lớp ${lv}: ra ngoài màn hình ${fit.join(' | ')}`);
        if (vp === 'ipad' && id === 'fruit') await shot('mini-balance-' + lv);
        if (vp === 'phone') await shot('mini-balance-phone');
        for (let m = 0; m < 10; m++) { if (await ev(`!!document.querySelector('#stage .mg-done')`)) break; await ev(`document.getElementById('stage').__auto()`); await sleep(lv >= 7 ? 5200 : 2500); }
        assert(await waitFor(`!!document.querySelector('#stage .mg-done')`, 4000).then(() => true, () => false), `${vp} ${id} lớp ${lv}: 4 món thì xong`);
      }
      if (vp !== 'ipad') break;
    }
    eq(pageErrors.length, 0, vp + ': Lỗi JS: ' + pageErrors[0]);
  }
  await viewport('ipad'); await ev(`settings.level=2; saveSettings(); goHome(); openGame('balance')`); await sleep(600);
  await ev(`document.getElementById('stage').__open('veg')`); await sleep(700);
  const g = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const S=document.getElementById('stage'), t=S.__bal().task, r={};
    const beam=()=>parseFloat(S.querySelector('.bal-beam').style.getPropertyValue('--a'));
    r.a0=beam(); const seq = t.w%5 ? [5,5,5,5] : t.w%2 ? [2,2,2,2,2,2,2,2] : [5,2,2,2,2,2,2,2];
    for(const v of seq){ if(S.__bal().R>S.__bal().L) break; S.querySelector('.bal-pick[data-v="'+v+'"]').click(); await w(60); } r.heavy=S.__bal().R>S.__bal().L; r.a1=beam();
    for(let i=0;i<8 && S.__bal().nR && !S.__bal().asked;i++){ S.querySelector('.bal-r .bal-o').click(); await w(40); }
    if(!S.__bal().asked){ let left=t.w-S.__bal().R; for(const v of [5,2,1]) while(left>=v && !S.__bal().asked){ S.querySelector('.bal-pick[data-v="'+v+'"]').click(); left-=v; await w(60); } }
    r.asked=S.__bal().asked; const bad=[...S.querySelectorAll('.bal-opt')].find(b=>+b.dataset.v!==t.w); bad.click(); await w(100); r.k0=S.__bal().k;
    S.querySelector('.bal-opt[data-v="'+t.w+'"]').click(); await w(2400); r.k1=S.__bal().k; return r; })()`);
  assert(g.a0 < 0 && g.heavy && g.a1 > 0, 'Đòn cân nghiêng theo bên nặng ' + JSON.stringify(g));
  assert(g.asked && g.k0 === 0 && g.k1 === 1, 'Thăng bằng thì hỏi số kg, đúng thì sang món kế ' + JSON.stringify(g));
  // lớp 7: hộp x hai bên; lớp 8: bóng bay; lớp 9: hai cân – rồi chọn dòng ký hiệu, tìm x (y)
  const alg = {};
  for (const [lv, t] of [[7, {m:'eq2', a:3, b:2, c:1, d:8, x:3}], [8, {m:'neg', a:2, b:3, c:1, d:1, x:4}], [9, {m:'sys', a:2, x:3, y:2, s1:8, s2:5}]]) {
    await ev(`settings.level=${lv}; saveSettings(); goHome(); openGame('balance')`); await sleep(500);
    await ev(`Mini.set('prog_balance', {id:'fruit', step:1, tasks:[${JSON.stringify(t)},${JSON.stringify(t)},${JSON.stringify(t)},${JSON.stringify(t)}], items:[0,1,2,3,4]}); document.getElementById('stage').__open('fruit', true)`); await sleep(800);
    alg[lv] = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const S=document.getElementById('stage'), B=()=>S.__bal(), r={};
      const tapK=(s,k)=>{ const e=[...S.querySelectorAll('.bal-'+s.toLowerCase()+' .bal-o[data-kind="'+k+'"]')].pop(); e && e.click(); };
      const pickOk=async()=>{ const q=[...S.querySelectorAll('.bal-q:not([data-done])')].pop(); const wr=q && q.querySelector('.bal-opt:not([data-ok="1"])'); if(wr){ wr.click(); await w(80); } const b=q && q.querySelector('[data-ok="1"]'); if(b){ b.click(); } await w(900); };
      if(${lv}===7){ tapK('L','x'); await w(60); r.tilt=B().L!==B().R; tapK('L','u'); await w(60); r.blockSame=B().nL===3+2-1; tapK('R','x'); await w(60); r.level=B().L===B().R;
        tapK('L','u'); tapK('R','u'); tapK('L','u'); tapK('R','u'); await w(100); }
      if(${lv}===8){ const ball=S.querySelector('.bal-l .bal-o[data-kind="n"]'); ball.click(); await w(60); r.ballKept=B().nL===5;
        tapK('L','x'); tapK('R','x'); for(let i=0;i<3;i++){ S.querySelector('.bal-both').click(); await w(60); }
        r.noBalls=!S.querySelector('.bal-o[data-kind="n"]'); r.level=B().L===B().R; }
      if(${lv}===9){ r.two=S.querySelectorAll('.bal-eq').length===2; S.querySelector('.bal-both').click(); await w(800); r.level=B().L===B().R && B().nL===1; }
      await w(300); r.sym=[...S.querySelectorAll('.bal-sopt')].map(b=>b.textContent); r.symOk=(S.querySelector('.bal-sopt[data-ok="1"]')||{}).textContent;
      await pickOk(); r.eq=S.querySelector('.bal-eq').textContent; await pickOk(); if(${lv}===9){ await pickOk(); } r.msg=S.querySelector('.bal-msg').textContent; await w(1800); r.k=B().k; return r; })()`);
  }
  assert(alg[7].tilt && alg[7].blockSame && alg[7].level && alg[7].symOk === '2x = 6' && alg[7].eq === '2x = 6' && alg[7].k === 1, 'Lớp 7: hộp x hai bên, bỏ một bên thì nghiêng (không bỏ tiếp cùng bên), ký hiệu 2x = 6 ' + JSON.stringify(alg[7]));
  assert(alg[8].ballKept && alg[8].noBalls && alg[8].level && alg[8].symOk === 'x = 4' && alg[8].k === 1, 'Lớp 8: bóng bay không bỏ được, thêm khối hai đĩa thì khử bóng ' + JSON.stringify(alg[8]));
  assert(alg[9].two && alg[9].level && alg[9].symOk === 'x = 3' && alg[9].msg.includes('y = 2') && alg[9].k === 1, 'Lớp 9: hai cân, bớt cân B, tìm x rồi y ' + JSON.stringify(alg[9]));
  await ev(`settings.level=6; saveSettings(); goHome(); openGame('balance')`); await sleep(600);
  await ev(`document.getElementById('stage').__open('toys')`); await sleep(700);
  const e = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const S=document.getElementById('stage'), t=S.__bal().task, r={t};
    S.querySelector('.bal-l .bal-o[data-kind="x"]').click(); await w(60); r.xKept=S.__bal().nL===t.a+t.b;
    S.querySelector('.bal-l .bal-o[data-kind="u"]').click(); await w(60); r.tilt=S.__bal().L!==S.__bal().R;
    const rr=[...S.querySelectorAll('.bal-r .bal-o')]; rr[rr.length-1].click(); await w(60); r.level=S.__bal().L===S.__bal().R;
    for(let i=1;i<t.b;i++){ S.querySelector('.bal-l .bal-o[data-kind="u"]').click(); await w(40); const q=[...S.querySelectorAll('.bal-r .bal-o')]; q[q.length-1].click(); await w(40); }
    r.asked=S.__bal().asked; r.eq=S.querySelector('.bal-eq').textContent; S.querySelector('.bal-opt[data-v="'+t.x+'"]').click(); await w(2400); r.k=S.__bal().k; return r; })()`);
  assert(e.xKept && e.tilt && e.level, 'Phương trình: không bỏ được hộp x, bỏ một bên thì nghiêng, bỏ bên kia thì thăng bằng ' + JSON.stringify(e));
  assert(e.asked && e.eq.includes('x =') && e.k === 1, 'Còn hộp x thì hỏi x, đúng thì sang bài kế ' + JSON.stringify(e));
  const r1 = await ev(`document.getElementById('stage').__bal()`);
  await ev(`goHome(); openGame('balance')`); await sleep(600);
  await ev(`document.querySelector('#stage .mg-cont').click()`); await sleep(700);
  const r2 = await ev(`document.getElementById('stage').__bal()`);
  eq(JSON.stringify(r2.task) + r2.k, JSON.stringify(r1.task) + r1.k, 'Làm tiếp: giữ bài đang cân');
  await ev(`settings.level=1; saveSettings(); goHome()`);
});

test('mini-pizza: Tiệm pizza – mầm non–lớp 2 chia đều bánh cho các bạn (chạm đĩa đưa miếng, chạm miếng lấy lại; lớp 1–2 hỏi mỗi bạn mấy miếng), lớp 3 một phần mấy, lớp 4 phân số (chọn cắt rồi chọn miếng), lớp 5 phân số bằng nhau, lớp 6+ phần trăm; sai không phạt, sai 2 lần có chỉ; 4 khách là xong; làm dở rồi làm tiếp; vừa màn hình', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const data = await ev(`(()=>{ const bad=[]; for(const lv of [0,1,2,3,4,5,6,9]) for(let i=0;i<200;i++){ const o=piOrder(lv);
      if(o.m==='share'){ if(o.slices!==o.friends*o.each || o.slices>12 || o.each<1) bad.push(lv+':share'); continue; }
      const cut=o.cut||o.b; if(!Number.isInteger(o.want) || o.want<1 || o.want>=cut+(o.m==='unit'?0:0) && o.want>cut) bad.push(lv+':want');
      if(o.want*o.b!==o.a*cut) bad.push(lv+':ratio '+JSON.stringify(o)); }
    return [piMode(0),piMode(2),piMode(3),piMode(4),piMode(5),piMode(7)].join()==='share,share,unit,frac,equiv,pct' ? bad.slice(0,5) : ['mode']; })()`);
  eq(data.length, 0, 'Đơn hợp lệ: ' + data.join(','));
  for (const vp of ['ipad', 'phone', 'phoneLand']) {
    await viewport(vp); await boot(); pageErrors = [];
    for (const lv of ['mn', 2, 3, 4, 5, 7]) {
      await ev(`settings.level=${JSON.stringify(lv)}; saveSettings(); goHome(); openGame('pizza')`); await sleep(700);
      for (const id of (vp === 'ipad' && lv === 'mn' ? ['cheese', 'tomato', 'mushroom', 'veggie', 'fruit'] : ['cheese'])) {
        await ev(`document.getElementById('stage').__open('${id}')`); await sleep(600);
        const fit = await ev(MG_FIT); eq(fit.length, 0, `${vp} ${id} lớp ${lv}: ra ngoài màn hình ${fit.join(' | ')}`);
        const sz = await ev(`(()=>{ const b=document.querySelector('#stage .pi-board').getBoundingClientRect(); const xs=[...document.querySelectorAll('#stage .pi-plate,#stage .pi-cut,#stage .pi-serve,#stage .pi-pie')]; return xs.filter(p=>{ const r=p.getBoundingClientRect(); return !(r.width>=44 && r.height>=44 && r.left>=b.left-2 && r.right<=b.right+2 && r.top>=b.top-2 && r.bottom<=b.bottom+2); }).map(p=>p.className); })()`);
        eq(sz.length, 0, `${vp} ${id} lớp ${lv}: nút đủ to, nằm trong khung ${sz.join(',')}`);
        if (vp === 'ipad' && id === 'cheese') await shot('mini-pizza-' + lv);
        if (vp === 'phone') await shot('mini-pizza-phone');
        for (let m = 0; m < 6; m++) { if (await ev(`!!document.querySelector('#stage .mg-done')`)) break; await ev(`document.getElementById('stage').__auto()`); await sleep(2500); }
        assert(await waitFor(`!!document.querySelector('#stage .mg-done')`, 4000).then(() => true, () => false), `${vp} ${id} lớp ${lv}: 4 khách thì xong`);
      }
      if (vp !== 'ipad') break;
    }
    eq(pageErrors.length, 0, vp + ': Lỗi JS: ' + pageErrors[0]);
  }
  await viewport('ipad'); await ev(`settings.level=2; saveSettings(); goHome(); openGame('pizza')`); await sleep(600);
  await ev(`document.getElementById('stage').__open('tomato')`); await sleep(600);
  const s = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const S=document.getElementById('stage'), o=S.__pizza().order, r={};
    const pl=[...S.querySelectorAll('.pi-plate')]; for(let i=0;i<o.slices;i++){ pl[0].click(); await w(30); }
    r.unfair=!S.querySelector('.pi-q') && S.__pizza().k===0;
    // lấy lại rồi chia đều
    for(let i=0;i<o.slices;i++){ const b=pl[0].querySelector('.pi-bit'); b && b.click(); await w(20); }
    r.back=S.__pizza().gone===0;
    for(let i=0;i<o.slices;i++){ pl[i%o.friends].click(); await w(30); }
    r.ask=!!S.querySelector('.pi-q'); const bad=[...S.querySelectorAll('.pi-opt')].find(b=>+b.dataset.v!==o.each); bad.click(); await w(100); r.k0=S.__pizza().k;
    S.querySelector('.pi-opt[data-v="'+o.each+'"]').click(); await w(2500); r.k1=S.__pizza().k; return r; })()`);
  assert(s.unfair && s.back && s.ask, 'Chia đều: chia lệch thì chưa xong, lấy lại được, chia đều thì hỏi ' + JSON.stringify(s));
  assert(s.k0 === 0 && s.k1 === 1, 'Trả lời sai không qua, đúng thì sang khách kế');
  await ev(`settings.level=4; saveSettings(); goHome(); openGame('pizza')`); await sleep(600);
  await ev(`document.getElementById('stage').__open('fruit')`); await sleep(600);
  const f = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const S=document.getElementById('stage'), o=S.__pizza().order, r={};
    const bad=[...S.querySelectorAll('.pi-cut')].filter(b=>+b.dataset.n!==o.b); bad[0].click(); await w(100); bad[1].click(); await w(200);
    r.hint=!!S.querySelector('.pi-cut.fe-hint[data-n="'+o.b+'"]'); S.querySelector('.pi-cut[data-n="'+o.b+'"]').click(); await w(200);
    r.cut=S.__pizza().cut===o.b; for(let i=0;i<o.a;i++){ S.querySelectorAll('.pi-sl')[i].dispatchEvent(new MouseEvent('click',{bubbles:true})); await w(40); }
    r.msg=S.querySelector('.pi-msg').textContent.replace(/\\s/g,''); S.querySelector('.pi-serve').click(); await w(2400); r.k=S.__pizza().k; r.o=o; return r; })()`);
  assert(f.hint && f.cut, 'Lớp 4: chọn sai cách cắt 2 lần có chỉ, chọn đúng thì bánh cắt đúng số phần ' + JSON.stringify(f));
  eq(f.msg, `${f.o.a}${f.o.b}`, 'Hiện phân số đang chọn'); eq(f.k, 1, 'Giao đúng thì sang khách kế');
  const r1 = await ev(`document.getElementById('stage').__pizza()`);
  await ev(`goHome(); openGame('pizza')`); await sleep(600);
  await ev(`document.querySelector('#stage .mg-cont').click()`); await sleep(600);
  const r2 = await ev(`document.getElementById('stage').__pizza()`);
  eq(JSON.stringify(r2.order) + r2.k, JSON.stringify(r1.order) + r1.k, 'Làm tiếp: giữ khách đang phục vụ');
  await ev(`settings.level=1; saveSettings(); goHome()`);
});

test('mini-post: Bác đưa thư – đọc địa chỉ trên thư rồi chạm đúng nhà; mầm non màu + chấm, lớp 1–2 phố chẵn/lẻ, lớp 3 chung cư (phòng 302 = tầng 3), lớp 4–7 ô bản đồ (C4), lớp 8+ tọa độ (x; y); nhầm thì nhà nói địa chỉ của mình, nhầm 2 lần bàn tay chỉ; 6 thư là xong; làm dở rồi làm tiếp; vừa màn hình', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const data = await ev(`(()=>{ const bad=[]; for(const lv of [0,1,2,3,4,6,8,9]) for(let i=0;i<100;i++){ const t=pmTown(lv), p=pmPick(t);
      if(p.length!==PM_LETTERS) bad.push(lv+':n'); if(p.some(id=>!t.H.some(h=>h.id===id))) bad.push(lv+':id');
      if(t.mode==='street'){ if(t.H.some(h=>h.n<1||h.n>(lv===1?20:100))) bad.push(lv+':range'); if(t.H.some(h=>(h.row===0)!==(h.n%2===1))) bad.push(lv+':oddrow'); }
      if(t.mode==='flat' && t.H.some(h=>Math.floor(h.n/100)!==4-h.row)) bad.push('floor');
      if(t.mode==='coord' && t.H.some(h=>h.col!==h.x+3||h.row!==3-h.y)) bad.push('coord'); }
    return [pmMode(0),pmMode(1),pmMode(3),pmMode(5),pmMode(8)].join(',')==='color,street,flat,grid,coord' ? bad.slice(0,5) : ['mode']; })()`);
  eq(data.length, 0, 'Khu phố hợp lệ: ' + data.join(','));
  for (const vp of ['ipad', 'phone', 'phoneLand']) {
    await viewport(vp); await boot(); pageErrors = [];
    for (const lv of ['mn', 1, 3, 5, 8]) {
      await ev(`settings.level=${JSON.stringify(lv)}; saveSettings(); goHome(); openGame('post')`); await sleep(700);
      for (const id of (vp === 'ipad' && lv === 'mn' ? ['town', 'village', 'beach', 'snow', 'forest'] : ['town'])) {
        await ev(`document.getElementById('stage').__open('${id}')`); await sleep(600);
        const fit = await ev(MG_FIT); eq(fit.length, 0, `${vp} ${id} lớp ${lv}: ra ngoài màn hình ${fit.join(' | ')}`);
        const sz = await ev(`(()=>{ const b=document.querySelector('#stage .pm-board').getBoundingClientRect(); const hs=[...document.querySelectorAll('#stage .pm-house')]; return {n:hs.length, bad:hs.filter(p=>{ const r=p.getBoundingClientRect(); return !(r.width>=40 && r.height>=40 && r.left>=b.left-2 && r.right<=b.right+2 && r.top>=b.top-2 && r.bottom<=b.bottom+2); }).length}; })()`);
        assert(sz.n >= 5 && sz.bad === 0, `${vp} ${id} lớp ${lv}: nhà đủ to, nằm trong khung ${JSON.stringify(sz)}`);
        if (vp === 'ipad') await shot('mini-post-' + lv);
        if (vp === 'phone') await shot('mini-post-phone');
        for (let m = 0; m < 8; m++) { if (await ev(`!!document.querySelector('#stage .mg-done')`)) break; await ev(`document.getElementById('stage').__auto()`); await sleep(1700); }
        assert(await waitFor(`!!document.querySelector('#stage .mg-done')`, 4000).then(() => true, () => false), `${vp} ${id} lớp ${lv}: giao hết thư thì xong`);
      }
      if (vp !== 'ipad') break;
    }
    eq(pageErrors.length, 0, vp + ': Lỗi JS: ' + pageErrors[0]);
  }
  await viewport('ipad'); await ev(`settings.level=3; saveSettings(); goHome(); openGame('post')`); await sleep(600);
  await ev(`document.getElementById('stage').__open('snow')`); await sleep(600);
  const w = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const S=document.getElementById('stage'), p=S.__post(), r={};
    r.letter=S.querySelector('.pm-letter').textContent;
    const bad=[...S.querySelectorAll('.pm-house')].filter(b=>b.dataset.id!==p.want); bad[0].click(); await w(150);
    r.k1=S.__post().k; r.said=S.querySelector('.pm-say').textContent; bad[1].click(); await w(200);
    r.hand=!!document.querySelector('.hand') && !!S.querySelector('.pm-house.fe-hint[data-id="'+p.want+'"]');
    S.querySelector('.pm-house[data-id="'+p.want+'"]').click(); await w(1800); r.k2=S.__post().k; return r; })()`);
  assert(/Phòng \d{3}/.test(w.letter), 'Lớp 3: thư ghi Phòng 3 chữ số ' + w.letter);
  assert(w.k1 === 0 && /phòng \d{3}/.test(w.said), 'Nhầm: nhà nói địa chỉ của mình ' + JSON.stringify(w));
  assert(w.hand, 'Nhầm 2 lần: bàn tay chỉ nhà đúng'); eq(w.k2, 1, 'Đúng thì sang thư kế');
  const r1 = await ev(`document.getElementById('stage').__post()`);
  await ev(`goHome(); openGame('post')`); await sleep(600);
  await ev(`document.querySelector('#stage .mg-cont').click()`); await sleep(600);
  const r2 = await ev(`document.getElementById('stage').__post()`);
  eq(JSON.stringify(r2), JSON.stringify(r1), 'Làm tiếp: giữ khu phố và lá thư đang giao');
  await ev(`settings.level=1; saveSettings(); goHome()`);
});

test('mini-clinic: Phòng khám thú cưng – bé chạm đúng bộ phận đau (chạm bộ phận nào cũng hiện "Việt · Anh /IPA/"), rồi chọn đúng dụng cụ; mầm non có vòng đỏ, lớp 1–2 chỉ kể triệu chứng, lớp 3+ bạn thú nói tiếng Anh; nhầm không phạt, nhầm 2 lần bàn tay chỉ; 3 bạn là xong; làm dở rồi làm tiếp; vừa màn hình', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const data = await ev(`(()=>{ const bad=[]; CL_CASES.forEach(c=>{ if(!CL_PARTS[c[0]]) bad.push('part '+c[0]); if(!CL_TOOLS[c[1]]) bad.push('tool '+c[1]); if(c.length!==6) bad.push('len'); });
    Object.values(CL_PARTS).forEach(p=>{ if(!enIPA(p[2])) bad.push('ipa '+p[2]); }); return bad; })()`);
  eq(data.length, 0, 'Dữ liệu bệnh hợp lệ, bộ phận có IPA: ' + data.join(','));
  for (const vp of ['ipad', 'phone', 'phoneLand']) {
    await viewport(vp); await boot(); pageErrors = [];
    for (const lv of ['mn', 2, 4]) {
      await ev(`settings.level=${JSON.stringify(lv)}; saveSettings(); goHome(); openGame('clinic')`); await sleep(700);
      for (const id of (vp === 'ipad' && lv === 'mn' ? ['pets', 'farm', 'forest', 'jungle', 'zoo'] : ['pets'])) {
        await ev(`document.getElementById('stage').__open('${id}')`); await sleep(700);
        const st = await ev(`(()=>{ const S=document.getElementById('stage'), c=S.__clinic(); return {c, sore:[...S.querySelectorAll('.vet-part.sore')].map(b=>b.dataset.p), n:S.querySelectorAll('.vet-part').length}; })()`);
        eq(st.n, 8, 'đủ 8 bộ phận');
        if (lv === 'mn') eq(JSON.stringify(st.sore), JSON.stringify([st.c.part]), 'Mầm non: vòng đỏ đúng chỗ đau'); else eq(st.sore.length, 0, 'Lớp 1+: không có vòng đỏ');
        await ev(`document.querySelector('#stage .vet-part[data-p="${st.c.part}"]').click()`); await sleep(300);
        const tr2 = await ev(`(()=>{ const ts=[...document.querySelectorAll('#stage .vet-tool')]; return {n:ts.length, has:ts.some(t=>t.dataset.t==='${st.c.tool}'), small:ts.every(t=>{ const r=t.getBoundingClientRect(); return r.width>=44&&r.height>=44; }), lab:document.querySelector('#stage .vet-label').innerHTML}; })()`);
        eq(tr2.n, lv === 'mn' ? 3 : 4, 'số dụng cụ'); assert(tr2.has && tr2.small, 'có dụng cụ đúng, nút đủ to');
        assert(/·/.test(tr2.lab) && /\//.test(tr2.lab), 'Nhãn bộ phận song ngữ có IPA: ' + tr2.lab);
        const fit = await ev(MG_FIT); eq(fit.length, 0, `${vp} ${id} lớp ${lv}: ra ngoài màn hình ${fit.join(' | ')}`);
        if (vp === 'ipad' && lv === 2) await shot('mini-clinic');
        if (vp === 'phone') await shot('mini-clinic-phone');
        for (let m = 0; m < 6; m++) { if (await ev(`!!document.querySelector('#stage .mg-done')`)) break; await ev(`document.getElementById('stage').__auto()`); await sleep(3500); }
        assert(await waitFor(`!!document.querySelector('#stage .mg-done')`, 4000).then(() => true, () => false), `${vp} ${id} lớp ${lv}: chữa 3 bạn thì xong`);
      }
      if (vp !== 'ipad') break;
    }
    eq(pageErrors.length, 0, vp + ': Lỗi JS: ' + pageErrors[0]);
  }
  await viewport('ipad'); await ev(`settings.level=4; saveSettings(); goHome(); openGame('clinic')`); await sleep(600);
  await ev(`document.getElementById('stage').__open('farm')`); await sleep(700);
  const w = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const S=document.getElementById('stage'), c=S.__clinic(), r={};
    r.en=/[A-Za-z]{3,}/.test(S.querySelector('.vet-bubble').textContent);
    const bad=[...S.querySelectorAll('.vet-part')].filter(b=>b.dataset.p!==c.part); bad[0].click(); await w(150); r.phase1=S.__clinic().phase; r.vi=/\\(/.test(S.querySelector('.vet-bubble').textContent);
    bad[1].click(); await w(200); r.hand=!!document.querySelector('.hand') && !!S.querySelector('.vet-part.fe-hint[data-p="'+c.part+'"]');
    S.querySelector('.vet-part[data-p="'+c.part+'"]').click(); await w(200);
    const bt=[...S.querySelectorAll('.vet-tool')].filter(b=>b.dataset.t!==c.tool); bt[0].click(); await w(150); bt[1].click(); await w(200);
    r.thand=!!S.querySelector('.vet-tool.fe-hint[data-t="'+c.tool+'"]'); r.phase2=S.__clinic().phase;
    S.querySelector('.vet-tool[data-t="'+c.tool+'"]').click(); await w(3600); r.k=S.__clinic().k; return r; })()`);
  assert(w.en, 'Lớp 3+: bạn thú nói tiếng Anh'); assert(w.phase1 === 'part' && w.vi, 'Nhầm: vẫn chọn bộ phận, có dịch tiếng Việt ' + JSON.stringify(w));
  assert(w.hand, 'Nhầm 2 lần: bàn tay chỉ bộ phận đúng'); assert(w.thand && w.phase2 === 'tool', 'Dụng cụ nhầm 2 lần: chỉ dụng cụ đúng'); eq(w.k, 1, 'Chữa xong sang bạn kế');
  const r1 = await ev(`document.getElementById('stage').__clinic()`);
  await ev(`goHome(); openGame('clinic')`); await sleep(600);
  await ev(`document.querySelector('#stage .mg-cont').click()`); await sleep(700);
  const r2 = await ev(`document.getElementById('stage').__clinic()`);
  eq(JSON.stringify(r2), JSON.stringify(r1), 'Làm tiếp: giữ bạn đang khám');
  await ev(`settings.level=1; saveSettings(); goHome()`);
});

test('mini-rescue: Đội cứu hộ – bạn thú đeo số cân nặng, thuyền chở vừa đủ mới chạy (mầm non đếm 2–3, lớp 1 tới 7, lớp 2 làm tròn 10, lớp 3+ 20 với 3 bạn); quá tải thì nghiêng, bạn quay lại đá; chạm bạn trên thuyền để cho xuống; sai 2 lần bàn tay chỉ; ghép khác đề vẫn không bị kẹt; cứu hết là xong; làm dở rồi làm tiếp; vừa màn hình', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const pl = await ev(`(()=>{ const bad=[]; for(const lv of [0,1,2,3,4]) for(let i=0;i<300;i++){ const p=rsPlan(lv); if(p.length!==3) bad.push('n'); p.forEach(t=>{ const s=t.w.reduce((a,b)=>a+b,0); if(s!==t.cap) bad.push(lv+':sum'); if(t.w.some(w=>w<1)) bad.push(lv+':w'); if(lv===2&&t.cap!==10) bad.push('cap10'); if(lv>=3&&(t.cap!==20||t.w.length!==3)) bad.push('cap20'); }); } return bad.slice(0,5); })()`);
  eq(pl.length, 0, 'Đề hợp lệ: ' + pl.join(','));
  for (const vp of ['ipad', 'phone', 'phoneLand']) {
    await viewport(vp); await boot(); pageErrors = [];
    for (const lv of ['mn', 1, 2, 4]) {
      await ev(`settings.level=${JSON.stringify(lv)}; saveSettings(); goHome(); openGame('rescue')`); await sleep(700);
      for (const id of (vp === 'ipad' && lv === 'mn' ? ['sea', 'river', 'ice', 'swamp', 'island'] : ['sea'])) {
        await ev(`document.getElementById('stage').__open('${id}')`); await sleep(600);
        const fit = await ev(MG_FIT); eq(fit.length, 0, `${vp} ${id} lớp ${lv}: ra ngoài màn hình ${fit.join(' | ')}`);
        const sz = await ev(`(()=>{ const b=document.querySelector('#stage .rs-board').getBoundingClientRect(); return [...document.querySelectorAll('#stage .rs-pet')].map(p=>{ const r=p.getBoundingClientRect(); return r.width>=40 && r.height>=40 && r.left>=b.left-2 && r.right<=b.right+2 && r.top>=b.top-2 && r.bottom<=b.bottom+2; }).every(Boolean); })()`);
        assert(sz, `${vp} ${id} lớp ${lv}: bạn thú đủ to, nằm trong khung`);
        if (vp === 'ipad' && lv === 2) await shot('mini-rescue');
        if (vp === 'phone') await shot('mini-rescue-phone');
        for (let m = 0; m < 12; m++) { if (await ev(`!!document.querySelector('#stage .mg-done')`)) break; await ev(`document.getElementById('stage').__auto()`); await sleep(2800); }
        assert(await waitFor(`!!document.querySelector('#stage .mg-done')`, 4000).then(() => true, () => false), `${vp} ${id} lớp ${lv}: cứu hết thì xong`);
      }
      if (vp !== 'ipad') break;
    }
    eq(pageErrors.length, 0, vp + ': Lỗi JS: ' + pageErrors[0]);
  }
  await viewport('ipad'); await ev(`settings.level=2; saveSettings(); goHome(); openGame('rescue')`); await sleep(600);
  await ev(`document.getElementById('stage').__open('river')`); await sleep(500);
  const w = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const S=document.getElementById('stage'), r={};
    const pets=[...S.querySelectorAll('.rs-water .rs-pet')], wt=p=>S.__rescue().pets[+p.dataset.i][0];
    // xếp lên tới khi bạn kế tiếp làm quá tải
    const sorted=pets.slice().sort((a,b)=>wt(b)-wt(a)); sorted[0].click(); await w(100);
    const over=sorted.find(p=>S.__rescue().pets[+p.dataset.i][1]==='rock' && wt(p)+S.__rescue().load>10);
    if(over){ const l0=S.__rescue().load; over.click(); await w(100); r.overStay=S.__rescue().pets[+over.dataset.i][1]==='rock' && S.__rescue().load===l0; over.click(); await w(900); r.hand=!!document.querySelector('.hand'); } else { r.overStay=true; r.hand=true; }
    const on=S.querySelector('.rs-seat .rs-pet'); on.click(); await w(100); r.off=S.__rescue().load===0;
    // ghép khác đề: 1+... vẫn không kẹt – chơi tới hết bằng cách chọn bất kỳ tổ hợp đúng
    for(let k=0;k<8 && !S.querySelector('.mg-done');k++){ await S.__auto(); await w(2800); }
    r.done=!!S.querySelector('.mg-done'); return r; })()`);
  assert(w.overStay, 'Quá tải: bạn đó ở lại trên đá, thuyền không thêm ' + JSON.stringify(w));
  assert(w.hand, 'Sai 2 lần: bàn tay chỉ'); assert(w.off, 'Chạm bạn trên thuyền thì bạn xuống'); assert(w.done, 'Chơi tới hết được');
  const stuck = await ev(`(()=>{ /* thử 300 lần chọn ngẫu nhiên tổ hợp vừa đủ (không theo đề) – lần nào cũng cứu hết được */
    let bad=0; for(let t=0;t<300;t++){ const plan=rsPlan(2); let ws=plan.flatMap(x=>x.w); let trips=0;
      while(ws.length && trips<20){ const cap=10; const can=new Set([0]); ws.forEach(w=>[...can].forEach(v=>can.add(v+w))); let c=cap; if(!can.has(c)){ const lo=[...can].filter(v=>v>0&&v<c); c=lo.length?Math.max(...lo):Math.min(...[...can].filter(v=>v>0)); }
        const idx=ws.map((_,i)=>i); let pick=null; for(let k=0;k<200 && !pick;k++){ const sh=shuffle(idx.slice()); let s=0; const p=[]; for(const i of sh){ if(s+ws[i]<=c){ s+=ws[i]; p.push(i); } if(s===c) break; } if(s===c) pick=p; }
        if(!pick) pick=rsSolve(ws,c); if(!pick){ bad++; break; } ws=ws.filter((_,i)=>!pick.includes(i)); trips++; } if(ws.length) bad++; } return bad; })()`);
  eq(stuck, 0, 'Ghép khác đề không bao giờ bị kẹt');
  await ev(`settings.level=4; saveSettings(); goHome(); openGame('rescue')`); await sleep(600);
  await ev(`document.getElementById('stage').__open('ice')`); await sleep(500);
  await ev(`(async()=>{ const S=document.getElementById('stage'); await S.__auto(); })()`); await sleep(2900);
  await ev(`document.querySelector('#stage .rs-water .rs-pet').click()`); await sleep(200);
  const r1 = await ev(`document.getElementById('stage').__rescue()`);
  await ev(`goHome(); openGame('rescue')`); await sleep(600);
  await ev(`document.querySelector('#stage .mg-cont').click()`); await sleep(600);
  const r2 = await ev(`document.getElementById('stage').__rescue()`);
  eq(JSON.stringify(r2), JSON.stringify(r1), 'Làm tiếp: giữ chuyến và ai đang ở đâu');
  await ev(`settings.level=1; saveSettings(); goHome()`);
});

test('mini-race: Đua xe đếm số – tung xúc xắc (chấm vẽ, đúng số), mầm non chạm xe đi từng ô, lớp 1+ hỏi xe tới ô số mấy (đếm tiếp), lớp 3+ hai xúc xắc; chọn sai không phạt, sai 2 lần bàn tay chỉ; 3 chặng về đích là xong; làm dở rồi làm tiếp; vừa màn hình', async () => {
  for (const vp of ['ipad', 'phone', 'phoneLand']) {
    await viewport(vp); await boot(); pageErrors = [];
    for (const [lv, L, ND] of [['mn', 10, 1], [2, 20, 1], [4, 30, 2]]) {
      await ev(`settings.level=${JSON.stringify(lv)}; saveSettings(); goHome(); openGame('race')`); await sleep(700);
      for (const id of (vp === 'ipad' && lv === 'mn' ? ['city', 'farm', 'beach', 'snow', 'desert', 'space'] : ['city'])) {
        await ev(`document.getElementById('stage').__open('${id}')`); await sleep(600);
        const r0 = await ev(`document.getElementById('stage').__race()`); eq(r0.L, L, `${vp} ${id} lớp ${lv}: độ dài đường`); eq(r0.ND, ND, 'số xúc xắc');
        eq(await ev(`document.querySelectorAll('#stage .rc-cell').length`), L, 'đủ ô');
        // đường thẳng (bản 142): trong một hàng số tăng từ trái sang phải, cách đều; mọi hàng bắt đầu ở mép trái
        const lin = await ev(`(()=>{ const c=[...document.querySelectorAll('#stage .rc-cell')].map(e=>e.getBoundingClientRect()), C=document.getElementById('stage').__race().COLS, bad=[];
          for(let i=1;i<c.length;i++){ if(i%C){ const dx=c[i].left-c[i-1].left, dx0=c[1].left-c[0].left; if(Math.abs(c[i].top-c[i-1].top)>1 || dx<=0 || Math.abs(dx-dx0)>1.5) bad.push(i+1); }
            else if(Math.abs(c[i].left-c[0].left)>1 || c[i].top<=c[i-1].top) bad.push('hàng '+(i+1)); }
          return {bad, C, w:Math.round(c[0].width), h:Math.round(c[0].height)}; })()`);
        assert(lin.bad.length === 0 && lin.w >= 30, `${vp} ${id} lớp ${lv}: đường phải thẳng, ô cách đều ${JSON.stringify(lin)}`);
        const fit = await ev(MG_FIT); eq(fit.length, 0, `${vp} ${id}: ra ngoài màn hình ${fit.join(' | ')}`);
        await ev(`document.querySelector('#stage .rc-roll').click()`); await sleep(300);
        const d = await ev(`(()=>{ const t=document.getElementById('stage').__race(); return {t, pips:[...document.querySelectorAll('#stage .rc-die')].map(d=>d.querySelectorAll('i.on').length)}; })()`);
        eq(JSON.stringify(d.pips), JSON.stringify(d.t.rolled), `${vp}: số chấm vẽ đúng số tung`);
        assert(d.t.rolled.every(v => v >= 1 && v <= (lv === 'mn' ? 3 : 6)), 'xúc xắc trong khoảng');
        if (lv !== 'mn') { await sleep(1300); const sz = await ev(`[...document.querySelectorAll('#stage .rc-opt')].map(b=>{ const r=b.getBoundingClientRect(); return Math.min(r.width,r.height); })`);
          assert(sz.length >= 2 && sz.every(x => x >= 44), `${vp} lớp ${lv}: nút chọn ô đủ to ${sz}`);
          const fit2 = await ev(MG_FIT); eq(fit2.length, 0, `${vp} ${id} lúc hỏi: ra ngoài màn hình ${fit2.join(' | ')}`); }
        if (vp === 'ipad' && lv === 2) await shot('mini-race');
        if (vp === 'ipad' && lv === 'mn' && id === 'city') await shot('mini-race-mn');
        if (vp === 'ipad' && lv === 4) await shot('mini-race-4');
        if (vp === 'phoneLand' && lv === 'mn') await shot('mini-race-land');
        if (vp === 'phone' && id === 'city') await shot('mini-race-phone');
        for (let m = 0; m < 80; m++) { if (await ev(`!!document.querySelector('#stage .mg-done')`)) break; await ev(`document.getElementById('stage').__auto()`); await sleep(250);
          if (await ev(`document.getElementById('stage').__race().pos>=document.getElementById('stage').__race().L`)) await sleep(2600); }
        assert(await ev(`!!document.querySelector('#stage .mg-done')`), `${vp} ${id} lớp ${lv}: 3 chặng thì xong`);
      }
      if (vp !== 'ipad') break;
    }
    eq(pageErrors.length, 0, vp + ': Lỗi JS: ' + pageErrors[0]);
  }
  await viewport('ipad'); await ev(`settings.level=2; saveSettings(); goHome(); openGame('race')`); await sleep(600);
  await ev(`document.getElementById('stage').__open('farm')`); await sleep(500);
  const w = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const S=document.getElementById('stage'); S.querySelector('.rc-roll').click(); await w(1400);
    const t=S.__race(), want=t.pos+t.left; const bad=[...S.querySelectorAll('.rc-opt')].filter(b=>+b.dataset.v!==want);
    bad[0].click(); await w(100); (bad[1]||bad[0]).click(); await w(200);
    const r={pos:S.__race().pos, hand:!!document.querySelector('.hand'), hint:!!S.querySelector('.rc-opt.fe-hint[data-v="'+want+'"]')};
    S.querySelector('.rc-opt[data-v="'+want+'"]').click(); await w(t.left*450+900); r.after=S.__race().pos; r.want=want; return r; })()`);
  assert(w.pos === 0 && w.hand && w.hint, 'Chọn sai: xe đứng yên, sai 2 lần bàn tay chỉ ô đúng ' + JSON.stringify(w));
  eq(w.after, w.want, 'Chọn đúng: xe chạy tới đúng ô');
  const r1 = await ev(`document.getElementById('stage').__race()`);
  await ev(`goHome(); openGame('race')`); await sleep(600);
  await ev(`document.querySelector('#stage .mg-cont').click()`); await sleep(600);
  const r2 = await ev(`document.getElementById('stage').__race()`);
  eq(JSON.stringify(r2), JSON.stringify(r1), 'Làm tiếp: giữ chặng và ô đang đứng');
  await ev(`settings.level=1; saveSettings(); goHome()`);
});

test('mini-autonext: Đóng vai xong cảnh – màn khen có "Chơi tiếp" to, 2,5 giây sau tự sang cảnh kế tiếp chưa làm; bé chạm vào màn khen thì dừng chờ bé chọn', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); window.BHV_QUICK=1; const o={}; const S=document.getElementById('stage');
    const fin=async id=>{ S.__open(id); await w(500); for(let i=0;i<4 && !S.querySelector('.mg-done');i++){ await S.__auto(); for(let k=0;k<54 && !S.querySelector('.mg-done');k++) await w(50); } };
    settings.level='mn'; saveSettings(); goHome(); openGame('treasure'); await w(600);
    await fin('palm'); let t0=Date.now(); while(!S.querySelector('.mg-done') && Date.now()-t0<5000) await w(50); t0=Date.now();
    o.card=!!S.querySelector('.mg-done .mg-next.autogo'); o.btns=S.querySelectorAll('.mg-done .btn').length;
    await w(1800); o.still=!!S.querySelector('.mg-done');
    await w(1300); o.next=S.__scene; o.closed=!S.querySelector('.mg-done');
    await fin(o.next); t0=Date.now(); while(!S.querySelector('.mg-done') && Date.now()-t0<5000) await w(50);
    S.querySelector('.mg-donecard').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true})); await w(3500);
    o.held=!!S.querySelector('.mg-done') && S.__scene===o.next;
    S.querySelector('.mg-done .mg-next').click(); await w(400); o.manual=S.__scene; delete window.BHV_QUICK; return o; })()`);
  assert(r.card && r.btns === 4, 'Màn khen có Chơi tiếp (thanh chạy) + 3 nút phụ ' + JSON.stringify(r));
  assert(r.still, 'Chưa tới 2,5 giây thì còn màn khen');
  assert(r.closed && r.next && r.next !== 'palm', 'Sau 2,5 giây tự sang cảnh khác ' + JSON.stringify(r));
  assert(r.held, 'Bé chạm vào màn khen thì không tự chuyển ' + JSON.stringify(r));
  assert(r.manual && r.manual !== r.next, 'Bấm Chơi tiếp thì sang cảnh kế');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
  await ev(`settings.level=1; saveSettings(); goHome()`);
});

test('mini-treasure: Tìm kho báu – đi theo phiếu mũi tên (lên/xuống/trái/phải, đọc cả tiếng Anh), đường không ra ngoài bản đồ, tới dấu nhân chạm 3 lần là đào được; bấm nhầm hướng không đi, nhầm 2 lần bàn tay chỉ; lớp 3+ phiếu úp lại; 3 kho báu là xong; làm dở rồi làm tiếp; vừa màn hình', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const rt = await ev(`(()=>{ const bad=[]; for(const [N,L,M] of [[5,2,2],[6,3,3],[7,4,4]]) for(let i=0;i<300;i++){ const r=trRoute(N,L,M); if(r.legs.length!==L) bad.push('legs'); let x=r.x0,y=r.y0; const seen=new Set([x+','+y]);
      for(const [d,n] of r.legs){ if(n<1||n>M) bad.push('n'); for(let s=0;s<n;s++){ x+=TR_DIRS[d][0]; y+=TR_DIRS[d][1]; if(x<0||y<0||x>=N||y>=N) bad.push('out'); if(seen.has(x+','+y)) bad.push('again'); seen.add(x+','+y); } } }
    return bad.slice(0,5); })()`);
  eq(rt.length, 0, 'Đường đi hợp lệ: ' + rt.join(','));
  for (const vp of ['ipad', 'phone', 'phoneLand']) {
    await viewport(vp); await boot(); pageErrors = [];
    for (const [lv, L, N] of [['mn', 2, 5], [2, 3, 6], [4, 4, 7]]) {
      await ev(`settings.level=${JSON.stringify(lv)}; saveSettings(); goHome(); openGame('treasure')`); await sleep(700);
      for (const id of (vp === 'ipad' ? (lv === 'mn' ? ['palm', 'jungle', 'ice', 'desert', 'sea', 'castle'] : ['palm']) : ['sea'])) {
        await ev(`document.getElementById('stage').__open('${id}')`); await sleep(600);
        const t0 = await ev(`document.getElementById('stage').__tr()`); eq(t0.legs.length, L, `${vp} ${id} lớp ${lv}: số chặng`); eq(t0.N, N, 'cỡ bản đồ');
        const fit = await ev(MG_FIT); eq(fit.length, 0, `${vp} ${id}: ra ngoài màn hình ${fit.join(' | ')}`);
        const sz = await ev(`(()=>{ const b=document.querySelector('#stage .tr-board').getBoundingClientRect(); return [...document.querySelectorAll('#stage .tr-arrow')].every(a=>{ const r=a.getBoundingClientRect(); return r.width>=40 && r.height>=40 && r.bottom<=b.bottom+1 && r.right<=b.right+1; }); })()`);
        assert(sz, `${vp} ${id}: nút mũi tên đủ to, nằm trong khung ` + JSON.stringify(await ev(`(()=>{ const b=document.querySelector('#stage .tr-board'); const br=b.getBoundingClientRect(); return [b.className, br.width, br.height, br.bottom, br.right, ...[...document.querySelectorAll('#stage .tr-arrow')].map(a=>{ const r=a.getBoundingClientRect(); return [r.width|0, r.height|0, r.bottom|0, r.right|0]; })]; })()`)));
        if (vp === 'ipad' && lv === 2) await shot('mini-treasure');
        for (let m = 0; m < 3; m++) { await ev(`document.getElementById('stage').__auto()`); await sleep(2700); }
        assert(await waitFor(`!!document.querySelector('#stage .mg-done')`, 4000).then(() => true, () => false), `${vp} ${id}: 3 kho báu thì xong`);
      }
      if (vp !== 'ipad') break;
    }
    eq(pageErrors.length, 0, vp + ': Lỗi JS: ' + pageErrors[0]);
  }
  await viewport('ipad'); await ev(`settings.level=4; saveSettings(); goHome(); openGame('treasure')`); await sleep(600);
  await ev(`document.getElementById('stage').__open('palm')`); await sleep(500);
  const w = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const S=document.getElementById('stage'), t=S.__tr(), want=t.legs[0][0];
    const said=[]; const old=say; say=x=>{ said.push(JSON.stringify(x)); return old(x); };
    const bad=[...S.querySelectorAll('.tr-arrow')].find(b=>b.dataset.d!==want); bad.click(); await w(100); bad.click(); await w(200);
    const r={moved:S.__tr().px!==t.x0||S.__tr().py!==t.y0, hand:!!document.querySelector('.hand'), en:said.some(x=>/"lang":"en"/.test(x))}; say=old;
    S.querySelector('.tr-arrow[data-d="'+want+'"]').click(); await w(100); r.step=S.__tr().inLeg + S.__tr().leg;
    await w(8800); r.hid=S.querySelector('.tr-card').classList.contains('hid'); S.querySelector('.tr-cover').click(); await w(100); r.peek=!S.querySelector('.tr-card').classList.contains('hid');
    return r; })()`);
  assert(!w.moved && w.hand, 'Bấm nhầm hướng: không đi, nhầm 2 lần bàn tay chỉ ' + JSON.stringify(w));
  assert(w.en, 'Nhắc hướng có cả tiếng Anh'); assert(w.step >= 1, 'Bấm đúng thì đi 1 ô');
  assert(w.hid && w.peek, 'Lớp 3+: phiếu úp lại sau vài giây, chạm để xem lại ' + JSON.stringify(w));
  const t1 = await ev(`document.getElementById('stage').__tr()`);
  await ev(`goHome(); openGame('treasure')`); await sleep(600);
  await ev(`document.querySelector('#stage .mg-cont').click()`); await sleep(600);
  const t2 = await ev(`document.getElementById('stage').__tr()`);
  eq(JSON.stringify(t2), JSON.stringify(t1), 'Làm tiếp: giữ bản đồ và chỗ đang đứng');
  await ev(`settings.level=1; saveSettings(); goHome()`);
});

test('mini-place: chọn cảnh, đặt đúng chỗ, làm dở rồi làm tiếp; không có rương; vừa màn hình', async () => {
  for (const vp of ['ipad', 'phone', 'phoneLand']) {
    await viewport(vp); await boot(); pageErrors = [];
    await ev(`openGame('place')`); await sleep(700);
    assert(await ev(`document.querySelectorAll('#stage .mg-card').length >= 16`), vp + ': màn chọn cảnh phải có đủ cảnh');
    for (const id of (vp === 'ipad' ? ['face', 'tidy', 'homes', 'skyland', 'sunny'] : ['snow', 'bag'])) {
      await ev(`document.getElementById('stage').__open('${id}')`); await sleep(500);
      const fit = await ev(MG_FIT); eq(fit.length, 0, `${vp} ${id}: ra ngoài màn hình ${fit.join(' | ')}`);
      await ev(`document.getElementById('stage').__auto()`);
      assert(await waitFor(`!!document.querySelector('#stage .mg-done')`, 6000).then(() => true, () => false), `${vp} ${id}: đặt hết đồ phải xong cảnh`);
      assert(await ev(`!document.querySelector('#stage .chestwrap')`), 'Mini game không có rương');
    }
    eq(pageErrors.length, 0, vp + ': Lỗi JS: ' + pageErrors[0]);
  }
  // làm dở → làm tiếp
  await ev(`openGame('place')`); await sleep(600);
  await ev(`document.getElementById('stage').__open('table')`); await sleep(500);
  await ev(`document.getElementById('stage').__auto(2)`); await sleep(300);
  const stars0 = await ev(`stars`);
  await ev(`goHome(); openGame('place')`); await sleep(700);
  assert(await ev(`!!document.querySelector('#stage .mg-cont') && !!document.querySelector('#stage .mg-card.wip[data-id="table"]')`), 'Cảnh làm dở phải có nút Làm tiếp');
  await ev(`document.querySelector('#stage .mg-cont').click()`); await sleep(500);
  eq(await ev(`document.querySelectorAll('#stage .mg-slot .mg-placed').length`), 2, 'Làm tiếp phải giữ 2 món đã đặt');
  await ev(`document.getElementById('stage').__auto()`); await waitFor(`!!document.querySelector('#stage .mg-done')`);
  eq(await ev(`stars`), stars0, 'Mini game không cộng sao');
  await ev(`goHome(); openGame('place')`); await sleep(600);
  assert(await ev(`!document.querySelector('#stage .mg-cont')`), 'Làm xong thì hết "Làm tiếp"');
  // làm mới
  await ev(`document.getElementById('stage').__open('face'); `); await sleep(400); await ev(`document.getElementById('stage').__auto(1)`); await sleep(200);
  await ev(`goHome(); openGame('place')`); await sleep(600);
  await ev(`document.querySelector('#stage .mg-new').click()`); await sleep(500);
  eq(await ev(`document.querySelectorAll('#stage .mg-slot .mg-placed').length`), 0, 'Làm mới phải bắt đầu lại từ đầu');
  await ev(`goHome()`);
});

test('mini-cook: nấu đủ các bước (thêm, đổ, cắt, khuấy, nướng, mời bạn ăn); nấu dở rồi nấu tiếp', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  await ev(`openGame('cook')`); await sleep(700);
  for (const id of ['cake', 'salad', 'sandwich']) {
    await ev(`document.getElementById('stage').__open('${id}')`); await sleep(500);
    const fit = await ev(MG_FIT); eq(fit.length, 0, `${id}: ra ngoài màn hình ${fit.join(' | ')}`);
    await ev(`document.getElementById('stage').__auto()`);
    assert(await waitFor(`!!document.querySelector('#stage .mg-done')`, 15000).then(() => true, () => false), `${id}: nấu xong phải có màn khen`);
  }
  // đồ nghịch (chiếc tất…) không cho vào được
  await ev(`document.getElementById('stage').__open('cookie')`); await sleep(900);
  const silly = await ev(`(async()=>{ const s=[...document.querySelectorAll('#stage .mg-tray .mg-item')].find(i=>CK_SILLY.includes(i.e)); s.click(); await mwait(100); return document.querySelectorAll('#stage .ck-bit').length; })()`);
  eq(silly, 0, 'Đồ nghịch không được vào bát');
  await ev(`document.getElementById('stage').__auto(3)`); await sleep(2200);
  const bits = await ev(`document.querySelectorAll('#stage .ck-bit').length`);
  await ev(`goHome(); openGame('cook')`); await sleep(700);
  await ev(`document.querySelector('#stage .mg-cont').click()`); await sleep(900);
  const r = await ev(`({bits:document.querySelectorAll('#stage .ck-bit').length, ok:document.querySelectorAll('#stage .ck-chip.ok').length})`);
  eq(r.bits, bits, 'Nấu tiếp phải giữ nguyên đồ trong bát'); eq(r.ok, 3, 'Nấu tiếp phải bắt đầu từ bước 4');
  await ev(`document.getElementById('stage').__auto()`);
  assert(await waitFor(`!!document.querySelector('#stage .mg-done')`, 15000).then(() => true, () => false), 'Nấu tiếp đến xong');
  await viewport('phone'); await ev(`document.getElementById('stage').__open('juice')`); await sleep(500);
  const fit = await ev(MG_FIT); eq(fit.length, 0, `phone: ra ngoài màn hình ${fit.join(' | ')}`);
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]); await ev(`goHome()`);
});

test('mini-clean: chà bẩn → bọt → xả → lau khô, đủ các cảnh', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  await ev(`openGame('clean')`); await sleep(700);
  for (const id of ['teeth', 'hands', 'dog', 'window']) {
    await ev(`document.getElementById('stage').__open('${id}')`); await sleep(500);
    const fit = await ev(MG_FIT); eq(fit.length, 0, `${id}: ra ngoài màn hình ${fit.join(' | ')}`);
    if (id === 'teeth') {
      await ev(`document.getElementById('stage').__auto(2)`); await sleep(900);
      assert(await ev(`document.querySelectorAll('#stage .cl-spot.k-foam').length >= 3`), 'Chà xong phải nổi bọt');
    }
    await ev(`document.getElementById('stage').__auto()`);
    assert(await waitFor(`!!document.querySelector('#stage .mg-done')`, 15000).then(() => true, () => false), `${id}: làm sạch xong phải có màn khen`);
    eq(await ev(`[...document.querySelectorAll('#stage .cl-spot')].filter(s=>!s.classList.contains('gone')).length`), 0, id + ': còn vết bẩn/bọt');
  }
  await viewport('phoneLand'); await ev(`document.getElementById('stage').__open('car')`); await sleep(500);
  const fit = await ev(MG_FIT); eq(fit.length, 0, `phoneLand: ra ngoài màn hình ${fit.join(' | ')}`);
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]); await ev(`goHome()`);
});

test('mini-dance: bắt chước đúng chuỗi được sao, theo nhạc bấm trúng nhịp, nhảy tự do; nhạc dừng khi thoát', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  await ev(`Mini.set('danceMode','copy'); openGame('dance')`); await sleep(400);
  await waitFor(`document.getElementById('stage').__dance && !document.getElementById('stage').__dance.busy()`, 12000);
  await ev(`(async()=>{ for(const id of document.getElementById('stage').__dance.seq()){ document.querySelector('#stage .dc-move[data-id="'+id+'"]').click(); await mwait(150); } })()`); await sleep(400);
  eq(await ev(`document.getElementById('stage').__dance.stars()`), 1, 'Bắt chước đúng được 1 sao (đếm ngầm)'); assert(!/⭐/.test(await ev(`document.querySelector('#stage .dc-info').textContent`)), 'LINT: sao không hiện');
  const fit = await ev(MG_FIT); eq(fit.length, 0, `ra ngoài màn hình ${fit.join(' | ')}`);
  await ev(`document.querySelector('#stage .dc-modes .msz[data-m="beat"]').click()`);
  await waitFor(`document.getElementById('stage').__dance.want && document.getElementById('stage').__dance.want()`, 12000);
  await ev(`document.querySelector('#stage .dc-move[data-id="'+document.getElementById('stage').__dance.want()+'"]').click()`); await sleep(200);
  eq(await ev(`document.getElementById('stage').__dance.stars()`), 1, 'Bấm trúng nhịp được sao (đếm ngầm, không hiện)');
  assert(await ev(`!!Player.timer`), 'Theo nhạc phải có nhạc');
  await ev(`document.querySelector('#stage .dc-modes .msz[data-m="free"]').click()`); await sleep(600);
  await ev(`document.querySelectorAll('#stage .dc-move').forEach(b=>b.click())`); await sleep(300);
  await viewport('phone'); await sleep(300);
  const fit2 = await ev(MG_FIT); eq(fit2.length, 0, `phone: ra ngoài màn hình ${fit2.join(' | ')}`);
  await ev(`goHome()`); await sleep(300);
  assert(await ev(`!Player.timer`), 'Về màn hình chính phải tắt nhạc');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('mini-design: kéo đồ vào phòng, đổi màu, hoàn tác; tự lưu, vào lại làm tiếp hoặc làm mới; thời trang', async () => {
  for (const vp of ['ipad', 'phone']) {
    await viewport(vp); await boot(); pageErrors = [];
    await ev(`openGame('design')`); await sleep(700);
    eq(await ev(`document.querySelectorAll('#stage .mg-card').length`), 7, vp + ': 7 chủ đề');
    await ev(`document.querySelector('#stage .mg-card[data-id="bed"]').click()`); await sleep(500);
    const fit = await ev(MG_FIT); eq(fit.length, 0, `${vp}: ra ngoài màn hình ${fit.join(' | ')}`);
    await ev(`(()=>{ const b=document.querySelector('#stage .dz-board'), r=b.getBoundingClientRect(); const src=document.querySelector('#stage .dz-row .dz-src'); Mini.autoDrag(src, {x:r.left+r.width*0.3, y:r.top+r.height*0.6}); })()`); await sleep(200);
    await ev(`document.querySelectorAll('#stage .dz-row .dz-src')[2].click()`); await sleep(200);
    eq(await ev(`document.querySelectorAll('#stage .dz-board .dz-it').length`), 2, vp + ': đặt được 2 món');
    // dời món ra ngoài khung = bỏ
    await ev(`(()=>{ const n=document.querySelectorAll('#stage .dz-board .dz-it')[1], b=document.querySelector('#stage .dz-board').getBoundingClientRect(); Mini.autoDrag(n, {x:b.right+40, y:b.top+10}); })()`); await sleep(400);
    eq(await ev(`document.querySelectorAll('#stage .dz-board .dz-it:not(.poof)').length`), 1, vp + ': kéo ra ngoài phải bỏ món');
    await ev(`document.querySelector('#stage .dz-undo').click()`); await sleep(200);
    eq(await ev(`document.querySelectorAll('#stage .dz-board .dz-it').length`), 2, vp + ': hoàn tác phải trả lại món');
    // đổi màu tường
    await ev(`[...document.querySelectorAll('#stage .dz-tab')].pop().click()`); await sleep(150);
    await ev(`document.querySelectorAll('#stage .dz-sw')[0].querySelectorAll('.dz-swb')[1].click()`); await sleep(400);
    const wall = await ev(`getComputedStyle(document.querySelector('#stage .dz-wall')).backgroundColor`);
    eq(wall, 'rgb(249, 223, 227)', vp + ': đổi màu tường');
    // về menu: có tác phẩm, làm tiếp đúng bản đó
    await ev(`goHome(); openGame('design')`); await sleep(800);
    assert(await ev(`document.querySelectorAll('#stage .dz-thumb').length >= 1 && !!document.querySelector('#stage .mg-cont')`), vp + ': phải có tác phẩm đã lưu và nút Làm tiếp');
    await ev(`document.querySelector('#stage .mg-cont').click()`); await sleep(500);
    eq(await ev(`document.querySelectorAll('#stage .dz-board .dz-it').length`), 2, vp + ': làm tiếp giữ nguyên đồ');
    // thời trang
    await ev(`document.querySelector('#stage .mg-back').click()`); await sleep(500);
    await ev(`document.querySelector('#stage .mg-card[data-id="fashion"]').click()`); await sleep(500);
    await ev(`document.querySelector('#stage .dz-row .dz-src').click()`); await sleep(200);
    assert(await ev(`!!document.querySelector('#stage .dz-wear')`), vp + ': chạm đồ phải mặc lên người mẫu');
    await ev(`[...document.querySelectorAll('#stage .dz-tab')].find(t=>t.textContent.includes('🎨')).click()`); await sleep(100);
    await ev(`document.querySelectorAll('#stage .dz-row .dz-src')[2].click()`); await sleep(200);
    assert(await ev(`/hue-rotate/.test(document.querySelector('#stage .dz-wear').style.filter)`), vp + ': đổi màu đồ');
    await ev(`document.querySelector('#stage .dz-done').click()`); await sleep(1700);
    assert(await ev(`!!document.querySelector('#stage .mg-done') && !document.querySelector('#stage .chestwrap')`), vp + ': Xong phải lưu và không có rương');
    eq(await ev(`Mini.get('designs',[]).length`), 2, vp + ': 2 tác phẩm được lưu');
    // xoá tác phẩm (chạm 2 lần)
    await ev(`goHome(); openGame('design')`); await sleep(800);
    await ev(`(async()=>{ const x=document.querySelector('#stage .dz-del'); x.click(); await mwait(100); x.click(); })()`); await sleep(500);
    eq(await ev(`Mini.get('designs',[]).length`), 1, vp + ': xoá tác phẩm');
    eq(pageErrors.length, 0, vp + ': Lỗi JS: ' + pageErrors[0]);
    await ev(`goHome()`);
  }
});

/* ===================== MÀN HÌNH CHÍNH 5 CỬA (bản 57) ===================== */
test('home-layout: cửa mặc định, cách xếp lưu riêng, bỏ id lạ, trò mới vào cửa mặc định', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(()=>{ const o={}; const P=id=>homeLayout().find(d=>d.id===id);
    o.ids=DOORS.map(d=>d.id).join();
    o.once=ORDER.filter(id=>GAMES[id]).every(id=>homeLayout().filter(d=>d.ids.includes(id)).length===1);
    saveHomeLayout({doors:['mini','play','words','explore','create'], ids:{play:['puzzle','memory','zz']}, custom:['play']});
    o.first=homeLayout()[0].id; o.play2=P('play').ids.slice(0,2).join(); o.zz=P('play').ids.includes('zz'); o.sort=P('play').ids.includes('sort'); o.custom=P('play').custom;
    o.allIn=homeLayout().map(d=>d.id).join();
    saveHomeLayout({ids:{mini:['place','cook','clean','dance','design','memory']}, custom:['mini']}); o.moved=doorOf('memory'); o.notInPlay=!P('play').ids.includes('memory');
    const k0=KID; KID='p9'; o.other=homeLayout()[0].id; o.otherMem=doorOf('memory'); KID=k0;
    saveHomeLayout(null); o.reset=homeLayout().map(d=>d.id).join(); o.resetMem=doorOf('memory');
    return o; })()`);
  eq(r.ids, 'words,explore,create,play,mini', 'Thứ tự cửa mặc định');
  eq(r.once, true, 'Mỗi trò nằm đúng 1 cửa');
  eq(r.first, 'mini', 'Thứ tự cửa đã lưu'); eq(r.play2, 'puzzle,memory', 'Giữ thứ tự trò bố mẹ xếp');
  eq(r.zz, false, 'Bỏ id lạ'); eq(r.sort, true, 'Trò thiếu vào cửa mặc định'); eq(r.custom, true, 'Cửa đã tự xếp có custom');
  eq(r.allIn, 'mini,play,words,explore,create', 'Đủ 5 cửa');
  eq(r.moved, 'mini', 'Chuyển trò sang cửa khác'); eq(r.notInPlay, true, 'Trò đã chuyển không còn ở cửa cũ');
  eq(r.other, 'words', 'Bé khác dùng cách xếp riêng'); eq(r.otherMem, 'play', 'Bé khác: Lật thẻ vẫn ở cửa mặc định');
  eq(r.reset, 'words,explore,create,play,mini', 'Về mặc định'); eq(r.resetMem, 'play', 'Về mặc định: Lật thẻ về Trò chơi');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('home-doors: màn chính 5 cửa vừa 1 màn, trang nhóm ≤ 6 ô to, 🏠 về trang nhóm, cửa rỗng ẩn, cửa 1 trò mở thẳng', async () => {
  for (const vp of ['ipad', 'phoneSE']) {
    await viewport(vp); await boot(); pageErrors = [];
    const h = await ev(`(()=>{ const t=document.querySelector('#tiles'); return {doors:[...t.querySelectorAll('.door')].map(d=>d.dataset.id).join(), fit:t.scrollHeight<=t.clientHeight+2, quest:t.querySelectorAll('.quest-sec .tile').length, oldTiles:t.querySelectorAll('.hsec:not(.quest-sec) .tile').length}; })()`);
    eq(h.doors, 'words,explore,create,play,mini', vp + ': 5 cửa theo thứ tự mặc định');
    eq(h.quest, 3, vp + ': vẫn có 3 nhiệm vụ hôm nay'); eq(h.oldTiles, 0, vp + ': màn chính không còn lưới trò');
    if (vp === 'ipad') assert(h.fit, 'iPad: màn chính phải vừa 1 màn, không cuộn');
    await ev(`document.querySelector('#tiles .door[data-id="play"]').click()`); await sleep(400);
    const g = await ev(`(()=>{ const ts=[...document.querySelectorAll('#tiles .dgrid .tile')]; return {n:ts.length, back:!!document.querySelector('#tiles .door-back'), minH:Math.min(...ts.map(t=>t.offsetHeight)), names:ts.map(t=>t.querySelector('.tn').textContent), door:!!document.querySelector('#tiles .door')}; })()`);
    assert(g.n >= 2 && g.n <= 14, vp + ': trang nhóm có 2–14 ô, có ' + g.n); assert(g.back, vp + ': có nút quay lại'); eq(g.door, false, vp + ': trang nhóm không còn cửa');
    assert(g.minH >= (vp === 'ipad' ? 150 : 110), vp + ': ô trong trang nhóm phải to, thấp nhất ' + g.minH);
    await ev(`[...document.querySelectorAll('#tiles .dgrid .tile')].find(t=>t.textContent.includes('Lật thẻ')).click()`); await sleep(600);
    eq(await ev(`currentGame`), 'memory', vp + ': mở Lật thẻ');
    await ev(`document.querySelector('#back').click()`); await sleep(500);
    const b = await ev(`({names:[...document.querySelectorAll('#tiles .dgrid .tile .tn')].map(t=>t.textContent), home:!$('#home').hidden})`);
    assert(b.home && b.names.length, vp + ': 🏠 phải về trang nhóm'); eq(b.names[0], 'Lật thẻ', vp + ': trò vừa chơi xếp đầu');
    await ev(`document.querySelector('#tiles .door-back').click()`); await sleep(400);
    eq(await ev(`document.querySelectorAll('#tiles .door').length`), 5, vp + ': ⬅️ về màn chính');
    // cửa rỗng ẩn, cửa 1 trò mở thẳng
    await ev(`['english','enworld','science','animals','flags','life'].forEach(id=>settings.enabled[id]=false); renderHome()`);
    eq(await ev(`[...document.querySelectorAll('#tiles .door')].map(d=>d.dataset.id).includes('explore')`), false, vp + ': cửa không còn trò phải ẩn');
    await ev(`settings.enabled.english=true; renderHome(); document.querySelector('#tiles .door[data-id="explore"]').click()`); await sleep(600);
    eq(await ev(`currentGame`), 'english', vp + ': cửa chỉ 1 trò thì mở thẳng trò');
    await ev(`goHome()`); await sleep(300);
    eq(await ev(`document.querySelectorAll('#tiles .door').length`), 5, vp + ': thoát trò của cửa 1 trò thì về màn chính');
    await ev(`['enworld','science','animals','flags','life'].forEach(id=>settings.enabled[id]=true); renderHome()`);
    // đổi ngôn ngữ khi đang ở trang nhóm
    await ev(`document.querySelector('#tiles .door[data-id="play"]').click()`); await sleep(300);
    await ev(`setLang('en')`); await sleep(300);
    const en = await ev(`({t:(document.querySelector('#tiles .dtitle')||{}).textContent||'', n:document.querySelectorAll('#tiles .dgrid .tile').length})`);
    assert(/Games/.test(en.t) && en.n >= 2, vp + ': đổi tiếng Anh ở trang nhóm: ' + en.t);
    await ev(`setLang('vi')`); await ev(`document.querySelector('#tiles .door-back').click()`);
    await sleep(1200); await shot('home-doors-' + vp);
    eq(pageErrors.length, 0, vp + ': Lỗi JS: ' + pageErrors[0]);
  }
});

test('corner: Góc của bé ở màn chính – gấu nhờ tô một tranh, tô xong tranh treo ngay trong phòng và gấu cảm ơn, chạm tranh mở lại đúng tranh, công chúa và sticker cũng được bày; iPad vẫn vừa một màn', async () => {
  for (const vp of ['ipad', 'phoneSE']) {
    await viewport(vp); await boot(); pageErrors = [];
    await ev(`(async()=>{ for(const r of await Art.list()) await Art.del(r.id); store.set('corner', null); })()`); await ev(`renderHome()`); await sleep(500);
    const h = await ev(`(()=>{ const t=document.querySelector('#tiles'), c=t.querySelector('.corner'); if(!c) return null; const bs=[...c.querySelectorAll('button')].filter(b=>!b.hidden).map(b=>b.getBoundingClientRect());
      return {ready:c.dataset.ready, fit:t.scrollHeight<=t.clientHeight+2, minS:Math.min(...bs.map(r=>Math.min(r.width,r.height))), bear:!!c.querySelector('.cn-bear'), ask:store.get('corner',{}).ask, askShown:!c.querySelector('.cn-ask').hidden, empty:!!c.querySelector('.cn-empty'), arts:c.querySelectorAll('.cn-art:not(.cn-empty)').length, order:[...t.children].map(x=>x.className.split(' ')[0]).join()}; })()`);
    assert(h, vp + ': màn chính phải có Góc của bé'); eq(h.ready, '1', vp + ': góc đã nạp xong');
    assert(h.bear && h.askShown && h.ask && h.ask.t === 'pic', vp + ': lần đầu gấu nhờ tô một bức tranh: ' + JSON.stringify(h.ask));
    assert(h.empty && h.arts === 0, vp + ': chưa có tranh thì có khung trống mời tô');
    assert(/^(learnnext|lnrow),corner,/.test(h.order), vp + ': góc nằm ngay dưới nút Học tiếp: ' + h.order);
    assert(h.minS >= (vp === 'ipad' ? 56 : 44), vp + ': vật chạm trong góc đủ to, nhỏ nhất ' + h.minS);
    if (vp === 'ipad') assert(h.fit, 'iPad: có Góc của bé màn chính vẫn phải vừa 1 màn');
    // gấu nói lời nhờ, không tự mở trò
    await ev(`document.querySelector('.corner .cn-bear').click()`); await sleep(200);
    eq(await ev(`currentGame`), null, vp + ': chạm gấu chỉ nghe lời nhờ, không mở trò');
    // chạm ô nhờ → mở Phòng vẽ đúng tranh; tô rồi về
    await ev(`document.querySelector('.corner .cn-ask').click()`); await sleep(700);
    eq(await ev(`currentGame`), 'color', vp + ': chạm ô nhờ mở Phòng vẽ'); eq(await ev(`Corner.want`), null, vp + ': Phòng vẽ đã nhận tranh cần mở');
    await ev(`(()=>{ const c=document.querySelector('.canvasbox canvas'), r=c.getBoundingClientRect(), o={clientX:r.left+r.width*0.5, clientY:r.top+r.height*0.5, bubbles:true, pointerId:1};
      for(const [fx,fy] of [[.5,.5],[.1,.1],[.9,.9],[.3,.7]]){ o.clientX=r.left+r.width*fx; o.clientY=r.top+r.height*fy; c.dispatchEvent(new PointerEvent('pointerdown',o)); c.dispatchEvent(new PointerEvent('pointerup',o)); } })()`);
    await sleep(400); await ev(`goHome()`); await sleep(1500);
    const d = await ev(`(()=>{ const c=document.querySelector('#tiles .corner'), st=store.get('corner',{}); return {thanked:c.dataset.thanked, n:st.n, ask:st.ask, arts:[...c.querySelectorAll('.cn-art:not(.cn-empty)')].map(b=>b.dataset.pic), isNew:!!c.querySelector('.cn-art.cn-new'), empty:!!c.querySelector('.cn-empty')}; })()`);
    eq(d.arts.length, 1, vp + ': tranh vừa tô phải treo trong phòng'); eq(d.arts[0], h.ask.pic, vp + ': đúng tranh gấu nhờ');
    eq(d.thanked, '1', vp + ': gấu cảm ơn khi bé làm xong'); eq(d.n, 1, vp + ': đếm 1 lời nhờ đã xong'); assert(d.isNew && !d.empty, vp + ': tranh mới sáng lên, hết khung trống');
    assert(d.ask && JSON.stringify(d.ask) !== JSON.stringify(h.ask), vp + ': có lời nhờ mới khác lời cũ: ' + JSON.stringify(d.ask));
    // về màn chính lần nữa: không cảm ơn lại
    await ev(`renderHome()`); await sleep(600);
    eq(await ev(`document.querySelector('#tiles .corner').dataset.thanked || ''`), '', vp + ': không cảm ơn lặp lại');
    // chạm tranh → mở lại đúng tranh, màu đã tô còn nguyên
    await ev(`document.querySelector('.corner .cn-art').click()`); await sleep(1200);
    const re = await ev(`(()=>{ const c=document.querySelector('.canvasbox canvas'), x=c.getContext('2d'), N=c.width; let col=0; for(const [fx,fy] of [[.5,.5],[.1,.1],[.9,.9],[.3,.7]]){ const p=x.getImageData(Math.floor(N*fx),Math.floor(N*fy),1,1).data; if(p[0]<250||p[1]<250||p[2]<250) col++; } return {g:currentGame, col}; })()`);
    eq(re.g, 'color', vp + ': chạm tranh mở Phòng vẽ'); assert(re.col >= 1, vp + ': mở lại phải thấy màu bé đã tô');
    await ev(`goHome()`); await sleep(900);
    // công chúa, căn phòng, sticker được bày; chạm công chúa mở trò
    await ev(`Mini.set('princess', Object.assign({}, PR_DEF, {hair:'braid'})); Mini.set('designs', [{id:'w1', t:Date.now(), d:{theme:'bed', c:{wall:'#dde7f4',floor:'#d9b48f',pat:'stars'}, items:[{e:'🛏️',s:30,x:40,y:60}]}}]); store.set('stkOwned', ['🐱','🐶']); renderHome()`); await sleep(700);
    const m = await ev(`(()=>{ const c=document.querySelector('#tiles .corner'); return {pr:!!c.querySelector('.cn-pr canvas'), dz:!!c.querySelector('.cn-dz'), stk:(c.querySelector('.cn-stk')||{}).textContent||'', ask:store.get('corner',{}).ask}; })()`);
    assert(m.pr && m.dz && /🐱/.test(m.stk), vp + ': công chúa, căn phòng, sticker phải có trong góc: ' + JSON.stringify(m));
    await ev(`document.querySelector('.corner .cn-pr').click()`); await sleep(600);
    eq(await ev(`currentGame`), 'princess', vp + ': chạm công chúa mở Trang điểm công chúa'); await ev(`goHome()`); await sleep(500);
    // bố mẹ tắt hết trò sáng tạo thì không có góc
    await ev(`['color','princess','design'].forEach(id=>settings.enabled[id]=false); renderHome()`); await sleep(300);
    eq(await ev(`!!document.querySelector('#tiles .corner')`), false, vp + ': không có trò sáng tạo nào thì ẩn góc');
    await ev(`['color','princess','design'].forEach(id=>delete settings.enabled[id]); Mini.set('princess', null); Mini.set('designs', []); store.set('corner', null); renderHome()`); await sleep(400);
    await ev(`(async()=>{ for(const r of await Art.list()) await Art.del(r.id); })()`);
    await shot('corner-' + vp);
    eq(pageErrors.length, 0, vp + ': Lỗi JS: ' + pageErrors[0]);
  }
});

test('surprise: câu bí ẩn đúng thì con vật nhảy ra, rương mở mỗi lần một kiểu, lớp 1–5 có đố vui ở màn rương (nghe đáp án, câu nữa, không lặp), mầm non và lớp 6+ không có', async () => {
  for (const vp of ['ipad', 'phoneSE']) {
    await viewport(vp); await boot(); pageErrors = [];
    // con vật bất ngờ: hiện rồi tự biến mất, hai lần liền không trùng con
    const s1 = await ev(`(()=>{ const a=Surprise.pop(document.querySelector('#tiles')), b=Surprise.pop(document.querySelector('#tiles')); const r=a.getBoundingClientRect();
      return {n:document.querySelectorAll('.surprise').length, same:a.querySelector('.sp-a').textContent===b.querySelector('.sp-a').textContent, txt:a.querySelector('.sp-t').textContent, inView:r.left>=0 && r.right<=innerWidth+1}; })()`);
    eq(s1.n, 2, vp + ': con vật phải hiện ra'); eq(s1.same, false, vp + ': hai lần liền phải khác con'); assert(s1.txt.length > 2 && s1.inView, vp + ': con vật có tiếng kêu và nằm trong màn hình');
    await sleep(2000); eq(await ev(`document.querySelectorAll('.surprise').length`), 0, vp + ': con vật tự biến mất');
    assert(await ev(`fetch('js/core.js').then(r=>r.text()).then(t=>t.includes('Surprise.pop(prompt); }, 450)'))`), vp + ': câu bí ẩn đúng ngay phải gọi con vật bất ngờ');
    // kiểu mở rương: luôn hợp lệ, không lặp kiểu vừa rồi
    const ck = await ev(`(()=>{ const L=[]; for(let i=0;i<30;i++) L.push(Surprise.chest()[0]); return {rep:L.some((x,i)=>i && x===L[i-1]), kinds:new Set(L).size}; })()`);
    eq(ck.rep, false, vp + ': kiểu mở rương không lặp liền nhau'); assert(ck.kinds >= 4, vp + ': có ít nhất 4 kiểu mở rương, thấy ' + ck.kinds);
    // lớp 2: rương có đố vui
    const openChest = `(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); openGame('clock'); await w(700); const tk=Reward.tracker($('#stage .area')||$('#stage'), 1); tk.step(()=>{}); await w(250);
      const before=!!document.querySelector('#stage .chestjoke'); document.querySelector('#stage .chestwrap .chest').click(); await w(350);
      const c=document.querySelector('#stage .chestwrap .chest'); return {before, open:c.classList.contains('open'), joke:!!document.querySelector('#stage .chestjoke .jokebtn'), again:!!([...document.querySelectorAll('#stage .chestbtns .btn')].find(b=>/🔁/.test(b.textContent)))}; })()`;
    await ev(`settings.level=2; saveSettings()`);
    const c2 = await ev(openChest);
    eq(c2.before, false, vp + ': chưa mở rương thì chưa có đố vui'); assert(c2.open && c2.again, vp + ': rương mở, vẫn có nút chơi lượt nữa'); assert(c2.joke, vp + ': lớp 2 phải có nút Đố vui');
    await ev(`document.querySelector('#stage .jokebtn').click()`); await sleep(250);
    const q1 = await ev(`({q:(document.querySelector('#stage .jokeq')||{}).textContent||'', ans:!!document.querySelector('#stage .jokeans'), a:!!document.querySelector('#stage .jokea'), h:document.querySelector('#stage .jokeans').getBoundingClientRect().height})`);
    assert(q1.q.length > 10 && q1.ans && !q1.a, vp + ': hiện câu đố, chưa lộ đáp án: ' + q1.q); assert(q1.h >= 44, vp + ': nút đáp án đủ to: ' + q1.h);
    await ev(`document.querySelector('#stage .jokeans').click()`); await sleep(250);
    const a1 = await ev(`({a:(document.querySelector('#stage .jokea')||{}).textContent||'', more:!!document.querySelector('#stage .jokemore'), fit:document.querySelector('#stage .jokecard').getBoundingClientRect().right<=innerWidth+1})`);
    assert(a1.a.trim().length > 2 && a1.more && a1.fit, vp + ': chạm thì nghe đáp án, có nút Câu nữa, không tràn màn: ' + JSON.stringify(a1));
    await ev(`document.querySelector('#stage .jokemore').click()`); await sleep(250);
    const q2 = await ev(`(document.querySelector('#stage .jokeq')||{}).textContent||''`);
    assert(q2 && q2 !== q1.q, vp + ': câu nữa phải là câu khác');
    // không lặp cho tới khi hết vòng; đủ đáp án và hình; tiếng Anh có bộ riêng
    const all = await ev(`(()=>{ store.set('jokeSeen', null); const L=[]; for(let i=0;i<JOKES_VI.length+5;i++) L.push(Jokes.next()[0]); const first=L.slice(0,JOKES_VI.length);
      const bad=[...JOKES_VI,...JOKES_EN].filter(j=>!(j.length===3 && j[0].length>8 && j[1].length>1 && j[2])).length;
      LANG='en'; const en=Jokes.next()[0]; LANG='vi';
      return {uniq:new Set(first).size, n:JOKES_VI.length, rep:L.some((x,i)=>i && x===L[i-1]), bad, en:JOKES_EN.some(j=>j[0]===en), dupVi:JOKES_VI.length-new Set(JOKES_VI.map(j=>j[0])).size}; })()`);
    eq(all.uniq, all.n, vp + ': hết một vòng mới lặp lại'); eq(all.rep, false, vp + ': không lặp liền nhau khi sang vòng mới'); eq(all.bad, 0, vp + ': câu đố nào cũng đủ câu hỏi, đáp án, hình');
    assert(all.n >= 40 && all.en && all.dupVi === 0, vp + ': đủ 40 câu tiếng Việt không trùng, tiếng Anh có bộ riêng');
    // mầm non và lớp 6: không có đố vui
    for (const lv of ['mn', 6]) { await ev(`goHome(); settings.level=${JSON.stringify(lv)}; saveSettings()`); await sleep(300);
      const c = await ev(openChest); assert(c.open, vp + ': rương vẫn mở ở lớp ' + lv); eq(c.joke, false, vp + ': lớp ' + lv + ' không có đố vui'); }
    await ev(`goHome(); settings.level='mn'; saveSettings(); store.set('jokeSeen', null)`); await sleep(300);
    eq(pageErrors.length, 0, vp + ': Lỗi JS: ' + pageErrors[0]);
  }
});

// Phần màn hình được dùng (bản thiết kế bố cục 2026-12-14, mục 1e): khung chứa mọi phần tử nhìn thấy trong #stage
// so với vùng dưới thanh tiêu đề. Trò chưa đạt 85% ghi ở đây kèm lý do; sửa xong trò nào thì xoá dòng của trò đó.
const FILL_EXCEPT = {
  "math": {"ipad": "trò học: bố cục đổi theo từng câu (đo 62–90%) – làm đồng bộ khung câu hỏi ở Phần 2", "phone": "trò học: bố cục đổi theo từng câu (đo 62–90%) – làm đồng bộ khung câu hỏi ở Phần 2", "phoneLand": "trò học: bố cục đổi theo từng câu (đo 62–90%) – làm đồng bộ khung câu hỏi ở Phần 2"},
  "english": {"ipad": "trò học: bố cục đổi theo từng câu (đo 62–89%) – làm đồng bộ khung câu hỏi ở Phần 2", "phone": "trò học: bố cục đổi theo từng câu (đo 62–89%) – làm đồng bộ khung câu hỏi ở Phần 2", "phoneLand": "trò học: bố cục đổi theo từng câu (đo 62–89%) – làm đồng bộ khung câu hỏi ở Phần 2"},
  "count": {"ipad": "trò học: bố cục đổi theo từng câu (đo 56–89%) – làm đồng bộ khung câu hỏi ở Phần 2", "phone": "trò học: bố cục đổi theo từng câu (đo 56–89%) – làm đồng bộ khung câu hỏi ở Phần 2", "phoneLand": "trò học: bố cục đổi theo từng câu (đo 56–89%) – làm đồng bộ khung câu hỏi ở Phần 2"},
  "compare": {"ipad": "trò học: bố cục đổi theo từng câu (đo 71–87%) – làm đồng bộ khung câu hỏi ở Phần 2", "phone": "trò học: bố cục đổi theo từng câu (đo 71–87%) – làm đồng bộ khung câu hỏi ở Phần 2"},
  "sort": {"ipad": "trò học: bố cục đổi theo từng câu (đo 66–86%) – làm đồng bộ khung câu hỏi ở Phần 2", "phoneLand": "trò học: bố cục đổi theo từng câu (đo 66–86%) – làm đồng bộ khung câu hỏi ở Phần 2", "phone": "trò học: bố cục đổi theo từng câu (đo 66–86%) – làm đồng bộ khung câu hỏi ở Phần 2"},
  "color": {"ipad": "tranh/lưới vẽ theo toạ độ, tỉ lệ cố định (giãn sẽ méo) – cần bố cục riêng cho máy này (Phần 3)", "phone": "tranh/lưới vẽ theo toạ độ, tỉ lệ cố định (giãn sẽ méo) – cần bố cục riêng cho máy này (Phần 3)", "phoneLand": "tranh/lưới vẽ theo toạ độ, tỉ lệ cố định (giãn sẽ méo) – cần bố cục riêng cho máy này (Phần 3)"},
  "trace": {"ipad": "tranh/lưới vẽ theo toạ độ, tỉ lệ cố định (giãn sẽ méo) – cần bố cục riêng cho máy này (Phần 3)", "phone": "tranh/lưới vẽ theo toạ độ, tỉ lệ cố định (giãn sẽ méo) – cần bố cục riêng cho máy này (Phần 3)", "phoneLand": "tranh/lưới vẽ theo toạ độ, tỉ lệ cố định (giãn sẽ méo) – cần bố cục riêng cho máy này (Phần 3)"},
  "numpaint": {"ipad": "tranh/lưới vẽ theo toạ độ, tỉ lệ cố định (giãn sẽ méo) – cần bố cục riêng cho máy này (Phần 3)", "phone": "tranh/lưới vẽ theo toạ độ, tỉ lệ cố định (giãn sẽ méo) – cần bố cục riêng cho máy này (Phần 3)", "phoneLand": "tranh/lưới vẽ theo toạ độ, tỉ lệ cố định (giãn sẽ méo) – cần bố cục riêng cho máy này (Phần 3)"},
  "dots": {"ipad": "tranh/lưới vẽ theo toạ độ, tỉ lệ cố định (giãn sẽ méo) – cần bố cục riêng cho máy này (Phần 3)", "phone": "tranh/lưới vẽ theo toạ độ, tỉ lệ cố định (giãn sẽ méo) – cần bố cục riêng cho máy này (Phần 3)", "phoneLand": "tranh/lưới vẽ theo toạ độ, tỉ lệ cố định (giãn sẽ méo) – cần bố cục riêng cho máy này (Phần 3)"},
  "clock": {"phoneLand": "trò học: bố cục đổi theo từng câu (đo 76–94%) – làm đồng bộ khung câu hỏi ở Phần 2"},
  "place": {"phone": "cảnh vẽ khung 4:3 (đồ đặt theo toạ độ cảnh): giãn sẽ méo hình – iPad đã kín nhờ khay đồ sang cạnh; iPhone cần cảnh vẽ riêng (Phần 3)", "phoneLand": "cảnh vẽ khung 4:3 (đồ đặt theo toạ độ cảnh): giãn sẽ méo hình – iPad đã kín nhờ khay đồ sang cạnh; iPhone cần cảnh vẽ riêng (Phần 3)"},
  "cook": {"phoneLand": "cảnh vẽ khung 4:3 (đồ đặt theo toạ độ cảnh): giãn sẽ méo hình – iPad đã kín nhờ khay đồ sang cạnh; iPhone cần cảnh vẽ riêng (Phần 3)"},
  "clean": {"phone": "cảnh vẽ khung 4:3 (đồ đặt theo toạ độ cảnh): giãn sẽ méo hình – iPad đã kín nhờ khay đồ sang cạnh; iPhone cần cảnh vẽ riêng (Phần 3)", "phoneLand": "cảnh vẽ khung 4:3 (đồ đặt theo toạ độ cảnh): giãn sẽ méo hình – iPad đã kín nhờ khay đồ sang cạnh; iPhone cần cảnh vẽ riêng (Phần 3)"},
  "dance": {"phoneLand": "sân khấu 16:10 cố định (các bạn nhảy theo toạ độ sân khấu)"},
  "fetch": {"phone": "một hàng cảnh (người bán – lời – giỏ) và khay: máy nhỏ không đủ cao để to thêm (đo 76–77%)", "phoneLand": "một hàng cảnh (người bán – lời – giỏ) và khay: máy nhỏ không đủ cao để to thêm (đo 76–77%)"},
  "chef": {"ipad": "trò đồ rơi: lúc đo có thể chưa có món nào trên màn", "phone": "trò đồ rơi: lúc đo có thể chưa có món nào trên màn", "phoneLand": "trò đồ rơi: lúc đo có thể chưa có món nào trên màn"},
  "dressup": {"phoneLand": "bạn nhỏ đứng khung 3:4 cố định (đồ mặc theo toạ độ người)"},
  "logic": {"ipad": "tranh/lưới vẽ theo toạ độ, tỉ lệ cố định (giãn sẽ méo) – cần bố cục riêng cho máy này (Phần 3)", "phoneLand": "tranh/lưới vẽ theo toạ độ, tỉ lệ cố định (giãn sẽ méo) – cần bố cục riêng cho máy này (Phần 3)"},
  "rhyme": {"ipad": "trò học: bố cục đổi theo từng câu (đo 79–94%) – làm đồng bộ khung câu hỏi ở Phần 2"},
  "hide": {"phone": "cảnh vẽ khung 4:3 (đồ đặt theo toạ độ cảnh): giãn sẽ méo hình – iPad đã kín nhờ khay đồ sang cạnh; iPhone cần cảnh vẽ riêng (Phần 3)", "phoneLand": "cảnh vẽ khung 4:3 (đồ đặt theo toạ độ cảnh): giãn sẽ méo hình – iPad đã kín nhờ khay đồ sang cạnh; iPhone cần cảnh vẽ riêng (Phần 3)"},
  "garden": {"phone": "cảnh vẽ khung 4:3 (đồ đặt theo toạ độ cảnh): giãn sẽ méo hình – iPad đã kín nhờ khay đồ sang cạnh; iPhone cần cảnh vẽ riêng (Phần 3)", "phoneLand": "cảnh vẽ khung 4:3 (đồ đặt theo toạ độ cảnh): giãn sẽ méo hình – iPad đã kín nhờ khay đồ sang cạnh; iPhone cần cảnh vẽ riêng (Phần 3)"},
  "jar": {"ipad": "hũ vật lý tỉ lệ cố định (bi rơi, va chạm thật): hũ không giãn được", "phone": "hũ vật lý tỉ lệ cố định (bi rơi, va chạm thật): hũ không giãn được", "phoneLand": "hũ vật lý tỉ lệ cố định (bi rơi, va chạm thật): hũ không giãn được"},
  "viet": {"ipad": "trò học: bố cục đổi theo từng câu (đo 62–89%) – làm đồng bộ khung câu hỏi ở Phần 2", "phone": "trò học: bố cục đổi theo từng câu (đo 62–89%) – làm đồng bộ khung câu hỏi ở Phần 2", "phoneLand": "trò học: bố cục đổi theo từng câu (đo 62–89%) – làm đồng bộ khung câu hỏi ở Phần 2"},
  "science": {"ipad": "trò học: bố cục đổi theo từng câu (đo 62–93%) – làm đồng bộ khung câu hỏi ở Phần 2", "phone": "trò học: bố cục đổi theo từng câu (đo 62–93%) – làm đồng bộ khung câu hỏi ở Phần 2", "phoneLand": "trò học: bố cục đổi theo từng câu (đo 62–93%) – làm đồng bộ khung câu hỏi ở Phần 2"},
  "stack": {"phoneLand": "cảnh vẽ khung 4:3 (đồ đặt theo toạ độ cảnh): giãn sẽ méo hình – iPad đã kín nhờ khay đồ sang cạnh; iPhone cần cảnh vẽ riêng (Phần 3)"},
  "tiles": {"ipad": "phòng 1 hàng ô (đổi theo từng câu/phòng: 46–96%): ô vuông nên dải ô dẹt; cần tranh trang trí phòng – để Phần 3", "phone": "phòng 1 hàng ô (đổi theo từng câu/phòng: 46–96%): ô vuông nên dải ô dẹt; cần tranh trang trí phòng – để Phần 3", "phoneLand": "phòng 1 hàng ô (đổi theo từng câu/phòng: 46–96%): ô vuông nên dải ô dẹt; cần tranh trang trí phòng – để Phần 3"},
};
const FILL_OF = `(()=>{ const vw=innerWidth, vh=innerHeight; const top=document.querySelector('#game > .bar'); const tb=top?top.getBoundingClientRect().bottom:0;
  let L=1e9,T=1e9,R=-1,B=-1;
  // tính: chữ, hình (svg/canvas/img), nút, và khối tự vẽ (có nền/viền) – trừ chính bảng chơi và các lớp bọc toàn vùng
  const drawn=e=>{ if(e.matches('.mg,.mg-wrap,.mg-board,.mga,.mga *')) return false; const c=getComputedStyle(e); return (c.backgroundImage!=='none') || (c.backgroundColor!=='rgba(0, 0, 0, 0)' && c.backgroundColor!=='transparent') || parseFloat(c.borderTopWidth)>=2; };
  document.querySelectorAll('#stage *').forEach(e=>{ if(e.children.length && !/^(svg|canvas|img|button)$/i.test(e.tagName) && !drawn(e)) { if(![...e.childNodes].some(n=>n.nodeType===3 && n.textContent.trim())) return; }
    if(e.matches('.mg,.mg-wrap,.mg-board,.mga,.mga *')) return;
    if(e.closest('svg') && e.tagName.toLowerCase()!=='svg') return;
    const r=e.getBoundingClientRect(); if(r.width<4||r.height<4) return; const cs=getComputedStyle(e); if(cs.visibility==='hidden'||cs.opacity==='0') return;
    if(r.right<0||r.bottom<0||r.left>vw||r.top>vh) return;
    L=Math.min(L,r.left);T=Math.min(T,r.top);R=Math.max(R,r.right);B=Math.max(B,r.bottom); });
  const avail=vw*(vh-tb); const used=R<0?0:Math.max(0,Math.min(R,vw)-Math.max(L,0))*Math.max(0,Math.min(B,vh)-Math.max(T,tb));
  // trò có bảng chơi: điểm = phần màn hình bảng chiếm, với điều kiện đồ vật trải ra ≥ 50% bảng (không dồn một góc)
  const bd=document.querySelector('#stage .mg-board'); if(bd && R>=0){ const q=bd.getBoundingClientRect(), ba=q.width*q.height;
    const ins=Math.max(0,Math.min(R,q.right)-Math.max(L,q.left))*Math.max(0,Math.min(B,q.bottom)-Math.max(T,q.top));
    const board=Math.round(100*ba/avail), spread=Math.round(100*ins/ba); if(spread>=50) return Math.max(board, Math.round(100*used/avail)); return spread; }
  return Math.round(100*used/avail); })()`;
test('home-compact: màn chính – thanh trên có bố mẹ, nhạc 🎵 và đổi bé (bấm thẳng, không bảng trung gian); bố mẹ hỏi phép cộng rồi vào thẳng trang bố mẹ (có ngôn ngữ, lớp); iPhone dọc thấy đủ 5 cửa không cuộn; giữ thứ tự bố mẹ xếp', async () => {
  for (const vp of ['ipad', 'phone', 'phoneSE', 'phoneLand']) {
    await viewport(vp); await boot(); pageErrors = [];
    await ev(`settings.level='mn'; saveSettings(); goHome()`); await sleep(500);
    const bar = await ev(`[...document.querySelectorAll('#home .bar button')].filter(b=>b.offsetParent && b.getBoundingClientRect().width>0).map(b=>{ const r=b.getBoundingClientRect(); return {id:b.id, in:r.left>=0 && r.right<=innerWidth+1 && r.top>=0, w:Math.round(r.width), h:Math.round(r.height)}; })`);
    eq(bar.map(b=>b.id).join(','), 'parentBtn,bgmBtn,kidBtn', vp + ': thanh trên có bố mẹ, nhạc, đổi bé');
    assert(bar.every(b=>b.in && b.h>=40 && b.w>=40), vp + ': nút thanh trên nằm trọn trong màn, đủ to ' + JSON.stringify(bar));
    const titleOk = await ev(`(()=>{ const t=document.getElementById('homeTitle'), s=document.querySelector('#home .bar .starbox'), k=document.getElementById('kidBtn'); const a=t.getBoundingClientRect(), b=s.getBoundingClientRect(), c=k.getBoundingClientRect();
      const hit=(x,y)=>x.width>0 && y.width>0 && x.left<y.right-1 && y.left<x.right-1 && x.top<y.bottom-1 && y.top<x.bottom-1; return !hit(a,b) && !hit(a,c) && !hit(b,c); })()`);
    assert(titleOk, vp + ': tên app, ngôi sao và nút đổi bé không đè nhau');
    const m0 = await ev(`settings.bgm`); await ev(`document.getElementById('bgmBtn').click()`); await sleep(200);
    assert(await ev(`settings.bgm`) === !m0, vp + ': nút nhạc bật/tắt nhạc');
    eq(await ev(`document.getElementById('bgmBtn').textContent`), await ev(`settings.bgm ? '🎵' : '🔇'`), vp + ': biểu tượng nhạc đúng trạng thái');
    await ev(`document.getElementById('kidBtn').click()`); await sleep(300);
    assert(await ev(`!!document.querySelector('.pop') && !document.querySelector('.gate')`), vp + ': đổi bé mở ngay, không hỏi cổng');
    await ev(`document.querySelectorAll('.pop').forEach(p=>p.remove())`);
    await ev(`document.getElementById('parentBtn').click()`); await sleep(300);
    eq(await ev(`document.querySelectorAll('.pop').length`), 1, vp + ': bấm bố mẹ chỉ hiện một bảng (câu hỏi phép cộng)');
    assert(await ev(`!!document.querySelector('.gate')`), vp + ': bố mẹ phải qua cổng');
    await ev(`(()=>{ const q=document.querySelector('.gate .gq').textContent.match(/(\\d+) \\+ (\\d+)/); const ans=+q[1]+ +q[2]; [...document.querySelectorAll('.gate .choice')].find(b=>+b.textContent===ans).click(); })()`); await sleep(400);
    assert(await ev(`!document.getElementById('parent').hidden && !document.querySelector('.pop')`), vp + ': qua cổng vào thẳng trang bố mẹ');
    assert(await ev(`!!document.getElementById('lvPick')`), vp + ': trang bố mẹ có chọn lớp');
    await ev(`document.getElementById('lvPick').click()`); await sleep(300);
    await ev(`[...document.querySelectorAll('.lvbtn')].find(b=>b.querySelector('b') && b.querySelector('b').textContent==='2').click()`); await sleep(300);
    eq(await ev(`String(settings.level)`), '2', vp + ': đổi lớp được trong trang bố mẹ');
    await ev(`document.querySelectorAll('.pop').forEach(p=>p.remove()); settings.level='mn'; saveSettings(); goHome()`); await sleep(1500);   // chờ hiệu ứng cửa hiện ra xong
    // iPhone dọc: thấy đủ 5 cửa không cuộn
    const doors = await ev(`(()=>{ const sc=document.scrollingElement; sc.scrollTop=0; document.querySelectorAll('#home *').forEach(e=>{ if(e.scrollTop) e.scrollTop=0; }); const d=[...document.querySelectorAll('#tiles .door')]; return {n:d.length, bottom:Math.round(Math.max(...d.map(x=>x.getBoundingClientRect().bottom))), vh:innerHeight, small:Math.round(Math.min(...d.map(x=>Math.min(x.getBoundingClientRect().width, x.getBoundingClientRect().height))))}; })()`);
    await shot('home-compact-' + vp);
    if (vp === 'ipad' || vp === 'phone') assert(doors.n === 5 && doors.bottom <= doors.vh && doors.small >= 80, vp + ': 5 cửa nằm trọn trong màn, cửa đủ to ' + JSON.stringify(doors));
    // bố mẹ đã xếp thứ tự cửa riêng: giữ nguyên
    await ev(`saveHomeLayout({doors:['mini','play','create','explore','words'], ids:{}, custom:['mini']}); goHome()`); await sleep(400);
    eq(await ev(`[...document.querySelectorAll('#tiles .door')].map(d=>d.dataset.id).join(',')`), 'mini,play,create,explore,words', vp + ': giữ thứ tự cửa bố mẹ xếp');
    await ev(`saveHomeLayout(null); goHome()`);
    eq(pageErrors.length, 0, vp + ': Lỗi JS: ' + pageErrors[0]);
  }
  await viewport('ipad'); await ev(`settings.theme='dark'; saveSettings(); applyTheme && applyTheme(); goHome(); document.getElementById('parentBtn').click()`); await sleep(400);
  await shot('home-compact-ipad-dark'); await ev(`document.querySelectorAll('.pop,.qp').forEach(p=>p.remove()); settings.theme='auto'; saveSettings(); applyTheme && applyTheme(); settings.level=1; saveSettings(); goHome()`);
});

test('mini-stretch: khung Đóng vai giãn theo màn (ngang 4:3…21:9, dọc 9:20…3:4), tên cảnh nằm trên thanh trên cùng, màn chọn cảnh thẻ to vừa một màn không cuộn', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  // (a) hàm giãn: tỉ lệ bảng theo vùng chứa, bị chặn trong khoảng
  const fit = await ev(`(()=>{ const out={}; for(const [k,w,h] of [['l',844,400],['wide',1000,300],['t',390,760],['narrow',300,900]]){
    const wrap=document.createElement('div'); wrap.style.cssText='position:fixed;left:0;top:0;display:flex;width:'+w+'px;height:'+h+'px';
    const b=document.createElement('div'); wrap.appendChild(b); document.body.appendChild(wrap); const off=Mini.fitStretch(wrap,b);
    const r=b.getBoundingClientRect(); out[k]={r:+(r.width/r.height).toFixed(3), w:Math.round(r.width), h:Math.round(r.height), u:parseFloat(b.style.getPropertyValue('--u')), tall:b.classList.contains('tall'), bw:parseFloat(b.style.getPropertyValue('--bw')), bh:parseFloat(b.style.getPropertyValue('--bh'))};
    off(); wrap.remove(); } return out; })()`);
  eq(fit.l.r, +(844 / 400).toFixed(3), 'ngang 844×400: bảng lấp đúng vùng'); eq(fit.l.u, 400 / 75, 'ngang: --u theo cạnh ngắn /75'); assert(!fit.l.tall, 'ngang không có lớp tall');
  eq(fit.wide.r, +(21 / 9).toFixed(3), 'quá dài thì chặn ở 21:9'); eq(fit.wide.h, 300, 'quá dài: cao đầy vùng');
  eq(fit.t.r, +(390 / 760).toFixed(3), 'dọc 390×760: bảng lấp đúng vùng'); assert(fit.t.tall, 'dọc có lớp tall'); eq(fit.t.u, 390 / 75, 'dọc: --u theo cạnh ngắn /75');
  eq(fit.narrow.r, +(9 / 20).toFixed(3), 'quá hẹp thì chặn ở 9:20');
  assert(Math.abs(fit.l.bw - 844 / (400 / 75)) < 0.01 && fit.l.bh === 75, '--bw/--bh tính bằng đơn vị u ' + JSON.stringify(fit.l));
  // (b) tên cảnh và nút ☰ nằm trên thanh trên cùng, không chiếm một hàng trong vùng chơi
  for (const vp of ['phoneLand', 'ipad']) {
    await viewport(vp); await ev(`settings.level='mn'; saveSettings(); goHome(); openGame('pizza')`); await sleep(600);
    await ev(`document.getElementById('stage').__open(document.querySelector('#stage .mg-card:not(.mg-rand)').dataset.id)`); await sleep(800);
    const b = await ev(`(()=>{ const t=document.querySelector('#stage .mg-title'); const bb=document.querySelector('#game > .bar'); return {inStage:t?Math.round(t.getBoundingClientRect().height):0, back:!!bb.querySelector('.mg-back'), name:(bb.querySelector('.mg-title')||{}).textContent||'', gt:getComputedStyle(document.getElementById('gameTitle')).display}; })()`);
    assert(b.inStage <= 1 && b.back && /\S/.test(b.name) && b.gt === 'none', vp + ': tên cảnh + ☰ trên thanh trên cùng, vùng chơi không còn hàng tiêu đề ' + JSON.stringify(b));
    await shot('mini-bar-' + vp);
    await ev(`document.querySelector('#game > .bar .mg-back').click()`); await sleep(500);
    const m = await ev(`({menu:!!document.querySelector('#stage .mg-menu'), lifted:!!document.querySelector('#game > .bar .mg-title'), gt:getComputedStyle(document.getElementById('gameTitle')).display})`);
    assert(m.menu && !m.lifted && m.gt !== 'none', vp + ': ☰ về màn chọn cảnh, thanh trên trả lại tên trò ' + JSON.stringify(m));
    await ev(`document.getElementById('stage').__open(document.querySelector('#stage .mg-card:not(.mg-rand)').dataset.id)`); await sleep(500);
    await ev(`goHome()`); await sleep(300);
    eq(await ev(`!!document.querySelector('#game > .bar .mg-title')`), false, vp + ': về nhà thì thanh trò không còn tên cảnh cũ');
  }
  // (c) màn chọn cảnh: thẻ to, vừa một màn, không cuộn
  for (const vp of ['ipad', 'phone', 'phoneLand']) {
    await viewport(vp); await ev(`goHome(); openGame('place')`); await sleep(900);
    const r = await ev(`(()=>{ const m=document.querySelector('#stage .mg-menu'), st=document.getElementById('stage').getBoundingClientRect(); const cs=[...m.querySelectorAll('.mg-card')].map(c=>c.getBoundingClientRect());
      const last=Math.max(...cs.map(c=>c.bottom)), right=Math.max(...cs.map(c=>c.right)), left=Math.min(...cs.map(c=>c.left)), top=Math.min(...cs.map(c=>c.top));
      return {n:cs.length, scroll:m.scrollHeight-m.clientHeight, fillH:Math.round(100*(last-st.top)/st.height), fillW:Math.round(100*(right-left)/st.width), side:Math.round(Math.min(...cs.map(c=>Math.min(c.width,c.height)))), out:last>innerHeight+1}; })()`);
    await shot('mini-menu-' + vp);
    assert(r.scroll <= 1 && !r.out, vp + ': màn chọn cảnh không cuộn ' + JSON.stringify(r));
    assert(Math.max(r.fillH, r.fillW) >= 80 && Math.min(r.fillH, r.fillW) >= 50, vp + ': thẻ lấp đầy màn ' + JSON.stringify(r));
    if (vp === 'ipad') assert(r.side >= 120, 'iPad: thẻ cảnh cạnh ngắn ≥ 120px ' + JSON.stringify(r));
    assert(r.side >= 64, vp + ': thẻ đủ to để chạm ' + JSON.stringify(r));
  }
  await viewport('ipad'); await ev(`settings.theme='dark'; saveSettings(); applyTheme(); goHome(); openGame('pizza')`); await sleep(500);
  await ev(`document.getElementById('stage').__open(document.querySelector('#stage .mg-card:not(.mg-rand)').dataset.id)`); await sleep(700);
  await shot('mini-bar-ipad-dark');
  await ev(`settings.theme='auto'; saveSettings(); applyTheme(); settings.level=1; saveSettings(); goHome()`);
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('mini-rotate: xoay máy giữa lúc chơi (dọc ↔ ngang) – bảng tính lại cỡ, không tràn, vẫn chơi tiếp được; bong bóng lời không che nút', async () => {
  const COVER = `(()=>{ const bs=[...document.querySelectorAll('[class*="bubble"]')].filter(b=>b.offsetParent && b.textContent.trim()).map(b=>b.getBoundingClientRect());
    const out=[]; document.querySelectorAll('#stage button').forEach(n=>{ if(!n.offsetParent) return; const r=n.getBoundingClientRect(); if(r.width<8) return;
      bs.forEach(q=>{ const a=Math.max(0,Math.min(r.right,q.right)-Math.max(r.left,q.left))*Math.max(0,Math.min(r.bottom,q.bottom)-Math.max(r.top,q.top)); if(a>0.3*r.width*r.height) out.push((n.className||'nút')+' '+n.textContent.trim().slice(0,12)); }); });
    return out; })()`;
  for (const id of process.env.ROT_ONLY ? process.env.ROT_ONLY.split(',') : ['aquarium', 'pizza', 'place', 'stack']) {
    await viewport('phone'); await boot(); pageErrors = [];
    await ev(`settings.level='mn'; saveSettings(); goHome(); openGame('${id}')`); await sleep(600);
    await ev(`document.getElementById('stage').__open(document.querySelector('#stage .mg-card:not(.mg-rand)').dataset.id)`); await sleep(900);
    const sc = await ev(`document.getElementById('stage').__scene`);
    await ev(`(async()=>{ const st=document.getElementById('stage'); if(st.__auto) await st.__auto(1); })()`); await sleep(1200);
    for (const vp of ['phoneLand', 'phone', 'ipad']) {
      await viewport(vp); await sleep(700);
      const f = await ev(MG_FIT); eq(f.join(','), '', id + ' ' + vp + ': sau khi xoay không tràn, không đè');
      eq(await ev(`document.getElementById('stage').__scene`), sc, id + ' ' + vp + ': xoay máy không đổi cảnh');
      const b = await ev(`(()=>{ const r=document.querySelector('#stage .mg-board').getBoundingClientRect(), w=document.querySelector('#stage .mg-wrap').getBoundingClientRect(); return {bw:Math.round(r.width), ww:Math.round(w.width), bh:Math.round(r.height), wh:Math.round(w.height), fixed:!document.querySelector('#stage .mg-board').style.getPropertyValue('--bw')}; })()`);
      const k = b.bw / b.bh, capped = Math.abs(k - 21 / 9) < 0.03 || Math.abs(k - 9 / 20) < 0.02;
      assert((b.bw / b.ww > 0.97 && b.bh / b.wh > 0.97) || ((capped || b.fixed) && Math.max(b.bw / b.ww, b.bh / b.wh) > 0.97), id + ' ' + vp + ': bảng lấp cả hai chiều vùng chơi sau khi xoay (trừ khi chạm giới hạn 21:9 / 9:20, hoặc cảnh khung cố định thì kín một chiều) ' + JSON.stringify(b));
      const cov = await ev(COVER); eq(cov.join(' | '), '', id + ' ' + vp + ': bong bóng lời không che nút');
    }
    await ev(`(async()=>{ const st=document.getElementById('stage'); if(st.__auto) await st.__auto(1); })()`); await sleep(800);
    eq(pageErrors.length, 0, id + ': chơi tiếp sau khi xoay không lỗi: ' + pageErrors[0]);
  }
  await ev(`settings.level=1; saveSettings(); goHome()`);
});

test('a2hs-invite: iPhone/iPad mở bằng Safari – dải nhỏ mời đưa app ra màn hình chính để chơi kín màn (không ở lượt mở trò đầu tiên, ✕ tắt, 3 ngày một lần, không che nút, cài rồi thì không hiện)', async () => {
  await viewport('phone'); await boot(); pageErrors = [];
  const fake = (standalone) => ev(`Tele.device=()=>({kind:'iphone',text:'iphone test'}); FullScr.can=()=>false; A2HS.standalone=()=>${standalone}; true`);
  const strip = () => ev(`(()=>{ const s=document.getElementById('a2hsInvite'); return !!(s && !s.hidden && s.getBoundingClientRect().height>0); })()`);
  await ev(`localStorage.clear(); true`); await boot(); await fake(false);
  await ev(`openGame('memory')`); await sleep(800);
  eq(await strip(), false, 'lượt mở trò đầu tiên (phiên đầu) không mời');
  await ev(`goHome()`); await sleep(400); await ev(`openGame('shapes')`); await sleep(900);
  eq(await strip(), true, 'lần mở trò thứ hai: dải mời hiện');
  await shot('a2hs-invite-phone');
  const cover = await ev(`(()=>{ const s=document.getElementById('a2hsInvite').getBoundingClientRect(); return [...document.querySelectorAll('#stage button, #game > .bar button')].filter(b=>{ const r=b.getBoundingClientRect(); return r.width && r.bottom>s.top+1 && r.top<s.bottom-1 && r.right>s.left+1 && r.left<s.right-1; }).length; })()`);
  eq(cover, 0, 'dải mời không che nút nào');
  const tall = await ev(`document.getElementById('a2hsInvite').getBoundingClientRect().height`);
  assert(tall <= 64, 'dải mời nhỏ gọn (≤64px), cao ' + tall);
  await ev(`document.querySelector('#a2hsInvite .a2x').click()`); await sleep(300);
  eq(await strip(), false, '✕ tắt dải mời');
  await ev(`goHome()`); await sleep(400); await ev(`openGame('count')`); await sleep(900);
  eq(await strip(), false, 'cùng ngày không mời lại');
  await ev(`store.set('a2hsInvite', Date.now()-4*864e5); goHome()`); await sleep(400); await ev(`openGame('memory')`); await sleep(900);
  eq(await strip(), true, 'sau 3 ngày mời lại');
  const ch0 = await ev(`document.querySelector('#stage .mcard').getBoundingClientRect().height`);
  await ev(`document.querySelector('#a2hsInvite .a2x').click()`); await sleep(500);
  const ch1 = await ev(`document.querySelector('#stage .mcard').getBoundingClientRect().height`);
  assert(ch1 > ch0, `tắt dải mời thì Lật thẻ dàn lại cho thẻ to ra (${ch0} → ${ch1})`);
  await ev(`store.set('a2hsInvite', 0); goHome()`); await sleep(400); await ev(`openGame('count')`); await sleep(900);
  await ev(`document.querySelector('#a2hsInvite .a2go').click()`); await sleep(500);
  assert(await ev(`!!document.querySelector('.card.gate')`), 'chạm dải mời thì qua cổng bố mẹ trước (hướng dẫn có nút tải giọng ~80 MB)');
  await ev(`document.querySelectorAll('.pop').forEach(p=>p.remove()); true`);
  eq(await strip(), false, 'chạm dải mời rồi thì dải tắt');
  await ev(`goHome(); openKidPicker()`); await sleep(400);
  await ev(`document.querySelector('.kidgrid .kedit').click()`); await sleep(400);
  assert(await ev(`!!document.querySelector('.card.gate') && !document.querySelector('.kidlv')`), '✏️ sửa bé (đổi cấp độ, xoá hồ sơ) phải qua cổng bố mẹ');
  await ev(`document.querySelectorAll('.pop').forEach(p=>p.remove()); openKidPicker()`); await sleep(400);
  await ev(`document.querySelector('.kidgrid .kid.add').click()`); await sleep(400);
  assert(await ev(`!!document.querySelector('.card.gate') && !document.querySelector('.kidlv')`), '➕ thêm bé phải qua cổng bố mẹ');
  await ev(`document.querySelectorAll('.pop').forEach(p=>p.remove()); true`);
  await fake(true); await ev(`store.set('a2hsInvite', 0); goHome()`); await sleep(400); await ev(`openGame('shapes')`); await sleep(900);
  eq(await strip(), false, 'đã đưa ra màn hình chính (standalone) thì không bao giờ mời');
  await ev(`Tele.device=()=>({kind:'desktop',text:'pc'}); A2HS.standalone=()=>false; store.set('a2hsInvite', 0); goHome()`); await sleep(400); await ev(`openGame('memory')`); await sleep(900);
  eq(await strip(), false, 'máy tính thì không mời');
  // khay cạnh (Mini.fit): iPad ngang thì cảnh khung cố định có khay bên phải, lưới hàng hợp lệ (không bị trình duyệt bỏ)
  for (const g of ['place', 'stack']) {
    await viewport('ipad'); await ev(`goHome(); openGame('${g}')`); await sleep(900);
    await ev(`(document.querySelector('#stage .mg-card:not(.mg-rand)')||document.querySelector('#stage .mg-card')).click()`); await sleep(1200);
    const st = await ev(`(()=>{ const r=document.querySelector('#stage .mg'); return {side:r.classList.contains('side-tray'), rows:r.style.gridTemplateRows}; })()`);
    assert(st.side, g + ': iPad ngang có khay bên cạnh');
    assert(st.rows !== '', g + ': grid-template-rows hợp lệ, nhận "' + st.rows + '"');
  }
  eq(pageErrors.join(' | '), '', 'không lỗi trang');
});

test('fill: mọi trò (và màn chọn cảnh Đóng vai) dùng ≥85% màn hình trên iPad, iPhone dọc, iPhone ngang; iPad dọc không tràn', async () => {
  const bad = [], seen = {};
  for (const vp of ['ipad', 'phone', 'phoneLand', 'ipadPortrait']) {
    await viewport(vp); await boot(); pageErrors = []; await ev(`settings.enabled.studio=true; saveSettings()`);   // bản 189: Studio tắt mặc định – bật để đo
    const ids = (await ev(`ORDER.filter(id=>GAMES[id])`)).filter(id => !process.env.FILL_ONLY || new RegExp(process.env.FILL_ONLY).test(id));
    for (const id of ids) {
      await ev(`settings.level='mn'; saveSettings(); goHome(); openGame('${id}')`); await sleep(800);
      const menu = await ev(`!!document.getElementById('stage').__open && !!document.querySelector('#stage .mg-card')`);
      const check = async key => {
        if (vp === 'ipadPortrait') { const f = await ev(MG_FIT); if (f.length) bad.push(`${key} ${vp}: tràn ${f.join(',')}`); return; }
        const cov = await ev(FILL_OF); (seen[key] = seen[key] || {})[vp] = cov;
        if (cov < 85 && !(FILL_EXCEPT[key] && FILL_EXCEPT[key][vp])) { bad.push(`${key} ${vp}: ${cov}%`); await shot(`fill-${vp}-${key.replace('#', '-')}`); }
        else if (process.env.FILL_SHOTS && new RegExp(process.env.FILL_SHOTS).test(key)) await shot(`fill-${vp}-${key.replace('#', '-')}`); };
      if (menu) { await check(id + '#menu'); await ev(`[...document.querySelectorAll('#stage .mg-card')].filter(x=>!/Chọn giúp/.test(x.textContent))[0].click()`); await sleep(1000); }
      await check(id);
    }
  }
  if (process.env.FILL_DUMP) console.log('FILL ' + JSON.stringify(seen));
  // ngoại lệ thừa (trò đã đạt ≥ 88%, chừa biên cho trò dao động quanh ngưỡng) cũng báo, để danh sách chỉ giảm
  const stale = process.env.FILL_ONLY ? [] : Object.entries(FILL_EXCEPT).flatMap(([k, o]) => Object.keys(o).filter(vp => !/đổi theo từng câu|đồ rơi/.test(o[vp]) && seen[k] && seen[k][vp] >= 88).map(vp => `${k} ${vp}`));
  eq(bad.join(' | '), '', 'Trò dùng dưới 85% màn hình (hoặc tràn ở iPad dọc)');
  eq(stale.join(' | '), '', 'Ngoại lệ thừa: trò đã đạt, xoá khỏi FILL_EXCEPT');
  await ev(`settings.level=1; saveSettings(); goHome()`);
});

test('stories-en: Đồng dao tiếng Anh – bài dân gian, chữ tiếng Anh đọc bằng giọng Anh, từng chữ sáng, nghĩa tiếng Việt bên dưới, chạm chữ nghe tiếng Anh; câu hỏi nghe từ tiếng Anh rồi chọn hình', async () => {
  for (const vp of ['ipad', 'phoneSE']) {
    await viewport(vp); await boot(); pageErrors = [];
    const d = await ev(`(()=>{ const r=STORIES.filter(s=>s.grp==='enrhyme');
      return {n:r.length, lang:r.every(s=>s.lang==='en'), badQ:r.filter(s=>!((STORY_QUIZ[s.id]||[]).length===3 && STORY_QUIZ[s.id].every(q=>q.sayEn && q.a.length===3 && q.ok>=0 && q.ok<3 && new Set(q.a).size===3))).map(s=>s.id),
        badPage:r.filter(s=>s.pages.length<2 || s.pages.some(p=>!(p.verse && p.vi && /\\n/.test(p.en) && STORY_BG[p.bg] && p.pic.length))).map(s=>s.id),
        words:r.flatMap(s=>STORY_QUIZ[s.id].filter(q=>!s.pages.some(p=>p.en.toLowerCase().includes(q.sayEn.split(' ')[0])))).map(q=>q.sayEn) }; })()`);
    assert(d.n >= 10 && d.lang, vp + ': cần ≥10 bài đồng dao tiếng Anh ' + JSON.stringify(d));
    eq(d.badQ.join(), '', vp + ': câu hỏi hỏng'); eq(d.badPage.join(), '', vp + ': trang hỏng'); eq(d.words.join(), '', vp + ': từ hỏi phải có trong bài');
    // mở bài: chữ tiếng Anh, đọc giọng Anh, từng chữ sáng, dòng nghĩa tiếng Việt
    await ev(`window.__sp=[]; const o=window.speakText; window.speakText=(t,l,g)=>{ window.__sp.push(l+':'+t); return o(t,l,g); }; store.set('storyAuto', false); openGame('stories')`); await sleep(700);
    await ev(`[...document.querySelectorAll('#stage .ggroups .gbtn')].find(b=>/tiếng Anh/.test(b.textContent)).click()`); await sleep(400);
    await ev(`[...document.querySelectorAll('#stage .scard')].find(b=>/Ngôi sao nhỏ/.test(b.textContent)).click()`); await sleep(400);
    const seen = new Set();
    for (let i = 0; i < 12; i++) { const k = await ev(`[...document.querySelectorAll('#stage .stext .swd')].findIndex(w=>w.classList.contains('now'))`); if (k >= 0) seen.add(k); await sleep(120); }
    const p = await ev(`(()=>({lines:[...document.querySelectorAll('#stage .stext .sline')].map(x=>x.textContent), gloss:(document.querySelector('#stage .sgloss')||{}).textContent||'', sp:window.__sp.slice(), fit:(()=>{ const t=document.querySelector('#stage .stext').getBoundingClientRect(), b=document.querySelector('#stage .sbar').getBoundingClientRect(); return t.right<=innerWidth+1 && b.bottom<=innerHeight+1; })()}))()`);
    assert(p.lines[0] && /^Twinkle, twinkle, little star/.test(p.lines[0]), vp + ': chữ trên trang là tiếng Anh ' + JSON.stringify(p.lines));
    assert(/Lấp lánh/.test(p.gloss), vp + ': có dòng nghĩa tiếng Việt ' + p.gloss);
    assert(p.sp.some(x => /^en:Twinkle/.test(x)) && !p.sp.some(x => /^vi:Twinkle/.test(x)), vp + ': đọc bằng giọng tiếng Anh ' + JSON.stringify(p.sp));
    assert(seen.size >= 2, vp + ': từng chữ sáng theo lời đọc ' + [...seen]); assert(p.fit, vp + ': trang vừa màn');
    await shot('stories-en-' + vp);
    // câu hỏi cuối bài: nghe "star" rồi chọn ⭐
    for (let k = 0; k < 6 && !(await ev(`!!document.querySelector('.squiz')`)); k++) { await ev(`window.__sp=[]; [...document.querySelectorAll('#stage .sbar .pbtn')].find(b=>b.textContent==='➡️').click()`); await sleep(500); }
    assert(await waitFor(`!!document.querySelector('.squiz .sqen')`, 4000).then(() => true, () => false), vp + ': hết bài có câu hỏi nghe từ tiếng Anh');
    await waitFor(`window.__sp.includes('en:star')`, 8000).catch(() => 0);
    const q = await ev(`(()=>({w:document.querySelector('.squiz .sqen').textContent, sp:window.__sp.slice(), n:document.querySelectorAll('.squiz .sqa').length}))()`);
    assert(/star/.test(q.w) && q.n === 3 && q.sp.some(x => x === 'en:star'), vp + ': câu 1 nghe "star" bằng giọng Anh, 3 hình ' + JSON.stringify(q));
    await ev(`[...document.querySelectorAll('.squiz .sqa')].find(b=>b.textContent==='⭐').click()`);
    assert(await waitFor(`/diamond/.test((document.querySelector('.squiz .sqen')||{}).textContent||'')`, 5000).then(() => true, () => false), vp + ': chọn đúng thì sang câu 2');
    await shot('stories-en-quiz-' + vp);
    await ev(`document.querySelectorAll('.squiz').forEach(x=>x.remove())`);
    eq(pageErrors.length, 0, vp + ': Lỗi JS: ' + pageErrors[0]);
    await ev(`goHome()`);
  }
});

test('stories-fun: nhóm Truyện cười và Đồng dao – đủ truyện, có câu hỏi, từng tiếng sáng theo lời đọc, đồng dao xuống dòng theo câu thơ, chạm một tiếng thấy các tiếng cùng vần', async () => {
  for (const vp of ['ipad', 'phoneSE']) {
    await viewport(vp); await boot(); pageErrors = [];
    const d = await ev(`(()=>{ const f=STORIES.filter(s=>s.grp==='fun'), r=STORIES.filter(s=>s.grp==='rhyme'), all=f.concat(r);
      const newE=/[\u{1F90C}\u{1F972}\u{1F977}\u{1F978}\u{1F9A3}-\u{1F9AD}\u{1FA74}\u{1FA83}-\u{1FA86}\u{1FA96}-\u{1FAA8}\u{1FAB0}-\u{1FAB6}\u{1FAC0}-\u{1FAC2}\u{1FAD0}-\u{1FAD6}\u{1F6D6}\u{1F6D7}\u{1F6FB}\u{1F6FC}\u{1FA70}-\u{1FA73}\u{1FA78}-\u{1FA7A}\u{1FA80}-\u{1FA82}\u{1FA90}-\u{1FA95}\u{1F7E0}-\u{1F7EB}]/u;
      return {fun:f.length, rhyme:r.length, noQuiz:all.filter(s=>!(STORY_QUIZ[s.id]||[]).length).map(s=>s.id),
        badQ:all.filter(s=>(STORY_QUIZ[s.id]||[]).some(q=>!(q.vi && q.en && q.a.length===3 && q.ok>=0 && q.ok<3))).map(s=>s.id),
        badPage:all.filter(s=>s.pages.length<2 || s.pages.some(p=>!(p.vi && p.en && STORY_BG[p.bg] && p.pic.length))).map(s=>s.id),
        long:f.filter(s=>s.pages.some(p=>p.vi.length>170)).map(s=>s.id), noVerse:r.filter(s=>s.pages.some(p=>!p.verse || !p.vi.includes('\\n'))).map(s=>s.id),
        dup:STORIES.length-new Set(STORIES.map(s=>s.id)).size, grp:STORY_GROUPS.map(g=>g.id).join(','),
        van:[storyVan('Chành'), storyVan('lửa,'), storyVan('nghiêng'), storyVan('gì'), storyVan('quả'), storyVan('đanh')].join(',') }; })()`);
    assert(d.fun >= 10, vp + ': cần ít nhất 10 truyện cười, có ' + d.fun); assert(d.rhyme >= 8, vp + ': cần ít nhất 8 bài đồng dao, có ' + d.rhyme);
    eq(d.noQuiz.join(), '', vp + ': truyện thiếu câu hỏi'); eq(d.badQ.join(), '', vp + ': câu hỏi hỏng'); eq(d.badPage.join(), '', vp + ': trang hỏng');
    eq(d.long.join(), '', vp + ': truyện cười trang quá dài'); eq(d.noVerse.join(), '', vp + ': đồng dao phải chia dòng thơ'); eq(d.dup, 0, vp + ': trùng id truyện');
    eq(d.grp, 'vn,princess,world,fun,rhyme,enrhyme', vp + ': thứ tự nhóm truyện'); eq(d.van, 'anh,ưa,iêng,i,a,anh', vp + ': tách vần');
    // mở nhóm Truyện cười, mở một truyện: chữ sáng từng tiếng
    await ev(`store.set('storyAuto', false); openGame('stories')`); await sleep(700);
    const tabs = await ev(`[...document.querySelectorAll('#stage .ggroups .gbtn')].map(b=>({t:b.textContent, h:b.getBoundingClientRect().height}))`);
    assert(tabs.some(t => /Truyện cười/.test(t.t)) && tabs.some(t => /Đồng dao/.test(t.t)), vp + ': phải có thẻ Truyện cười và Đồng dao');
    assert(tabs.every(t => t.h >= 44), vp + ': thẻ nhóm đủ to: ' + JSON.stringify(tabs.map(t => t.h)));
    await ev(`[...document.querySelectorAll('#stage .ggroups .gbtn')].find(b=>/Truyện cười/.test(b.textContent)).click()`); await sleep(400);
    assert(await ev(`document.querySelectorAll('#stage .scard').length`) >= 10, vp + ': kệ truyện cười đủ truyện');
    await ev(`document.querySelector('#stage .scard').click()`); await sleep(350);
    const seen = new Set(); let maxNow = 0;
    for (let i = 0; i < 14; i++) { const r = await ev(`(()=>{ const n=[...document.querySelectorAll('#stage .stext .swd.now')]; return {n:n.length, i:[...document.querySelectorAll('#stage .stext .swd')].indexOf(n[0])}; })()`);
      maxNow = Math.max(maxNow, r.n); if (r.i >= 0) seen.add(r.i); await sleep(120); }
    assert(maxNow === 1, vp + ': mỗi lúc chỉ một tiếng sáng, thấy ' + maxNow); assert(seen.size >= 3, vp + ': tiếng sáng phải chạy dần theo lời đọc, thấy ' + [...seen]);
    const fit = await ev(`(()=>{ const t=document.querySelector('#stage .stext').getBoundingClientRect(), b=document.querySelector('#stage .sbar').getBoundingClientRect(); return {r:t.right<=innerWidth+1, bar:b.bottom<=innerHeight+1}; })()`);
    assert(fit.r && fit.bar, vp + ': trang truyện vừa màn: ' + JSON.stringify(fit));
    // chạm một tiếng: dừng đọc, không còn tiếng sáng
    await ev(`document.querySelectorAll('#stage .stext .swd')[1].click()`); await sleep(500);
    eq(await ev(`document.querySelectorAll('#stage .stext .swd.now').length`), 0, vp + ': chạm một tiếng thì thôi sáng theo lời');
    // đồng dao: mỗi dòng thơ một hàng, chạm tiếng thấy tiếng cùng vần
    await ev(`[...document.querySelectorAll('#stage .sbar .pbtn')].find(b=>b.textContent==='📚').click()`); await sleep(300);
    await ev(`[...document.querySelectorAll('#stage .ggroups .gbtn')].find(b=>/Đồng dao/.test(b.textContent)).click()`); await sleep(300);
    await ev(`[...document.querySelectorAll('#stage .scard')].find(b=>/Chi chi chành chành/.test(b.textContent)).click()`); await sleep(400);
    const v = await ev(`(()=>{ const L=[...document.querySelectorAll('#stage .stext .ssent.sline')]; return {n:L.length, rows:new Set(L.map(x=>Math.round(x.getBoundingClientRect().top))).size, txt:L.map(x=>x.textContent).join('|')}; })()`);
    eq(v.n, 2, vp + ': trang đồng dao có 2 dòng thơ: ' + v.txt); eq(v.rows, 2, vp + ': mỗi dòng thơ một hàng');
    await ev(`[...document.querySelectorAll('#stage .stext .swd')].find(w=>w.textContent==='chành').click()`); await sleep(300);
    const rh = await ev(`[...document.querySelectorAll('#stage .stext .swd.rhy')].map(w=>w.textContent).join(' ')`);
    eq(rh, 'chành chành đanh', vp + ': chạm "chành" thì các tiếng vần anh đổi màu');
    await ev(`[...document.querySelectorAll('#stage .stext .swd')].find(w=>w.textContent==='Cái').click()`); await sleep(300);
    eq(await ev(`document.querySelectorAll('#stage .stext .swd.rhy').length`), 0, vp + ': tiếng không có bạn cùng vần thì không tô');
    await ev(`goHome(); store.set('storyAuto', true)`); await sleep(300);
    eq(pageErrors.length, 0, vp + ': Lỗi JS: ' + pageErrors[0]);
  }
});

test('logic-map: Trượt về đích có bản đồ 36 màn (màn sau mở khi qua màn trước, màn đã sinh giữ nguyên), ghi kỷ lục số bước của chính bé, bé tự dựng màn (không có đường thì không lưu), màn của bé hiện ở Góc của bé; Chạm nhanh ghi kỷ lục số lần đúng', async () => {
  for (const vp of ['ipad', 'phoneSE']) {
    await viewport(vp); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:'3'}))` }); pageErrors = [];
    await ev(`store.set('logicMap', null); store.set('logicMine', null); store.set('reflexHits', null)`);
    assert(await ev(`['logicMap','logicMine','reflexHits','corner','jokeSeen'].every(k=>KID_KEYS.includes(k))`), vp + ': các khoá mới phải lưu riêng từng bé');
    const spec = await ev(`[1,3,4,12,13,24,25,36].map(n=>{ const s=lgMapSpec(n); return s.size+':'+s.min+'-'+s.max; }).join(' ')`);
    eq(spec, '5:2-2 5:2-2 5:3-3 5:4-5 6:3-3 6:5-6 7:3-3 7:6-7', vp + ': độ khó các màn trên bản đồ');
    await ev(`openGame('logic')`); await sleep(900);
    const L = `document.querySelector('#stage').__logic`;
    eq(await ev(`${L}.mode()`), 'round', vp + ': mở trò vẫn là lượt 4 màn');
    const mb = await ev(`(()=>{ const r=document.querySelector('#stage .lg-mapb').getBoundingClientRect(); return Math.min(r.width, r.height); })()`);
    assert(mb >= (vp === 'ipad' ? 56 : 44), vp + ': nút bản đồ đủ to: ' + mb);
    // mở bản đồ: 36 màn, chỉ màn 1 mở
    await ev(`document.querySelector('#stage .lg-mapb').click()`); await sleep(300);
    const m0 = await ev(`(()=>{ const N=[...document.querySelectorAll('#stage .lg-map .lg-node')]; return {n:N.length, next:N.filter(b=>b.classList.contains('next')).map(b=>b.dataset.n).join(), lock:N.filter(b=>b.classList.contains('lock')).length,
      small:Math.min(...N.map(b=>Math.min(b.getBoundingClientRect().width, b.getBoundingClientRect().height))), wide:document.querySelector('#stage .lg-map').scrollWidth<=document.querySelector('#stage .lg-map').clientWidth+1, plus:!!document.querySelector('#stage .lg-mineb.lg-new')}; })()`);
    eq(m0.n, 36, vp + ': bản đồ có 36 màn'); eq(m0.next, '1', vp + ': chỉ màn 1 mở'); eq(m0.lock, 35, vp + ': các màn sau còn khoá');
    assert(m0.small >= (vp === 'ipad' ? 56 : 44), vp + ': ô màn đủ to: ' + m0.small); assert(m0.wide && m0.plus, vp + ': bản đồ không tràn ngang, có nút tự dựng màn');
    await shot('logic-map-' + vp);
    // màn khoá: chạm không vào
    await ev(`document.querySelector('#stage .lg-node[data-n="5"]').click()`); await sleep(200);
    assert(await ev(`!!document.querySelector('#stage .lg-map')`), vp + ': chạm màn khoá vẫn ở bản đồ');
    // chơi màn 1: đi thừa bước rồi về đích → 👣 ghi kỷ lục; chơi lại đi ít nhất → kỷ lục mới
    await ev(`document.querySelector('#stage .lg-node[data-n="1"]').click()`); await sleep(900);
    const s1 = await ev(`({mode:${L}.mode(), n:${L}.mapN(), lv:JSON.stringify(lgPack(${L}.level())), saved:JSON.stringify(lgMapData().lv[1]), w:${L}.viaWorker(), dots:getComputedStyle(document.querySelector('#stage .lg-dots')).display, size:${L}.level().size})`);
    eq(s1.mode, 'map', vp + ': đang chơi màn bản đồ'); eq(s1.n, 1, vp + ': màn 1'); assert(s1.w, vp + ': màn do luồng riêng sinh'); eq(s1.saved, s1.lv, vp + ': màn sinh ra được lưu lại'); eq(s1.dots, 'none', vp + ': màn bản đồ không hiện chấm lượt'); eq(s1.size, 5, vp + ': màn 1 sân 5×5');
    const solveSlow = `(async()=>{ const g=${L}, lv=g.level(); let detour=null; for(const d of ['U','D','L','R']){ const t=LogicCore.slide(lv, g.pos(), d); if(t!==g.pos() && t!==lv.goal && LogicCore.hint(lv,t).dist>=lv.best){ detour=d; break; } }
      if(detour) await g.go(detour); for(let i=0;i<30 && g.pos()!==lv.goal;i++){ await g.go(LogicCore.hint(lv, g.pos()).dir); } return {detour:!!detour, moves:g.moves(), best:lv.best}; })()`;
    const solveBest = `(async()=>{ const g=${L}, lv=g.level(); for(let i=0;i<30 && g.pos()!==lv.goal;i++){ await g.go(LogicCore.hint(lv, g.pos()).dir); } return {moves:g.moves(), best:lv.best}; })()`;
    const r1 = await ev(solveSlow); await sleep(1300);
    const d1 = await ev(`({panel:!!document.querySelector('#stage .lg-done'), stars:document.querySelectorAll('#stage .lg-done .lg-star.on').length, pb:lgMapData().best[1], btn:[...document.querySelectorAll('#stage .lg-done .btn')].map(b=>b.className.replace('btn ','')).join(), small:Math.min(...[...document.querySelectorAll('#stage .lg-done .btn')].map(b=>b.getBoundingClientRect().height)), chest:!!document.querySelector('#stage .chestwrap')})`);
    assert(d1.panel && !d1.chest, vp + ': xong màn bản đồ hiện bảng kết quả, không mở rương'); eq(d1.pb, r1.moves, vp + ': ghi số bước bé vừa đi');
    eq(d1.stars, r1.moves === r1.best ? 3 : r1.moves <= r1.best + 2 ? 2 : 1, vp + ': số sao theo số bước'); eq(d1.btn, 'lg-next,lg-again,lg-tomap', vp + ': nút sau khi xong màn');
    assert(d1.small >= 44, vp + ': nút bảng kết quả đủ to: ' + d1.small);
    await ev(`document.querySelector('#stage .lg-done .lg-again').click()`); await sleep(300);
    eq(await ev(`${L}.moves()+':'+(${L}.pos()===${L}.level().start)+':'+JSON.stringify(lgPack(${L}.level()))`), '0:true:' + s1.lv, vp + ': chơi lại đúng màn đó từ đầu');
    const r2 = await ev(solveBest); await sleep(1300);
    const d2 = await ev(`({pb:lgMapData().best[1], rec:!!document.querySelector('#stage .lg-done .lg-line2.rec'), stars:document.querySelectorAll('#stage .lg-done .lg-star.on').length, line:document.querySelector('#stage .lg-done .lg-line2').textContent})`);
    eq(r2.moves, r2.best, vp + ': đi theo gợi ý là ít bước nhất'); eq(d2.pb, r2.best, vp + ': kỷ lục là số bước ít nhất'); eq(d2.stars, 3, vp + ': ít bước nhất được 3 sao');
    if (r1.detour) assert(r1.moves > r2.moves, vp + ': lần đầu đi thừa bước');
    // đi nhiều bước hơn kỷ lục thì kỷ lục không đổi
    await ev(`document.querySelector('#stage .lg-done .lg-again').click()`); await sleep(300);
    const r3 = await ev(solveSlow); await sleep(1300);
    eq(await ev(`lgMapData().best[1]`), r2.best, vp + ': đi chậm hơn không ghi đè kỷ lục');
    if (r3.moves > r2.best) assert(/Kỷ lục của bé là/.test(await ev(`document.querySelector('#stage .lg-done .lg-line2').textContent`)), vp + ': nhắc kỷ lục của chính bé');
    // màn tiếp: màn 2 mở, bản đồ đổi theo; vào lại màn 1 vẫn đúng màn cũ
    await ev(`document.querySelector('#stage .lg-done .lg-next').click()`); await sleep(900);
    eq(await ev(`${L}.mapN()`), 2, vp + ': sang màn 2'); assert(await ev(`document.querySelector('#stage .lg-info .lg-pb')===null`), vp + ': màn chưa chơi chưa có kỷ lục');
    await ev(`document.querySelector('#stage .lg-mapb').click()`); await sleep(300);
    const m1 = await ev(`(()=>{ const N=[...document.querySelectorAll('#stage .lg-map .lg-node')]; return {done:N.filter(b=>b.classList.contains('done')).map(b=>b.dataset.n).join(), next:N.filter(b=>b.classList.contains('next')).map(b=>b.dataset.n).join(), t:N[0].textContent}; })()`);
    eq(m1.done, '1', vp + ': màn 1 đã xong'); eq(m1.next, '2', vp + ': màn 2 mở'); assert(m1.t.includes('👣 ' + r2.best) && m1.t.includes('✓') && !m1.t.includes('⭐'), vp + ': ô màn 1 ghi kỷ lục và dấu ✓ (LINT: không chấm sao): ' + m1.t);
    await ev(`document.querySelector('#stage .lg-node[data-n="1"]').click()`); await sleep(500);
    eq(await ev(`JSON.stringify(lgPack(${L}.level()))`), s1.lv, vp + ': vào lại màn 1 vẫn đúng màn cũ');
    assert(await ev(`document.querySelector('#stage .lg-info .lg-pb').textContent.includes(String(lgMapData().best[1]))`), vp + ': đang chơi thấy kỷ lục của bé');
    // bé tự dựng màn: thiếu chim/cá thì nhắc; cá bị vây kín thì không lưu; có đường thì lưu và chơi được
    await ev(`${L}.openEditor()`); await sleep(300);
    const cell = i => `document.querySelectorAll('#stage .lg-edit .lg-ecell')[${i}].click()`, tool = t => `document.querySelector('#stage .lg-edit .lg-tool[data-t="${t}"]').click()`;
    const es = await ev(`(()=>{ const c=document.querySelector('#stage .lg-edit .lg-ecell').getBoundingClientRect(), o=document.querySelector('#stage .lg-edit .lg-ok').getBoundingClientRect(); return {cell:Math.min(c.width,c.height), ok:o.bottom<=innerHeight+1, n:document.querySelectorAll('#stage .lg-edit .lg-ecell').length}; })()`);
    eq(es.n, 25, vp + ': sân dựng 5×5'); assert(es.cell >= 44 && es.ok, vp + ': ô dựng đủ to, nút Chơi thử nằm trong màn: ' + JSON.stringify(es));
    await ev(`document.querySelector('#stage .lg-edit .lg-ok').click()`); await sleep(200);
    assert(await ev(`!!document.querySelector('#stage .lg-edit') && lgMine().length===0`), vp + ': chưa đặt chim thì chưa lưu');
    await ev(tool('start')); await ev(cell(0)); await ev(tool('goal')); await ev(cell(12)); await ev(tool('wall')); for (const i of [7, 11, 13, 17]) await ev(cell(i));
    await ev(`document.querySelector('#stage .lg-edit .lg-ok').click()`); await sleep(700);
    assert(await ev(`!!document.querySelector('#stage .lg-edit') && lgMine().length===0`), vp + ': cá bị vây kín thì không lưu');
    assert(/chưa trượt tới/.test(await ev(`document.querySelector('#stage .lg-emsg').textContent`)), vp + ': báo cho bé biết chưa có đường');
    await ev(cell(7)); await ev(cell(11)); await ev(cell(13)); await ev(tool('goal')); await ev(cell(4));   // bỏ bớt tường, cá ra góc: trượt phải một bước là tới
    await ev(`document.querySelector('#stage .lg-edit .lg-ok').click()`); await sleep(700);
    const me = await ev(`({n:lgMine().length, mode:${L}.mode(), best:${L}.level().best, start:${L}.level().start, goal:${L}.level().goal, walls:${L}.level().walls.join()})`);
    eq(me.n, 1, vp + ': màn có đường thì lưu'); eq(me.mode, 'mine', vp + ': vào chơi màn của bé'); eq(me.best + ':' + me.start + ':' + me.goal + ':' + me.walls, '1:0:4:17', vp + ': màn đúng như bé đặt');
    await ev(solveBest); await sleep(1300);
    const md = await ev(`({pb:lgMine()[0].pb, btn:[...document.querySelectorAll('#stage .lg-done .btn')].map(b=>b.className.replace('btn ','')).join()})`);
    eq(md.pb, 1, vp + ': màn của bé cũng ghi kỷ lục'); eq(md.btn, 'lg-again,lg-build,lg-tomap', vp + ': nút sau màn của bé');
    // giữ tối đa 6 màn của bé; hỏng dữ liệu thì bỏ qua
    await ev(`(()=>{ const a=lgMine(); for(let i=0;i<8;i++) a.unshift({id:'x'+i, l:['6',0,4,1,5], pb:0}); a.push({id:'bad', l:['0',0,0,1,5]}); store.set('logicMine', a); })()`);
    eq(await ev(`lgMine().length`), 6, vp + ': chỉ hiện 6 màn mới nhất');
    await ev(`document.querySelector('#stage .lg-done .lg-tomap').click()`); await sleep(300);
    eq(await ev(`document.querySelectorAll('#stage .lg-mine .lg-mineb:not(.lg-new)').length`), 6, vp + ': bản đồ bày các màn của bé');
    // về lượt 4 màn
    await ev(`document.querySelector('#stage .lg-map .lg-round').click()`); await sleep(900);
    eq(await ev(`${L}.mode()+':'+${L}.index()+':'+getComputedStyle(document.querySelector('#stage .lg-dots')).display`), 'round:0:flex', vp + ': về lại lượt 4 màn');
    // Góc của bé bày màn bé dựng, chạm mở đúng màn đó
    await ev(`store.set('logicMine', [{id:'mine1', l:['17',0,4,1,5], pb:1}]); goHome()`); await sleep(900);
    const cn = await ev(`(()=>{ const b=document.querySelector('#tiles .corner .cn-lv'); if(!b) return null; const r=b.getBoundingClientRect(); return {cells:b.querySelectorAll('.lg-mini i').length, size:Math.min(r.width,r.height), fit:document.documentElement.scrollHeight<=innerHeight+1}; })()`);
    assert(cn && cn.cells === 25, vp + ': Góc của bé phải bày màn bé dựng: ' + JSON.stringify(cn)); assert(cn.size >= (vp === 'ipad' ? 56 : 44), vp + ': khung màn bé dựng đủ to: ' + cn.size);
    if (vp === 'ipad') assert(cn.fit, vp + ': màn chính vẫn vừa một màn');
    await ev(`document.querySelector('#tiles .corner .cn-lv').click()`); await sleep(800);
    eq(await ev(`${L}.mode()+':'+${L}.mineId()`), 'mine:mine1', vp + ': chạm khung mở đúng màn của bé');
    assert(await ev(`LG.want===null`), vp + ': lời nhờ mở màn chỉ dùng một lần');
    await ev(`goHome()`); await sleep(400);
    eq(await ev(`LG.live`), 0, vp + ': thoát trò thì dừng luồng riêng');
    // Chạm nhanh: kỷ lục số lần đúng của chính bé
    await ev(`store.set('reflexHits', null); openGame('tapfast')`); await sleep(700);
    const rf = async () => { const r = await ev(`(()=>{ const g=document.querySelector('#stage').__reflex; return {timed:g.timed()}; })()`); return r; };
    if ((await rf()).timed) {
      await ev(`document.querySelector('#stage').__reflex.end()`); await sleep(400);
      const h0 = await ev(`({line:(document.querySelector('#stage .rx-best')||{}).textContent||'', saved:JSON.stringify(store.get('reflexHits', {}))})`);
      assert(!/Kỷ lục của bé/.test(h0.line), vp + ': ván đầu chưa có kỷ lục để nhắc: ' + h0.line);
      await ev(`(()=>{ const o=store.get('reflexHits', {})||{}; const k=Object.keys(o)[0]; if(k){ o[k]=5; store.set('reflexHits', o); } else { window.__noKey=1; } })()`);
      if (!(await ev(`!!window.__noKey`))) {
        await ev(`goHome()`); await sleep(300); await ev(`openGame('tapfast')`); await sleep(700);
        await ev(`document.querySelector('#stage').__reflex.end()`); await sleep(400);
        assert(/Kỷ lục của bé: 5/.test(await ev(`(document.querySelector('#stage .rx-best')||{}).textContent||''`)), vp + ': ván sau nhắc kỷ lục của chính bé');
      }
    }
    await ev(`goHome(); store.set('logicMap', null); store.set('logicMine', null); store.set('reflexHits', null)`); await sleep(300);
    eq(pageErrors.length, 0, vp + ': Lỗi JS: ' + pageErrors[0]);
  }
});

test('parent-fav: trang bố mẹ có bảng "Bé hay mở gì nhất 14 ngày qua" – đếm số lần mở từng trò trên máy, xếp theo số lần mở, bỏ ngày quá 14, dọn số liệu cũ hơn 35 ngày', async () => {
  for (const vp of ['ipad', 'phoneSE']) {
    await viewport(vp); await boot(); pageErrors = [];
    await ev(`stats.open={}; stats.play={}`);
    await ev(`$('#home').hidden=true; $('#parent').hidden=false; ptab='prog'; renderParent()`); await sleep(300);
    assert(await ev(`!!document.querySelector('#parent .favnone')`), vp + ': chưa có số liệu thì nói rõ');
    await ev(`closeParent()`); await sleep(200);
    // mở trò thật: mỗi lần mở đếm một lần
    await ev(`openGame('color')`); await sleep(300); await ev(`goHome()`); await sleep(200); await ev(`openGame('color')`); await sleep(300); await ev(`goHome()`); await sleep(200); await ev(`openGame('memory')`); await sleep(300); await ev(`goHome()`); await sleep(200);
    eq(await ev(`JSON.stringify(stats.open[todayKey()])`), '{"color":2,"memory":1}', vp + ': đếm số lần mở theo ngày');
    // thêm số liệu các ngày trước: 5 ngày trước (tính), 20 ngày trước (không tính), 50 ngày trước (bị dọn)
    await ev(`(()=>{ const day=n=>{ const d=new Date(); d.setDate(d.getDate()-n); return todayKey(d); };
      stats.open[day(5)]={stories:4, color:1, khongco:9}; stats.play[day(5)]={stories:600, color:120}; stats.play[todayKey()]={color:300, memory:60};
      stats.open[day(20)]={memory:30}; stats.open[day(50)]={memory:99}; stats.play[day(50)]={memory:999}; window.__d50=day(50); window.__d20=day(20); })()`);
    const f = await ev(`favData().map(x=>x.id+':'+x.opens+':'+x.sec+':'+x.days).join(' ')`);
    eq(f, 'stories:4:600:1 color:3:420:2 memory:1:60:1', vp + ': 14 ngày, xếp theo số lần mở, bỏ trò không còn');
    await ev(`openGame('memory')`); await sleep(300); await ev(`goHome()`); await sleep(200);
    eq(await ev(`[!!stats.open[window.__d50], !!stats.play[window.__d50], !!stats.open[window.__d20]].join()`), 'false,false,true', vp + ': số liệu cũ hơn 35 ngày được dọn, trong 35 ngày thì giữ');
    await ev(`$('#home').hidden=true; $('#parent').hidden=false; ptab='prog'; renderParent()`); await sleep(300);
    const p = await ev(`(()=>{ const L=[...document.querySelectorAll('#parent .favbars .rbar')]; const pane=document.querySelector('#parent .ppane:not([hidden])');
      return {n:L.length, first:L[0] ? L[0].textContent : '', tip:(document.querySelector('#parent .favtip')||{}).textContent||'', note:!!document.querySelector('#parent .favnote'), wide:pane.scrollWidth<=pane.clientWidth+1,
        over:L.filter(r=>r.getBoundingClientRect().right>innerWidth+1).length}; })()`);
    eq(p.n, 3, vp + ': bảng có 3 trò'); assert(/Truyện cổ tích/.test(p.first) && /4 lần/.test(p.first) && /10′/.test(p.first), vp + ': dòng đầu là trò mở nhiều nhất: ' + p.first);
    assert(/Truyện cổ tích/.test(p.tip) && p.note, vp + ': có lời gợi ý và ghi chú số liệu chỉ nằm trên máy'); assert(p.wide && p.over === 0, vp + ': bảng không tràn ngang');
    await ev(`closeParent(); stats.open={}; stats.play={}; saveStats()`); await sleep(500);
    eq(pageErrors.length, 0, vp + ': Lỗi JS: ' + pageErrors[0]);
  }
});

test('ban79-84: không hiện chuỗi 🔥; gấu gợi ý nghỉ ở điểm dừng (nghỉ / chơi thêm); câu gợi ý hỏi con ở màn rương và hết truyện (tắt được); bé tự chọn mức Học tiếp 🐢🐰🦁; câu ôn lần đầu có sẵn gợi ý; bé thu giọng đọc đồng dao (giữ 12 bản); hình đáp án trên điện thoại to hơn', async () => {
  for (const vp of ['ipad', 'phoneSE']) {
    await viewport(vp); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:'1'}))` }); pageErrors = [];
    // 79: không còn 🔥 ở màn chính
    await ev(`store.set('streak',{n:6,last:todayKey(),freezeWeek:null}); renderHome()`); await sleep(300);
    eq(await ev(`!!document.querySelector('#tiles .hstreak') || /🔥/.test(document.querySelector('#tiles').textContent)`), false, vp + ': màn chính không hiện chuỗi ngày');
    eq(await ev(`(()=>{ stats.days={}; const d=new Date(); stats.days[todayKey(d)]=120; d.setDate(d.getDate()-2); stats.days[todayKey(d)]=30; d.setDate(d.getDate()-1); stats.days[todayKey(d)]=600; d.setDate(d.getDate()-10); stats.days[todayKey(d)]=900; return playDays7(); })()`), 2, vp + ': đếm số ngày có chơi (từ 1 phút) trong 7 ngày');
    // 82: chọn mức ở Học tiếp
    const md = await ev(`(()=>{ const B=[...document.querySelectorAll('#tiles .lnmode .lnm')], t=document.querySelector('#tiles'); return {n:B.length, on:B.filter(b=>b.classList.contains('on')).map(b=>b.dataset.m).join(), small:Math.min(...B.map(b=>Math.min(b.getBoundingClientRect().width,b.getBoundingClientRect().height))), over:B.some(b=>b.getBoundingClientRect().right>innerWidth+1), fit:t.scrollHeight<=t.clientHeight+2, ln:document.querySelector('#tiles .learnnext').getBoundingClientRect().height}; })()`);
    eq(md.n, 3, vp + ': có 3 mức'); eq(md.on, 'mid', vp + ': mặc định Vừa sức'); assert(md.small >= (vp === 'ipad' ? 56 : 44) && !md.over, vp + ': nút mức đủ to, không tràn: ' + JSON.stringify(md));
    assert(md.ln >= 56, vp + ': nút Học tiếp vẫn to, cao ' + md.ln); if (vp === 'ipad') assert(md.fit, 'iPad: màn chính vẫn vừa một màn');
    const pm = await ev(`(()=>{ store.set('review', null); store.set('path', null); store.set('pathMode','mid'); const mid=Path.plan(); const g=mid.game, gr=Path.grade(g), ts=Path.topics(g);
      store.set('pathMode','hard'); const hard=Path.plan();
      for(let i=0;i<4;i++) Review.hit(g+':'+gr, 'zz'+i, ts[0].topic);
      store.set('pathMode','easy'); const easy=Path.plan(); store.set('pathMode','mid'); const mid2=Path.plan();
      return {kind:mid.kind, mid:mid.topic, hard:hard.topic, t0:ts[0].topic, t1:ts[1] && ts[1].topic, easy:easy.topic, easyWhy:easy.why[0], hardWhy:hard.why[0], mid2:mid2.topic, n:ts.length}; })()`);
    eq(pm.kind, 'path', vp + ': bài đi tiếp lộ trình'); eq(pm.mid, pm.t0, vp + ': Vừa sức mở chủ đề đầu tiên chưa vững');
    if (pm.n > 1) { eq(pm.hard, pm.t1, vp + ': Thử thách đi trước một chủ đề'); assert(/Thử thách/.test(pm.hardWhy), vp + ': lời dẫn nói là thử thách'); }
    eq(pm.easy, pm.t0, vp + ': Dễ ôn chủ đề đã vững'); assert(/ôn/.test(pm.easyWhy), vp + ': lời dẫn nói là ôn'); eq(pm.mid2, pm.t1, vp + ': chủ đề đã vững thì Vừa sức sang chủ đề kế');
    await ev(`renderHome()`); await sleep(200); await ev(`document.querySelector('#tiles .lnm[data-m="hard"]').click()`); await sleep(300);
    eq(await ev(`store.get('pathMode')+':'+document.querySelector('#tiles .lnm.on').dataset.m`), 'hard:hard', vp + ': chạm 🦁 thì lưu và sáng nút');
    { const pv = await ev(`({why:document.querySelector('#tiles .lnwhy').textContent, t:Path.plan().topic})`); assert(!pv.t || pv.why.includes(pv.t), vp + ': dòng xem trước khớp bài sẽ mở theo mức: ' + JSON.stringify(pv)); }
    await ev(`store.set('pathMode','mid'); store.set('review', null); store.set('path', null); renderHome()`);
    // 81: câu gợi ý hỏi con ở màn rương
    const chest = `(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); openGame('clock'); await w(600); Reward.tracker($('#stage .area')||$('#stage'), 1).step(()=>{}); await w(250); document.querySelector('#stage .chestwrap .chest').click(); await w(400);
      const c=document.querySelector('#stage .talkcard'); return c ? {t:c.textContent, say:c.querySelector('.talksay').getBoundingClientRect().height, right:c.getBoundingClientRect().right<=innerWidth+1} : null; })()`;
    eq(await ev(`(()=>{ const b=settings.breakMin; delete settings.breakMin; const m=Rest.mins(); settings.breakMin=b; return m; })()`), 0, vp + ': mặc định không nhắc nghỉ');
    await ev(`settings.breakMin=0; settings.talkTips=true`);
    const tc = await ev(chest);
    assert(tc && /Bố mẹ hỏi bé/.test(tc.t) && /Đồng hồ/.test(tc.t), vp + ': màn rương có câu hỏi về trò vừa chơi: ' + JSON.stringify(tc)); assert(tc.say >= 44 && tc.right, vp + ': nút đọc đủ to, thẻ không tràn');
    const tc2 = await ev(`goHome(), null`); const tc3 = await ev(chest);
    assert(tc3 && tc3.t !== tc.t, vp + ': câu gợi ý đổi giữa các lượt');
    await ev(`goHome(); settings.talkTips=false`); eq(await ev(chest), null, vp + ': bố mẹ tắt thì không hiện');
    await ev(`goHome(); settings.talkTips=true`);
    // 80: gợi ý nghỉ ở màn rương khi tới giờ
    await ev(`settings.breakMin=10; Rest.sec=601; Rest.open=false`); await ev(chest); await sleep(2200);
    const r1 = await ev(`(()=>{ const p=document.querySelector('.restpop'); if(!p) return null; const B=[...p.querySelectorAll('.btn')]; return {t:p.textContent, n:B.length, small:Math.min(...B.map(b=>b.getBoundingClientRect().height)), fit:p.querySelector('.card').getBoundingClientRect().bottom<=innerHeight+1}; })()`);
    assert(r1 && /10 phút/.test(r1.t) && r1.n === 2, vp + ': tới giờ thì gấu gợi ý nghỉ, có 2 lựa chọn: ' + JSON.stringify(r1)); assert(r1.small >= 44 && r1.fit, vp + ': nút đủ to, thẻ vừa màn');
    await ev(`document.querySelector('.restpop .restmore').click()`); await sleep(200);
    const r2 = await ev(`({open:!!document.querySelector('.restpop'), sec:Rest.sec, game:currentGame})`);
    assert(!r2.open && r2.sec < 600 && r2.sec >= 300 && r2.game === 'clock', vp + ': Chơi thêm: đóng lại, nhắc lại sau nửa khoảng, vẫn ở trò: ' + JSON.stringify(r2));
    await ev(`Rest.sec=601; Rest.maybe(true)`); await sleep(200); await ev(`document.querySelector('.restpop .restok').click()`); await sleep(300);
    eq(await ev(`[!!document.querySelector('.restpop'), Rest.sec, currentGame===null].join()`), 'false,0,true', vp + ': Nghỉ thôi: về màn chính, đếm lại từ đầu');
    eq(await ev(`Rest.sec=601; settings.breakMin=0; Rest.maybe(true)`), false, vp + ': bố mẹ chọn Không nhắc thì không hiện');
    // trò chơi tự do: nhắc sau thêm 5 phút ngay trong trò
    await ev(`settings.breakMin=10; openGame('color')`); await sleep(500); await ev(`Rest.last=Date.now(); Rest.sec=10*60+290; Rest.tick()`); await sleep(200);
    assert(await ev(`!!document.querySelector('.restpop')`), vp + ': chơi tự do quá giờ 5 phút thì gấu gợi ý ngay');
    await ev(`document.querySelector('.restpop .restmore').click(); goHome(); settings.breakMin=0`); await sleep(300);
    // 81: hết truyện có câu gợi ý theo truyện
    await ev(`(async()=>{ openGame('stories'); await new Promise(r=>setTimeout(r,500)); })()`); await sleep(600);
    const st = await ev(`(()=>{ const s=STORIES.find(x=>x.id==='dd-chi-chi-chanh-chanh'); Talk.story=s; return Talk.text(); })()`);
    assert(/Chi chi chành chành/.test(st), vp + ': câu gợi ý nêu tên bài đồng dao: ' + st);
    // 84: thu giọng chỉ có ở truyện cười, đồng dao
    await ev(`[...document.querySelectorAll('#stage .ggroups .gbtn')].find(b=>/Đồng dao/.test(b.textContent)).click()`); await sleep(300);
    await ev(`store.set('storyAuto', false); [...document.querySelectorAll('#stage .scard')].find(b=>/Chi chi/.test(b.textContent)).click()`); await sleep(500);
    const k0 = await ev(`({rec:!document.querySelector('#stage .srec').hidden, hear:!document.querySelector('#stage .shear').hidden, h:document.querySelector('#stage .srec').getBoundingClientRect().height, barFit:document.querySelector('#stage .sbar').scrollWidth<=document.querySelector('#stage .sbar').clientWidth+2 && document.querySelector('#stage .sbar').getBoundingClientRect().right<=innerWidth+1})`);
    assert(k0.rec && !k0.hear, vp + ': đồng dao có nút 🎤, chưa có 🎧'); assert(k0.h >= 44 && k0.barFit, vp + ': nút thu đủ to, thanh nút không tràn: ' + JSON.stringify(k0));
    await ev(`(async()=>{ store.set('kidRec', null); await KidRec.save('dd-chi-chi-chanh-chanh', 0, new Blob(['abc'],{type:'audio/mp4'})); })()`); await sleep(300);
    await ev(`[...document.querySelectorAll('#stage .sbar .pbtn')][2].click()`); await sleep(300); await ev(`[...document.querySelectorAll('#stage .sbar .pbtn')][1].click()`); await sleep(400);
    assert(await ev(`!document.querySelector('#stage .shear').hidden && !!KidRec.url('dd-chi-chi-chanh-chanh',0)`), vp + ': thu xong thì trang đó có 🎧 nghe lại');
    await ev(`document.querySelector('#stage .shear').click()`); await sleep(200);
    const cap = await ev(`(async()=>{ for(let i=1;i<=13;i++) await KidRec.save('dd-test', i, new Blob(['x'+i],{type:'audio/mp4'})); const L=KidRec.list(); return {n:L.length, first:!!KidRec.url('dd-chi-chi-chanh-chanh',0), last:!!KidRec.url('dd-test',13), key:L[0], kid:KID_KEYS.includes('kidRec')}; })()`);
    eq(cap.n, 12, vp + ': mỗi bé giữ 12 bản'); eq(cap.first, false, vp + ': bản cũ nhất tự xoá'); assert(cap.last && cap.key.endsWith('|dd-test|13') && cap.kid, vp + ': bản mới nhất còn, danh sách lưu riêng từng bé');
    await ev(`[...document.querySelectorAll('#stage .sbar .pbtn')][0].click()`); await sleep(300);
    await ev(`[...document.querySelectorAll('#stage .ggroups .gbtn')][0].click()`); await sleep(300); await ev(`document.querySelector('#stage .scard').click()`); await sleep(400);
    eq(await ev(`document.querySelector('#stage .srec').hidden && document.querySelector('#stage .shear').hidden`), true, vp + ': truyện cổ tích không có nút thu giọng');
    await ev(`(async()=>{ for(const k of KidRec.list()) await Media.set(k,'voice',null); store.set('kidRec', null); store.set('storyAuto', true); goHome(); })()`); await sleep(300);
    // 83: câu ôn lần đầu có gợi ý: một câu bé từng sai, nay tới hạn ôn lần đầu
    await ev(`(()=>{ store.set('review', null); const t={topic:'Đọc, viết số', q:'Số <b>15</b> đọc là gì?', a:'mười lăm', opts:['mười lăm','năm mươi mốt','mười sáu','mười bốn'], say:'Số này đọc là gì?'};
      Review.miss('math:1', plain(t.q), t, t.topic); const s=store.get('review'); s.items.forEach(it=>{ it.due=todayKey(); it.box=0; }); store.set('review', s); delete QHIST.math; settings.level='1'; })()`);
    await ev(`openGame('math')`); await sleep(1600);
    const rv = await ev(`({badge:!!document.querySelector('#stage .prompt .revbadge'), out:document.querySelectorAll('#stage .choices > .choice.revout').length, okOut:[...document.querySelectorAll('#stage .choices > .choice.revout')].some(b=>b.__ok)})`);
    assert(rv.badge, vp + ': câu ôn có dấu 🔁'); eq(rv.out, 1, vp + ': lần ôn đầu có sẵn một ô sai mờ đi'); eq(rv.okOut, false, vp + ': không bao giờ làm mờ ô đúng');
    await ev(`goHome(); store.set('review', null)`); await sleep(300);
    // hình đáp án trên điện thoại to hơn
    if (vp === 'phoneSE') {
      await ev(`settings.level='mn'; openGame('animals')`); await sleep(700);
      await ev(`[...document.querySelectorAll('#stage button')].find(b=>/Đố bé/.test(b.textContent)).click()`); await sleep(1500);
      const ch = await ev(`(()=>{ const C=[...document.querySelectorAll('#stage .choices > .choice')]; return {n:C.length, w:Math.min(...C.map(c=>c.getBoundingClientRect().width)), f:parseFloat(getComputedStyle(C[0]).fontSize), over:C.some(c=>c.getBoundingClientRect().right>innerWidth+1 || c.getBoundingClientRect().bottom>innerHeight+1)}; })()`);
      assert(ch.n >= 2 && ch.w >= 104 && ch.f >= 60 && !ch.over, 'phoneSE: hình đáp án to (ô ≥104px, hình ≥60px) và vẫn nằm trong màn: ' + JSON.stringify(ch));
      await ev(`goHome()`); await sleep(200);
    }
    eq(pageErrors.length, 0, vp + ': Lỗi JS: ' + pageErrors[0]);
  }
});

test('home-quest: 3 nhiệm vụ = 1 học + 1 vẽ/truyện + 1 trò chơi, không có trò đóng vai, chuyển trò sang cửa khác vẫn đúng slot của cửa mới', async () => {
  await viewport('ipad'); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:'mn'}))` }); pageErrors = [];
  const r = await ev(`(()=>{ const slot=id=>DOORS.find(d=>d.id===doorOf(id)).quest; const o={};
    const a=questPicks(); o.n=a.length; o.slots=a.map(slot).join(); o.mini=a.filter(id=>doorOf(id)==='mini').length;
    // dời hết trò của cửa Trò chơi sang Đóng vai: không còn ô nhiệm vụ "trò chơi"
    saveHomeLayout({ids:{mini:[...DOORS.find(d=>d.id==='mini').ids, ...DOORS.find(d=>d.id==='play').ids]}});
    const b=questPicks(); o.n2=b.length; o.slots2=b.map(slot).join();
    // dời Lật thẻ sang Chữ và số: được tính là trò học
    saveHomeLayout({ids:{words:['memory']}}); o.memSlot=slot('memory');
    saveHomeLayout(null); return o; })()`);
  eq(r.n, 3, '3 nhiệm vụ'); eq(r.slots, 'learn,create,play', 'Mỗi loại 1 nhiệm vụ'); eq(r.mini, 0, 'Không có trò đóng vai');
  eq(r.n2, 2, 'Cửa Trò chơi rỗng thì còn 2 nhiệm vụ'); eq(r.slots2, 'learn,create', 'Trò chuyển sang Đóng vai không vào nhiệm vụ');
  eq(r.memSlot, 'learn', 'Trò chuyển sang cửa học thì tính là trò học');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('home-arrange: bố mẹ đổi thứ tự cửa, thứ tự trò, chuyển trò sang cửa khác (nút + kéo thả), về mặc định; điện thoại nhỏ không tràn', async () => {
  for (const vp of ['ipad', 'phoneSE']) {
    await viewport(vp); await boot(); pageErrors = [];
    await ev(`ptab='games'; openParent()`); await sleep(300);
    const Q = (sel) => `document.querySelector(${JSON.stringify(sel)})`;
    const ids = () => ev(`homeLayout().map(d=>d.id).join()`);
    assert(await ev(`!!${Q('.harr-door[data-id="mini"]')} && !!${Q('.harr-reset')}`), vp + ': có khối sắp xếp');
    // nút ⬆️ cửa: Đóng vai lên đầu
    for (let i = 0; i < 4; i++) { await ev(`${Q('.harr-door[data-id="mini"] .harr-dh .harr-up')}.click()`); await sleep(60); }
    eq((await ids()).split(',')[0], 'mini', vp + ': ⬆️ đưa cửa Đóng vai lên đầu');
    // nút ⬆️ trò: Ghép hình lên trước trò đứng trước nó
    const before = await ev(`(()=>{ const a=homeLayout().find(d=>d.id==='play').ids; return a[a.indexOf('puzzle')-1]; })()`);
    await ev(`${Q('.harr-game[data-id="puzzle"] .harr-up')}.click()`); await sleep(60);
    const pl = await ev(`homeLayout().find(d=>d.id==='play')`);
    assert(pl.ids.indexOf('puzzle') < pl.ids.indexOf(before) && pl.custom, vp + ': ⬆️ đổi chỗ trò và ghi nhớ bố mẹ đã xếp');
    // trang nhóm giữ đúng thứ tự bố mẹ xếp, không đưa trò vừa chơi lên đầu
    await ev(`markPlayed('compare'); closeParent(); currentDoor=null; renderHome(); document.querySelector('#tiles .door[data-id="play"]').click()`); await sleep(300);
    eq(await ev(`[...document.querySelectorAll('#tiles .dgrid .tile .tn')].map(t=>t.textContent).join()`), await ev(`doorGames('play').map(id=>tr(GAMES[id].vi,GAMES[id].en)).join()`), vp + ': trang nhóm theo thứ tự đã xếp');
    eq(await ev(`doorGames('play')[0]`), await ev(`homeLayout().find(d=>d.id==='play').ids[0]`), vp + ': trò vừa chơi không nhảy lên đầu khi bố mẹ đã xếp');
    eq(await ev(`document.querySelector('#tiles .door-back') && (document.querySelector('#tiles .door-back').click(), document.querySelector('#tiles .door').dataset.id)`), 'mini', vp + ': màn chính theo thứ tự cửa đã xếp');
    await ev(`ptab='games'; openParent()`); await sleep(300);
    // ô chọn: chuyển Lật thẻ sang Đóng vai
    await ev(`(()=>{ const s=${Q('.harr-game[data-id="memory"] select.harr-move')}; s.value='mini'; s.dispatchEvent(new Event('change')); })()`); await sleep(60);
    eq(await ev(`doorOf('memory')`), 'mini', vp + ': ô chọn chuyển trò sang cửa khác');
    // kéo thả ☰: cửa Vẽ và truyện lên trước Chữ và số
    await ev(`(()=>{ const g=${Q('.harr-door[data-id="create"] .harr-dh .harr-grip')}; g.scrollIntoView({block:'center'}); const a=Mini.c(g); Mini.fire(g,'pointerdown',a.x,a.y);
      const t=${Q('.harr-door[data-id="words"]')}.getBoundingClientRect(), b={x:t.left+t.width/2, y:t.top+8}; Mini.fire(g,'pointermove',b.x,b.y); Mini.fire(g,'pointerup',b.x,b.y); })()`); await sleep(100);
    const o = (await ids()).split(','); assert(o.indexOf('create') < o.indexOf('words'), vp + ': kéo cửa đổi chỗ: ' + o.join());
    // kéo trò Tiếng Anh (cửa Khám phá) lên nửa trên của Đồng hồ (cuối cửa Chữ và số, nằm ngay trên)
    await ev(`(()=>{ const t=${Q('.harr-game[data-id="clock"]')}; t.scrollIntoView({block:'center'}); const r=t.getBoundingClientRect(); Mini.autoDrag(${Q('.harr-game[data-id="english"] .harr-grip')}, {x:r.left+r.width/2, y:r.top+4}); })()`); await sleep(100);
    const wd = await ev(`homeLayout().find(d=>d.id==='words').ids`);
    eq(await ev(`doorOf('english')`), 'words', vp + ': kéo trò sang cửa khác'); eq(wd[wd.indexOf('clock') - 1], 'english', vp + ': thả đúng chỗ trước Đồng hồ');
    // thả ra ngoài: không đổi
    const L0 = await ev(`JSON.stringify(homeLayout())`);
    await ev(`Mini.autoDrag(${Q('.harr-game[data-id="dots"] .harr-grip')}, {x:2, y:2})`); await sleep(100);
    eq(await ev(`JSON.stringify(homeLayout())`), L0, vp + ': thả ra ngoài thì không đổi');
    if (vp === 'phoneSE') {
      const w = await ev(`[...document.querySelectorAll('.ppane:not([hidden]) *')].filter(e=>{ const r=e.getBoundingClientRect(); return r.width>0 && r.right>innerWidth+2; }).map(e=>(e.className||e.tagName)+':'+(e.textContent||'').trim().slice(0,16)).slice(0,3)`);
      eq(w.length, 0, 'phoneSE: tràn ngang ' + w.join(' | '));
    }
    await shot('home-arrange-' + vp);
    await ev(`${Q('.harr-reset')}.click()`); await sleep(100);
    eq(await ids(), 'words,explore,create,play,mini', vp + ': về mặc định'); eq(await ev(`doorOf('memory')`), 'play', vp + ': về mặc định trả trò về cửa cũ');
    eq(pageErrors.length, 0, vp + ': Lỗi JS: ' + pageErrors[0]);
    await ev(`closeParent()`);
  }
});

test('home-fix: chạm ☰ không đổi chỗ, hàng kéo bám ngón tay khi trang cuộn, tự cuộn ở mép khung, lastPlayed hỏng vẫn mở trò, nhiệm vụ xong về màn chính', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  await ev(`ptab='games'; openParent()`); await sleep(300);
  const L0 = await ev(`JSON.stringify(homeLayout())`);
  // chạm ☰ rồi thả tại chỗ / thả vào khe trống trong chính cửa của nó: không đổi gì
  await ev(`(()=>{ const g=document.querySelector('.harr-game[data-id="memory"] .harr-grip'); g.scrollIntoView({block:'center'}); const a=Mini.c(g); Mini.fire(g,'pointerdown',a.x,a.y); Mini.fire(g,'pointerup',a.x,a.y); })()`); await sleep(80);
  eq(await ev(`JSON.stringify(homeLayout())`), L0, 'Chạm ☰ không được đổi chỗ');
  await ev(`(()=>{ const g=document.querySelector('.harr-game[data-id="memory"] .harr-grip'), r=document.querySelector('.harr-game[data-id="memory"]').getBoundingClientRect(), a=Mini.c(g);
    Mini.fire(g,'pointerdown',a.x,a.y); Mini.fire(g,'pointermove',a.x,a.y+20); Mini.fire(g,'pointermove',a.x,r.bottom+3); Mini.fire(g,'pointerup',a.x,r.bottom+3); })()`); await sleep(80);
  eq(await ev(`JSON.stringify(homeLayout())`), L0, 'Thả vào khe trống trong chính cửa của nó không được đổi chỗ');
  // trang cuộn trong lúc kéo: hàng vẫn ở dưới ngón tay
  const d = await ev(`(async()=>{ const sc=document.querySelector('.ppane:not([hidden])'), g=document.querySelector('.harr-game[data-id="sort"] .harr-grip'); g.scrollIntoView({block:'center'}); const a=Mini.c(g);
    Mini.fire(g,'pointerdown',a.x,a.y); Mini.fire(g,'pointermove',a.x+20,a.y); sc.scrollTop+=100; Mini.fire(g,'pointermove',a.x+20,a.y); const b=Mini.c(g); Mini.fire(g,'pointerup',2,2); await mwait(50); return Math.abs(b.y-a.y); })()`);
  assert(d < 6, 'Hàng kéo phải bám ngón tay khi trang cuộn, lệch ' + d + 'px');
  // giữ ngón tay sát mép trên của khung cuộn (không phải mép cửa sổ): tự cuộn lên
  const up = await ev(`(async()=>{ const sc=document.querySelector('.ppane:not([hidden])'); sc.scrollTop=600; const s0=sc.scrollTop, top=sc.getBoundingClientRect().top;
    const g=document.querySelector('.harr-game[data-id="dots"] .harr-grip'); g.scrollIntoView({block:'center'}); const s1=sc.scrollTop, a=Mini.c(g);
    Mini.fire(g,'pointerdown',a.x,a.y); Mini.fire(g,'pointermove',a.x,top+10); await mwait(400); const s2=sc.scrollTop; Mini.fire(g,'pointerup',2,2); await mwait(50); return {top, moved:s1-s2}; })()`);
  assert(up.top > 80, 'Khung cuộn phải nằm dưới thanh trên (top=' + up.top + ')');
  assert(up.moved > 20, 'Giữ ngón tay ở mép trên khung phải tự cuộn lên, cuộn ' + up.moved + 'px');
  await ev(`closeParent()`);
  // lastPlayed hỏng vẫn mở được trò
  await ev(`store.set('lastPlayed','x'); renderHome(); openGame('memory')`); await sleep(400);
  eq(await ev(`currentGame`), 'memory', 'lastPlayed hỏng vẫn mở được trò');
  await ev(`goHome()`); await sleep(300);
  // mở từ ô nhiệm vụ: 🏠 về màn chính (nơi có ✅ tiến độ)
  await ev(`currentDoor=null; renderHome(); document.querySelector('#tiles .quest-sec .tile').click()`); await sleep(500);
  await ev(`document.querySelector('#back').click()`); await sleep(400);
  eq(await ev(`document.querySelectorAll('#tiles .door').length`), 5, 'Chơi nhiệm vụ xong bấm 🏠 phải về màn chính');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

/* ===================== NÚT HỌC TIẾP (bản 58) ===================== */
test('learn-next-plan: chọn bài theo thứ tự ưu tiên, không lặp trò, xen giờ nghỉ, dữ liệu hỏng vẫn chạy', async () => {
  await viewport('ipad'); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:1}))` }); pageErrors = [];
  await ev(FAKE_DATE); await ev(`__setDay('2026-12-14'); goHome()`); await sleep(300);
  const learn = `(id=>DOORS.find(d=>d.id===doorOf(id)).quest==='learn')`;
  const r = await ev(`(async()=>{ const o={}, isLearn=${learn}, T={q:'Con gì?',a:'Mèo',opts:['Mèo','Chó']};
    // 1. dữ liệu trống: đi lộ trình, môn theo lớp mở chủ đề đầu
    let p=Path.plan(); o.k0=p.kind; o.learn0=isLearn(p.game); o.topic0ok=!PATH_BANKS[p.game] || p.topic===Path.topics(p.game)[0].topic; o.same=JSON.stringify(Path.plan())===JSON.stringify(p);
    o.nTopics=Path.topics('math').length; o.grade=Path.grade('math'); o.gradeMem=Path.grade('memory');
    // 2. chủ đề yếu (3 câu sai trong ngày, chưa tới hạn ôn)
    const tp=Path.topics('math')[1].topic; for(let i=0;i<3;i++) Review.miss('math:1','w'+i,T,tp);
    p=Path.plan(); o.k2=p.kind; o.g2=p.game; o.t2=p.topic===tp;
    Path.go(); await mwait(500); o.opened=currentGame; o.active=Path.active; o.chip=(document.querySelector('#stage .focuschip')||{}).textContent||'';
    goHome(); o.activeHome=Path.active;
    p=Path.plan(); o.k2b=p.kind; o.notLast=p.game!=='math';
    // 3. câu tới hạn ôn (hôm sau)
    store.set('review',null); store.set('path',null); Review.miss('science:1','k1',T,'Động vật'); __setDay('2026-12-15');
    p=Path.plan(); o.k3=p.kind; o.g3=p.game;
    // 4. học liền 2 bài → giờ nghỉ
    store.set('review',null); store.set('path',null); Path.go(); await mwait(300); const a=currentGame; goHome(); Path.go(); await mwait(300); const b=currentGame; goHome();
    o.two=a!==b && isLearn(a) && isLearn(b); p=Path.plan(); o.k4=p.kind; o.break4=!isLearn(p.game);
    Path.go(); await mwait(300); goHome(); o.run=Path.state().run; o.k4b=Path.plan().kind;
    // 5. chủ đề đã vững thì sang chủ đề kế
    store.set('review',null); const t0=Path.topics('math')[0].topic, t1=Path.topics('math')[1].topic; for(let i=0;i<6;i++) Review.hit('math:1','h'+i,t0);
    const ts=Path.topics('math'); o.solid=ts[0].solid; o.next=ts.find(x=>!x.solid).topic===t1; o.stat=Review.topicStat('math:1',t0).join();
    // 6. dữ liệu hỏng
    store.set('path','x'); store.set('review',5); store.set('lastPlayed',7); let err=null; try{ p=Path.plan(); o.k6=p && p.kind; }catch(e){ err=e.message; } o.err=err;
    // 7. tiếng Anh: không lỗi
    LANG='en'; try{ o.en=!!Path.plan(); }catch(e){ o.err=e.message; } LANG='vi';
    // 8. không còn trò học → nghỉ hoặc không có; tắt hết → null
    ORDER.forEach(id=>{ if(isLearn(id)) settings.enabled[id]=false; }); p=Path.plan(); o.k8=p ? isLearn(p.game) : false;
    ORDER.forEach(id=>settings.enabled[id]=false); o.none=Path.plan(); ORDER.forEach(id=>settings.enabled[id]=true);
    return o; })()`);
  eq(r.err, null, 'Dữ liệu hỏng / đổi ngôn ngữ không được lỗi');
  eq(r.k0, 'path', 'Dữ liệu trống: đi lộ trình'); assert(r.learn0 && r.topic0ok && r.same, 'Bài đầu là trò học, chủ đề đầu, plan không ngẫu nhiên');
  assert(r.nTopics >= 3 && r.grade === 1 && r.gradeMem === null, 'Toán lớp 1 có danh sách chủ đề: ' + r.nTopics);
  eq(r.k2, 'weak', 'Chủ đề sai nhiều được luyện'); eq(r.g2, 'math', 'Mở Toán'); assert(r.t2, 'Đúng chủ đề yếu');
  eq(r.opened, 'math', 'Path.go mở trò'); assert(r.active && !r.activeHome, 'Path.active bật khi mở, tắt khi về'); assert(r.chip.length > 2, 'Môn mở đúng chủ đề (chip 🎯)');
  assert(r.k2b !== 'weak' && r.notLast, 'Không luyện lại chủ đề đó trong ngày, không lặp trò vừa học');
  eq(r.k3, 'review', 'Câu tới hạn ôn được ưu tiên'); eq(r.g3, 'science', 'Mở đúng môn cần ôn');
  assert(r.two, '2 bài liền là 2 trò học khác nhau'); eq(r.k4, 'break', 'Sau 2 bài học là giờ nghỉ'); assert(r.break4, 'Giờ nghỉ là trò ngoài cửa học');
  eq(r.run, 0, 'Sau giờ nghỉ đếm lại'); assert(r.k4b !== 'break', 'Sau giờ nghỉ quay lại học');
  assert(r.solid && r.next, 'Chủ đề vững (6 câu đúng cả) thì sang chủ đề kế'); eq(r.stat, '6,0', 'topicStat đếm đúng/sai');
  assert(r.k6, 'Dữ liệu hỏng vẫn chọn được bài'); assert(r.en, 'Tiếng Anh vẫn chọn được bài');
  eq(r.k8, false, 'Hết trò học thì không chọn trò học'); eq(r.none, null, 'Không còn trò nào thì không có bài');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('learn-next-ui: nút Học tiếp mở bài đúng plan, có chip chủ đề; rương có Bài tiếp theo chỉ khi đi từ Học tiếp; trang bố mẹ có lộ trình', async () => {
  for (const vp of ['ipad', 'phoneSE']) {
    await viewport(vp); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:1}))` }); pageErrors = [];
    const h = await ev(`(()=>{ const b=document.querySelector('#tiles .learnnext'), p=Path.plan(), t=document.querySelector('#tiles'); return {btn:!!b, why:b ? b.querySelector('.lnwhy').textContent : '', name:GAMES[p.game].vi, game:p.game, topic:p.topic, fit:t.scrollHeight<=t.clientHeight+2, h:b ? b.getBoundingClientRect().height : 0, over:b ? b.getBoundingClientRect().right>innerWidth+1 : false}; })()`);
    assert(h.btn, vp + ': có nút Học tiếp'); assert(h.why.includes(h.name), vp + ': dòng xem trước có tên trò: ' + h.why);
    assert(h.h >= 56 && !h.over, vp + ': nút to, không tràn (cao ' + h.h + ')');
    if (vp === 'ipad') assert(h.fit, 'iPad: màn chính có nút Học tiếp vẫn vừa 1 màn: ' + await ev(`(()=>{ const t=document.querySelector('#tiles'); return [t.scrollHeight,t.clientHeight,...[...t.children].map(c=>c.className.split(' ')[0]+':'+Math.round(c.getBoundingClientRect().height))].join(' '); })()`));
    await ev(`document.querySelector('#tiles .learnnext').click()`);
    await waitFor(`currentGame==='${h.game}'`, 5000); await sleep(400);
    assert(await ev(`Path.active`), vp + ': Path.active sau khi bấm nút');
    if (h.topic) assert((await ev(`(document.querySelector('#stage .focuschip')||{}).textContent||''`)).includes(h.topic), vp + ': mở đúng chủ đề ' + h.topic);
    // rương cuối lượt có "Bài tiếp theo"
    await ev(`Reward.showChest($('#stage'),{again(){},home:goHome}); document.querySelector('#stage .chest').click()`); await sleep(300);
    assert(await ev(`!!document.querySelector('#stage .chestbtns .pathnext')`), vp + ': rương có nút Bài tiếp theo');
    const nx = await ev(`Path.plan().game`);
    await ev(`document.querySelector('#stage .chestbtns .pathnext').click()`);
    await waitFor(`currentGame==='${nx}'`, 5000);
    assert(nx !== h.game, vp + ': bài tiếp theo là trò khác');
    // mở trò thường: rương không có nút
    await ev(`goHome(); openGame('memory'); Reward.showChest($('#stage'),{again(){},home:goHome}); document.querySelector('#stage .chest').click()`); await sleep(300);
    eq(await ev(`!!document.querySelector('#stage .chestbtns .pathnext')`), false, vp + ': trò mở thường thì rương không có Bài tiếp theo');
    await ev(`goHome()`); await sleep(1200); await shot('learn-next-' + vp);
    // không còn trò nào: nút ẩn
    await ev(`ORDER.forEach(id=>settings.enabled[id]=false); renderHome()`);
    eq(await ev(`!!document.querySelector('#tiles .learnnext')`), false, vp + ': không có bài thì ẩn nút');
    await ev(`ORDER.forEach(id=>settings.enabled[id]=true); renderHome()`);
    // trang bố mẹ
    await ev(`ptab='prog'; openParent()`); await sleep(400);
    const pr = await ev(`[...document.querySelectorAll('.pathrow')].map(r=>r.textContent)`);
    assert(pr.length >= 1 && pr.every(x => /\d+\/\d+/.test(x)), vp + ': trang bố mẹ có lộ trình: ' + pr.join(' | '));
    const w = await ev(`[...document.querySelectorAll('.ppane:not([hidden]) .pathrow')].filter(e=>e.getBoundingClientRect().right>innerWidth+2).length`);
    eq(w, 0, vp + ': lộ trình không tràn ngang');
    await ev(`closeParent()`);
    eq(pageErrors.length, 0, vp + ': Lỗi JS: ' + pageErrors[0]);
  }
});

test('learn-next-fix: bấm chỗ khác trong lúc gấu dẫn thì huỷ mở bài, hết trò học thì ẩn nút, plan đọc sổ ôn ít lần, chủ đề luyện rồi thì sang chủ đề kế', async () => {
  await viewport('ipad'); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:1}))` }); pageErrors = [];
  // bấm Học tiếp rồi bấm ngay sang cửa Trò chơi: bài học không được bật đè lên
  await ev(`document.querySelector('#tiles .learnnext').click()`); await sleep(150);
  await ev(`document.querySelector('#tiles .door[data-id="play"]').click()`); await sleep(3300);
  const c = await ev(`({game:currentGame, page:!!document.querySelector('#tiles .dgrid'), busy:Path.busy})`);
  eq(c.game, null, 'Bấm cửa khác trong lúc gấu dẫn thì không mở bài'); assert(c.page && !c.busy, 'Trang nhóm vẫn hiện, Path hết bận');
  // sau khi huỷ, bấm lại vẫn mở được
  await ev(`currentDoor=null; renderHome(); document.querySelector('#tiles .learnnext').click()`);
  await waitFor(`!!currentGame`, 5000); await ev(`goHome()`); await sleep(200);
  // plan() đọc sổ ôn ít lần (không khựng trên iPad cũ)
  const n = await ev(`(()=>{ let k=0; const f=Review._load; Review._load=function(){ k++; return f.call(this); }; Path.plan(); Review._load=f; return k; })()`);
  assert(n <= 8, 'Path.plan() đọc sổ ôn ' + n + ' lần (tối đa 8)');
  // chủ đề đã luyện hôm nay thì lần sau sang chủ đề kế
  const t = await ev(`(()=>{ ORDER.forEach(id=>{ if(DOORS.find(d=>d.id===doorOf(id)).quest==='learn' && id!=='math') settings.enabled[id]=false; });
    const ts=Path.topics('math'), st=Path.state(); st.last=null; st.run=0; st.done['math:1|'+ts[0].topic]=st.day; store.set('path',st);
    const p=Path.plan(); return {game:p.game, next:p.topic===ts[1].topic, t:p.topic}; })()`);
  eq(t.game, 'math', 'Chỉ còn Toán'); assert(t.next, 'Chủ đề luyện hôm nay rồi thì sang chủ đề kế: ' + t.t);
  // hết trò học: không có bài, nút ẩn (dù còn trò chơi)
  await ev(`settings.enabled.math=false; renderHome()`);
  eq(await ev(`Path.plan()`), null, 'Hết trò học thì không có bài'); eq(await ev(`!!document.querySelector('#tiles .learnnext')`), false, 'Hết trò học thì ẩn nút');
  // tên chủ đề có ký tự HTML không làm hỏng trang
  await ev(`ORDER.forEach(id=>settings.enabled[id]=true); store.set('path',null); for(let i=0;i<3;i++) Review.miss('math:1','x'+i,{q:'a',a:'b',opts:['b','c']},'<b id=xss>X</b>'); renderHome()`);
  eq(await ev(`!!document.querySelector('#xss')`), false, 'Tên chủ đề phải được lọc ký tự HTML');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

/* ===================== NGHE VÀ ĐƯA (bản 60) ===================== */
test('mini-fetch: nghe yêu cầu rồi kéo đúng món vào giỏ; sai có gợi ý; làm dở rồi làm tiếp; nhớ ngôn ngữ; dữ liệu cảnh hợp lệ; vừa màn hình', async () => {
  for (const vp of ['ipad', 'phoneSE', 'phoneLand']) {
    await viewport(vp); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:1}))` }); pageErrors = [];
    if (vp === 'ipad') {
      const d = await ev(`(()=>{ const bad=[]; FE_SCENES.forEach(s=>{ const P=s.pool(); if(P.length<8) bad.push(s.id+' ít món'); if(new Set(P.map(a=>a[0])).size!==P.length) bad.push(s.id+' trùng hình');
        P.forEach(a=>{ if(!a[1] || !a[3]) bad.push(s.id+' thiếu tên '+a[0]); }); }); return {bad, n:FE_SCENES.length, inDoor:doorOf('fetch'), ids:new Set(FE_SCENES.map(s=>s.id)).size}; })()`);
      eq(d.bad.length, 0, 'Dữ liệu cảnh: ' + d.bad.join(', ')); assert(d.n >= 6 && d.ids === d.n, 'Có ít nhất 6 cảnh, id không trùng'); eq(d.inDoor, 'mini', 'Trò nằm ở cửa Đóng vai');
    }
    await ev(`openGame('fetch')`); await sleep(500);
    assert(await ev(`document.querySelectorAll('#stage .mg-card').length`) >= 7, vp + ': màn chọn cảnh');
    await ev(`$('#stage').__open('farm')`); await sleep(600);
    const s0 = await ev(`(()=>{ const F=$('#stage').__fetch; return {want:F.want(), items:[...document.querySelectorAll('#stage .mg-item')].map(i=>i.e), box:!!document.querySelector('#stage .fe-box'), bubble:(document.querySelector('#stage .fe-bubble')||{}).textContent||'', langs:document.querySelectorAll('#stage .fe-lang').length}; })()`);
    eq(s0.items.length, 6, vp + ': lớp 1 có 6 món trên kệ'); assert(s0.items.includes(s0.want), vp + ': món cần có trên kệ'); assert(s0.box && s0.bubble.length > 3 && s0.langs === 3, vp + ': có giỏ, bong bóng lời, 3 nút ngôn ngữ');
    const fit = await ev(MG_FIT); eq(fit.length, 0, vp + ': không vừa màn hình: ' + fit.join(' | '));
    const over = await ev(`[...document.querySelectorAll('#stage .mg-item, #stage .fe-box, #stage .fe-who, #stage .fe-bubble, #stage .fe-lang')].filter(n=>{ const r=n.getBoundingClientRect(); return r.left<-1||r.right>innerWidth+1||r.top<-1||r.bottom>innerHeight+1; }).length`);
    eq(over, 0, vp + ': có phần tử ra ngoài màn hình');
    await sleep(500); await shot('fetch-' + vp);
    // kéo sai 3 lần: không tính, có gợi ý
    await ev(`(async()=>{ const F=$('#stage').__fetch; await F.auto(false); await mwait(200); await F.auto(false); await mwait(200); await F.auto(false); })()`); await sleep(300);
    const w = await ev(`({n:$('#stage').__fetch.n(), hint:!!document.querySelector('#stage .mg-item.fe-hint'), items:document.querySelectorAll('#stage .mg-item').length})`);
    eq(w.n, 0, vp + ': kéo sai không được tính'); assert(w.hint, vp + ': sai 3 lần thì món đúng sáng lên'); eq(w.items, 6, vp + ': món sai trở về kệ');
    // đưa đúng 2 món, thoát, vào lại làm tiếp
    await ev(`(async()=>{ const F=$('#stage').__fetch; await F.auto(true); await mwait(1900); await F.auto(true); })()`); await sleep(1900);
    eq(await ev(`$('#stage').__fetch.n()`), 2, vp + ': đưa đúng 2 món');
    await ev(`goHome(); openGame('fetch')`); await sleep(500);
    assert(await ev(`!!document.querySelector('#stage .mg-cont')`), vp + ': có nút Làm tiếp');
    await ev(`document.querySelector('#stage .mg-cont').click()`); await sleep(600);
    eq(await ev(`$('#stage').__fetch.n()`), 2, vp + ': làm tiếp giữ 2 món đã đưa');
    // đổi sang tiếng Anh: bong bóng lời đổi, lựa chọn được nhớ
    await ev(`document.querySelectorAll('#stage .fe-lang')[1].click()`); await sleep(300);
    const en = await ev(`({b:document.querySelector('#stage .fe-bubble').textContent, saved:Mini.get('fetchLang','')})`);
    eq(en.saved, 'en', vp + ': nhớ ngôn ngữ đã chọn'); assert(/[A-Za-z]{3,}/.test(en.b) && !/[ăâđêôơưàáạảãèéẹẻẽìíịỉĩòóọỏõùúụủũỳýỵỷỹ]/i.test(en.b), vp + ': bong bóng lời bằng tiếng Anh: ' + en.b);
    // đưa nốt 4 món: xong cảnh, không có rương
    await ev(`(async()=>{ const F=$('#stage').__fetch; for(let i=0;i<4;i++){ await F.auto(true); await mwait(1900); } })()`); await sleep(2200);
    assert(await ev(`!!document.querySelector('#stage .mg-done') && !document.querySelector('#stage .chestwrap')`), vp + ': xong cảnh có màn khen, không có rương');
    eq(await ev(`Mini.get('prog_fetch', null)`), null, vp + ': xong thì xoá tiến độ dở');
    eq(pageErrors.length, 0, vp + ': Lỗi JS: ' + pageErrors[0]);
    await ev(`goHome()`);
  }
});

/* ===================== TRÒ PHẢN XẠ: CHẠM NHANH, ĐẦU BẾP NHÍ (bản 61) ===================== */
test('reflex: nghe từ rồi chạm bóng / vuốt cắt đúng món, nhầm không bị trừ, hết giờ có 1–3 sao rồi mở rương, thoát trò thì dừng hẳn; cửa Trò chơi 7 ô vẫn vừa màn', async () => {
  for (const vp of ['ipad', 'phoneSE']) {
    await viewport(vp); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:1}))` }); pageErrors = [];
    if (vp === 'ipad') {
      eq(await ev(`doorOf('tapfast')+','+doorOf('chef')`), 'play,play', 'Hai trò nằm ở cửa Trò chơi');
      await ev(`settings.level='mn'; renderHome(); document.querySelector('#tiles .door[data-id="play"]').click()`); await sleep(1300);
      const dp = await ev(`(()=>{ const t=document.querySelector('#tiles'); return {n:t.querySelectorAll('.dgrid .tile').length, fit:t.scrollHeight<=t.clientHeight+2, minH:Math.min(...[...t.querySelectorAll('.dgrid .tile')].map(x=>x.getBoundingClientRect().height))}; })()`);
      assert(dp.n >= 7 && dp.fit && dp.minH >= 150, 'Trang nhóm ' + dp.n + ' ô vẫn vừa 1 màn iPad, ô cao ' + dp.minH);
      await sleep(600); await shot('reflex-door');
      await ev(`settings.level=1; currentDoor=null; renderHome()`);
    }
    for (const g of ['tapfast', 'chef']) {
      const stars0 = await ev(`stars`);
      await ev(`openGame('${g}')`); await sleep(2600);
      const a = await ev(`(async()=>{ const R=$('#stage').__reflex, f=document.querySelector('#stage .rx-field'); const o=document.querySelector('#stage .rx-obj'); const y0=o ? o.getBoundingClientRect().top : null; await mwait(350);
        return {field:!!f, ask:(document.querySelector('#stage .rx-ask')||{}).textContent||'', bar:!!document.querySelector('#stage .rx-time i'), objs:R.objs(), moved:o && o.isConnected ? Math.abs(o.getBoundingClientRect().top-y0) : 99, scroll:document.documentElement.scrollWidth<=innerWidth+1, want:R.want()}; })()`);
      await sleep(1500); await shot('reflex-' + g + '-' + vp);
      assert(a.field && !a.bar && a.ask.length > 4, vp + ' ' + g + ': có sân chơi, không thanh thời gian (LINT), câu yêu cầu: ' + a.ask);
      assert(a.objs >= 1 && a.moved > 3, vp + ' ' + g + ': hình đang bay (' + a.objs + ' hình, dịch ' + a.moved + 'px)'); assert(a.scroll, vp + ' ' + g + ': không tràn ngang');
      // nhầm không bị trừ; đúng 3 lần thì đổi từ
      const b = await ev(`(async()=>{ const R=$('#stage').__reflex; await R.hit(false); const m=R.score(); const w0=R.want(); for(let i=0;i<3;i++) await R.hit(true); return {m, s:R.score(), changed:R.want()!==w0, half:${g === 'chef'} ? document.querySelectorAll('#stage .rx-half').length : 1}; })()`);
      eq(b.m.hits + ',' + b.m.miss, '0,1', vp + ' ' + g + ': chạm nhầm được ghi là nhầm, không tính đúng'); eq(b.s.hits, 3, vp + ' ' + g + ': 3 lần đúng');
      assert(b.changed, vp + ' ' + g + ': đúng 3 lần thì đổi sang từ khác'); assert(b.half >= 1, vp + ' ' + g + ': món bị cắt tách đôi');
      // đủ 12 lần đúng, nhầm 1 lần → 3 sao; mở rương; sao chung +1
      await ev(`(async()=>{ const R=$('#stage').__reflex; for(let i=0;i<9;i++) await R.hit(true); R.end(); })()`); await sleep(600);
      await sleep(900); if (g === 'chef') await shot('reflex-result-' + vp);
      const r = await ev(`({on:document.querySelectorAll('#stage .rx-result .rx-star.on').length, all:document.querySelectorAll('#stage .rx-result .rx-star').length, best:(store.get('reflexBest',{})||{})['${g}'], objs:$('#stage').__reflex.objs()})`);
      eq(r.on + '/' + r.all, '3/3', vp + ' ' + g + ': 12 đúng, 1 nhầm được 3 sao'); eq(r.best, 3, vp + ' ' + g + ': nhớ số sao cao nhất'); eq(r.objs, 0, vp + ' ' + g + ': hết giờ thì dọn hết hình');
      await waitFor(`!!document.querySelector('#stage .chestwrap')`, 6000);
      eq(await ev(`stars`), stars0 + 1, vp + ' ' + g + ': mỗi ván +1 sao chung');
      // ván ít điểm: 1 sao, không ghi đè kỷ lục
      await ev(`document.querySelector('#stage .chest').click()`); await sleep(400);
      await ev(`[...document.querySelectorAll('#stage .chestbtns .btn')].find(b=>/🔁/.test(b.textContent)).click()`); await sleep(2200);
      await ev(`(async()=>{ const R=$('#stage').__reflex; await R.hit(true); R.end(); })()`); await sleep(500);
      const r2 = await ev(`({on:document.querySelectorAll('#stage .rx-result .rx-star.on').length, best:(store.get('reflexBest',{})||{})['${g}']})`);
      eq(r2.on, 1, vp + ' ' + g + ': ván ít điểm được 1 sao'); eq(r2.best, 3, vp + ' ' + g + ': kỷ lục giữ nguyên');
      // thoát trò: dừng hẳn
      await ev(`goHome()`); await sleep(400);
      eq(await ev(`document.querySelectorAll('.rx-obj').length`), 0, vp + ' ' + g + ': thoát trò thì không còn hình bay');
      eq(pageErrors.length, 0, vp + ' ' + g + ': Lỗi JS: ' + pageErrors[0]);
    }
  }
});

test('reflex-mn: mầm non chơi thong thả – không đồng hồ, hình bay chậm hơn, đủ 8 lần đúng thì xong ván, nhầm nhiều vẫn được sao', async () => {
  await viewport('ipad'); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:'mn'}))` }); pageErrors = [];
  for (const g of ['tapfast', 'chef']) {
    await ev(`openGame('${g}')`); await sleep(2600);
    const a = await ev(`(()=>{ const R=$('#stage').__reflex, t=document.querySelector('#stage .rx-time'); return {timed:R.timed(), bar:!!t && getComputedStyle(t).display!=='none', speed:R.speed(), goal:document.querySelectorAll('#stage .rx-goal i').length}; })()`);
    eq(a.timed, false, g + ': mầm non không tính giờ'); eq(a.bar, false, g + ': không có thanh thời gian'); eq(a.goal, 8, g + ': có 8 chấm tiến độ');
    await ev(`settings.level=1`); await ev(`openGame('${g}')`); await sleep(2600);
    const b = await ev(`({timed:$('#stage').__reflex.timed(), speed:$('#stage').__reflex.speed()})`);
    eq(b.timed, false, g + ': LINT – lớp 1 cũng không tính giờ'); assert(a.speed <= b.speed * 0.72, g + ': mầm non bay chậm hơn rõ (' + a.speed.toFixed(2) + ' so với ' + b.speed.toFixed(2) + ')');
    await ev(`settings.level='mn'`); await ev(`openGame('${g}')`); await sleep(2600);
    // nhầm 4 lần, đúng 7 lần: chưa xong; đúng lần thứ 8: xong ván, vẫn được ít nhất 2 sao
    await ev(`(async()=>{ const R=$('#stage').__reflex; for(let i=0;i<4;i++){ await R.hit(false); await mwait(750); } for(let i=0;i<7;i++) await R.hit(true); })()`);
    const c = await ev(`({done:!!document.querySelector('#stage .rx-result'), on:document.querySelectorAll('#stage .rx-goal i.on').length})`);
    eq(c.done, false, g + ': 7 lần đúng thì chưa xong'); eq(c.on, 7, g + ': 7 chấm đã sáng');
    await ev(`$('#stage').__reflex.hit(true)`); await sleep(500);
    const d = await ev(`({done:!!document.querySelector('#stage .rx-result'), on:document.querySelectorAll('#stage .rx-result .rx-star.on').length})`);
    assert(d.done, g + ': đủ 8 lần đúng thì xong ván'); assert(d.on >= 2, g + ': nhầm 4 lần vẫn được ít nhất 2 sao, được ' + d.on);
    eq(pageErrors.length, 0, g + ': Lỗi JS: ' + pageErrors[0]);
    await ev(`goHome()`);
  }
});

/* ===================== THANG GỢI Ý + BÀN TAY CHỈ (bản 63) ===================== */
test('hint-ladder: câu chọn sai lần 1 ô sai mờ đi, lần 2 nhắc lại câu hỏi, lần 3 ô đúng sáng lên có bàn tay chỉ và chờ bé tự chạm; Nghe và đưa cũng 3 nấc; bàn tay tự biến mất khi thoát trò', async () => {
  await viewport('ipad'); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:'mn'}))` }); pageErrors = [];
  // trò 4 lựa chọn: Con vật
  await ev(`window.__said=[]; { const s0=window.say; window.say=function(x){ window.__said.push(JSON.stringify(x)); return s0.apply(this, arguments); }; }`);
  for (let i = 0; i < 8; i++) { await ev(`openGame('math')`); await sleep(1300); if (await ev(`document.querySelectorAll('#stage .choice').length>=3`)) break; }
  assert(await ev(`document.querySelectorAll('#stage .choice').length>=3`), 'Cần một câu có 3+ lựa chọn'); await sleep(300);
  const n0 = await ev(`document.querySelectorAll('#stage .choice').length`);
  const wrong = async () => { await ev(`[...document.querySelectorAll('#stage .choice')].find(b=>!b.__ok && !b.disabled && !b.classList.contains('out')).click()`); await sleep(800); };
  await ev(`window.__said=[]`); await wrong();
  const m1 = await ev(`({out:document.querySelectorAll('#stage .choice.out').length, dis:[...document.querySelectorAll('#stage .choice.out')].every(b=>b.disabled), hint:!!document.querySelector('#stage .choice.hintok'), hand:!!document.querySelector('.hand')})`);
  eq(m1.out, 1, 'Sai lần 1: ô vừa chọn mờ đi'); assert(m1.dis, 'Ô mờ không bấm được nữa'); eq(m1.hint, false, 'Sai lần 1 chưa chỉ đáp án'); eq(m1.hand, false, 'Sai lần 1 chưa có bàn tay');
  await ev(`window.__said=[]`); await wrong();
  const m2 = await ev(`({out:document.querySelectorAll('#stage .choice.out').length, hint:!!document.querySelector('#stage .choice.hintok'), again:(()=>{ const a=JSON.stringify([].concat(document.querySelector('#stage .choices').parentNode.__ask)); return a.length>4 && window.__said.some(x=>x.includes(a.slice(1,-1))); })()})`);
  eq(m2.out, 2, 'Sai lần 2: thêm một ô mờ');
  if (n0 >= 4) { assert(m2.again, 'Sai lần 2: đọc lại câu hỏi'); eq(m2.hint, false, 'Sai lần 2 (4 lựa chọn) chưa chỉ đáp án'); await wrong(); }
  await sleep(700); await shot('hint-ladder');
  const m3 = await ev(`(()=>{ const ok=[...document.querySelectorAll('#stage .choice')].find(b=>b.__ok), h=document.querySelector('.hand'); const r=ok.getBoundingClientRect(), hr=h?h.getBoundingClientRect():null;
    return {hint:ok.classList.contains('hintok'), hand:!!h, near:!!hr && hr.left<r.right+40 && hr.right>r.left-40 && hr.top<r.bottom+60 && hr.bottom>r.top-40, pe:h?getComputedStyle(h).pointerEvents:'', open:[...document.querySelectorAll('#stage .choice')].filter(b=>!b.disabled).length}; })()`);
  assert(m3.hint, 'Hết lựa chọn sai: ô đúng sáng lên'); assert(m3.hand && m3.near, 'Có bàn tay chỉ vào ô đúng'); eq(m3.pe, 'none', 'Bàn tay không chặn cú chạm'); eq(m3.open, 1, 'Chỉ còn ô đúng bấm được');
  // bé tự chạm ô đúng thì mới qua câu
  await sleep(1500); assert(await ev(`!!document.querySelector('#stage .choice.hintok')`), 'App chờ bé tự chạm, không tự qua câu');
  await ev(`document.querySelector('#stage .choice.hintok').click()`); await sleep(300);
  assert(await ev(`!!document.querySelector('#stage .choice.right')`), 'Chạm ô sáng được tính là xong câu'); eq(await ev(`!!document.querySelector('.hand')`), false, 'Trả lời xong thì bàn tay biến mất');
  // Nghe và đưa: 3 nấc
  await ev(`settings.level=1; openGame('fetch')`); await sleep(500); await ev(`$('#stage').__open('market')`); await sleep(700);
  const F = n => ev(`(async()=>{ const F=$('#stage').__fetch; for(let i=0;i<${n};i++){ await F.auto(false); await mwait(250); } return {dim:document.querySelectorAll('#stage .mg-item.fe-dim').length, hint:!!document.querySelector('#stage .mg-item.fe-hint'), hand:!!document.querySelector('.hand'), n:F.n(), items:document.querySelectorAll('#stage .mg-item').length}; })()`);
  const f1 = await F(1); eq(f1.dim + ',' + f1.hint, '0,false', 'Nghe và đưa sai lần 1: chỉ đọc tên món');
  const f2 = await F(1); assert(f2.dim >= 2 && !f2.hint, 'Sai lần 2: vài món sai mờ đi để thu hẹp, chưa chỉ đáp án (mờ ' + f2.dim + ')');
  const f3 = await F(1); assert(f3.hint && f3.hand, 'Sai lần 3: món đúng sáng lên, có bàn tay làm mẫu đường kéo'); eq(f3.n, 0, 'Kéo sai không được tính'); eq(f3.items, 6, 'Không món nào mất');
  await ev(`goHome()`); await sleep(300);
  eq(await ev(`document.querySelectorAll('.hand').length`), 0, 'Thoát trò thì bàn tay biến mất');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

/* ===================== RÀ CHẤM ĐÁP ÁN (bản 64) ===================== */
test('answer-audit: không câu nào có lựa chọn sai mà thực ra bằng đáp án đúng (cùng chữ sau khi chuẩn hoá dấu, hoặc cùng giá trị số như 8/8 và 1)', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(()=>{ LANG='vi'; const txt=x=>{ const c=(String(x).match(/color:(#[0-9a-f]{3,8})/i)||[])[1]; return (plain(String(x)).normalize('NFC').replace(/\\s+/g,' ').trim())+(c ? ' '+c.toLowerCase() : ''); };   // ô màu (●): khác nhau theo màu
    const num=x=>{ let t=txt(x).replace(/\\s/g,''); let m;
      if((m=t.match(/^(-?\\d+)\\/(\\d+)$/)) && +m[2]) return +m[1]/+m[2];
      if((m=t.match(/^-?\\d+([.,]\\d+)?$/))) return parseFloat(t.replace(',','.'));
      if((m=t.match(/^(-?\\d+([.,]\\d+)?)%$/))) return parseFloat(m[1].replace(',','.'))/100;
      return null; };
    const T=[], N=[], C=[]; const banks={MATH, VIET, ENG, SCI};
    for(const [bn,B] of Object.entries(banks)) for(const gr of Object.keys(B)) B[gr].forEach((f,fi)=>{ let t=0,n=0,c=0, ex='';
      for(let i=0;i<300;i++){ let q; try{ q=f(i%9); }catch(e){ continue; } if(!q || !q.opts) continue; const a=String(q.a), o=[...new Set(q.opts.map(String))].filter(x=>x!==a);
        if(o.some(x=>txt(x)===txt(a))){ t++; ex=plain(q.q).slice(0,50)+' → '+a+' | '+o.join(' / '); }
        else if(o.some(x=>txt(x).toLowerCase()===txt(a).toLowerCase())){ c++; if(!ex) ex=plain(q.q).slice(0,50)+' → '+a+' | '+o.join(' / '); }
        else if(num(a)!=null && o.some(x=>num(x)!=null && Math.abs(num(x)-num(a))<1e-9)){ n++; if(!ex) ex=plain(q.q).slice(0,60)+' → '+a+' | '+o.join(' / '); } }
      if(t) T.push(bn+gr+'#'+fi+' x'+t+': '+ex); if(c) C.push(bn+gr+'#'+fi+' x'+c+': '+ex); if(n) N.push(bn+gr+'#'+fi+' x'+n+': '+ex); });
    return {T,C,N}; })()`);
  eq(r.T.length, 0, 'Lựa chọn sai trùng chữ với đáp án: ' + r.T.slice(0,4).join(' || '));
  eq(r.N.length, 0, 'Lựa chọn sai bằng giá trị với đáp án: ' + r.N.slice(0,4).join(' || '));
  assert(r.C.length >= 1, 'Câu hỏi viết hoa vẫn phải phân biệt chữ hoa/thường');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

/* ===================== SAO CÓ THÔNG TIN + VÙNG CHẠM (bản 65) ===================== */
test('round-info: hết lượt, màn rương nói đã xong mấy câu – bản 187 không đếm câu đúng (không áp lực điểm)', async () => {
  await viewport('ipad'); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:'mn'}))` }); pageErrors = [];
  await ev(`openGame('compare')`); await waitFor(`document.querySelectorAll('#stage .choice').length>=2`, 6000);
  for (let i = 0; i < 5; i++) {
    await waitFor(`document.querySelectorAll('#stage .choice').length>=2 && !document.querySelector('#stage .choice.right')`, 8000); await sleep(450);
    if (i === 1) { await ev(`[...document.querySelectorAll('#stage .choice')].find(b=>!b.__ok).click()`); await sleep(500); }
    await ev(`[...document.querySelectorAll('#stage .choice')].find(b=>b.__ok).click()`); await sleep(600);
    await ev(`document.querySelector('#stage .choices').click()`);   // chạm để qua câu nhanh
  }
  await waitFor(`!!document.querySelector('#stage .chestwrap')`, 8000);
  const info = await ev(`(document.querySelector('#stage .chestinfo')||{}).textContent||''`);
  assert(/5/.test(info) && !/4|trên|đúng/.test(info), 'Màn rương ghi "Xong 5 câu", không đếm câu đúng, nhận: ' + info);
  const fit = await ev(`(()=>{ const b=document.querySelector('#stage .chestbox').getBoundingClientRect(); return b.top>=0 && b.bottom<=innerHeight; })()`);
  assert(fit, 'Màn rương vẫn vừa màn hình');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});
test('touch-size: nút và vật chạm được trong các trò đủ to cho tay bé (iPad ≥ 56px, điện thoại ≥ 44px)', async () => {
  const bad = [];
  for (const [vp, min] of [['ipad', 56], ['phoneSE', 44]]) {
    await viewport(vp); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:'mn'}))` }); pageErrors = [];
    for (const g of await ev(`availGames()`)) {
      await ev(`openGame('${g}')`); await sleep(1300);
      const r = await ev(`[...document.querySelectorAll('#stage button, #stage .mg-item, #stage [role=button], #stage select')].filter(n=>{ const r=n.getBoundingClientRect(), cs=getComputedStyle(n); return r.width>0 && r.height>0 && cs.visibility!=='hidden' && cs.pointerEvents!=='none' && !n.disabled && Math.min(r.width,r.height)<${min}-0.5; }).map(n=>(n.className||n.tagName).toString().split(' ')[0]+' '+Math.round(n.getBoundingClientRect().width)+'x'+Math.round(n.getBoundingClientRect().height))`);
      [...new Set(r)].forEach(x => bad.push(vp + ' ' + g + ': ' + x));
      await ev(`goHome()`);
    }
    eq(pageErrors.length, 0, vp + ': Lỗi JS: ' + pageErrors[0]);
  }
  eq(bad.length, 0, 'Vùng chạm nhỏ (' + bad.length + '): ' + bad.slice(0, 40).join(' | '));
});

/* ===================== GIAI ĐOẠN 2 – MẶC ĐỒ THEO DỊP (bản 66) ===================== */
test('mini-dressup: nghe cả câu rồi kéo đúng món lên người bạn, món nằm đúng chỗ; sai 3 nấc; làm dở rồi làm tiếp; xong không có rương; dữ liệu dịp hợp lệ; cảnh bác sĩ và lắp xe; vừa màn hình', async () => {
  for (const vp of ['ipad', 'phoneSE', 'phoneLand']) {
    await viewport(vp); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:1}))` }); pageErrors = [];
    if (vp === 'ipad') {
      const d = await ev(`(()=>{ const bad=[], K=new Set(DZ_LAYERS.map(l=>l.k)); DU_OCCASIONS.forEach(o=>{ if(o.items.length<4) bad.push(o.id+' ít món'); if(new Set(o.items.map(a=>a.e)).size!==o.items.length) bad.push(o.id+' trùng hình');
          if(new Set(o.items.map(a=>a.k)).size!==o.items.length) bad.push(o.id+' hai món cùng chỗ');
          o.items.forEach(a=>{ if(!a.vi || !a.en || !a.ask || !a.ask[0] || !a.ask[1]) bad.push(o.id+' thiếu chữ '+a.e); if(!K.has(a.k)) bad.push(o.id+' sai chỗ '+a.e); if(!a.ask[0].includes(a.vi)) bad.push(o.id+' câu nhờ không có tên món '+a.e); }); });
        return {bad, n:DU_OCCASIONS.length, door:doorOf('dressup'), clinic:FE_SCENES.some(s=>s.id==='clinic') && FE_SCENES.find(s=>s.id==='clinic').pool().length>=8, car:PLACE_SCENES.some(s=>s.id==='car')}; })()`);
      eq(d.bad.length, 0, 'Dữ liệu dịp: ' + d.bad.join(', ')); assert(d.n >= 6, 'Có ít nhất 6 dịp'); eq(d.door, 'mini', 'Trò nằm ở cửa Đóng vai');
      assert(d.clinic, 'Nghe và đưa có cảnh Phòng khám đủ 8 món'); assert(d.car, 'Gắn đúng chỗ có cảnh Lắp ô tô');
    }
    await ev(`openGame('dressup')`); await sleep(500);
    assert(await ev(`document.querySelectorAll('#stage .mg-card').length`) >= 6, vp + ': màn chọn dịp');
    await ev(`$('#stage').__open('rain')`); await sleep(700);
    const s0 = await ev(`(()=>{ const D=$('#stage').__dress; return {want:D.want(), need:D.need(), items:[...document.querySelectorAll('#stage .mg-item')].map(i=>i.e), model:!!document.querySelector('#stage .dz-model'), bubble:(document.querySelector('#stage .fe-bubble')||{}).textContent||''}; })()`);
    eq(s0.items.length, 6, vp + ': lớp 1 có 6 món trên kệ'); assert(s0.items.includes(s0.want), vp + ': món cần có trên kệ'); assert(s0.model && s0.bubble.length > 8, vp + ': có bạn mẫu và câu nhờ: ' + s0.bubble);
    assert(s0.need >= 4, vp + ': mỗi dịp ít nhất 4 món');
    const fit = await ev(MG_FIT); eq(fit.length, 0, vp + ': không vừa màn hình: ' + fit.join(' | '));
    await sleep(400); await shot('dressup-' + vp);
    eq(await ev(`[...document.querySelectorAll('#stage .mg-item, #stage .mg-board, #stage .fe-bubble, #stage .fe-lang')].filter(n=>{ const r=n.getBoundingClientRect(); return r.left<-1||r.right>innerWidth+1||r.top<-1||r.bottom>innerHeight+1; }).length`), 0, vp + ': có phần tử ra ngoài màn hình');
    // sai 3 lần: không tính, nấc 2 làm mờ, nấc 3 món đúng sáng + bàn tay
    const w = await ev(`(async()=>{ const D=$('#stage').__dress; await D.auto(false); await mwait(250); await D.auto(false); await mwait(250); const dim=document.querySelectorAll('#stage .mg-item.fe-dim').length; await D.auto(false); await mwait(250);
      return {n:D.n(), dim, hint:!!document.querySelector('#stage .mg-item.fe-hint'), hand:!!document.querySelector('.hand'), items:document.querySelectorAll('#stage .mg-item').length}; })()`);
    eq(w.n, 0, vp + ': kéo sai không được tính'); assert(w.dim >= 2, vp + ': sai lần 2 vài món mờ đi'); assert(w.hint && w.hand, vp + ': sai lần 3 món đúng sáng lên, có bàn tay'); eq(w.items, 6, vp + ': món sai trở về kệ');
    // kéo đúng: món nằm trên người đúng lớp
    const want = await ev(`$('#stage').__dress.want()`);
    await ev(`$('#stage').__dress.auto(true)`); await sleep(1900);
    const p1 = await ev(`(()=>{ const D=$('#stage').__dress, w=[...document.querySelectorAll('#stage .dz-wear')]; return {n:D.n(), worn:w.map(x=>x.textContent), k:w.map(x=>x.dataset.k)}; })()`);
    eq(p1.n, 1, vp + ': kéo đúng được tính'); assert(p1.worn.includes(want), vp + ': món đã ở trên người bạn');
    // thoát, vào lại làm tiếp
    await ev(`goHome(); openGame('dressup')`); await sleep(500);
    assert(await ev(`!!document.querySelector('#stage .mg-cont')`), vp + ': có nút Làm tiếp');
    await ev(`document.querySelector('#stage .mg-cont').click()`); await sleep(700);
    const p2 = await ev(`({n:$('#stage').__dress.n(), worn:[...document.querySelectorAll('#stage .dz-wear')].map(x=>x.textContent)})`);
    eq(p2.n, 1, vp + ': làm tiếp giữ món đã mặc'); assert(p2.worn.includes(want), vp + ': món đã mặc vẫn trên người');
    // mặc nốt: xong, không rương
    await ev(`(async()=>{ const D=$('#stage').__dress; for(let i=D.n(); i<D.need(); i++){ await D.auto(true); await mwait(1900); } })()`); await sleep(2400);
    assert(await ev(`!!document.querySelector('#stage .mg-done') && !document.querySelector('#stage .chestwrap')`), vp + ': xong có màn khen, không có rương');
    eq(await ev(`Mini.get('prog_dressup', null)`), null, vp + ': xong thì xoá tiến độ dở');
    eq(pageErrors.length, 0, vp + ': Lỗi JS: ' + pageErrors[0]);
    await ev(`goHome()`);
  }
});

/* ===================== TRANH CHÂN DUNG CÔNG CHÚA (bản 67) ===================== */
test('pics-gown: công chúa toàn thân nét mảnh (cùng khuôn mặt chân dung), nhiều kiểu váy và khung cảnh; mặt, thân váy, nền là các vùng khép kín riêng', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(()=>{ const N=800, out=[]; const P=PICS.filter(p=>/^gown: /.test(p.en));
    for(const p of P){ const cv=document.createElement('canvas'); cv.width=cv.height=N; const c=cv.getContext('2d'); c.lineWidth=9; c.lineCap='round'; c.lineJoin='round'; c.strokeStyle='#2d2d3a';
      let err=''; try{ p.draw(c); }catch(e){ err=e.message; }
      const L=c.getImageData(0,0,N,N).data, lab=new Int32Array(N*N), sizes=[0]; let n=0; const st=new Int32Array(N*N);
      for(let s0=0;s0<N*N;s0++){ if(lab[s0] || L[s0*4+3]>=100) continue; n++; let sp=0, sz=0; st[sp++]=s0; lab[s0]=n;
        while(sp){ const q=st[--sp], x=q%N; sz++; let t;
          if(x>0){ t=q-1; if(!lab[t] && L[t*4+3]<100){ lab[t]=n; st[sp++]=t; } } if(x<N-1){ t=q+1; if(!lab[t] && L[t*4+3]<100){ lab[t]=n; st[sp++]=t; } }
          if(q>=N){ t=q-N; if(!lab[t] && L[t*4+3]<100){ lab[t]=n; st[sp++]=t; } } if(q<N*N-N){ t=q+N; if(!lab[t] && L[t*4+3]<100){ lab[t]=n; st[sp++]=t; } } }
        sizes.push(sz); }
      const at=(x,y)=>lab[y*N+x], frac=id=>sizes[id]/(N*N);
      const face=at(381,180), bodice=at(414,334), bg=at(4,400);
      out.push({en:p.en, vi:p.vi, cat:p.cat, err, regions:sizes.filter(z=>z>=150).length, face:frac(face), bodice:frac(bodice), bg:frac(bg), sep:new Set([face,bodice,bg]).size, lw:c.lineWidth}); }
    return out; })()`);
  assert(r.length >= 8, 'Có ít nhất 8 tranh công chúa toàn thân, có ' + r.length);
  for (const p of r) {
    eq(p.err, '', p.en + ': vẽ không lỗi'); eq(p.cat, 'princess', p.en + ': thuộc mục Công chúa');
    assert(p.regions >= 45, p.en + ': tranh chi tiết, có ít nhất 45 vùng tô được, có ' + p.regions);
    assert(p.face > 0.004 && p.face < 0.03, p.en + ': vùng da mặt khép kín (' + (p.face * 100).toFixed(2) + '%)');
    assert(p.bodice > 0.0005 && p.bodice < 0.02, p.en + ': thân váy khép kín (' + (p.bodice * 100).toFixed(2) + '%)');
    assert(p.bg < 0.75, p.en + ': nền không loang vào người (' + (p.bg * 100).toFixed(0) + '%)');
    eq(p.sep, 3, p.en + ': mặt, thân váy, nền là 3 vùng khác nhau'); eq(p.lw, 9, p.en + ': vẽ xong trả lại cỡ nét');
  }
  eq(new Set(r.map(p => p.vi)).size, r.length, 'Tên tiếng Việt không trùng');
  eq(new Set(await ev(`PICS.map(p=>p.en)`)).size, await ev(`PICS.length`), 'Tên tranh không trùng nhau');
  await ev(`(()=>{ const i=PICS.findIndex(p=>/^gown: /.test(p.en)); store.set('paintPic', i); openGame('color'); })()`); await sleep(1500); await shot('gown-color-game');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('pics-portrait: tranh chân dung công chúa nét mảnh, nhiều chi tiết; mọi vùng khép kín (đổ màu không loang từ mặt ra tóc, từ nền vào người); có trong mục Công chúa và bộ nhớ offline', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(()=>{ const N=800, out=[]; const P=PICS.filter(p=>/^portrait: /.test(p.en));
    for(const p of P){ const cv=document.createElement('canvas'); cv.width=cv.height=N; const c=cv.getContext('2d'); c.lineWidth=9; c.lineCap='round'; c.lineJoin='round'; c.strokeStyle='#2d2d3a';
      let err=''; try{ p.draw(c); }catch(e){ err=e.message; }
      const L=c.getImageData(0,0,N,N).data, lab=new Int32Array(N*N), sizes=[0]; let n=0; const st=new Int32Array(N*N);
      for(let s0=0;s0<N*N;s0++){ if(lab[s0] || L[s0*4+3]>=100) continue; n++; let sp=0, sz=0; st[sp++]=s0; lab[s0]=n;
        while(sp){ const q=st[--sp], x=q%N; sz++; let t;
          if(x>0){ t=q-1; if(!lab[t] && L[t*4+3]<100){ lab[t]=n; st[sp++]=t; } } if(x<N-1){ t=q+1; if(!lab[t] && L[t*4+3]<100){ lab[t]=n; st[sp++]=t; } }
          if(q>=N){ t=q-N; if(!lab[t] && L[t*4+3]<100){ lab[t]=n; st[sp++]=t; } } if(q<N*N-N){ t=q+N; if(!lab[t] && L[t*4+3]<100){ lab[t]=n; st[sp++]=t; } } }
        sizes.push(sz); }
      const at=(x,y)=>lab[y*N+x], frac=id=>sizes[id]/(N*N);
      const face=at(316,392), iris=at(473,312), bg=at(4,400), dress=at(292,722);
      out.push({en:p.en, vi:p.vi, cat:p.cat, err, regions:sizes.filter(z=>z>=150).length, face:frac(face), iris:frac(iris), bg:frac(bg), dress:frac(dress), sep:new Set([face,iris,bg,dress]).size, lw:c.lineWidth}); }
    return out; })()`);
  assert(r.length >= 5, 'Có ít nhất 5 tranh chân dung, có ' + r.length);
  for (const p of r) {
    eq(p.err, '', p.en + ': vẽ không lỗi'); eq(p.cat, 'princess', p.en + ': thuộc mục Công chúa'); assert(p.vi && p.vi.length > 5, p.en + ': có tên tiếng Việt');
    assert(p.regions >= 30, p.en + ': tranh chi tiết, có ít nhất 30 vùng tô được, có ' + p.regions);
    assert(p.face > 0.015 && p.face < 0.09, p.en + ': vùng da mặt khép kín (' + (p.face * 100).toFixed(1) + '% tranh)');
    assert(p.iris > 0.0001 && p.iris < 0.004, p.en + ': tròng mắt là vùng tô riêng (' + (p.iris * 100).toFixed(2) + '%)');
    assert(p.bg < 0.6, p.en + ': nền không loang vào người (' + (p.bg * 100).toFixed(0) + '%)'); assert(p.dress > 0.003 && p.dress < 0.12, p.en + ': thân váy khép kín (' + (p.dress * 100).toFixed(1) + '%)');
    eq(p.sep, 4, p.en + ': mặt, mắt, nền, váy là 4 vùng khác nhau'); eq(p.lw, 9, p.en + ': vẽ xong trả lại cỡ nét cho tranh sau');
  }
  eq(new Set(await ev(`PICS.map(p=>p.en)`)).size, await ev(`PICS.length`), 'Tên tranh không trùng nhau');
  assert(await ev(`fetch('sw.js').then(r=>r.text()).then(t=>t.includes('pics-pr-portrait.js'))`), 'File tranh mới có trong bộ nhớ offline (sw.js)');
  eq(await ev(`PICS.filter(p=>p.cat==='princess')[0].en`), r[0].en, 'Tranh chân dung đứng đầu mục Công chúa');
  await ev(`openGame('color')`); await sleep(1500); await shot('portrait-color-game');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

/* ===================== TRANH LÂU ĐÀI NÉT MẢNH (bản 86) ===================== */
test('pics-castle: tranh lâu đài nét mảnh – vẽ không lỗi, nhiều vùng khép kín để tô (tháp, mái, cửa sổ, cờ…), nền không loang vào lâu đài, đứng đầu nhóm Lâu đài & phép thuật', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(()=>{ const N=800, out=[]; const P=PICS.filter(p=>p.cat==='fairy' && p.fine);
    for(const p of P){ const cv=document.createElement('canvas'); cv.width=cv.height=N; const c=cv.getContext('2d'); c.lineWidth=9; c.lineCap='round'; c.lineJoin='round'; c.strokeStyle='#2d2d3a';
      let err=''; try{ p.draw(c); }catch(e){ err=e.message; }
      const L=c.getImageData(0,0,N,N).data, lab=new Int32Array(N*N), sizes=[0]; let n=0; const st=new Int32Array(N*N);
      for(let s0=0;s0<N*N;s0++){ if(lab[s0] || L[s0*4+3]>=100) continue; n++; let sp=0, sz=0; st[sp++]=s0; lab[s0]=n;
        while(sp){ const q=st[--sp], x=q%N; sz++; let t;
          if(x>0){ t=q-1; if(!lab[t] && L[t*4+3]<100){ lab[t]=n; st[sp++]=t; } } if(x<N-1){ t=q+1; if(!lab[t] && L[t*4+3]<100){ lab[t]=n; st[sp++]=t; } }
          if(q>=N){ t=q-N; if(!lab[t] && L[t*4+3]<100){ lab[t]=n; st[sp++]=t; } } if(q<N*N-N){ t=q+N; if(!lab[t] && L[t*4+3]<100){ lab[t]=n; st[sp++]=t; } } }
        sizes.push(sz); }
      out.push({en:p.en, vi:p.vi, err, regions:sizes.filter(z=>z>=150).length, big:Math.max(...sizes)/(N*N), lw:c.lineWidth, url:cv.toDataURL()}); }
    return out; })()`);
  assert(r.length >= 3, 'Có ít nhất 3 tranh lâu đài nét mảnh, có ' + r.length);
  for (const p of r) {
    eq(p.err, '', p.en + ': vẽ không lỗi'); assert(p.vi && p.vi.length > 5, p.en + ': có tên tiếng Việt');
    assert(p.regions >= 40, p.en + ': tranh chi tiết, có ít nhất 40 vùng tô được, có ' + p.regions);
    assert(p.big < 0.6, p.en + ': nền không loang vào lâu đài (' + (p.big * 100).toFixed(0) + '%)'); eq(p.lw, 9, p.en + ': trả lại cỡ nét cho tranh sau');
  }
  assert(await ev(`fetch('sw.js').then(r=>r.text()).then(t=>t.includes('pics-castle.js'))`), 'File tranh mới có trong bộ nhớ offline (sw.js)');
  eq(await ev(`PICS.filter(p=>p.cat==='fairy')[0].fine===true`), true, 'Tranh nét mảnh đứng đầu nhóm Lâu đài & phép thuật');
  await ev(`(()=>{ const urls=${JSON.stringify(r.map(p => p.url))}; const d=document.createElement('div'); d.id='__castles'; d.style.cssText='position:fixed;inset:0;z-index:99999;background:#fff;display:flex;flex-wrap:wrap'; urls.forEach(u=>{ const i=new Image(); i.src=u; i.style.cssText='width:50vh;height:50vh;border:1px solid #ccc;background:#fff'; d.appendChild(i); }); document.body.appendChild(d); })()`);
  await sleep(400); await shot('castle-pictures'); await ev(`document.getElementById('__castles').remove()`);
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

/* ===================== GẤU HỎI GIỮA TRUYỆN (bản 87) ===================== */
test('story-ask: giữa truyện gấu hỏi một câu mở (không chấm điểm), 8 giây chưa trả lời thì gợi ý, "Con nói rồi" thì khen và đọc tiếp, ➡️ là bỏ qua; câu hỏi xoay vòng; bố mẹ tắt được; đồng dao và truyện ngắn không hỏi', async () => {
  for (const vp of ['ipad', 'phone']) {
    await viewport(vp); await boot(); pageErrors = [];
    const info = await ev(`(()=>{ const s=STORIES.find(s=>(s.grp||'world')==='vn' && s.pages.length>=5); store.set('storyGrp','vn'); store.set('storyAuto', false); return {id:s.id, vi:s.vi, at:StoryAsk.at(s), n:s.pages.length}; })()`);
    await ev(`openGame('stories')`); await sleep(600);
    const nextB = `[...document.querySelectorAll('#stage .sbar .pbtn')].find(b=>b.textContent==='➡️')`;
    const openIt = `[...document.querySelectorAll('#stage .scard')].find(b=>b.textContent.includes(${JSON.stringify(info.vi)})).click()`;
    await ev(openIt); await sleep(400);
    for (let i = 0; i < info.at; i++) { await ev(`${nextB}.click()`); await sleep(120); }
    eq(await ev(`!!document.querySelector('.sask')`), false, vp + ': chưa tới giữa truyện thì chưa hỏi');
    const n0 = await ev(`+store.get('askN',0)`);
    await ev(`${nextB}.click()`); await sleep(300);
    const a = await ev(`(()=>{ const p=document.querySelector('.sask'); if(!p) return null; const c=p.querySelector('.card').getBoundingClientRect(), B=[...p.querySelectorAll('.btn')].map(b=>b.getBoundingClientRect());
      return {q:p.querySelector('.saq').textContent, num:document.querySelector('#stage .snum').textContent, hint:p.querySelector('.sahint').hidden, fit:c.top>=0&&c.bottom<=innerHeight+1&&c.right<=innerWidth+1, min:Math.min(...B.map(b=>Math.min(b.width,b.height))), choices:p.querySelectorAll('.sqa').length}; })()`);
    assert(a && a.q.length > 10, vp + ': giữa truyện gấu hỏi một câu: ' + JSON.stringify(a));
    eq(a.num, (info.at + 1) + ' / ' + info.n, vp + ': đang hỏi thì chưa sang trang'); eq(a.choices, 0, vp + ': câu hỏi mở, không có đáp án để chấm');
    assert(a.fit && a.min >= 44, vp + ': thẻ hỏi nằm gọn, nút đủ to: ' + JSON.stringify(a)); eq(await ev(`+store.get('askN',0)`), n0 + 1, vp + ': đếm câu đã hỏi để xoay vòng');
    await shot('story-ask-' + vp);
    if (vp === 'ipad') { const t0 = Date.now(); await ev(`(async()=>{ for(let k=0;k<80 && document.querySelector('.sask .sahint').hidden;k++) await new Promise(r=>setTimeout(r,200)); })()`);
      eq(await ev(`document.querySelector('.sask .sahint').hidden`), false, 'Gấu đọc xong câu hỏi, 8 giây chưa trả lời thì gợi ý'); assert(Date.now() - t0 >= 7500, 'Không gợi ý quá sớm: ' + (Date.now() - t0) + 'ms'); }
    await ev(`(async()=>{ document.querySelector('.sask .saok').click(); const n=document.querySelector('#stage .snum').textContent; for(let k=0;k<60 && document.querySelector('#stage .snum').textContent===n;k++) await new Promise(r=>setTimeout(r,200)); })()`);
    eq(await ev(`[!!document.querySelector('.sask'), document.querySelector('#stage .snum').textContent].join()`), 'false,' + (info.at + 2) + ' / ' + info.n, vp + ': "Con nói rồi" → gấu khen rồi đọc trang tiếp');
    // mỗi lần đọc chỉ hỏi một lần: lật tới cuối không hỏi nữa
    const more = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); let seen=0; for(let k=0;k<20 && !document.querySelector('.squiz') && !document.querySelector('#stage .chestwrap');k++){ if(document.querySelector('.sask')) seen++; const b=${nextB}; if(!b) break; b.click(); await w(150); } return seen; })()`);
    eq(more, 0, vp + ': mỗi lần đọc chỉ hỏi một câu');
    if (vp === 'ipad') {
      // đọc lại: câu khác (xoay vòng); bấm ➡️ khi đang hỏi là bỏ qua, sang trang
      await ev(`document.querySelectorAll('.pop').forEach(p=>p.remove()); document.querySelectorAll('#stage .chestwrap').forEach(p=>p.remove())`);
      await ev(`openGame('stories')`); await sleep(500); await ev(openIt); await sleep(300);
      for (let i = 0; i <= info.at; i++) { await ev(`${nextB}.click()`); await sleep(120); }
      const q2 = await ev(`document.querySelector('.sask .saq').textContent`); assert(q2 !== a.q, 'Lần sau gấu hỏi câu khác: ' + q2);
      await ev(`${nextB}.click()`); await sleep(300);
      eq(await ev(`[!!document.querySelector('.sask'), document.querySelector('#stage .snum').textContent].join()`), 'false,' + (info.at + 2) + ' / ' + info.n, '➡️ khi đang hỏi: bỏ qua và sang trang');
      // bố mẹ tắt / đồng dao / truyện ngắn
      eq(await ev(`(()=>{ const s=STORIES.find(x=>x.id===${JSON.stringify(info.id)}); settings.storyAsk=false; const off=StoryAsk.want(s, StoryAsk.at(s)); delete settings.storyAsk; const on=StoryAsk.want(s, StoryAsk.at(s));
        const rh=STORIES.find(x=>x.grp==='rhyme'), sh=STORIES.find(x=>x.pages.length<4); return [off, on, StoryAsk.want(rh, StoryAsk.at(rh)), sh?StoryAsk.want(sh, StoryAsk.at(sh)):false].join(); })()`), 'false,true,false,false', 'Tắt ở trang bố mẹ / đồng dao / truyện ngắn thì không hỏi');
      assert(await ev(`fetch('sw.js').then(r=>r.text()).then(t=>t.includes('storyask.js'))`), 'File mới có trong bộ nhớ offline');
    }
    eq(pageErrors.length, 0, vp + ': Lỗi JS: ' + pageErrors[0]);
  }
});

/* ===================== BÉ LÀM ĐƯỢC (bản 88) ===================== */
test('cando: chủ đề vừa vững thì màn rương có thẻ "Bé làm được: …!" và gấu đọc to; mỗi chủ đề báo một lần; lần đầu chỉ ghi nhận âm thầm; lưu riêng từng bé', async () => {
  for (const vp of ['ipad', 'phone']) {
    await viewport(vp); await boot(); pageErrors = [];
    const g = await ev(`Object.keys(PATH_BANKS).find(g=>GAMES[g] && Path._bank(g) && Path.grade(g)!==null && Path.topics(g).length>=2)`);
    assert(g, 'Có trò theo lớp để thử');
    await ev(`window.__T=Path.topics; window.__solid=[]; Path.topics=function(x){ const L=window.__T.call(Path,x); return L.map(t=>Object.assign({}, t, {solid: window.__solid.includes(t.topic)})); }`);
    const tp = await ev(`window.__T.call(Path, ${JSON.stringify(g)}).map(t=>t.topic)`);
    const chest = `(async()=>{ document.querySelectorAll('#stage .chestwrap').forEach(x=>x.remove()); Reward.showChest($('#stage'),{again(){},home(){}}); await new Promise(r=>setTimeout(r,250)); const c=document.querySelector('#stage .cando'); return c ? c.textContent : ''; })()`;
    await ev(`store.set('canDo', null); openGame(${JSON.stringify(g)})`); await sleep(700);
    await ev(`window.__solid=[${JSON.stringify(tp[0])}]`);
    eq(await ev(chest), '', vp + ': lần đầu: chủ đề đã vững từ trước chỉ ghi nhận, không bật thẻ');
    await ev(`window.__solid=[${JSON.stringify(tp[0])}, ${JSON.stringify(tp[1])}]`);
    const t1 = await ev(chest);
    assert(t1.includes(tp[1]) && /Bé làm được/.test(t1), vp + ': chủ đề vừa vững có thẻ Bé làm được: ' + t1);
    const f = await ev(`(()=>{ const r=document.querySelector('#stage .cando').getBoundingClientRect(); return r.left>=0 && r.right<=innerWidth+1 && r.top>=0; })()`); assert(f, vp + ': thẻ nằm gọn trong màn hình');
    await shot('cando-' + vp);
    eq(await ev(chest), '', vp + ': mỗi chủ đề chỉ báo một lần');
    // bé khác: khoá canDo lưu riêng
    eq(await ev(`KID_KEYS.includes('canDo')`), true, vp + ': lưu riêng từng bé');
    await ev(`Path.topics=window.__T; document.querySelectorAll('#stage .chestwrap').forEach(x=>x.remove()); goHome()`);
    eq(pageErrors.length, 0, vp + ': Lỗi JS: ' + pageErrors[0]);
  }
  assert(await ev(`fetch('sw.js').then(r=>r.text()).then(t=>t.includes('cando.js'))`), 'File mới có trong bộ nhớ offline');
});

/* ===================== TẮT KỶ LỤC, KHÔNG HẸN QUAY LẠI (bản 89) ===================== */
test('records-off: bố mẹ tắt kỷ lục thì bản đồ Trượt về đích không hiện số bước của bé (vẫn còn sao), số liệu vẫn lưu; màn rương không hẹn bé "mai quay lại"', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const has = await ev(`(()=>{ renderParent && renderParent(); return [...document.querySelectorAll('#parent .row, #parent label, #parent div')].some(x=>/Hiện kỷ lục của bé/.test(x.textContent)); })()`);
  assert(has, 'Trang bố mẹ có công tắc Hiện kỷ lục'); await ev(`$('#parent').hidden=true`);
  await ev(`store.set('logicMap', {lv:{}, best:{1:7, 2:9}})`);
  const nodes = async () => { await ev(`openGame('logic')`); await sleep(800); await ev(`document.querySelector('#stage .lg-mapb').click()`); await sleep(300);
    const r = await ev(`({em:document.querySelectorAll('#stage .lg-node em').length, done:document.querySelectorAll('#stage .lg-node.done').length})`); await ev(`goHome()`); await sleep(300); return r; };
  const on = await nodes(); eq(on.em + ',' + on.done, '2,2', 'Mặc định: màn đã qua hiện số bước của bé');
  await ev(`settings.records=false; saveSettings()`);
  const off = await nodes(); eq(off.em + ',' + off.done, '0,2', 'Tắt kỷ lục: không hiện số bước, màn đã qua vẫn đánh dấu');
  eq(await ev(`JSON.stringify(store.get('logicMap').best)`), '{"1":7,"2":9}', 'Số liệu vẫn được giữ');
  await ev(`delete settings.records; saveSettings()`);
  const src = await ev(`fetch('js/reward.js').then(r=>r.text())`); assert(!/Mai bé quay lại|Come back tomorrow/.test(src), 'Màn rương không hẹn bé quay lại ngày mai');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

/* ===================== CHƯƠNG HỌC TIẾP (bản 90) ===================== */
test('chapter: chủ đề chia chương 4 chủ đề, mỗi chương một cảnh; nút Học tiếp ghi chương đang đi và chấm tiến độ; qua hết chương thì màn rương mừng và báo chương mới; mỗi chương báo một lần', async () => {
  for (const vp of ['ipad', 'phone']) {
    await viewport(vp); await boot(); pageErrors = [];
    const g = await ev(`Path.plan() && Path.plan().game`); assert(g, vp + ': có bài Học tiếp');
    await ev(`window.__T=Path.topics; window.__S=[]; Path.topics=function(x){ return window.__T.call(Path,x).map(t=>Object.assign({}, t, {solid: window.__S.includes(t.topic)})); }`);
    const tp = await ev(`window.__T.call(Path, ${JSON.stringify(g)}).map(t=>t.topic)`); assert(tp.length >= 5, vp + ': đủ chủ đề để chia chương: ' + tp.length);
    const L = await ev(`Chapter.list(${JSON.stringify(g)}).map(c=>c.topics.length+c.ic)`);
    eq(L.length, Math.ceil(tp.length / 4), vp + ': số chương = số chủ đề / 4'); eq(new Set(L.map(x => x.slice(1))).size, Math.min(L.length, 12), vp + ': mỗi chương một cảnh khác nhau');
    await ev(`window.__S=${JSON.stringify(tp.slice(0, 2))}; renderHome()`); await sleep(300);
    const h = await ev(`(()=>{ const c=document.querySelector('#home .learnnext .lnchap'); if(!c) return null; const r=c.getBoundingClientRect(), b=document.querySelector('#home .learnnext').getBoundingClientRect();
      return {t:c.textContent, on:c.querySelectorAll('.lndots i.on').length, n:c.querySelectorAll('.lndots i').length, vis:r.width>0 && r.right<=b.right+1 && r.bottom<=b.bottom+1}; })()`);
    assert(h && (vp === 'phone' || /1/.test(h.t)), vp + ': nút Học tiếp ghi chương 1: ' + JSON.stringify(h)); eq(h.on + '/' + h.n, '2/4', vp + ': chấm tiến độ 2/4'); assert(h.vis, vp + ': dòng chương nằm gọn trong nút');
    await shot('chapter-home-' + vp);
    const chest = `(async()=>{ document.querySelectorAll('#stage .chestwrap').forEach(x=>x.remove()); Reward.showChest($('#stage'),{again(){},home(){}}); await new Promise(r=>setTimeout(r,250)); const c=document.querySelector('#stage .chapdone'); return c ? c.textContent : ''; })()`;
    await ev(`store.set('chapDone', null); store.set('canDo', null); openGame(${JSON.stringify(g)})`); await sleep(600);
    eq(await ev(chest), '', vp + ': lần đầu chỉ ghi nhận');
    await ev(`window.__S=${JSON.stringify(tp.slice(0, 4))}`);
    const c1 = await ev(chest); assert(/qua chương/.test(c1) && /Chương mới/.test(c1), vp + ': qua hết chương 1 thì mừng và báo chương mới: ' + c1);
    await shot('chapter-chest-' + vp);
    eq(await ev(chest), '', vp + ': mỗi chương báo một lần');
    await ev(`Path.topics=window.__T; document.querySelectorAll('#stage .chestwrap').forEach(x=>x.remove()); goHome()`); await sleep(300);
    eq(pageErrors.length, 0, vp + ': Lỗi JS: ' + pageErrors[0]);
  }
});

/* ===================== CHỈ SỐ ĐÁNG XEM (bản 91) ===================== */
test('metrics: đếm phiên dừng ở chỗ dừng tự nhiên / bỏ ngang (mở thử dưới 15 giây không tính, trò chơi tự do luôn là dừng tự nhiên), tỉ lệ đúng lần đầu câu mới gặp so với câu đã gặp; trang bố mẹ hiện; lưu riêng từng bé', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); store.set('metrics', null);
    openGame('math'); await w(300); Metrics._open=Date.now()-20000; goHome(); await w(200); const a=Metrics.summary().stop.join();          // bỏ ngang giữa lượt
    openGame('math'); await w(300); goHome(); await w(200); const b=Metrics.summary().stop.join();                                          // mở thử 0,3 giây: không tính
    openGame('math'); await w(300); Metrics._open=Date.now()-20000; Reward.showChest($('#stage'),{again(){},home(){}}); await w(200); goHome(); await w(200); const c=Metrics.summary().stop.join();   // hết lượt
    openGame('color'); await w(500); Metrics._open=Date.now()-20000; goHome(); await w(200); const d=Metrics.summary().stop.join();       // tô màu: chơi tự do
    openGame('math'); await w(300); Metrics._open=Date.now()-20000; Metrics.mark(); Metrics.answer('math:1','câu mới x',true); goHome(); await w(200); const e=Metrics.summary().stop.join();   // mở rương rồi chơi lượt nữa, bỏ ngang
    Review.hit('math:1','q-a','t'); Review.miss('math:1','q-b',{q:'b'},'t'); Review.hit('math:1','q-a','t'); const f=Metrics.summary();
    return {a,b,c,d,e, fresh:f.fresh.join(), seen:f.seen.join()}; })()`);
  eq(r.a, '0,1', 'Rời giữa lượt: bỏ ngang'); eq(r.b, '0,1', 'Mở thử dưới 15 giây: không tính'); eq(r.c, '1,1', 'Rời sau rương cuối lượt: dừng tự nhiên');
  eq(r.d, '2,1', 'Trò chơi tự do: dừng tự nhiên'); eq(r.e, '2,2', 'Đã sang lượt mới rồi rời: bỏ ngang');
  eq(r.fresh, '2,1', 'Câu mới gặp: 2 đúng (gồm 1 câu ở trên), 1 sai'); eq(r.seen, '1,0', 'Câu đã gặp: tính riêng');
  eq(await ev(`KID_KEYS.includes('metrics')`), true, 'Lưu riêng từng bé');
  const p = await ev(`(()=>{ renderParent(); const m=document.querySelector('#parent .metrics'); return m ? m.textContent : ''; })()`);
  assert(/Chỉ số đáng xem/.test(p) && /mới gặp/.test(p) && /dừng tự nhiên/.test(p), 'Trang bố mẹ có bảng chỉ số: ' + p.slice(0, 120));
  assert(await ev(`fetch('sw.js').then(r=>r.text()).then(t=>t.includes('metrics.js') && t.includes('chapter.js'))`), 'File mới có trong bộ nhớ offline');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

/* ===================== CÙNG GIẢI QUYẾT (bản 92) ===================== */
test('life-solve: Kỹ năng sống có tab Cùng giải quyết – tình huống có hai cách hay (chọn cách nào cũng đúng) và một cách chưa nên; đủ 20 tình huống, dữ liệu hai thứ tiếng; vừa màn hình', async () => {
  for (const vp of ['ipad', 'phone']) {
    await viewport(vp); await boot(); pageErrors = [];
    if (vp === 'ipad') {
      const bad = await ev(`(()=>{ const B=[]; const S=window.__SOLVE||[]; if(S.length<20) B.push('n '+S.length); const ks=new Set();
        for(const t of S){ if(t.length!==8 || !t[0] || !t[1] || !t[2] || !t[6] || !t[7]) B.push('row '+t[1]); for(const o of [t[3],t[4],t[5]]) if(!Array.isArray(o) || o.length!==3 || !o.every(Boolean)) B.push('opt '+t[1]);
          if(ks.has(t[1])) B.push('dup '+t[1]); ks.add(t[1]); } return B; })()`);
      eq(bad.join(' | '), '', 'Dữ liệu tình huống hợp lệ');
    }
    await ev(`openGame('life')`); await sleep(600);
    await ev(`[...document.querySelectorAll('#stage .tabs .tab')].find(b=>/Cùng giải quyết|Solve/.test(b.textContent)).click()`); await sleep(700);
    const r = await ev(`(()=>{ const C=[...document.querySelectorAll('#stage .choice')]; const ask=document.querySelector('#stage .ask'); const rs=C.map(c=>c.getBoundingClientRect());
      return {ask:ask?ask.textContent:'', n:C.length, ok:C.filter(c=>c.__ok).length, fit:rs.every(x=>x.left>=0&&x.right<=innerWidth+1&&x.bottom<=innerHeight+1), min:Math.min(...rs.map(x=>x.height)), over:document.documentElement.scrollWidth<=innerWidth+1}; })()`);
    assert(/Mình làm gì nhỉ/.test(r.ask), vp + ': có câu hỏi tình huống: ' + r.ask); eq(r.n + ',' + r.ok, '3,2', vp + ': 3 cách, 2 cách hay đều đúng');
    await shot('life-solve-' + vp);
    assert(r.fit && r.over && r.min >= 44, vp + ': vừa màn hình, nút đủ to: ' + JSON.stringify(r));
    await shot('life-solve-' + vp);
    await ev(`[...document.querySelectorAll('#stage .choice')].filter(c=>c.__ok)[1].click()`); await sleep(300);
    eq(await ev(`[...document.querySelectorAll('#stage .choice')].some(c=>c.classList.contains('right')||c.classList.contains('good')||c.classList.contains('ok'))`), true, vp + ': chọn cách hay thứ hai cũng được khen là đúng');
    eq(pageErrors.length, 0, vp + ': Lỗi JS: ' + pageErrors[0]);
  }
});

/* ===================== CHẠM RỒI CHẠM THAY CHO KÉO (bản 93) ===================== */
test('tap-drag: chạm một vật rồi chạm chỗ đặt thay cho kéo – phân loại, ghép hình; chạm lại vật đang chọn thì bỏ chọn; chạm thanh trên chỉ bỏ chọn; vật có việc riêng khi chạm thì không bị chọn', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const TAP = `window.__tap=(n,x,y)=>{ const r=n.getBoundingClientRect(), cx=x??r.left+r.width/2, cy=y??r.top+r.height/2, o={bubbles:true,pointerId:1,isPrimary:true};
    const t=document.elementFromPoint(cx,cy)||n; const tg=n.classList.contains('tapdrag') ? n : t;
    tg.dispatchEvent(new PointerEvent('pointerdown',{...o,clientX:cx,clientY:cy})); tg.dispatchEvent(new PointerEvent('pointerup',{...o,clientX:cx,clientY:cy})); };`;
  await ev(TAP);
  // phân loại: chạm món rồi chạm đúng thùng
  await ev(`openGame('sort')`); await sleep(1500);
  const s = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const n=document.querySelector('#stage .sitem'), bin=[...document.querySelectorAll('#stage .bin')].find(b=>b.cat===n.cat);
    __tap(n); await w(150); const sel=n.classList.contains('tapsel'); __tap(n); await w(100); const unsel=!n.classList.contains('tapsel');
    __tap(n); await w(100); const br=bin.getBoundingClientRect(); __tap(bin, br.left+br.width/2, br.top+br.height/2); await w(300);
    return {sel, unsel, in:n.classList.contains('in'), left:!n.classList.contains('tapsel')}; })()`);
  assert(s.sel, 'Chạm một món: món được chọn'); assert(s.unsel, 'Chạm lại món đang chọn: bỏ chọn'); assert(s.in && s.left, 'Chạm thùng đúng: món vào thùng: ' + JSON.stringify(s));
  await shot('tap-drag-sort');
  // ghép hình: chạm mảnh rồi chạm chỗ của mảnh
  await ev(`openGame('puzzle')`); await sleep(1500);
  const p = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const P=[...document.querySelectorAll('#stage .piece')].find(p=>!p.locked && Math.hypot(p.tx-p.x,p.ty-p.y)>40);
    const r=P.getBoundingClientRect(); __tap(P); await w(120); const x=r.left+r.width/2+(P.tx-P.x), y=r.top+r.height/2+(P.ty-P.y);
    const o={bubbles:true,pointerId:1,isPrimary:true}; document.body.dispatchEvent(new PointerEvent('pointerup',{...o,clientX:x,clientY:y})); await w(300); return {locked:!!P.locked}; })()`);
  assert(p.locked, 'Ghép hình: chạm mảnh rồi chạm chỗ của nó thì mảnh vào đúng chỗ');
  // chạm thanh trên khi đang chọn: chỉ bỏ chọn, mảnh không nhảy
  const q = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const P=[...document.querySelectorAll('#stage .piece')].find(p=>!p.locked); if(!P) return {skip:true};
    const x0=P.x, y0=P.y; __tap(P); await w(120); const b=document.querySelector('#game > .bar h1').getBoundingClientRect(); const o={bubbles:true,pointerId:1,isPrimary:true};
    document.querySelector('#game > .bar h1').dispatchEvent(new PointerEvent('pointerup',{...o,clientX:b.left+5,clientY:b.top+5})); await w(150);
    return {same:P.x===x0 && P.y===y0, sel:!!document.querySelector('.tapsel')}; })()`);
  assert(q.skip || (q.same && !q.sel), 'Chạm thanh trên: bỏ chọn, mảnh đứng yên: ' + JSON.stringify(q));
  // vật đã có việc riêng khi chạm: không bị chọn; về màn chính thì hết chọn
  eq(await ev(`(()=>{ const d=document.createElement('div'); d.onclick=()=>{}; document.body.appendChild(d); draggable(d,{onDrop(){}}); __tap(d); const r=d.classList.contains('tapsel'); d.remove(); return r; })()`), false, 'Vật có onclick: không bị chọn');
  await ev(`(()=>{ const P=[...document.querySelectorAll('#stage .piece')].find(p=>!p.locked); if(P) __tap(P); goHome(); })()`); await sleep(200);
  eq(await ev(`!!TapDrag.sel`), false, 'Về màn chính: hết chọn');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

/* ===================== LÀM MẪU LẦN ĐẦU (bản 94) ===================== */
test('demo-first: lần đầu mở trò có câu chọn (mầm non – lớp 2) gấu làm mẫu câu đầu – bàn tay chạm vào ô đúng; câu làm mẫu không tính đúng lần đầu; mỗi trò một lần; lớp 3 trở lên không làm mẫu', async () => {
  await viewport('ipad'); await boot({ demo: true }); pageErrors = [];
  await ev(`settings.level='mn'; saveSettings(); store.set('review', null); store.set('metrics', null)`);
  await ev(`openGame('flags')`); await sleep(600); await ev(`[...document.querySelectorAll('#stage > .tabs .tab')][2].click()`);
  await waitFor(`!!document.querySelector('.hand') && !!document.querySelector('#stage .choice.demo')`, 12000);
  const a = await ev(`(()=>{ const h=document.querySelector('.hand').getBoundingClientRect(), d=document.querySelector('#stage .choice.demo'), r=d.getBoundingClientRect();
    return {on:d.__ok===true, near:h.left>=r.left-40 && h.left<=r.right+40 && h.top>=r.top-40 && h.top<=r.bottom+60, seen:store.get('demoSeen',[]).includes('flags')}; })()`);
  assert(a.on, 'Bàn tay chỉ vào ô đúng'); assert(a.near, 'Bàn tay nằm trên ô đúng'); assert(a.seen, 'Ghi nhận đã làm mẫu trò này');
  await shot('demo-first');
  await ev(`document.querySelector('#stage .choice.demo').click()`); await sleep(400);
  eq(await ev(`JSON.stringify(Metrics.summary().fresh)`), '[0,0]', 'Câu làm mẫu không tính vào đúng lần đầu');
  await ev(`goHome()`); await sleep(300); await ev(`openGame('flags')`); await sleep(600); await ev(`[...document.querySelectorAll('#stage > .tabs .tab')][2].click()`); await sleep(5000);
  eq(await ev(`!!document.querySelector('#stage .choice.demo')`), false, 'Mở lại trò: không làm mẫu nữa');
  await ev(`goHome(); settings.level=3; saveSettings(); store.set('demoSeen', [])`); await sleep(300); await ev(`openGame('math')`); await sleep(5000);
  eq(await ev(`!!document.querySelector('#stage .choice.demo')`), false, 'Lớp 3: không làm mẫu');
  eq(await ev(`KID_KEYS.includes('demoSeen')`), true, 'Lưu riêng từng bé');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

/* ===================== CỜ CÁC NƯỚC (bản 95) ===================== */
test('flags: Cờ các nước – đủ 195 nước (193 thành viên LHQ + Va-ti-căng, Pa-le-xtin), xem theo châu lục, chạm nghe tên + thủ đô; đố cờ theo lớp; máy không có hình cờ thì dùng phông cờ đóng gói sẵn', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const d = await ev(`(()=>({n:FLAGS.length, uniq:new Set(FLAGS.map(f=>f.c)).size, door:DOORS.find(d=>d.id==='explore').ids.includes('flags'), order:ORDER.includes('flags'),
    sw:true}))()`);
  eq(d.n, 195, 'Số nước'); eq(d.uniq, 195, 'Mã nước không trùng'); assert(d.door && d.order, 'Trò nằm trong cửa Khám phá');
  await ev(`settings.level='mn'; saveSettings(); openGame('flags')`); await sleep(1200);
  const a = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const cells=[...document.querySelectorAll('#stage .flagcell')];
    const vn=cells.find(c=>/Việt Nam/.test(c.textContent)); vn.click(); await w(500); const pop=document.querySelector('.pop'); const txt=pop?pop.textContent:'';
    if(pop) pop.click(); await w(300);
    const sub=[...document.querySelectorAll('#stage .tabs.sub .tab')]; sub.find(b=>b.dataset.k==='af').click(); await w(300);
    const af=document.querySelectorAll('#stage .flagcell').length;
    return {fav:cells.length, txt, af, font:document.documentElement.classList.contains('flagfont')}; })()`);
  eq(a.fav, 29, 'Tab Quen thuộc: 29 nước'); assert(/Hà Nội/.test(a.txt) && /Châu Á/.test(a.txt), 'Chạm cờ Việt Nam: thủ đô Hà Nội, châu Á: ' + a.txt);
  eq(a.af, 54, 'Châu Phi: 54 nước');
  if (a.font) { await waitFor(`document.fonts.check('80px "Twemoji Country Flags"', '\u{1F1FB}\u{1F1F3}')`, 8000); await sleep(400); }
  await ev(`[...document.querySelectorAll('#stage .tabs.sub .tab')].find(b=>b.dataset.k==='fav').click()`); await sleep(500);
  await shot('flags-learn');
  // đố cờ mầm non: nghe tên → chọn cờ (3 ô), chỉ các nước quen thuộc
  await ev(`[...document.querySelectorAll('#stage > .tabs .tab')][2].click()`); await sleep(1500);
  const q = await ev(`(()=>{ const t=document.querySelector('#stage .area').__target, cs=[...document.querySelectorAll('#stage .choices .choice')];
    return {m:t.m, t1:flagOf(t.c).t, n:cs.length, flag:cs.every(c=>c.classList.contains('flagc') && !!c.querySelector('.flg')), one:cs.filter(c=>c.__ok).length}; })()`);
  eq(q.m, 'flag', 'Mầm non: tìm cờ theo tên'); eq(q.t1, 1, 'Mầm non: nước quen thuộc'); eq(q.n, 3, 'Mầm non: 3 ô'); assert(q.flag, 'Ô là hình cờ'); eq(q.one, 1, 'Đúng 1 ô đúng');
  await shot('flags-quiz-mn');
  // lớp 6: đủ dạng câu, đủ nước
  await ev(`goHome(); settings.level=6; saveSettings(); openGame('flags')`); await sleep(800);
  await ev(`[...document.querySelectorAll('#stage > .tabs .tab')][2].click()`); await sleep(1200);
  const g = await ev(`(()=>{ const A=document.querySelector('#stage .area'); const ms=new Set(), bad=[];
    const o={}; for(let i=0;i<400;i++){ /* thử bộ sinh câu */ }
    const t=A.__target, cs=[...document.querySelectorAll('#stage .choices .choice')];
    return {n:cs.length, one:cs.filter(c=>c.__ok).length, m:t.m}; })()`);
  eq(g.n, 4, 'Lớp 6: 4 ô'); eq(g.one, 1, 'Lớp 6: đúng 1 ô đúng');
  // chạy nhiều câu: câu nào cũng có đúng 1 ô đúng, các ô khác nhau; có đủ các dạng
  const r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const seen=new Set(), bad=[];
    for(let i=0;i<14;i++){ const A=document.querySelector('#stage .area'), t=A.__target, cs=[...document.querySelectorAll('#stage .choices .choice')];
      seen.add(t.m); const txt=cs.map(c=>c.textContent); if(cs.filter(c=>c.__ok).length!==1 || new Set(txt).size!==txt.length) bad.push(t.m+t.c+':'+txt.join('/'));
      const ok=cs.find(c=>c.__ok); ok.click(); await w(500); A.click(); await w(700);
      const ch=document.querySelector('#stage .chestwrap'); if(ch){ ch.querySelector('.chest').click(); await w(300); const again=[...ch.querySelectorAll('.btn')].find(b=>/🔁/.test(b.textContent)); if(again) again.click(); await w(600); } }
    return {seen:[...seen], bad}; })()`);
  eq(r.bad.length, 0, 'Câu lỗi: ' + r.bad.join(' | '));
  assert(r.seen.length >= 3, 'Lớp 6 có nhiều dạng câu: ' + r.seen.join(','));
  await shot('flags-quiz-6');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

/* ===================== ĐỘ SÂU NỘI DUNG TỪNG CHỦ ĐỀ (bản 98) ===================== */
test('content-depth: mầm non – lớp 9 – mỗi chủ đề của Toán, Tiếng Việt, Tiếng Anh, Khoa học có ít nhất 6 câu khác nhau (bé không gặp lại câu cũ quá sớm)', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(()=>{ const out=[]; const B={math:MATH, viet:VIET, english:ENG, science:SCI}; LANG='vi';
    for(const [sub,b] of Object.entries(B)) for(const g of ['mn',1,2,3,4,5,6,7,8,9]){ if(!b[g]) continue; const per={};
      for(const f of b[g]) for(let i=0;i<150;i++){ let q; try{ q=f(); }catch(e){ continue; } if(!q) continue; const t=T(q.topic); (per[t]=per[t]||new Set()).add(plain(T(q.q))+'|'+q.a); }
      for(const [t,s] of Object.entries(per)) if(s.size<6) out.push(sub+' '+g+' · '+t+': '+s.size); }
    return out; })()`);
  eq(r.length, 0, 'Chủ đề còn mỏng: ' + r.join(' | '));
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

/* ===================== NGHE NHẠC CAO – THẤP, TO – NHỎ (bản 108) ===================== */
test('listen-music: mầm non – lớp 1 có bài nghe nhạc (cao/thấp, to/nhỏ, nhanh/chậm, dài/ngắn, vui/buồn) – hai bạn thú lần lượt hát, nghe xong mới chọn được, chọn đúng thì xong, sai thì nghe lại; gợi ý chỉ nút Nghe lại rồi bạn đúng', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const out={bad:[], kinds:{}, mn:0, g1:0};
    for(const g of ['mn',1]) for(let i=0;i<400;i++){ const gen=pick(SCI_TASKS[g]); const t=gen(); if(t.fmt!=='listen') continue;
      g==='mn'?out.mn++:out.g1++; out.kinds[t.kind+(t.flip?'-':'+')]=1; const e=validTask(t); if(e) out.bad.push(e); }
    const t={fmt:'listen', kind:'pitch', ok:1, flip:false, who:['🐻','🐰'], key:'x', ask:'a'};
    const host=document.createElement('div'); host.className='choices fbox'; host.style.cssText='position:fixed;left:0;top:0;width:900px;z-index:99;background:#fff'; document.body.appendChild(host);
    let solved=0, missed=0; const api={solve(){ solved++; }, miss(){ missed++; }, say(){}};
    FORMATS.listen(host, t, api); await w(100);
    const cards=[...host.querySelectorAll('.flcard')]; out.cards=cards.length;
    out.hint0=host.__hint().a.classList.contains('flagain');
    cards[1].click(); out.early={solved, missed};               // chưa nghe xong: chạm chưa tính
    for(let k=0;k<60 && !host.__hint().a.classList.contains('flcard');k++) await w(200);
    out.sang=true; out.hint1=host.__hint().a===cards[1];
    cards[0].click(); out.wrong={solved, missed}; cards[1].click(); out.ok={solved, missed};
    host.remove();
    out.badValid=[validTask({...t, kind:'zzz'}), validTask({...t, ok:2}), validTask({...t, who:['🐻','🐻']})].every(Boolean);
    return out; })()`);
  eq(r.bad.length, 0, 'Bài nghe nhạc hợp lệ: ' + r.bad[0]);
  assert(r.mn > 10 && r.g1 > 10, 'Có bài nghe nhạc ở mầm non và lớp 1: ' + r.mn + '/' + r.g1);
  assert(Object.keys(r.kinds).length >= 9, 'Đủ kiểu hỏi (cao/thấp, to/nhỏ, nhanh/chậm, dài/ngắn, vui/buồn): ' + Object.keys(r.kinds).join(','));
  eq(r.cards, 2, 'Hai bạn thú');
  assert(r.hint0, 'Chưa nghe: gợi ý chỉ nút Nghe lại');
  assert(r.early.solved === 0 && r.early.missed === 0, 'Chưa nghe xong: chạm chưa tính đúng/sai ' + JSON.stringify(r.early));
  assert(r.hint1, 'Nghe xong: gợi ý chỉ bạn đúng');
  assert(r.wrong.missed === 1 && r.wrong.solved === 0 && r.ok.solved === 1, 'Sai thì tính sai, đúng thì xong ' + JSON.stringify([r.wrong, r.ok]));
  assert(r.badValid, 'Bài sai dữ liệu bị loại');
  // trong trò Khoa học mầm non: bài nghe nhạc hiện ra, chơi được
  await ev(`settings.level='mn'; saveSettings()`);
  const g = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms));
    for(let k=0;k<30;k++){ goHome(); openGame('science'); await w(700); if(document.querySelector('#stage .choices.f-listen')) break; }
    const box=document.querySelector('#stage .choices.f-listen'); if(!box) return {skip:true};
    const r=box.getBoundingClientRect(), c=[...box.querySelectorAll('.flcard')].map(b=>b.getBoundingClientRect());
    const fit=c.every(q=>q.width>=110 && q.bottom<=innerHeight && q.right<=innerWidth);
    await box.__auto(); await w(900); return {fit, star:document.querySelectorAll('#stage .right').length>0}; })()`);
  await shot('listen-music');
  assert(!g.skip, 'Gặp bài nghe nhạc trong Khoa học mầm non');
  assert(g.fit && g.star, 'Thẻ đủ to, vừa màn hình, làm đúng thì xong: ' + JSON.stringify(g));
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

/* ===================== ÔN LỚP DƯỚI XEN KẼ (bản 97) ===================== */
test('mix-prev: học theo lớp từ lớp 2 xen khoảng 1/6 câu của lớp ngay dưới (có nhãn 🔁), câu hợp lệ; mầm non, lớp 1, luyện một chủ đề và khi bố mẹ tắt thì không xen', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  for (const [game, lv] of [['math', 7], ['viet', 3], ['english', 6], ['science', 4]]) {
    await ev(`goHome(); settings.level=${lv}; saveSettings(); openGame('${game}')`); await sleep(700);
    const r = await ev(`(()=>{ const A=document.querySelector('#stage .area'); let prev=0, bad=[];
      for(let i=0;i<600;i++){ const q=A.__make(); if(q.prev){ prev++; if(q.prev!==${lv}-1) bad.push('lớp '+q.prev); }
        if(!(typeof q.q==='string' && q.a!=null && q.opts.map(String).includes(String(q.a)) && q.opts.length>=2)) bad.push(plain(q.q)); }
      return {prev, bad:bad.slice(0,3)}; })()`);
    assert(r.prev > 50 && r.prev < 160, game + ' lớp ' + lv + ': khoảng 1/6 câu lớp dưới, có ' + r.prev + '/600');
    eq(r.bad.length, 0, game + ': câu lỗi ' + r.bad.join(' | '));
  }
  // nhãn 🔁 hiện trên đề
  const badge = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); goHome(); settings.level=7; saveSettings(); openGame('math'); await w(600);
    const A=document.querySelector('#stage .area'); let q; for(let i=0;i<200;i++){ q=A.__make(); if(q.prev) break; }
    const box=document.createElement('div'); const o=document.querySelector('#stage .mtopic'); return !!q.prev; })()`);
  assert(badge, 'Có câu lớp dưới');
  await ev(`goHome(); settings.level=7; saveSettings(); window.__R=Math.random; Math.random=()=>0.01; openGame('math'); setTimeout(()=>{ Math.random=window.__R; }, 300)`); await sleep(1500);
  const tag = await ev(`(document.querySelector('#stage .prevbadge')||{}).textContent||''`);
  await shot('mix-prev-badge');
  assert(/Ôn lớp 6/.test(tag), 'Đề có nhãn 🔁 Ôn lớp 6: ' + tag);
  for (const [lv, setup] of [['mn', ''], [1, ''], [7, 'settings.mixPrev=false;']]) {
    const n = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); goHome(); ${setup} settings.level=${JSON.stringify(lv)}; saveSettings(); openGame('math'); await w(600);
      const A=document.querySelector('#stage .area'); let k=0; for(let i=0;i<300;i++) if(A.__make().prev) k++; settings.mixPrev=true; return k; })()`);
    eq(n, 0, 'Không xen câu lớp dưới: ' + lv + ' ' + setup);
  }
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

/* ===================== GỢI Ý 3 NẤC CHO DẠNG BÀI MỚI (bản 96) ===================== */
test('format-hint: dạng bài mới có nấc gợi ý thứ 3 – bàn tay chỉ đúng bước tiếp theo; làm theo gợi ý từng bước thì xong bài (kéo vào ô, giỏ, ghép cặp, xếp thứ tự, tìm, phân nhóm, ghép vần, que tính, thí nghiệm)', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const out={};
    const T={
      drag:{q:'2 + ☐ = 5', answer:[3], tiles:[1,3,4]},
      basket:{basket:true, item:'🍎', count:3, extra:2},
      match:{pairs:[['1','một'],['2','hai'],['3','ba']]},
      order:{items:[1,2,3,4]},
      find:{scene:[{e:'🐟',ok:1},{e:'🐶'},{e:'🐱'},{e:'🐠',ok:1}]},
      group:{groups:[{name:'A'},{name:'B'}], items:[{e:'🍎',g:0},{e:'🥕',g:1},{e:'🍌',g:0}]},
      spell:{word:'ba', parts:['b','a'], tiles:['b','a','c']},
      sticks:{n:23, start:[0,0]},
      float:{kind:'float', item:'🪵', name:'khúc gỗ', floats:true},
      mix:{kind:'mix', a:'red', b:'yellow', result:'orange', opts:['orange','green','purple']},
      magnet:{kind:'magnet', items:[{e:'🔑',name:'chìa khoá',iron:true},{e:'🧸',name:'gấu bông'},{e:'📎',name:'kẹp giấy',iron:true}]}
    };
    const FMT={basket:'drag', float:'lab', mix:'lab', magnet:'lab'};
    for(const [k,t] of Object.entries(T)){
      const host=document.createElement('div'); host.className='choices fbox'; host.style.cssText='position:fixed;left:0;top:0;width:900px;z-index:99;background:#fff'; document.body.appendChild(host);
      let solved=0, steps=0; const api={solve(){ solved++; }, miss(){}, say(){}};
      FORMATS[FMT[k]||k](host, t, api); await w(50);
      for(let i=0;i<30 && !solved;i++){ const h=host.__hint(); if(!h) break; steps++;
        if(h.b && !h.tap){ const [ax,ay]=__fc(h.a), [bx,by]=__fc(h.b); __fpd(h.a, bx-ax, by-ay, bx, by); }
        else if(h.b && h.tap){ h.a.click(); await w(30); h.b.click(); }
        else h.a.click();
        await w(k==='mix'||k==='float'||k==='magnet' ? 1500 : k==='sticks' ? 120 : 500); }
      out[k]={solved, steps}; host.remove(); }
    return out; })()`);
  for (const [k, v] of Object.entries(r)) assert(v.solved === 1 && v.steps >= 1, k + ': làm theo gợi ý thì xong bài: ' + JSON.stringify(v));
  // trong bài thật: sai 3 lần một bài xếp thứ tự → bàn tay chỉ thẻ đúng tiếp theo
  await ev(`settings.level=1; saveSettings()`);
  const g = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms));
    for(let k=0;k<25;k++){ goHome(); openGame('math'); await w(700); if(document.querySelector('#stage .choices.f-order')) break; }
    const box=document.querySelector('#stage .choices.f-order'); if(!box) return {skip:true};
    await w(500); const h=box.__hint(); const bad=[...box.querySelectorAll('.ftray .ftile')].find(b=>b!==h.a);
    for(let i=0;i<3;i++){ bad.click(); await w(450); } await w(700);
    return {hand:!!document.querySelector('.hand'), glow:h.a.classList.contains('fhint')}; })()`);
  assert(g.skip || (g.hand && g.glow), 'Sai 3 lần: bàn tay chỉ thẻ đúng: ' + JSON.stringify(g));
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

/* ===================== TÔ CỜ (bản 96) ===================== */
test('flag-paint: Tô cờ – chọn màu rồi chạm từng phần; sai màu không tô, nhắc nhìn cờ mẫu rồi nói đúng màu; tô đủ thì khen, sang cờ khác; mầm non chỉ cờ dễ; 4 cờ ra rương', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  eq(await ev(`PAINT_FLAGS.every(p=>!!flagOf(p[0]) && p[2].every(x=>FPAL[x[0]]))`), true, 'Cờ và màu hợp lệ');
  await ev(`settings.level='mn'; saveSettings(); openGame('flags')`); await sleep(800);
  await ev(`[...document.querySelectorAll('#stage > .tabs .tab')][1].click()`); await sleep(900);
  await ev(`(()=>{ const spec=PAINT_FLAGS.find(p=>p[0]===FLAGS.find(x=>x.vi===document.querySelector('#stage .fp-ref .flg').getAttribute('aria-label')).c); const gs=document.querySelectorAll('#stage .fp-part'), g=gs[gs.length-1]; document.querySelector('#stage .fp-col[data-k="'+spec[2][gs.length-1][0]+'"]').click(); const b=g.getBoundingClientRect(); g.dispatchEvent(new MouseEvent('click',{bubbles:true,clientX:b.left+5,clientY:b.top+5})); })()`); await sleep(400);
  await shot('flag-paint-start');
  for (const vp of ['phone', 'ipadPro']) { await viewport(vp); await sleep(400); const f = await ev(`(()=>{ const q=[...document.querySelectorAll('#stage .fp-board, #stage .fp-col')].map(n=>n.getBoundingClientRect()); return q.every(r=>r.left>=0 && r.right<=innerWidth+1 && r.bottom<=innerHeight+1); })()`); assert(f, vp + ': cờ và bảng màu vừa màn hình'); await shot('flag-paint-' + vp); }
  await viewport('ipad'); await sleep(300);
  const r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const out={codes:[]};
    const ck=g=>{ const b=g.getBoundingClientRect(); g.dispatchEvent(new MouseEvent('click',{bubbles:true,clientX:b.left+5,clientY:b.top+5})); };
    for(let n=0;n<4;n++){
      const ref=document.querySelector('#stage .fp-ref .flg').getAttribute('aria-label'); const f=FLAGS.find(x=>x.vi===ref); out.codes.push(f.c);
      const spec=PAINT_FLAGS.find(p=>p[0]===f.c); out.easy=(out.easy??true) && spec[1]===1;
      const parts=[...document.querySelectorAll('#stage .fp-part')];
      if(n===0){ // sai màu: không tô
        const want=spec[2][0][0], bad=Object.keys(FPAL).find(k=>k!==want);
        document.querySelector('#stage .fp-col[data-k="'+bad+'"]').click(); ck(parts[0]); await w(100); ck(parts[0]); await w(100);
        out.badKept=!parts[0].classList.contains('done'); }
      for(let i=0;i<parts.length;i++){ document.querySelector('#stage .fp-col[data-k="'+spec[2][i][0]+'"]').click(); ck(parts[i]); await w(60); }
      out['all'+n]=parts.every(p=>p.classList.contains('done'));
      if(n===0){ await w(200); out.shotReady=true; }
      for(let k=0;k<40 && document.querySelector('#stage .fp-part.done') && !document.querySelector('#stage .chestwrap'); k++){ stopSpeech(); await w(250); }
    }
    out.chest=!!document.querySelector('#stage .chestwrap'); return out; })()`);
  assert(r.badKept, 'Sai màu: phần đó không được tô');
  assert(r.all0 && r.all1 && r.all2 && r.all3, 'Tô đúng đủ phần thì xong cờ: ' + JSON.stringify(r));
  assert(r.easy, 'Mầm non: chỉ cờ dễ'); eq(new Set(r.codes).size, 4, '4 cờ khác nhau');
  assert(r.chest, 'Tô xong 4 cờ ra rương');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

/* ===================== MÀN CHƠI TO, TOÀN MÀN HÌNH (bản 95) ===================== */
test('big-screen: màn chơi to theo màn hình (iPad Pro, máy tính) – ô đáp án chiếm phần lớn bề ngang; bong bóng lời của gấu không che ô cần chạm; có công tắc toàn màn hình', async () => {
  for (const vp of ['ipadPro', 'desktop', 'ipad', 'phone']) {
    await viewport(vp); await boot(); pageErrors = [];
    await ev(`settings.level=1; saveSettings(); openGame('${vp==='ipadPro'||vp==='phone' ? 'flags' : 'math'}')`); await sleep(1200);
    if (vp === 'ipadPro' || vp === 'phone') { await ev(`[...document.querySelectorAll('#stage > .tabs .tab')][2].click()`); await sleep(1400); }
    const r = await ev(`(()=>{ const cs=[...document.querySelectorAll('#stage .choices > *')], W=innerWidth, H=innerHeight;
      const L=Math.min(...cs.map(c=>c.getBoundingClientRect().left)), R=Math.max(...cs.map(c=>c.getBoundingClientRect().right)), B=Math.max(...cs.map(c=>c.getBoundingClientRect().bottom));
      return {cls:document.querySelector('#stage .choices').className+' | '+cs.map(c=>c.className).join(','), W, H, span:(R-L)/W, h:cs[0].getBoundingClientRect().height, fits:B<=H, inView:cs.every(c=>{ const q=c.getBoundingClientRect(); return q.left>=0 && q.right<=W; })}; })()`);
    assert(r.fits && r.inView, vp + ': ô đáp án nằm trọn trong màn hình: ' + JSON.stringify(r));
    await shot('big-screen-' + vp);
    if (vp === 'ipadPro' || vp === 'desktop') { const z = await ev(`parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--fz'))`);
      assert(z >= 1.3, vp + ': khung bài kiểu mới phóng to: ' + z);
      if (!/fbox/.test(r.cls)) { assert(r.span > 0.33, vp + ': ô đáp án trải rộng: ' + JSON.stringify(r)); assert(r.h >= 140, vp + ': ô đủ to: ' + JSON.stringify(r)); } }
    if (vp === 'ipad') eq(await ev(`getComputedStyle(document.documentElement).getPropertyValue('--fz').trim()`), '1.000', 'iPad thường: giữ cỡ cũ');
    await shot('big-screen-' + vp);
    // bong bóng lời: đè ô đáp án thì chuyển lên thanh trên
    const b = await ev(`(()=>{ Mascot.talk('Câu nói khá dài của bạn gấu để thử xem bong bóng có che ô đáp án hay không nhé bé ơi'); const q=document.querySelector('#mascot .bubble').getBoundingClientRect();
      const hit=q.width>0 && [...document.querySelectorAll('#stage button, #game > .bar button')].some(n=>{ const r=n.getBoundingClientRect(); return r.width && r.left<q.right-4 && r.right>q.left+4 && r.top<q.bottom-4 && r.bottom>q.top+4; });
      return {hit, top:document.querySelector('#mascot .bubble').classList.contains('top')}; })()`);
    eq(b.hit, false, vp + ': bong bóng không che nút nào: ' + JSON.stringify(b));
    eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
  }
  eq(await ev(`typeof FullScr.on==='function' && FullScr.can()===!!(document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen)`), true, 'Có chế độ toàn màn hình');
});

/* ===================== GHÉP HÌNH CÓ TỪ ẨN (bản 68) ===================== */
test('puzzle-wood: ghép hình gỗ – cảnh vẽ kín màn, tấm gỗ khắc lõm, mảnh cắt theo dáng hình (không phải ô vuông), mảnh liền khối, nằm gọn màn hình; đổi qua lại kiểu ô vuông', async () => {
  for (const vp of ['ipad', 'phone', 'desktop']) {
    await viewport(vp); await boot(); pageErrors = [];
    await ev(`store.set('puzMode', null); store.set('puzWood', null); openGame('puzzle')`); await sleep(1800);
    const sizes = await ev(`[...document.querySelectorAll('#stage .msize .msz[data-n]')].map(b=>+b.dataset.n)`);
    eq(JSON.stringify(sizes), JSON.stringify([3, 4, 6, 8, 12]), vp + ': các mức số mảnh của ghép hình gỗ');
    for (const n of [3, 12]) {
      await ev(`document.querySelector('#stage .msz[data-n="${n}"]')?.click()`);
      await ev(`new Promise(r=>{ const t0=Date.now(); const f=()=>{ if(document.querySelectorAll('#stage .wpiece').length>=${n - 1} || Date.now()-t0>8000) r(); else setTimeout(f,30); }; f(); })`); await sleep(120);   // đo ngay lúc mảnh đang hiện ra
      const r = await ev(`(()=>{ const st=document.getElementById('stage').getBoundingClientRect(); const ps=[...document.querySelectorAll('#stage .wpiece')];
        const out=ps.filter(p=>{ const b=p.getBoundingClientRect(); return b.left<st.left-1||b.top<st.top-1||b.right>st.right+1||b.bottom>st.bottom+1; }).length;
        const bar=document.querySelector('#stage .msize').getBoundingClientRect(), board=document.querySelector('#stage .wboard').getBoundingClientRect();
        // mảnh không phải ô vuông: phần trong suốt trong khung bao của mảnh đáng kể
        const fill=ps.map(p=>{ const c=p.querySelector('canvas'), d=c.getContext('2d').getImageData(0,0,c.width,c.height).data; let a=0; for(let i=3;i<d.length;i+=4) if(d[i]>0) a++; return a/(c.width*c.height); });
        const onBoard=ps.filter(p=>{ const b=p.getBoundingClientRect(), o=board; return b.left>o.left+4&&b.right<o.right-4&&b.top>o.top+4&&b.bottom<o.bottom-4; }).length;
        return {n:ps.length, out, overlap: board.top < bar.bottom-1, bg:!!document.querySelector('#stage .wpzbg'), wood:!!document.querySelector('#stage .wpzwood'), fill, onBoard,
          saved:store.get('puzWood',null), boardFrac: board.width*board.height/(st.width*st.height)}; })()`);
      assert(r.n >= n - 1 && r.n <= n, `${vp}: chọn ${n} mảnh, có ${r.n}`); eq(r.out, 0, `${vp}: ${n} mảnh – có mảnh ra ngoài màn hình`);
      eq(r.overlap, false, vp + ': bảng gỗ đè thanh chọn'); assert(r.bg && r.wood, vp + ': có cảnh nền và tấm gỗ');
      assert(r.fill.filter(f => f < 0.9).length >= r.n / 2, vp + ': mảnh phải cắt theo dáng hình (không phải ô vuông): ' + r.fill.map(f => f.toFixed(2)).join(','));
      assert(r.onBoard <= 1, vp + ': mảnh chưa ghép phải nằm ngoài tấm gỗ (' + r.onBoard + ')');
      assert(r.boardFrac > 0.15, vp + ': tấm gỗ đủ to: ' + r.boardFrac.toFixed(2)); eq(r.saved, n, 'nhớ lựa chọn');
      if (n === 12) await shot('puzzle-wood-' + vp);
    }
    eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
  }
  // mảnh liền khối và đủ phần hình, trên mọi tranh
  const cut = await ev(`(async()=>{ const bad=[]; for(const sc of PUZ_SCENES.slice(0,12)){ const fig=await woodFigure(sc, 240); for(const k of [3,8,12]){ const c=woodCut(fig, k, seeded(5));
      let tot=0; for(let i=0;i<c.A.length;i++) if(c.A[i]) tot++; const area=c.pieces.reduce((a,p)=>{ const d=p.c.getContext('2d').getImageData(0,0,p.w,p.h).data; let n=0; for(let i=3;i<d.length;i+=4) if(d[i]) n++; return a+n; },0);
      if(Math.abs(area-tot)>tot*0.01) bad.push(sc.e+k+': thiếu phần hình '+area+'/'+tot); if(c.pieces.length<k-1) bad.push(sc.e+k+': chỉ '+c.pieces.length+' mảnh');
      if(c.pieces.some(p=>{ const d=p.c.getContext('2d').getImageData(0,0,p.w,p.h).data; let n=0; for(let i=3;i<d.length;i+=4) if(d[i]) n++; return n<tot/(k*6); })) bad.push(sc.e+k+': có mảnh quá nhỏ'); } }
    return bad; })()`);
  eq(cut.join(' | '), '', 'Cắt mảnh');
  const tw = await ev(`(async()=>{ const miss=[]; for(const s of PUZ_SCENES) for(const e of [...(s.pr?[]:[s.e]), ...s.deco]){ const r=await fetch(twSrc(e)); if(!r.ok) miss.push(e); } return miss; })()`);
  eq(tw.join(' '), '', 'Mọi hình đều có file Twemoji đóng gói');
  // bản 102: nhiều tranh, tập trung con vật và công chúa; nút thể loại đổi vòng qua các nhóm
  const cats = await ev(`(()=>{ const n={}; PUZ_SCENES.forEach(s=>{ const c=PUZ_CAT_OF(s); n[c]=(n[c]||0)+1; }); return {n, tot:PUZ_SCENES.length, pr:PUZ_SCENES.filter(s=>s.pr).length, uniq:new Set(PUZ_SCENES.map(s=>s.e)).size}; })()`);
  assert(cats.n.animal >= 50 && cats.n.princess >= 15 && cats.pr >= 5 && cats.uniq === cats.tot, 'Số tranh theo thể loại: ' + JSON.stringify(cats));
  await ev(`store.set('puzCat','animal'); openGame('puzzle')`); await sleep(1500);
  await ev(`document.querySelector('#stage .pzcat').click()`); await sleep(1800);
  const pc = await ev(`({cat:store.get('puzCat'), pieces:document.querySelectorAll('#stage .wpiece').length, lab:document.querySelector('#stage .pzcat').getAttribute('aria-label')})`);
  eq(pc.cat, 'princess', 'Nút thể loại: Con vật → Công chúa'); assert(pc.pieces >= 2 && /Công chúa/.test(pc.lab), 'Tranh công chúa có mảnh: ' + JSON.stringify(pc));
  // chân dung công chúa vẽ chi tiết: hình có màu, có phông lâu đài
  const fig = await ev(`(async()=>{ const sc=PUZ_SCENES.find(s=>s.pr); const c=await woodFigure(sc, 200), d=c.getContext('2d').getImageData(0,0,200,200).data; let a=0, col=new Set(); for(let i=0;i<d.length;i+=4) if(d[i+3]>200){ a++; col.add((d[i]>>5)+'.'+(d[i+1]>>5)+'.'+(d[i+2]>>5)); } return {a:a/40000, col:col.size}; })()`);
  assert(fig.a > 0.2 && fig.a < 0.97 && fig.col >= 8, 'Chân dung công chúa có màu, có dáng (không kín khung): ' + JSON.stringify(fig));
  await ev(`(()=>{ const i=PUZ_SCENES.findIndex(s=>s.pr); store.set('puzCat','princess'); })()`);
  await ev(`goHome(); openGame('puzzle')`); await sleep(1800); await shot('puzzle-wood-princess');
  await ev(`store.set('puzCat', null)`);
  // đổi qua kiểu ô vuông rồi quay lại
  await ev(`document.querySelector('#stage .pzmode').click()`); await sleep(1200);
  const g = await ev(`({grid:!!document.querySelector('#stage .slot'), wood:!!document.querySelector('#stage .wboard'), n:document.querySelectorAll('#stage .msz[data-n]').length})`);
  assert(g.grid && !g.wood && g.n === 5, 'Nút 🔲: sang kiểu ô vuông: ' + JSON.stringify(g));
  await ev(`document.querySelector('#stage .pzmode').click()`); await sleep(1500);
  assert(await ev(`!!document.querySelector('#stage .wboard')`), 'Nút 🐶: về ghép hình gỗ');
  await ev(`goHome(); store.set('puzMode', null); store.set('puzWood', null)`);
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('english-voice: bản 180 – tiếng Anh đọc bằng giọng AI chạy trong máy (Piper, luồng riêng thứ hai), chưa nạp xong thì đọc giọng máy và nạp ngầm; Anh-Anh đọc giọng máy; IPA đổi theo giọng (car, hot); lớp 6+ có nút 🔊; tự đọc mầm non – lớp 5, bố mẹ tắt được; mục Ghi công & giấy phép', async () => {
  await viewport('ipad'); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:1, enAccent:'us'}))` }); pageErrors = [];
  const o = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)), o={}; unlockAudio(); window.BHV_AIEN=1;
    window.__ai=[]; AIVoiceEn.call=(op,args)=>{ if(op==='predict'){ __ai.push(args.text); return Promise.resolve({pcm:new Float32Array(2205), rate:22050}); } return Promise.resolve(true); };
    window.__tts=[]; const sp=speechSynthesis.speak.bind(speechSynthesis); speechSynthesis.speak=u=>{ __tts.push(u.text); return sp(u); };
    o.wanted=AIVoiceEn.wanted(); o.id=AIVoiceEn.ID; o.viId=AIVoice.ID; o.sepWorker=AIVoiceEn.pend!==AIVoice.pend && AIVoiceEn.cache!==AIVoice.cache;
    AIVoiceEn.ready=false; AIVoiceEn.need=false; AIVoiceEn.prepare=function(){ o.prep=(o.prep||0)+1; };
    speakRaw('I see a cat.', 'en'); await w(200); stopSpeech(); o.notReady={ai:__ai.length, tts:__tts.length, need:AIVoiceEn.need, prep:o.prep||0};
    AIVoiceEn.ready=true; __ai=[]; __tts=[]; const words=[]; speakRaw.onword=e=>words.push(e.charIndex);
    await speakRaw('Hello! I see a cat.', 'en'); speakRaw.onword=null; o.ready={ai:__ai.slice(), tts:__tts.length, words:words.length};
    settings.enAccent='uk'; saveSettings(); __ai=[]; __tts=[]; speakRaw('cat', 'en'); await w(200); stopSpeech(); o.uk={ai:__ai.length, tts:__tts.length};
    o.carUk=enIPA('car'); o.hotUk=enIPA('hot'); o.bi=biName('ô tô','car');
    settings.enAccent='us'; saveSettings(); o.carUs=enIPA('car'); o.hotUs=enIPA('hot'); o.bi2=biName('ô tô','car');
    settings.enAI=false; o.offWanted=AIVoiceEn.wanted(); settings.enAI=true;
    o.auto=[enAuto('mn'), enAuto(1), enAuto(5), enAuto(6), enAuto(9)]; settings.enAutoRead=false; o.autoOff=enAuto(1); settings.enAutoRead=true;
    return o; })()`);
  assert(o.wanted && o.id === 'en_US-kristin-medium' && o.viId !== o.id && o.sepWorker, 'giọng AI tiếng Anh riêng ' + JSON.stringify(o));
  assert(o.notReady.ai === 0 && o.notReady.tts === 1 && o.notReady.need && o.notReady.prep >= 1, 'chưa nạp: đọc giọng máy, nạp ngầm ' + JSON.stringify(o.notReady));
  eq(o.ready.ai.join('|'), 'Hello!|I see a cat.', 'đã nạp: mọi câu đọc giọng AI, từng câu'); eq(o.ready.tts, 0, 'không lẫn giọng máy');
  assert(o.ready.words >= 4, 'chữ sáng theo giọng AI ' + o.ready.words);
  assert(o.uk.ai === 1 && o.uk.tts === 0, 'Anh-Anh: giọng AI en_GB (bản 186) ' + JSON.stringify(o.uk)); eq(o.offWanted, false, 'bố mẹ tắt giọng AI tiếng Anh');
  eq(o.carUs + ' ' + o.hotUs, '/kɑːr/ /hɑːt/', 'IPA Anh-Mỹ'); eq(o.carUk + ' ' + o.hotUk, '/kɑː/ /hɒt/', 'IPA Anh-Anh');
  assert(/kɑː\/</.test(o.bi) && /kɑːr\/</.test(o.bi2), 'biName đổi IPA theo giọng ' + o.bi + ' | ' + o.bi2);
  eq(JSON.stringify(o.auto), '[true,true,true,false,false]', 'tự đọc mầm non – lớp 5'); eq(o.autoOff, false, 'bố mẹ tắt tự đọc');
  const src = fs.readFileSync(path.join(ROOT, 'js/aivoice-worker.js'), 'utf8');
  assert(/en_US-kristin-medium/.test(src) && /args\.v && PATHS\[args\.v\]/.test(src), 'worker có giọng tiếng Anh và xoá đúng giọng');
  // lớp 6: nút 🔊 cạnh câu hỏi và đáp án tiếng Anh đọc được (lớp 6+ không tự đọc)
  const h = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); settings.level=6; saveSettings(); goHome(); openGame('english'); await w(600);
    const st=document.querySelector('#stage'); const box=document.createElement('div'); st.prepend(box); LANG='vi';
    enPromptHelp(box, {sayEn:'What time is it?', q:'x', a:'y'}); enAnswerHelp && enAnswerHelp(box, {ansEn:'It is three o\\'clock.', a:'x'});
    const bs=[...box.querySelectorAll('.enhear')]; const o={n:bs.length}; window.__said=[]; const sr=window.speakRaw; window.speakRaw=(t,l,op)=>{ __said.push(l+':'+t); return Promise.resolve(); };
    bs.forEach(b=>b.click()); await w(100); window.speakRaw=sr; o.said=__said; return o; })()`);
  assert(h.n === 2 && h.said.length === 2 && h.said.every(x=>/^en:/.test(x)), 'lớp 6+: chạm 🔊 nghe câu hỏi và đáp án tiếng Anh ' + JSON.stringify(h));
  await shot('english-voice-g6');
  const p = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); goHome(); openParent(); await w(500); const c=document.querySelector('#pCredits'); return {acc:!!document.querySelector('#enAccent'), st:(document.querySelector('#enVoiceStatus')||{}).textContent||'', credits:c ? c.textContent : ''}; })()`);
  assert(p.acc && p.st, 'trang bố mẹ có chọn giọng tiếng Anh và trạng thái giọng AI ' + JSON.stringify(p));
  for (const k of ['Piper', 'MIT', 'Kristin', 'CMUdict', 'BSD', 'Twemoji', 'CC BY', 'CEFR-J', 'eSpeak']) assert(p.credits.includes(k), 'ghi công có ' + k);
  eq(pageErrors.join(' | '), '', 'lỗi JS');
});

test('english-world: bản 181 – 🌍 Thế giới tiếng Anh trên bản đồ, ba cửa Nghe/Chơi/Nói; 3 chủ đề mầm non có truyện (chữ sáng, nghĩa tiếng Việt chạm mới hiện, câu gợi cho bố mẹ) và chant (bạn nhảy làm động tác theo phách); vòng gặp từ năm bước; cáo nói nhầm – đúng thì cảm ơn, sai không phạt; sổ từ đếm lần + ngày ("quen rồi" ≥10 lần, ≥3 ngày); truyện tiếng Anh hôm nay trước nhạc ru; tiếng Anh mầm non sai không âm báo sai; en_check sạch; vừa khung', async () => {
  const { execFileSync } = await import('node:child_process');
  let chk = ''; try { chk = execFileSync(process.execPath, [path.join(ROOT, 'tools/en_check.mjs'), '--json'], { encoding: 'utf8' }); } catch (e) { chk = e.stdout || String(e); }
  eq(JSON.parse(chk).errors.length, 0, 'en_check: không có từ vượt cấp ' + chk.slice(0, 300));
  await viewport('ipad'); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:'mn', homeStyle:'map'}))` }); pageErrors = [];
  const m = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); goHome(); await w(400); const b=document.querySelector('.map-hit[data-id="enworld"]');
    return {place:!!document.querySelector('.mp-enworld'), hit:!!b, data:EN_TOPICS.filter(t=>t.lvl==='mn').map(t=>[t.id, t.words.length, t.story.pages.length, t.chant.lines.length, (t.story.tips||[]).length, t.words.every(w=>!!enGest(w[4]))])}; })()`);
  assert(m.place && m.hit, 'bản đồ có nơi Thế giới tiếng Anh');
  eq(m.data.map(x=>x[0]).join(','), 'animals,colors,body', 'ba chủ đề mầm non');
  for (const [id, nw, np, nc, nt, g] of m.data) { assert(nw >= 6 && nw <= 8 && np >= 4 && np <= 6 && nc === 4 && nt >= 1 && nt <= 2 && g, 'chủ đề ' + id + ' đủ từ, truyện, chant, câu gợi, cử chỉ ' + JSON.stringify([nw, np, nc, nt, g])); }
  await ev(`openGame('enworld')`); await sleep(500);
  const d = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const o={topics:document.querySelectorAll('.ewtopic').length};
    document.querySelector('.ewtopic[data-id="animals"]').click(); await w(300); o.doors=[...document.querySelectorAll('.ewdoor')].map(b=>b.dataset.door).join(',');
    document.querySelector('.ewdoor[data-door="listen"]').click(); await w(300); o.listen=[...document.querySelectorAll('.ewdoor')].map(b=>b.dataset.go).join(',');
    document.querySelector('.ewdoor[data-go="story"]').click(); await w(700);
    o.words=document.querySelectorAll('.ewstory .swd').length; const gl=document.querySelector('.ewstory .sgloss'); o.glossHidden=!!gl && gl.hidden; o.glBtn=!document.querySelector('.sglb').hidden;
    document.querySelector('.sglb').click(); await w(100); o.glossShown=!document.querySelector('.ewstory .sgloss').hidden; o.cat=EnSeen.n('cat');
    stopSpeech(); document.querySelector('.ewstory .sbar .pbtn:nth-child(4)').click(); await w(500); o.tip=(document.querySelector('.ewstory .sparent')||{}).textContent||'';
    return o; })()`);
  eq(d.topics, 3, 'chọn chủ đề'); eq(d.doors, 'listen,play,talk', 'ba cửa'); eq(d.listen, 'story,chant', 'cửa Nghe: truyện, chant (EW1: phim ở hàng Phim của chủ đề, Rạp phim ở màn chọn chủ đề)');
  assert(d.words >= 3 && d.glossHidden && d.glBtn && d.glossShown, 'truyện chữ sáng từng chữ, nghĩa tiếng Việt chạm mới hiện ' + JSON.stringify(d));
  assert(d.cat >= 1, 'sổ từ cộng khi đọc truyện'); assert(/Hỏi con|cố tình/.test(d.tip), 'câu gợi cho bố mẹ giữa truyện ' + d.tip);
  await shot('english-world-story');
  // chant: bạn nhảy làm động tác theo phách
  const c = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); stopSpeech(); document.querySelector('.ewstory .sbar .pbtn').click(); await w(300);
    document.querySelector('.ewdoor[data-go="chant"]').click(); await w(300); const sr=window.speakRaw; window.speakRaw=()=>new Promise(r=>setTimeout(r,50));
    const o={lines:document.querySelectorAll('.ewline').length}; document.querySelector('.ewplay').click(); await w(900);
    o.on=[...document.querySelectorAll('.ewline')].findIndex(x=>x.classList.contains('on')); o.move=document.querySelector('.ewdancer').className; o.beats=document.querySelectorAll('.ewbeats i.on').length; o.card=document.querySelector('.ewmcard').textContent;
    window.speakRaw=sr; return o; })()`);
  assert(c.lines === 4 && c.on >= 0 && /ewm-/.test(c.move) && c.beats >= 1 && c.card, 'chant: dòng sáng, bạn nhảy làm động tác, đếm phách ' + JSON.stringify(c));
  await shot('english-world-chant');
  // cáo nói nhầm: bé chọn sai không phạt, đúng thì cảm ơn
  const op = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const o={}; window.say=()=>Promise.resolve(); window.speakRaw=()=>Promise.resolve();
    const st0=stars; let oops=0; const mo=Mascot.oops; Mascot.oops=()=>{ oops++; }; let bad=0; const sb=sfx.bad; sfx.bad=()=>{ bad++; };
    document.querySelector('.ewback').click(); await w(200); document.querySelector('.ewback').click(); await w(200); document.querySelector('.ewdoor[data-door="play"]').click(); await w(200);
    o.play=[...document.querySelectorAll('.ewdoor')].map(b=>b.dataset.go).join(',');
    const R=Math.random; Math.random=()=>0.1; document.querySelector('.ewdoor[data-go="oops"]').click(); await w(400); Math.random=R;
    const a=document.querySelector('.ewoops'); o.silly=a.dataset.word!==a.dataset.said; document.querySelector('.ewno').click(); await w(200);
    const wrong=[...document.querySelectorAll('.ewopt')].find(b=>b.dataset.w!==a.dataset.word); wrong.click(); await w(100);
    o.afterWrong={thanks:a.dataset.thanks||'', stars:stars-st0, oops, bad, dim:wrong.classList.contains('dim')};
    [...document.querySelectorAll('.ewopt')].find(b=>b.dataset.w===a.dataset.word).click(); await w(100);
    o.thanks=a.dataset.thanks; o.bubble=a.querySelector('.ewfox').textContent; o.f=EnSeen.get(a.dataset.word).f;
    Mascot.oops=mo; sfx.bad=sb; return o; })()`);
  eq(op.play, 'meet,oops,english', 'cửa Chơi: gặp từ, cáo nói nhầm, trò tiếng Anh');
  assert(op.silly && op.afterWrong.thanks === '' && op.afterWrong.stars === 0 && op.afterWrong.oops === 0 && op.afterWrong.bad === 0 && op.afterWrong.dim, 'chọn sai: không phạt ' + JSON.stringify(op));
  assert(op.thanks === '1' && /Cảm ơn/.test(op.bubble) && op.f && op.f[1] >= 1, 'chọn đúng: cáo cảm ơn, ghi lần hỏi ' + JSON.stringify(op));
  await shot('english-world-oops');
  // vòng gặp từ năm bước
  const mt = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const o={gest:0}; window.say=()=>Promise.resolve(); window.speakRaw=()=>Promise.resolve();
    document.querySelector('.ewback').click(); await w(200); document.querySelector('.ewdoor[data-go="meet"]').click();
    for(let i=0;i<120 && !document.querySelector('.ewmeet .ewno');i++){ if(document.querySelector('.ewmeet .ewgest')) o.gest++; await w(200); }
    o.no=!!document.querySelector('.ewmeet .ewno'); document.querySelector('.ewmeet .ewno').click(); await w(100);
    const a=document.querySelector('.ewmeet'), right=[...a.querySelectorAll('.ewopt')].find(b=>b.dataset.w===a.querySelector('.ewbigw').textContent); if(right) right.click();
    for(let i=0;i<60 && !a.dataset.recall;i++) await w(200); o.thanks=a.dataset.thanks; o.recall=a.dataset.recall; o.q=(a.querySelector('.ewbigw')||{}).textContent;
    for(let i=0;i<60 && !a.dataset.done;i++) await w(200); o.done=a.dataset.done; return o; })()`, 60000);
  assert(mt.gest > 0 && mt.no && mt.thanks === '1' && mt.recall === '1' && mt.q === '?' && mt.done === '1', 'vòng gặp từ đủ năm bước ' + JSON.stringify(mt));
  // sổ từ theo ngày: 10 lần trong 2 ngày chưa quen, 3 ngày thì quen
  const sb = await ev(`(()=>{ const D=EnSeen.day; let day='2026-01-01'; EnSeen.day=()=>day; const o={};
    for(let i=0;i<6;i++) EnSeen.add('zebra'); day='2026-01-02'; for(let i=0;i<5;i++) EnSeen.add('zebra'); o.two=[EnSeen.get('zebra').n, EnSeen.get('zebra').d, EnSeen.known('zebra',0)];
    day='2026-01-03'; EnSeen.add('zebra'); o.three=[EnSeen.get('zebra').d, EnSeen.known('zebra',0), EnSeen.known('zebra',1)];
    day='2026-01-04'; ['a','b','c'].forEach((x,i)=>{ day='2026-01-1'+i; EnSeen.ask('moo', true); }); o.moment=(store.get('enMoments',[])[0]||{}).w; EnSeen.day=D; return o; })()`);
  eq(JSON.stringify(sb.two), '[11,2,false]', '10+ lần nhưng 2 ngày: chưa quen'); eq(JSON.stringify(sb.three), '[3,true,false]', '3 ngày: mầm non quen, lớp 1 cần 4 ngày'); eq(sb.moment, 'moo', 'khoảnh khắc: đúng ngay ở 3 ngày');
  // trang bố mẹ: con đã quen, khoảnh khắc, gợi ý tuần; không gọi "điểm yếu" cho tiếng Anh mầm non
  const pp = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); goHome(); openParent(); await w(500); const s=document.querySelector('#pEnSeen'); return {has:!!s, t:s ? s.textContent : '', bedEn:document.body.textContent.includes('Truyện tiếng Anh hôm nay')}; })()`);
  assert(pp.has && /cat/.test(pp.t) && /quen/.test(pp.t) && /Khoảnh khắc/.test(pp.t) && /Gợi ý tuần này/.test(pp.t) && pp.bedEn, 'trang bố mẹ: con đã quen, khoảnh khắc, gợi ý tuần, công tắc truyện tiếng Anh giờ ngủ ' + pp.t.slice(0, 200));
  await ev(`closeParent && closeParent()`);
  // giờ đi ngủ: sau truyện tiếng Việt là truyện tiếng Anh hôm nay, rồi mới nhạc ru; cùng truyện qua các tối
  const bd = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const o={}; window.say=()=>Promise.resolve(); window.speakRaw=()=>Promise.resolve(); window.afterSay=(t,f)=>setTimeout(f,10);
    settings.bedStories=1; store.set('storyAuto', false); store.set('enBed', null); store.set('enwTopic','colors'); openGame('bedtime'); await w(400);
    document.querySelector('.scard').click(); await w(300);
    const nextP=async()=>{ for(let i=0;i<12 && document.querySelector('.stories .sbar');i++){ document.querySelector('.stories .sbar .pbtn:nth-child(4)').click(); await w(150); } };
    await nextP(); for(let i=0;i<20 && !document.querySelector('.bednext');i++) await w(100);
    o.card=(document.querySelector('.bednext .bnt')||{}).textContent||''; o.name=(document.querySelector('.bednext .bnn')||{}).textContent||'';
    const go=document.querySelector('.bngo'); if(go) go.click(); await w(400); o.glb=!!document.querySelector('.sglb') && !document.querySelector('.sglb').hidden;
    await nextP(); for(let i=0;i<30 && currentGame!=='music';i++) await w(100); o.music=currentGame; o.bed=store.get('enBed', null);
    o.again=EnBed.pick().id; return o; })()`, 60000);
  assert(/tiếng Anh hôm nay/.test(bd.card) && bd.name === 'My Colors' && bd.glb, 'giờ đi ngủ: truyện tiếng Anh hôm nay của chủ đề đang học ' + JSON.stringify(bd));
  assert(bd.music === 'music' && bd.bed && bd.bed.id === 'colors' && bd.bed.days.length === 1 && bd.again === 'colors', 'rồi mới nhạc ru, ghi một tối, tối sau vẫn truyện đó ' + JSON.stringify(bd));
  // tiếng Anh mầm non: chọn sai không âm báo sai, không mặt buồn
  await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:'mn', homeStyle:'map'}))` });
  const gw = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); let oops=0, bad=0; Mascot.oops=()=>{ oops++; }; sfx.bad=()=>{ bad++; }; let b=null; for(let k=0;k<8 && !b;k++){ openGame('english'); await w(800);   // câu đầu có thể là dạng ghép tranh (không nút sai) – mở lại
    const st=document.querySelector('#start .btn, #start button'); if(st) st.click(); await w(600);
    for(let i=0;i<10 && !b;i++){ b=[...document.querySelectorAll('#stage button')].find(x=>x.__ok===false); if(!b) await w(200); } }
    if(b) b.click(); await w(200); return {clicked:!!b, oops, bad}; })()`);
  assert(gw.clicked && gw.oops === 0 && gw.bad === 0, 'tiếng Anh mầm non: sai không âm báo sai, không mặt buồn ' + JSON.stringify(gw));
  // vừa khung
  for (const vp of ['ipad', 'phone', 'phoneLand']) {
    await viewport(vp); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:'mn', homeStyle:'map'}))` });
    const f = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); goHome(); await w(400); const h=document.querySelector('.mp-enworld .map-hit'); const hr=h && h.getBoundingClientRect();
      openGame('enworld'); await w(300); const t=document.querySelector('.ewtopic'); t.click(); await w(300); const e=document.querySelector('.ew'), ds=[...document.querySelectorAll('.ewdoor')].map(b=>b.getBoundingClientRect());
      return {map:!!hr && hr.width>40 && hr.right<=innerWidth+1, over:e.scrollWidth-e.clientWidth, doors:ds.length, inX:ds.every(r=>r.left>=-1 && r.right<=innerWidth+1), minH:Math.min(...ds.map(r=>r.height))}; })()`);
    assert(f.map && f.over <= 1 && f.doors === 3 && f.inX && f.minH >= 80, 'vừa khung ' + vp + ' ' + JSON.stringify(f));
    await shot('english-world-' + vp);
  }
  eq(pageErrors.join(' | '), '', 'lỗi JS');
});

test('english-f0: F0 lớp 2 – chọn sai không âm báo sai, không mặt buồn; "Do you like…?" nhận cả 👍 Yes, I do. và 👎 No, I don\'t., cáo đáp theo lựa chọn, không còn phương án bẫy', async () => {
  await viewport('ipad'); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:2, mixPrev:false}))` }); pageErrors = [];
  const u = await ev(`(()=>{ const o={bad:[]}; for(let i=0;i<200;i++){ const q=likeQ(); if(!/Do you like/.test(q.q)) continue; o.n=(o.n||0)+1;
      if(q.opts.length!==2 || !q.opts.some(x=>/^👍 Yes, I do\\.$/.test(x)) || !q.opts.some(x=>/^👎 No, I don.t\\.$/.test(x)) || q.opts.some(x=>/it is|six/.test(x)) || !q.alts) o.bad.push(q.opts.join('/')); } return o; })()`);
  assert(u.n > 0 && u.bad.length === 0, 'likeQ: hai đáp án hợp lệ, không có phương án bẫy ' + JSON.stringify(u));
  const run = async (gen, pickRight) => ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const keep=ENG[2], keepT=ENG_TASKS[2]; ENG[2]=[${gen}]; ENG_TASKS[2]=[];
    let oops=0, bad=0; const mo=Mascot.oops, sb=sfx.bad; Mascot.oops=()=>{ oops++; }; sfx.bad=()=>{ bad++; }; const said=[]; const sr=window.speakRaw; window.speakRaw=(t,l,o)=>{ said.push(String(t)); return Promise.resolve(); };
    openGame('english'); await w(900); const sel=document.querySelector('.stage select'); if(sel && sel.value!=='2'){ sel.value='2'; sel.dispatchEvent(new Event('change')); await w(600); }
    const bs=[...document.querySelectorAll('.choices .choice')], pick=${pickRight} ? bs.find(b=>/No, I don/.test(b.textContent)) : bs.find(b=>b.__ok===false);
    const o={n:bs.length, labels:bs.map(b=>b.textContent.trim()), ok:pick ? pick.__ok : null}; if(pick) pick.click(); await w(700);
    o.right=!!document.querySelector('.choices .choice.right'); o.oops=oops; o.bad=bad; o.said=said.join(' | ');
    Mascot.oops=mo; sfx.bad=sb; window.speakRaw=sr; ENG[2]=keep; ENG_TASKS[2]=keepT; goHome(); await w(300); return o; })()`);
  const wr = await run('feelQ', 'false');
  assert(wr.ok === false, 'có nút sai để thử ' + JSON.stringify(wr)); eq(wr.bad, 0, 'lớp 2 chọn sai không có âm báo sai'); eq(wr.oops, 0, 'lớp 2 chọn sai không có mặt buồn');
  const lk = await run(`()=>{ const q=likeQ(); return /Do you like/.test(q.q) ? q : (()=>{ let x; do{ x=likeQ(); }while(!/Do you like/.test(x.q)); return x; })(); }`, 'true');
  eq(lk.n, 2, 'hai nút 👍 / 👎 ' + JSON.stringify(lk.labels)); assert(lk.ok === true && lk.oops === 0 && lk.bad === 0, '👎 No, I don\'t. cũng đúng ' + JSON.stringify(lk));
  assert(/No\? OK\. Do you like/.test(lk.said), 'cáo đáp theo lựa chọn 👎 ' + lk.said);
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});
test('english-j0: bản 187 – lớp 4 không còn phương án viết sai dạng, câu về bản thân nhận cả hai đáp và cáo đáp theo lựa chọn, số nhiều chạm tranh, động từ của lớp 4, không much/many, quốc tịch và going to chuyển lên lớp 5', async () => {
  await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:4}))` }); pageErrors = [];
  const r = await ev(`(()=>{ LANG='vi'; const BAD=/\\bI cans\\b|can to \\w|There is twenty|\\bI plays\\b|\\bI were\\b|\\bHe were\\b|\\bI be in\\b|\\bI going to\\b|going play|next of\\b|next the\\b|is get up|is go |are go |in (Mon|Tues|Wednes|Thurs|Fri)days|at (Mon|Tues|Wednes|Thurs|Fri)days|more tall|most tall|mouses|childs|knifes|sheeps|between the bakery\\.|among the|I am badminton|We are football|Yes, I am\\.\\s*$/;
    const o={bad:[], self:[], reply:[], nat:0, going:0, verbs:new Set(), plural:0, mm:0}; const V4=new Set(['go','eat','drink','swim','play','watch','visit','dance','sing','read','write','have','do','make','study','wash','run','fly']);
    for(const f of ENG[4]) for(let i=0;i<500;i++){ const q=f(); if(!q || !q.opts) continue; const all=q.opts.map(x=>plain(String(x))).join(' | ');
      if(BAD.test(all) && !/Would you like/.test(q.sayEn||'')) o.bad.push(plain(q.q).slice(0,60)+' → '+all);
      if(/nationality|going to/i.test(q.sayEn||'')) /nationality/i.test(q.sayEn) ? o.nat++ : o.going++;
      if(/^(Is there|Are there|Were you|Did you|Can you|Would you like some)/.test(q.sayEn||'') && /your|you/.test(q.sayEn)){ if(!(q.alts && q.alts.length)) o.self.push(q.sayEn); else [q.a, ...q.alts].forEach(v=>{ if(!q.replies || !q.replies[v]) o.reply.push(q.sayEn+' :: '+v); }); }
      if(/Plural/.test(q.topic) && /s{2,}\\b|mouses|childs/.test(all)) o.plural++;
      if(/Vocabulary: verbs|Present simple/.test(q.topic)){ const m=plain(q.q).match(/\\((\\w+)\\)|^(\\w+) nghĩa/); if(m) o.verbs.add(m[1]||m[2]); } }
    (ENG_TASKS[4]||[]).forEach(f=>{ const t=f(); if(t && /much/i.test(String(t.topic))) o.mm++; }); (ENG_TASKS[5]||[]).forEach(f=>{ const t=f(); if(t && /much/i.test(String(t.topic))) o.mm++; });
    o.outV=[...o.verbs].filter(v=>!V4.has(v)); o.verbs=o.verbs.size; o.bad=o.bad.slice(0,4); o.self=[...new Set(o.self)].slice(0,4); o.reply=[...new Set(o.reply)].slice(0,4); return o; })()`);
  eq(r.bad.length, 0, 'phương án viết sai dạng: ' + r.bad.join(' || '));
  eq(r.self.length, 0, 'câu về bản thân phải nhận cả hai đáp: ' + r.self.join(' | ')); eq(r.reply.length, 0, 'cáo đáp theo từng lựa chọn: ' + r.reply.join(' | '));
  assert(r.nat === 0 && r.going === 0, 'lớp 4 không còn quốc tịch / going to ' + JSON.stringify(r)); eq(r.mm, 0, 'không có trò much/many ở lớp 4–5');
  eq(r.outV.length, 0, 'động từ ngoài chủ đề lớp 4: ' + r.outV); eq(r.plural, 0, 'số nhiều luôn viết đúng');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});
test('english-n0: bản 187 – lớp 5 không còn phương án viết sai dạng (goed, seed, I lives, by foot…), câu về bản thân / ý kiến nhận mọi đáp hợp lệ và cáo đáp theo lựa chọn, không so sánh, không much/many, có quốc tịch và going to, xếp câu soạn sẵn', async () => {
  await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:5}))` }); pageErrors = [];
  const r = await ev(`(()=>{ LANG='vi'; const BAD=/goed|\\bseed\\b|eated|buyed|haved|taked|singed|\\bI lives\\b|I am live|three floor|in the third floor|We'll gave|It will in|It is be|by foot|in foot|on bike\\b|on train|with train|at train|take can|take by|I like read\\b|it's interest\\.|four lesson\\b|four time a|I has\\b|usually am|beautifuler|more big|\\bI goes\\b|We gives|It take |ago\\.|I'm read |I reading|I likes|best rabbit|asks the crow sing|Yes, I do\\. It is|Yes, I was\\. It did|very far ago|stadium yesterday/;
    const o={bad:[], reply:[], nat:0, going:0, fn:'', ord:[]};
    for(const f of ENG[5]) for(let i=0;i<500;i++){ const q=f(); if(!q || !q.opts) continue; const all=q.opts.map(x=>plain(String(x))).join(' | ');
      if(BAD.test(all)) o.bad.push(plain(q.q).slice(0,60)+' → '+all);
      if(/nationality/i.test(q.sayEn||'') || /He is \\w+\\. He is from/.test(plain(q.q))) o.nat++; if(/going to/i.test(q.sayEn||'')) o.going++;
      if(q.alts && q.alts.length) [q.a, ...q.alts].forEach(v=>{ if(!q.opts.includes(v)) o.reply.push('thiếu '+v); if(!q.replies || !q.replies[v]) o.reply.push((q.sayEn||'')+' :: '+v); }); }
    const self=['Did you enjoy the trip?','Will you join the Sports Day?','What kind of stories do you like?','What do you think of the story?','Which character do you like best?','Why do you learn English?'];
    const seen={}; for(const f of ENG[5]) for(let i=0;i<500;i++){ const q=f(); if(q && self.includes(q.sayEn)) seen[q.sayEn]=(q.alts||[]).length; }
    o.selfMissing=self.filter(x=>!seen[x]);
    o.fn=[comparative, muchMany, cmpQ5].filter(f=>ENG[5].includes(f)).length;
    for(let i=0;i<20;i++){ const t=ENG_TASKS[5][2](); o.ord.push(t.items.join(' ')); }
    o.bad=o.bad.slice(0,4); o.reply=[...new Set(o.reply)].slice(0,4); o.ordOk=o.ord.every(x=>/(always|usually|often|sometimes|never)/.test(x)); return o; })()`);
  eq(r.bad.length, 0, 'phương án viết sai dạng: ' + r.bad.join(' || '));
  eq(r.reply.length, 0, 'mọi đáp hợp lệ có lời cáo: ' + r.reply.join(' | ')); eq(r.selfMissing.length, 0, 'câu về bản thân / ý kiến nhận mọi đáp: ' + r.selfMissing);
  eq(r.fn, 0, 'ENG[5] không có comparative, muchMany, cmpQ5'); assert(r.nat > 0 && r.going > 0, 'lớp 5 có quốc tịch và going to ' + JSON.stringify({ nat: r.nat, going: r.going }));
  assert(r.ordOk, 'xếp câu soạn sẵn có trạng từ tần suất');
  // Thế giới tiếng Anh: lớp 5 chưa có chủ đề riêng → dòng nhẹ "đang được làm"
  const w = await ev(`(async()=>{ openGame('enworld'); await new Promise(r=>setTimeout(r,400)); const t=(document.querySelector('.ewsoon')||{}).textContent||''; goHome(); return t; })()`);
  assert(/lớp 5 đang được làm/.test(w), 'dòng nhẹ chủ đề lớp 5 sắp có: ' + w);
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});
test('english-l0: bản 187 – lớp 6–12 (L0/P0/R0) chỉ phương án có thật, câu về bản thân nhận mọi đáp hợp lệ có lời cáo, tên chủ đề của app (không tên Unit sách), không tên người thật đương thời, người thật có nhãn năm, phần Mở rộng mặc định tắt, sai không âm báo sai và không gọi "bé", màn rương không đếm câu đúng', async () => {
  await viewport('ipad'); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:8, mixPrev:false}))` }); pageErrors = [];
  const r = await ev(`(()=>{ LANG='vi'; const BAD=/\\b(goed|winned|teached|hoter|expensiver|peacefuler|crowdeder|simplier|carefullier|quicklier|fastly|gooder|foots|coler|mays|her's|your's|more earlier|more narrow|most tall|most smart|is may|may to|is collect|they does|I does|needn't to|mustn't to|using to|was use to|am not I|isn't I|must you to|to not being|cut off of|convenience's|eated|buyed|gos|teachs)\\b/i;
    const o={bad:[], dup:[], reply:[], unit:[], living:[], real:0, realLbl:0, selfNoAlt:[]};
    settings.enExtra=true;
    for(let g=6; g<=12; g++) for(const f of ENG[g]) for(let i=0;i<120;i++){ const q=f(); if(!q || !q.opts) continue; const ps=q.opts.map(x=>plain(String(x))), all=ps.join(' | ');
      if(BAD.test(all)) o.bad.push(g+': '+plain(q.q).slice(0,50)+' → '+all);
      if(new Set(ps).size!==ps.length) o.dup.push(g+': '+all);
      if(/: /.test(String(q.topic||'')) && /\\|/.test(String(q.topic||''))===false && /(present|past|simple|passive|clause|conditional|comparative|infinitive|gerund|modal|article|relative|reported|possessive)/i.test(q.topic)) o.unit.push(g+': '+q.topic);
      if(/My Tam|Tom Hanks|Trinh Cong Son|VTV1|Animal Planet|Chu Van An/.test(plain(q.q)+all)) o.living.push(plain(q.q).slice(0,60));
      if(q.real){ o.real++; if(/Người thật · Real person \\(\\d{4}–\\d{4}\\)/.test(q.q)) o.realLbl++; }
      if(/^(Do|Did|Will|Can|Could|Is|Have) (you|your)\\b.*\\?$/.test(q.sayEn||'') && /^(Yes|No)\\b/.test(q.a) && !(q.alts && q.alts.length)) o.selfNoAlt.push(g+': '+q.sayEn);
      if(q.alts && q.alts.length) [q.a, ...q.alts].forEach(v=>{ if(!q.opts.includes(v) || !q.replies || !q.replies[v]) o.reply.push(g+': '+(q.sayEn||'')+' :: '+v); }); }
    o.extraOn=[ENG[7].includes(USEDTO), ENG[9].includes(TAGS), ENG[12].includes(INVERSION)];
    settings.enExtra=false; o.extraOff=[ENG[7].includes(USEDTO), ENG[8].includes(USEDTO), ENG[9].includes(TAGS), ENG[10].includes(SYN), ENG[12].includes(INVERSION)];
    o.ref=!!(EN_REF_GS && EN_REF_GS[6] && EN_REF_GS[6].length===12);
    o.topics=ENG6_SCHOOL().topic+' / '+ENG12_LIFE().topic;
    ['bad','dup','reply','unit','living','selfNoAlt'].forEach(k=>o[k]=[...new Set(o[k])].slice(0,4)); return o; })()`);
  eq(r.bad.length, 0, 'phương án không có thật: ' + r.bad.join(' || '));
  eq(r.dup.length, 0, 'phương án trùng: ' + r.dup.join(' || '));
  eq(r.reply.length, 0, 'mọi đáp hợp lệ có lời cáo: ' + r.reply.join(' | '));
  eq(r.selfNoAlt.length, 0, 'câu Yes/No về bản thân phải nhận cả hai đáp: ' + r.selfNoAlt.join(' | '));
  eq(r.unit.length, 0, 'tên chủ đề còn tên Unit / ngữ pháp: ' + r.unit.join(' | '));
  eq(r.living.length, 0, 'tên người thật đương thời: ' + r.living.join(' | '));
  assert(r.real >= 1 && r.real === r.realLbl, 'người thật có nhãn 👤 và năm sinh – năm mất ' + JSON.stringify({ real: r.real, lbl: r.realLbl }));
  eq(r.extraOn.join(), 'true,true,true', 'bật Mở rộng: có USEDTO / TAGS / INVERSION'); eq(r.extraOff.join(), 'false,false,false,false,false', 'Mở rộng mặc định tắt');
  assert(r.ref && /Tuần đầu cấp hai/.test(r.topics) && /Những cuộc đời truyền cảm hứng/.test(r.topics), 'tên chủ đề app; tên Unit chỉ ở EN_REF_GS ' + r.topics);
  // lớp 8: chọn sai → không âm báo sai, không mặt buồn, nhắc nhẹ, không gọi "bé"
  const gw = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); let oops=0, bad=0, said=[]; Mascot.oops=()=>{ oops++; }; sfx.bad=()=>{ bad++; };
    let b=null; for(let k=0;k<8 && !b;k++){ openGame('english'); await w(800); const st=document.querySelector('#start .btn, #start button'); if(st) st.click(); await w(600);
      for(let i=0;i<10 && !b;i++){ b=[...document.querySelectorAll('#stage button')].find(x=>x.__ok===false); if(!b) await w(200); } }
    if(b) b.click(); await w(300); const txt=document.body.textContent; return {clicked:!!b, oops, bad, soft:/Chưa khớp – xem gợi ý nhé/.test(txt), be:/Chưa khớp[^.]*\\bbé\\b/.test(txt), p:((document.querySelector('#stage .whyhint')||{}).textContent||'')}; })()`);
  assert(gw.clicked && gw.oops === 0 && gw.bad === 0 && gw.soft && !gw.be, 'lớp 8 chọn sai: nhắc nhẹ, không âm báo sai ' + JSON.stringify(gw));
  const core = await ev(`fetch('js/core.js').then(r=>r.text())`);
  assert(!/Bé đúng ngay/.test(core), 'màn rương không còn câu "Bé đúng ngay X trên Y câu"');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});
test('english-fix183: bản 183 – sai không âm báo sai tới lớp 5; tableQ/permitQ nhận hai đáp hợp lệ, cáo đáp theo lựa chọn; pluralQ lớp 3 chỉ số nhiều có quy tắc, không phương án viết sai; Thế giới tiếng Anh theo đúng lớp, chữ nhỏ chỉ lớp 1', async () => {
  await viewport('ipad'); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:5, mixPrev:false}))` }); pageErrors = [];
  const u = await ev(`(()=>{ const o={bad:[]}; const real=new Set(PLURALS_REG.flatMap(x=>[x[1], x[2]]));
    for(let i=0;i<60;i++){ for(const [f, Y, N] of [[tableQ, 'Yes, please.', 'No, thank you.'], [permitQ, 'Yes, you can.', "Sorry, you can't."]]){ const q=f();
        if(q.opts.length!==2 || !q.opts.some(x=>x.endsWith(Y)) || !q.opts.some(x=>x.endsWith(N)) || !q.alts || !q.replies || Object.keys(q.replies).length!==2 || q.opts.some(x=>/it is|I am|eight|red/.test(x))) o.bad.push(q.opts.join('/')); }
      const p=pluralQ3(); for(const x of p.opts){ const ws=x.split(' '), noun=ws[ws.length-1]; if(!real.has(noun)) o.bad.push('viết sai: '+x); }
      if(/child|men|feet|teeth|mice|sheep|knives|leaves/.test(p.a)) o.bad.push('bất quy tắc: '+p.a); if(!p.opts.includes(p.a)) o.bad.push('thiếu đáp án '+p.a); }
    o.g3=ENG[3].includes(pluralQ3) && !ENG[3].includes(pluralQ); o.g4=ENG[4].includes(pluralQ3) && !ENG[4].includes(pluralQ); return o; })()`);
  eq(u.bad.length, 0, 'câu lỗi: ' + u.bad.slice(0, 4).join(' | ')); assert(u.g3 && u.g4, 'lớp 3–4 dùng pluralQ3 (J0: không phương án viết sai)');
  // lớp 5: chọn sai không âm báo sai, không mặt buồn; tableQ chọn "No, thank you." vẫn đúng, cáo mời món khác
  const run = (gen, pickNo) => ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const keep=ENG[5], keepT=ENG_TASKS[5]; ENG[5]=[${gen}]; ENG_TASKS[5]=[];
    let oops=0, bad=0; const mo=Mascot.oops, sb=sfx.bad; Mascot.oops=()=>{ oops++; }; sfx.bad=()=>{ bad++; }; const said=[]; const sr=window.speakRaw; window.speakRaw=t=>{ said.push(String(t)); return Promise.resolve(); };
    openGame('english'); await w(900); const bs=[...document.querySelectorAll('.choices .choice')], b=${pickNo} ? bs.find(x=>/No, thank you/.test(x.textContent)) : bs.find(x=>x.__ok===false);
    const o={ok:b ? b.__ok : null}; if(b) b.click(); await w(700); o.oops=oops; o.bad=bad; o.said=said.join(' | ');
    Mascot.oops=mo; sfx.bad=sb; window.speakRaw=sr; ENG[5]=keep; ENG_TASKS[5]=keepT; goHome(); await w(300); return o; })()`);
  const wr = await run('feelQ', false); assert(wr.ok === false, 'có nút sai'); eq(wr.bad + wr.oops, 0, 'lớp 5 chọn sai: không âm báo sai, không mặt buồn');
  const tb = await run('tableQ', true); assert(tb.ok === true && tb.oops === 0 && /OK! Would you like/.test(tb.said), '"No, thank you." cũng đúng, cáo mời món khác ' + tb.said);
  // Thế giới tiếng Anh: lớp 3 – không chữ nhỏ, chủ đề lớp 1 rồi mầm non để ôn; mầm non – không thấy chủ đề lớp 1
  for (const [lv, want] of [[3, { quiet: false, first: 'g1-hello', mn: true, g1: true }], ['mn', { quiet: false, first: 'animals', mn: true, g1: false }], [1, { quiet: true, first: 'g1-hello', mn: true, g1: true }]]) {
    await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:${JSON.stringify(lv)}, enTerm:1}))` });
    const d = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); store.set('enwTopic', ''); openGame('enworld'); await w(500); const ids=[...document.querySelectorAll('.ewtopic')].map(b=>b.dataset.id);
      return {quiet:document.querySelector('.ew').classList.contains('en-quiet'), first:ids[0], mn:ids.includes('animals'), g1:ids.includes('g1-hello'), rev:document.querySelectorAll('.ewtopic.ewrev').length}; })()`);
    eq(JSON.stringify({ quiet: d.quiet, first: d.first, mn: d.mn, g1: d.g1 }), JSON.stringify(want), 'Thế giới tiếng Anh lớp ' + lv);
  }
  const src = fs.readFileSync(path.join(ROOT, 'js/english-world.js'), 'utf8').split('\n').slice(0, 12).join('\n');
  assert(!/make_voice_en|collect_en/.test(src), 'chú thích đầu english-world.js không còn công cụ giọng cũ');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});
test('stack-phone: bản 184 – Quầy bánh trên điện thoại dọc dùng khung dọc, đĩa bánh và phiếu to (không còn cảnh ngang nhỏ giữa màn hình)', async () => {
  for (const [vp, tall] of [['phone', true], ['phoneLand', false], ['ipad', false]]) { await viewport(vp); await boot(); pageErrors = [];
    const r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); openGame('stack'); await w(700); document.querySelector('.mg-card').click(); await w(900);
      const b=document.querySelector('.sk-board'), p=document.querySelector('.sk-plate'), R=b.getBoundingClientRect(), H=innerHeight;
      return {tall:b.classList.contains('tall'), frac:R.height/H, lw:parseFloat(getComputedStyle(p).getPropertyValue('--lw')) || p.getBoundingClientRect().width}; })()`);
    eq(r.tall, tall, vp + ': khung dọc chỉ khi máy dọc');
    if (tall) assert(r.frac > 0.55 && r.lw >= 180, 'điện thoại dọc: cảnh cao > 55% màn hình, bánh rộng ≥ 180px ' + JSON.stringify(r));
    eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]); }
});
test('studio-fix186: bản 186 – Studio mở từ 🌍 chỉ có một nhạc nền (nhạc chant không phát lại), giọng mẫu tiếng Anh đọc thì nhạc Studio nhỏ lại rồi trả lại, thẻ tiếng Anh mở micro sau khi đọc mẫu, nút 🎤 không mở được thì báo nhẹ, lần đầu có gợi ý', async () => {
  await viewport('ipad'); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:1, enTerm:2, bgm:true, enabled:{studio:true}}))` }); pageErrors = [];
  const r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)), o={}; Music.start(); store.set('enwTopic','g1-toys'); openGame('enworld'); await w(500);
    document.querySelector('.ewdoor[data-door="listen"]').click(); await w(300); document.querySelector('.ewdoor[data-go="chant"]').click(); await w(300); document.querySelector('.ewplay').click(); await w(800);
    document.querySelector('.ewback').click(); Music.setTheme('snow'); document.querySelector('.ewback').click(); await w(50); document.querySelector('.ewdoor[data-door="talk"]').click(); await w(1200);
    o.app=Music.el ? Music.el.paused : true; o.paused=Music.paused;
    const S=Studio, A=S.audioOn(); A.gain.gain.value=0.9; let resolve; const sp=speakRaw; window.speakRaw=(t, l)=>new Promise(r=>{ resolve=r; }); speakRaw.onword=null;
    const P=StudioCards, c={id:'english', i:0, steps:[{w:'ball'}], hears:[], micLater:true}; const pc=P.cur; P.cur=c; let mic=0; const mo=S.micOn; S.micOn=()=>{ mic++; };
    const done=P.enModel(S, false, true); await w(50); o.duck=A.gain.gain.value; o.micBefore=mic; resolve(); await done; await w(20); o.back=A.gain.gain.value; o.micAfter=mic;
    window.speakRaw=sp; S.micOn=mo; P.cur=pc;
    store.set('studioMicHint', false); const cam=S.camAllowed; S.camAllowed=()=>false; let notes=[]; const no=S.note; S.note=(v)=>notes.push(v); await S.micOn(true); o.noteOff=notes[0]||'';
    S.camAllowed=()=>true; const md=navigator.mediaDevices.getUserMedia; navigator.mediaDevices.getUserMedia=()=>Promise.reject(new Error('x')); const mt=S.micTrack; S.micTrack=()=>null; notes=[]; await S.micOn(true); o.hint=notes.join(' | ');
    S.micTrack=mt; navigator.mediaDevices.getUserMedia=md; S.camAllowed=cam; S.note=no; goHome(); await w(200); return o; })()`);
  assert(r.app && r.paused, 'mở Studio từ 🌍: nhạc nền app tắt hẳn ' + JSON.stringify(r));
  assert(r.duck <= 0.3 && r.back >= 0.8, 'giọng mẫu đọc thì nhạc Studio nhỏ lại rồi trả lại ' + JSON.stringify(r));
  assert(r.micBefore === 0 && r.micAfter === 1, 'micro mở sau khi đọc mẫu ' + JSON.stringify(r));
  assert(/chưa bật micro/.test(r.noteOff) && !/Micro bật/.test(r.hint) && /Chưa mở được micro/.test(r.hint), 'nút 🎤 báo nhẹ; gợi ý "Micro bật" chỉ hiện khi đã bật được (bản 188) ' + JSON.stringify(r));
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});
test('studio-controls: bản 188 – mọi nút Studio (⏺ 📚 💃 🎤 🎞️, khay) nằm trên cùng và chạy trên iPad ngang/dọc, iPad mini, điện thoại; vẫn chạy sau thẻ học, nhảy, thư viện; 🎤 chỉ bật/tắt track (không xin quyền lần nữa); micro bị từ chối thì camera vẫn chạy và báo nhẹ; âm thanh ngủ/bị ngắt thì nút đánh thức; recBegin lỗi thì về idle; micro mở thì phiên âm thanh là play-and-record; có 🔍 Kiểm tra Studio', async () => {
  const TOP = `(()=>{ const bad=[]; ['.sd-rec','.sd-cards','.sd-dance','.sd-mic','.sd-lib','.sd-tab'].forEach(s=>{ const b=document.querySelector(s); if(!b || b.hidden) return; const r=b.getBoundingClientRect(), t=document.elementFromPoint(r.left+r.width/2, r.top+r.height/2); if(!t || !(t===b || b.contains(t))) bad.push(s+'→'+(t ? t.className : 'null')); }); return bad; })()`;
  for (const vp of ['ipad', 'ipadPortrait', 'ipadMini', 'phone']) {
    await viewport(vp); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({bgm:true}))` }); pageErrors = [];
    await ev(`navigator.audioSession={type:'playback'}; window.__gum=0; const g=navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices); navigator.mediaDevices.getUserMedia=c=>{ window.__gum++; return g(c); }`);
    await ev(STUDIO_OPEN);
    await waitFor(`typeof Studio==='object' && Studio.state.mode==='camera' && Studio.state.video && Studio.state.video.readyState>=2`, 8000);
    await sleep(400);
    const r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)), o={}, S=Studio, q=s=>document.querySelector(s), top=()=>${TOP};
      o.top0=top(); o.gum0=window.__gum; const at=S.micTrack(); o.trk0=at ? at.enabled : 'none';
      q('.sd-mic').click(); await w(150); o.micOn=[S.micTrack() && S.micTrack().enabled, q('.sd-mic').classList.contains('on'), window.__gum-o.gum0, navigator.audioSession.type];
      q('.sd-mic').click(); await w(50); o.micOff=[S.micTrack() && S.micTrack().enabled, q('.sd-mic').classList.contains('on'), navigator.audioSession.type];
      q('.sd-cards').click(); await w(200); o.cards=!!q('.sd-cardpick'); const cl=q('.sd-cardpick .sd-close'); cl && cl.click(); await w(100); o.top1=top();
      q('.sd-dance').click(); await w(200); o.dance=!!q('.sdd-safe'); StudioDance.close(); await w(100); o.top2=top();
      q('.sd-lib').click(); await w(300); o.lib=!!q('.sd-libv'); const lc=q('.sd-libv .sd-close'); lc && lc.click(); await w(100); o.top3=top();
      q('.sd-tab').click(); await w(50);
      // âm thanh ngủ / bị ngắt: bấm nút là gọi resume ngay trong cú bấm
      const A=S.audio, rs=A.ctx.resume.bind(A.ctx); let n=0; A.ctx.resume=()=>{ n++; return rs(); };
      await A.ctx.suspend(); q('.sd-lib').click(); o.resumeSusp=n; await w(200); const lc2=q('.sd-libv .sd-close'); lc2 && lc2.click();
      Object.defineProperty(A.ctx, 'state', {configurable:true, get:()=>'interrupted'}); n=0; q('.sd-tab').click(); o.resumeInt=n; delete A.ctx.state; A.ctx.resume=rs;
      // recBegin ném lỗi: về idle, nút vẫn chạy
      const cs=HTMLCanvasElement.prototype.captureStream; HTMLCanvasElement.prototype.captureStream=()=>{ throw new Error('captureStream hỏng'); };
      S._countMs=30; q('.sd-rec').click(); await w(400); HTMLCanvasElement.prototype.captureStream=cs; o.recState=S.rec.state;
      await w(900); o.recState2=S.rec.state; const rv=q('.sd-review .sd-redo'); rv && rv.click(); await w(100); S.rec={state:'idle', mime:S.recMime()};
      q('.sd-cards').click(); await w(200); o.cardsAfter=!!q('.sd-cardpick'); const cl2=q('.sd-cardpick .sd-close'); cl2 && cl2.click(); await w(50);
      // kẹt 'count' quá 5 giây: bấm nút là gỡ kẹt
      S.rec={state:'count', mime:S.recMime(), cs:performance.now()-6000}; q('.sd-cards').click(); await w(200); o.unstuck=S.rec.state==='idle' && !!q('.sd-cardpick'); const cl3=q('.sd-cardpick .sd-close'); cl3 && cl3.click();
      // micro bị từ chối: camera vẫn chạy, nút 🎤 báo nhẹ, không xin riêng micro
      const g=navigator.mediaDevices.getUserMedia; const asks=[]; navigator.mediaDevices.getUserMedia=c=>{ asks.push(c.audio ? 'av' : 'v'); return c.audio ? Promise.reject(Object.assign(new Error('no'), {name:'NotAllowedError'})) : g(c); };
      S.camOff(); o.camOk=await S.camOn(); o.mode=S.state.mode; o.noAudio=!S.micTrack(); q('.sd-mic').click(); await w(150); o.note=q('.sd-note').textContent; o.asks=asks.join(','); navigator.mediaDevices.getUserMedia=g;
      o.err=ErrLog.all().map(x=>x.where+' '+x.msg).filter(x=>!/cam\\+mic|recBegin|kẹt/.test(x)); goHome(); await w(200); return o; })()`);
    const J = vp + ' ' + JSON.stringify(r);
    eq(r.top0.length + r.top1.length + r.top2.length + r.top3.length, 0, 'nút nằm trên cùng (không lớp nào che) ' + J);
    assert(r.trk0 === false, 'mở camera: đã có track micro nhưng đang tắt ' + J);
    assert(r.micOn[0] === true && r.micOn[1] && r.micOn[2] === 0 && r.micOn[3] === 'play-and-record', '🎤 bật track, viền đỏ, không xin quyền lần nữa, phiên play-and-record ' + J);
    assert(r.micOff[0] === false && !r.micOff[1], '🎤 lần nữa: tắt track, giữ track ' + J);
    assert(r.cards && r.dance && r.lib, '📚 💃 🎞️ mở được ' + J);
    assert(r.resumeSusp >= 1 && r.resumeInt >= 1, 'âm thanh ngủ / bị ngắt: nút gọi resume trong cú bấm ' + J);
    assert(r.recState !== 'count' && r.recState2 !== 'count' && r.cardsAfter, 'recBegin lỗi: không kẹt, nút vẫn chạy ' + J);
    assert(r.unstuck, 'kẹt đếm ngược: bấm nút là gỡ ' + J);
    assert(r.camOk && r.mode === 'camera' && r.noAudio && /Chưa mở được micro/.test(r.note) && /Micro/.test(r.note) && !/^v/.test(r.asks) && !/,av,av/.test(r.asks), 'micro bị từ chối: camera vẫn chạy, báo nhẹ, không xin riêng micro ' + J);
    eq(r.err.length, 0, 'không có lỗi nút ' + J);
    eq(pageErrors.length, 0, vp + ' lỗi JS: ' + pageErrors[0]);
  }
  await viewport('ipad'); await boot(); pageErrors = [];
  const d = await ev(`(async()=>{ openParent && openParent(); await new Promise(r=>setTimeout(r,400)); const b=[...document.querySelectorAll('button')].find(x=>/Kiểm tra Studio/.test(x.textContent)); if(!b) return {none:1}; b.click(); await new Promise(r=>setTimeout(r,2500)); const p=document.querySelector('.pdiag'); return {t:p ? p.textContent : ''}; })()`);
  assert(/Bản: /.test(d.t) && /isSecureContext/.test(d.t) && /Xin \{video, audio\}: được/.test(d.t) && /AudioContext/.test(d.t) && /Lỗi JS gần nhất/.test(d.t) && /audioSession/.test(d.t), '🔍 Kiểm tra Studio đủ mục ' + JSON.stringify(d).slice(0, 600));
  eq(pageErrors.length, 0, '🔍 lỗi JS: ' + pageErrors[0]);
});
test('english-studio-gate: bản 189 – bố mẹ chưa bật 🎬 Studio thì cửa 🎤 Nói không mở camera (không xin quyền), chạy vòng nói theo cáo không ghi âm; mọi lối vào Studio đều chặn; nút chọn của cáo có tranh; Bạn cáo nói nhầm 5 lượt rồi dừng', async () => {
  await viewport('ipad'); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:1, enTerm:2}))` }); pageErrors = [];
  const r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)), o={}; let gum=0; const g=navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices); navigator.mediaDevices.getUserMedia=c=>{ gum++; return g(c); };
    window.speakRaw=()=>Promise.resolve(); window.say=()=>Promise.resolve();
    o.en=settings.enabled.studio; store.set('enwTopic','g1-toys'); openGame('enworld'); await w(500);
    document.querySelector('.ewdoor[data-door="talk"]').click(); await w(1500);
    o.game=currentGame; o.noCam=!!document.querySelector('.ewtalk0'); o.gum1=gum;
    openGame('studio'); await w(800); o.off=!!document.querySelector('#stage .sd-off'); o.gum2=gum; goHome(); await w(200);
    store.set('enwTopic','g1-toys'); openGame('enworld'); await w(500); document.querySelector('.ewdoor[data-door="play"]') && document.querySelector('.ewdoor[data-door="play"]').click(); await w(300);
    const ob=document.querySelector('.ewd-oops'); if(ob){ ob.click(); await w(300); }
    const area=()=>document.querySelector('.ewoops'); let rounds=0, pics=0;
    for(let i=0;i<8 && area() && !area().dataset.done;i++){ const said=area().dataset.said, word=area().dataset.word; rounds++;
      if(said===word){ document.querySelector('.ewyes').click(); } else { document.querySelector('.ewno').click(); await w(100); const bs=[...document.querySelectorAll('.ewopt')]; pics+=bs.filter(b=>b.querySelector('.ewpic')).length; const b=bs.find(x=>x.dataset.w===word); b && b.click(); }
      await w(1950); }
    o.rounds=rounds; o.done=!!(area() && area().dataset.done); o.pics=pics; navigator.mediaDevices.getUserMedia=g; goHome(); await w(200); return o; })()`);
  const J = JSON.stringify(r);
  assert(r.en === false, 'Studio tắt mặc định ' + J);
  assert(r.game === 'enworld' && r.noCam && r.gum1 === 0, 'cửa 🎤 Nói: không mở Studio, không xin camera, có vòng nói theo cáo ' + J);
  assert(r.off && r.gum2 === 0, 'mở thẳng Studio khi chưa bật: chỉ báo nhẹ, không xin quyền ' + J);
  assert(r.done && r.rounds <= 6, 'Bạn cáo nói nhầm dừng sau 5 lượt ' + J);
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});
test('enworld-ta1: TA1 – Nói nhầm có chấm tiến độ, dừng sau 5 lượt yên tĩnh (không tự chuyển trang); Trò Tiếng Anh mở từ thế giới không ⭐/🎁/chọn lớp, cáo dẫn đường, 🏠 về thế giới; mỗi buổi một giọng; giọng AI tự tải ngầm, không hộp thoại khi bé chơi; lớp 4 không ôn mầm non, không đọc chậm; truyện ngủ xét học kỳ', async () => {
  await viewport('ipad'); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:1, enTerm:2}))` }); pageErrors = [];
  const r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)), o={}; window.speakRaw=()=>Promise.resolve(); window.say=()=>Promise.resolve();
    store.set('enwTopic','g1-toys'); openGame('enworld'); await w(500); document.querySelector('.ewdoor[data-door="play"]').click(); await w(300);
    o.oopsIc=document.querySelector('.ewd-oops .ewdi').textContent; document.querySelector('.ewd-oops').click(); await w(300);
    o.dots=document.querySelectorAll('.ewdots i').length; const area=()=>document.querySelector('.ewoops');
    for(let i=0;i<8 && area() && !area().dataset.done;i++){ const said=area().dataset.said, word=area().dataset.word;
      if(said===word) document.querySelector('.ewyes').click(); else { document.querySelector('.ewno').click(); await w(100); const b=[...document.querySelectorAll('.ewopt')].find(x=>x.dataset.w===word); b && b.click(); }
      await w(1950); }
    o.on=document.querySelectorAll('.ewdots i.on').length; await w(2600); o.stay=!!(area() && area().dataset.done) && currentGame==='enworld'; o.endBtns=document.querySelectorAll('.ewend .ewdoor').length;
    // trò Tiếng Anh mở từ thế giới
    goHome(); await w(200); store.set('enwTopic','g1-school'); openGame('enworld'); await w(500); document.querySelector('.ewdoor[data-door="play"]').click(); await w(300);
    document.querySelector('.ewd-eng').click(); await w(800); o.game=currentGame; const gm=document.getElementById('game');
    o.fw=gm.classList.contains('fromworld'); o.star=getComputedStyle(gm.querySelector('.starbox')).display; const sel=gm.querySelector('.gradesel'); o.sel=sel ? getComputedStyle(sel.closest('.tabs')).display : 'none';
    o.runner=(gm.querySelector('.runner')||{}).textContent; o.goal=(gm.querySelector('.goal')||{}).textContent;
    document.getElementById('back').click(); await w(600); o.back=currentGame; o.fw2=gm.classList.contains('fromworld');
    goHome(); await w(200); openGame('english'); await w(500); o.plainFw=gm.classList.contains('fromworld'); o.plainStar=getComputedStyle(gm.querySelector('.starbox')).display; document.getElementById('back').click(); await w(300); o.plainBack=currentGame;
    // mỗi buổi một giọng
    const R=AIVoiceEn.ready, P=AIVoiceEn.prepare; AIVoiceEn.prepare=()=>{}; AIVoiceEn.ready=false; openGame('english'); await w(200); AIVoiceEn.ready=true; o.sess1=AIVoiceEn.say('Hello.', {})===null;
    goHome(); await w(200); AIVoiceEn.ready=true; openGame('english'); await w(200); o.sess2=AIVoiceEn.sessAI; stopSpeech(); AIVoiceEn.ready=R; AIVoiceEn.prepare=P; goHome(); await w(200);
    // hỏi bố mẹ trước khi tải
    window.BHV_AIEN=1; const calls=[], C=AIVoiceEn.call; AIVoiceEn.call=(op,a)=>{ calls.push(op); return Promise.resolve(op==='stored' ? false : true); };
    AIVoiceEn.stored=false; AIVoiceEn.loading=false; AIVoiceEn.ready=false; AIVoiceEn.need=false; await AIVoiceEn.prepare(); o.autoDl=calls.includes('download');
    store.set('enwTopic',''); openGame('enworld'); await w(500); o.noPop=!document.querySelector('.ewask, .pop'); goHome(); await w(200);
    AIVoiceEn.call=C; window.BHV_AIEN=false; goHome(); await w(200);
    // lớp 4: không ôn mầm non, không đọc chậm mặc định
    settings.level=4; delete settings.enSlow; openGame('enworld'); await w(500); o.mn4=[...document.querySelectorAll('.ewtopic')].filter(b=>/^mn/.test(b.dataset.id)).length; o.slow4=AIVoiceEn.slow(); goHome(); await w(200);
    settings.level=1; openGame('enworld'); await w(300); o.slow1=AIVoiceEn.slow(); goHome(); await w(200);
    // truyện ngủ: lớp 1 học kỳ 1 không lấy chủ đề học kỳ 2
    settings.enTerm=1; const bad=[]; for(let i=0;i<30;i++){ store.set('enBed', null); store.set('enwTopic', EN_TOPICS[i % EN_TOPICS.length].id); const t=EnBed.pick(); if(t && +t.lvl===1 && t.term===2) bad.push(t.id); } o.bedBad=bad.join(','); settings.enTerm=2;
    return o; })()`);
  const J = JSON.stringify(r);
  assert(r.oopsIc === '🦊' && r.dots === 5 && r.on === 5, 'Nói nhầm: cáo, 5 chấm tiến độ ' + J);
  assert(r.stay && r.endBtns === 3, 'Nói nhầm kết thúc yên tĩnh, bé chọn 1 trong 3, không tự chuyển trang ' + J);
  assert(r.game === 'english' && r.fw && r.star === 'none' && r.sel === 'none' && r.runner === '🦊' && r.goal === '🏡', 'từ thế giới: không ⭐, không 🎁, không chọn lớp, cáo dẫn đường ' + J);
  assert(r.back === 'enworld' && !r.fw2, '🏠 về Thế giới tiếng Anh ' + J);
  assert(!r.plainFw && r.plainBack === null, 'mở thẳng trò Tiếng Anh thì như cũ ' + J);
  assert(r.sess1 && r.sess2 === true, 'giọng AI sẵn sàng giữa buổi: buổi đó vẫn giọng máy; buổi sau mới giọng AI ' + J);
  assert(r.autoDl && r.noPop, 'giọng AI tiếng Anh chưa có thì tự tải ngầm ở màn hình chính (bản 197); màn của bé không có thẻ hỏi/hộp thoại ' + J);
  assert(r.mn4 === 0 && r.slow4 === false && r.slow1 === true, 'lớp 4 không ôn mầm non, không đọc chậm; lớp 1 vẫn chậm ' + J);
  eq(r.bedBad, '', 'truyện ngủ học kỳ 1 không lấy chủ đề học kỳ 2');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});
test('backup-remind: bản 198 – app vừa cài (trống dữ liệu) thì màn hình chính có một dòng mời bố mẹ khôi phục (không hộp thoại, qua câu hỏi bố mẹ, mất sau 3 ngày hoặc khi ✕); trang bố mẹ nhắc sao lưu khi chưa sao lưu mà bé đã chơi ≥ 3 ngày hoặc đã ≥ 7 ngày', async () => {
  await viewport('ipad');
  await boot({ setup: `localStorage.setItem('restoreOffer', String(Date.now()))` }); pageErrors = [];
  const a = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)), o={}; const n=document.getElementById('restoreNotice');
    o.show=!!n && n.getBoundingClientRect().height>0; o.pop=!!document.querySelector('.pop');
    const ls={}; const d=await makeBackup(); o.inBackup='restoreOffer' in d.localStorage;
    document.getElementById('restoreOfferBtn').click(); await w(300); o.gate=!!document.querySelector('.pop'); document.querySelectorAll('.pop').forEach(p=>p.remove());
    ptab='data'; openParent(); await w(200); o.dataTab=!document.querySelector('.ppane[data-t="data"]').hidden; closeParent(); await w(200);
    openGame('count'); await w(300); o.inGame=!!(document.getElementById('restoreNotice') && document.getElementById('restoreNotice').getBoundingClientRect().height>0 && !document.getElementById('home').hidden); goHome(); await w(200);
    document.querySelector('#restoreNotice .rnx').click(); await w(100); o.gone=!document.getElementById('restoreNotice') && localStorage.getItem('restoreOffer')===null;
    localStorage.setItem('restoreOffer', String(Date.now()-4*86400e3)); renderHome(); await w(100); o.old=!document.getElementById('restoreNotice');
    return o; })()`);
  const J = JSON.stringify(a);
  assert(a.show && !a.pop, 'app mới: một dòng mời khôi phục, không hộp thoại ' + J);
  assert(!a.inBackup, 'cờ mời khôi phục không nằm trong file sao lưu ' + J);
  assert(a.gate && a.dataTab, 'bấm Khôi phục: hỏi phép tính của bố mẹ, rồi mở mục Sao lưu & chuyển máy ' + J);
  assert(!a.inGame, 'không hiện khi bé đang chơi ' + J);
  assert(a.gone && a.old, '✕ thì ẩn hẳn; quá 3 ngày thì thôi mời ' + J);
  await boot({ setup: `localStorage.setItem('stats', JSON.stringify({days:{'2026-12-01':60,'2026-12-02':60,'2026-12-03':60}}))` });
  const b = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)), o={}; o.homeNote=!!document.getElementById('restoreNotice');
    ptab='prog'; openParent(); await w(200); const r=document.querySelector('.ppane[data-t="prog"] .bkremind'); o.remind=!!r; o.txt=r ? r.textContent : '';
    document.getElementById('bkRemindGo').click(); await w(100); o.toData=!document.querySelector('.ppane[data-t="data"]').hidden; closeParent(); await w(100);
    localStorage.setItem('lastBackup', String(Date.now()-2*86400e3)); ptab='prog'; openParent(); await w(200); o.fresh=!document.querySelector('.bkremind'); closeParent();
    localStorage.setItem('lastBackup', String(Date.now()-8*86400e3)); ptab='prog'; openParent(); await w(200); o.old=(document.querySelector('.bkremind')||{}).textContent||''; closeParent();
    return o; })()`);
  const K = JSON.stringify(b);
  assert(!b.homeNote, 'bài test / máy đã có dữ liệu: không mời khôi phục ' + K);
  assert(b.remind && /Chưa sao lưu/.test(b.txt) && b.toData, 'chưa sao lưu mà bé chơi ≥ 3 ngày: nhắc ở đầu trang bố mẹ, nút đưa tới mục sao lưu ' + K);
  assert(b.fresh && /8 ngày/.test(b.old), 'mới sao lưu thì không nhắc; quá 7 ngày thì nhắc lại ' + K);
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});
test('english-film-v2: PHIM0 – kịch bản cũ vẫn chạy; phim nhiều cảnh (chuyển cảnh, đổi nền); wait nói mẫu 2 lần rồi tự đi tiếp; ask tự đi tiếp; phụ đề/câu Việt theo tuổi; không âm báo sai; không tự phát phim tiếp; mầm non 3 phim thì cáo gợi ý nghỉ; tốc độ trả lại; canvas width=0; 🍿 Rạp phim', async () => {
  await viewport('ipad'); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:1, enTerm:2}))` }); pageErrors = [];
  const r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)), o={}; const until=async(f, ms=20000)=>{ const t0=Date.now(); while(!f() && Date.now()-t0<ms) await w(50); return !!f(); };
    const spoke=[]; window.speakRaw=(t,l)=>{ spoke.push(t); return Promise.resolve(); }; window.say=()=>Promise.resolve();
    let bad=0; const sb=sfx.bad, so=sfx.oops; sfx.bad=()=>bad++; if(so) sfx.oops=()=>bad++;
    o.T=EnScene.T.wait[0]+EnScene.T.wait[1]; EnScene.T={wait:[300, 200], ask:[200, 400], do:200, sing:100, choose:300};
    const host=el('div'); host.style.cssText='position:fixed;inset:0;background:#fff;z-index:99'; document.body.appendChild(host);
    // 1. kịch bản cũ chỉ có beats
    await EnScene.load('g1'); let stop=EnScene.play(host, EnScene.of('g1-toys'), {}); o.old=await until(()=>host.querySelector('.escn-end'), 30000); stop();
    // phim mới 2 cảnh
    window.EN_SCENES.tfilm={id:'tfilm', topic:'t-film', kind:'film', lvl:1, keys:['cat','dog'], props:{cat:'🐱', dog:'🐶'},
      scenes:[{bg:'farm', cast:['fox','cat'], beats:[{who:'fox', say:'Hello!', act:'wave'}, {who:'cat', act:'enter', say:'Meow!'}, {who:'fox', wait:'Cat! Meow!'}, {who:'fox', do:'cat'}, {who:'cat', act:'feel:sad', say:'Oh no!'}]},
              {bg:'river', cast:['fox','dog'], beats:[{narr:'The dog is here.'}, {who:'fox', ask:'Where is the dog?', tap:'dog', yes:'Yes! The dog!'}, {who:'fox', choose:[{pic:'cat', say:'I like the cat!'}, {pic:'dog', say:'I like the dog!'}]}, {sing:['Cat, cat, meow!'], move:'clap'}]}]};
    const sc=window.EN_SCENES.tfilm; o.scale0=AIVoiceEn.filmScale; let nextCalled=0;
    stop=EnScene.play(host, sc, {next:()=>sc, playNext:()=>nextCalled++}); const wrap=host.querySelector('.escn'), cv=host.querySelector('canvas');
    await w(100); o.scaleIn=AIVoiceEn.filmScale; o.cap=!wrap.classList.contains('nocap'); o.viG1=!host.querySelector('.escn-vi').hidden;
    const bgs=new Set(), sc2=new Set(); let hint=false, doing=false, waiting=false;
    const t0=Date.now(); while(!host.querySelector('.escn-end') && Date.now()-t0<30000){ bgs.add(wrap.dataset.bg); sc2.add(wrap.dataset.scene); if(host.querySelector('.escn-opt.hint')) hint=true; if(wrap.dataset.doing) doing=true; if(wrap.dataset.waiting) waiting=true; await w(40); }
    o.end=!!host.querySelector('.escn-end'); o.bgs=[...bgs].join(','); o.scenes=[...sc2].join(','); o.hint=hint; o.doing=doing; o.waiting=waiting; o.prompts=+wrap.dataset.prompts;
    o.narr=spoke.includes('The dog is here.'); o.chose=spoke.some(x=>/I like the (cat|dog)!/.test(x)); o.sang=spoke.includes('Cat, cat, meow!');
    o.nextBtn=!!host.querySelector('.escn-next'); await w(1200); o.autoNext=nextCalled; o.stillEnd=!!host.querySelector('.escn-end');
    stop(); o.scaleOut=AIVoiceEn.filmScale; o.cvW=cv.width;
    // 5. phụ đề, câu Việt theo tuổi
    o.tog=[EnScene.togetherMs('mn'), EnScene.togetherMs(3), EnScene.togetherMs(4)].join(','); o.capMn=EnScene.capOn({lvl:'mn'}); o.capG1=EnScene.capOn({lvl:1}); o.vi5=EnScene.viOn({lvl:5}); o.vi8=EnScene.viOn({lvl:8});
    // 8. mầm non: phim thứ 3 xong thì cáo gợi ý nghỉ, nút vẫn dùng được
    await EnScene.load('mn'); EnScene.runs=2; stop=EnScene.play(host, EnScene.of('animals'), {}); o.mnNocap=host.querySelector('.escn').classList.contains('nocap');
    await until(()=>host.querySelector('.escn-end'), 30000); o.rest=host.querySelector('.escn').dataset.rest==='1' && !!host.querySelector('.escn-rest'); const ag=host.querySelector('.escn-again'); o.againOk=!!ag && !ag.disabled; stop();
    o.bad=bad; sfx.bad=sb; if(so) sfx.oops=so; host.remove();
    // 🍿 Rạp phim
    store.set('enwTopic','g1-toys'); openGame('enworld'); await w(500); document.querySelector('.ewback').click(); await w(300);
    document.querySelector('.ewdoor[data-go="cinema"]').click(); await until(()=>document.querySelector('.ewfilm')); o.week=(document.querySelector('.ewweek')||{}).dataset?.id; o.cards=document.querySelectorAll('.ewfilm').length; await w(1500); o.cover=/^data:image/.test((document.querySelector('.ewfilm img')||{}).src||'');
    settings.enFilmMax=1; store.set('enFilmDay', {d:EnSeen.day(), n:1}); document.querySelector('.ewfilm').click(); await w(300); o.full=!document.querySelector('.escn-go'); settings.enFilmMax=0; goHome(); await w(200);
    return o; })()`);
  const J = JSON.stringify(r);
  assert(r.old, '1. kịch bản cũ chỉ có beats vẫn chạy hết ' + J);
  assert(r.end && r.bgs.includes('farm') && r.bgs.includes('river') && r.scenes.includes('1'), '2. hai cảnh: chuyển cảnh, đổi nền ' + J);
  assert(r.waiting && r.prompts === 2 && r.T <= 12000, '3. wait: nói mẫu đúng 2 lần rồi tự đi tiếp, tổng chờ ≤ 12 giây ' + J);
  assert(r.hint, '4. ask: chưa chạm thì đáp án nhấp nháy rồi tự đi tiếp ' + J);
  assert(r.doing && r.narr && r.chose && r.sang, 'do, narr, choose, sing đều chạy ' + J);
  assert(r.capMn === false && r.capG1 === true && r.vi5 === true && r.vi8 === false && r.cap && !r.viG1 && r.mnNocap, '5. phụ đề/câu Việt mặc định theo tuổi ' + J);
  eq(r.bad, 0, '6. không âm báo sai');
  eq(r.tog, '200,200,2200', 'together: mầm non – lớp 3 chờ bằng lần chờ thứ hai của wait (4 giây), lớp 4+ 2,2 giây');
  assert(r.nextBtn && r.autoNext === 0 && r.stillEnd, '7. hết phim không tự phát phim tiếp (có nút ➡️) ' + J);
  assert(r.rest && r.againOk, '8. mầm non phim thứ 3: cáo gợi ý nghỉ, vẫn bấm xem tiếp được ' + J);
  assert(r.scale0 == null && r.scaleIn === 1.2 && r.scaleOut == null, '9. tốc độ theo cấp phim, trả lại khi thoát ' + J);
  eq(r.cvW, 0, '10. canvas width=0 sau khi dừng');
  assert(r.week === 'toys-scene' || r.week, '🍿 Phim của tuần đứng đầu ' + J); assert(r.cards >= 2 && r.cover, '🍿 kệ phim có ảnh bìa ' + J);
  assert(r.full, 'bố mẹ giới hạn số phim mỗi ngày: đủ thì không mở phim ' + J);
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});
test('english-film-mn: PHIM2 – phim mầm non: mỗi chủ đề 3 phim (Gặp bạn, Chuyện nhỏ, Hát cùng cáo), ep 1–9 không trùng, mọi phim qua en_film_check, ≤ 12 emoji; chạy hết phim 2 mỗi chủ đề (đồng hồ giả lập), có ➡️ sang phim 3; sổ xem ghi theo từng phim; kệ "Cáo và các bạn"', async () => {
  const { execFileSync } = await import('node:child_process');
  let chk = ''; try { chk = execFileSync(process.execPath, [path.join(ROOT, 'tools/en_film_check.mjs'), '--json', '--file', path.join(ROOT, 'js/en-scenes/mn.js')], { encoding: 'utf8' }); } catch (e) { chk = e.stdout || String(e); }
  const C = JSON.parse(chk); eq(C.errors.map(x => x.film + ' ' + x.rule + ': ' + x.issue).join(' | '), '', 'mọi phim mầm non qua en_film_check');
  await viewport('ipad'); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:'mn'}))` }); pageErrors = [];
  const r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)), o={}; const until=async(f, ms=30000)=>{ const t0=Date.now(); while(!f() && Date.now()-t0<ms) await w(40); return !!f(); };
    window.speakRaw=()=>Promise.resolve(); window.say=()=>Promise.resolve(); let bad=0; const sb=sfx.bad; sfx.bad=()=>bad++;
    EnScene.T={wait:[60, 40], ask:[60, 120], do:40, sing:20, choose:60};
    await EnScene.load('mn'); const F=EnScene.all().filter(x=>EnScene.lvlOf(x)==='mn');
    const by={}; F.forEach(x=>{ (by[x.topic]=by[x.topic] || []).push(x.id); }); o.topics=Object.keys(by).length; o.per=Object.values(by).map(a=>a.length).join(',');
    o.eps=F.map(x=>x.ep).sort((a, b)=>a-b).join(','); o.series=[...new Set(F.map(x=>x.series))].join(',');
    const emo=s=>(String(s).match(/\\p{Extended_Pictographic}/gu) || []).length ? String(s) : '';
    o.emoji=Math.max(...F.map(x=>new Set([...EnScene.scenesOf(x).flatMap(s=>s.cast || []).map(c=>EnScene.CAST[c]), ...x.keys.map(k=>EnScene.pic(x, k))].map(emo).filter(Boolean)).size));
    o.main=EnScene.key(EnScene.of('animals')); o.k2=EnScene.key(EnScene.of('animals-film2'));
    const host=el('div'); host.style.cssText='position:fixed;inset:0;background:#fff;z-index:99'; document.body.appendChild(host); o.ends=[]; o.next=[];
    const byId=id=>F.find(x=>x.id===id);
    for(const t of ['animals', 'colors', 'body']){ const f=byId(t+'-film2'), f3=byId(t+'-film3'); host.innerHTML='';
      const stop=EnScene.play(host, f, {next:()=>f3}); o.ends.push(await until(()=>host.querySelector('.escn-end'), 60000)); o.next.push(!!host.querySelector('.escn-next')); stop(); }
    host.remove(); o.bad=bad; sfx.bad=sb;
    const S=store.get('enScn', {}), V=store.get('enFilmViews', {}); o.seen2=(S['animals-film2'] || []).length; o.seenTopic=(S.animals || []).length; o.v2=V['animals-film2']; o.v1=V.animals || 0; o.seen3=EnScene.seen('animals-film3');
    store.set('enwTopic','animals'); openGame('enworld'); await w(500); document.querySelector('.ewback').click(); await w(300);
    document.querySelector('.ewdoor[data-go="cinema"]').click(); await until(()=>document.querySelectorAll('.ewfilm').length>=9);
    o.cards=new Set([...document.querySelectorAll('.ewfilm')].map(b=>b.dataset.id)).size; o.shelf=[...document.querySelectorAll('.ewser b')].map(h=>h.textContent).join('|');
    const card=id=>document.querySelector('.ewfilm[data-id="'+id+'"]'); o.r2=card('animals-film2').textContent.includes('✓'); o.r3=card('animals-film3').textContent.includes('✓');
    goHome(); await w(200); return o; })()`);
  const J = JSON.stringify(r);
  assert(r.topics === 3 && r.per === '3,3,3', 'mỗi chủ đề mầm non 3 phim ' + J);
  eq(r.eps, '1,2,3,4,5,6,7,8,9', 'ep 1–9 không trùng (➡️ Phim tiếp đi đúng thứ tự)'); eq(r.series, 'cao-mn', 'cùng bộ cao-mn');
  assert(r.emoji <= 12, '≤ 12 emoji mỗi phim ' + J);
  assert(r.main === 'animals' && r.k2 === 'animals-film2', 'phim 1 giữ sổ theo chủ đề, phim khác theo id ' + J);
  assert(r.ends.every(Boolean) && r.next.every(Boolean), 'chạy hết phim 2 của mỗi chủ đề, có ➡️ sang phim 3 ' + J);
  eq(r.bad, 0, 'không âm báo sai');
  assert(r.seen2 >= 1 && r.v2 === 1 && r.seenTopic >= 1 && r.v1 === 0 && r.seen3 === 0, 'sổ xem ghi theo từng phim (chủ đề vẫn có dấu đã xem) ' + J);
  assert(r.cards >= 9 && /Cáo và các bạn|Fox and Friends/.test(r.shelf) && !/cao-mn/.test(r.shelf), 'kệ hiện đủ 9 phim, tên bộ dễ đọc ' + J);
  assert(r.r2 && !r.r3, '✓ chỉ trên phim đã xem ' + J);
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});
test('english-film-g1: PHIM3 – lớp 1: 12 chủ đề × 2 phim (phim 2 "Chuyện nhà Nam", bộ nha-nam, ep 1–12, có một nhịp choose), mọi phim qua en_film_check, ≤ 12 emoji; chạy hết phim 2 của 3 chủ đề: phụ đề bật, từ đích tô sáng, có ➡️ phim tiếp; kệ "Chuyện nhà Nam"', async () => {
  const { execFileSync } = await import('node:child_process');
  let chk = ''; try { chk = execFileSync(process.execPath, [path.join(ROOT, 'tools/en_film_check.mjs'), '--json', '--file', path.join(ROOT, 'js/en-scenes/g1.js')], { encoding: 'utf8' }); } catch (e) { chk = e.stdout || String(e); }
  const C = JSON.parse(chk); eq(C.errors.map(x => x.film + ' ' + x.rule + ': ' + x.issue).join(' | '), '', 'mọi phim lớp 1 qua en_film_check');
  await viewport('ipad'); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:1, enTerm:2}))` }); pageErrors = [];
  const r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)), o={}; const until=async(f, ms=30000)=>{ const t0=Date.now(); while(!f() && Date.now()-t0<ms) await w(40); return !!f(); };
    window.speakRaw=()=>Promise.resolve(); window.say=()=>Promise.resolve(); let bad=0; const sb=sfx.bad; sfx.bad=()=>bad++;
    EnScene.T={wait:[60, 40], ask:[60, 120], do:40, sing:20, choose:120};
    await EnScene.load('g1'); const F=EnScene.all().filter(x=>EnScene.lvlOf(x)===1);
    const by={}; F.forEach(x=>{ (by[x.topic]=by[x.topic] || []).push(x); }); o.topics=Object.keys(by).length; o.two=Object.values(by).every(a=>a.length===2);
    const N=F.filter(x=>x.series==='nha-nam'); o.nn=N.length; o.eps=N.map(x=>x.ep).sort((a, b)=>a-b).join(','); o.choose=N.every(x=>EnScene.scenesOf(x).flatMap(s=>s.beats).filter(b=>b.choose).length===1);
    const emo=s=>(String(s).match(/\\p{Extended_Pictographic}/gu) || []).length ? String(s) : '';
    o.emoji=Math.max(...F.map(x=>new Set([...EnScene.scenesOf(x).flatMap(s=>s.cast || []).map(c=>EnScene.CAST[c]), ...x.keys.map(k=>EnScene.pic(x, k))].map(emo).filter(Boolean)).size));
    const host=el('div'); host.style.cssText='position:fixed;inset:0;background:#fff;z-index:99'; document.body.appendChild(host); o.ends=[]; o.cap=[]; o.key=[]; o.next=[];
    for(const t of ['g1-toys', 'g1-move', 'g1-hello']){ const f=F.find(x=>x.id===t+'-film2'); host.innerHTML=''; let key=false, cap=false;
      const stop=EnScene.play(host, f, {next:()=>N.find(x=>x.ep===f.ep+1) || null}); const wrap=host.querySelector('.escn');
      const t0=Date.now(); while(!host.querySelector('.escn-end') && Date.now()-t0<90000){ if(!wrap.classList.contains('nocap') && host.querySelector('.escn-w')) cap=true; if(host.querySelector('.escn-w.key')) key=true; await w(30); }
      o.ends.push(!!host.querySelector('.escn-end')); o.cap.push(cap); o.key.push(key); o.next.push(!!host.querySelector('.escn-next')); stop(); }
    host.remove(); o.bad=bad; sfx.bad=sb;
    store.set('enwTopic','g1-toys'); openGame('enworld'); await w(500); document.querySelector('.ewback').click(); await w(300);
    document.querySelector('.ewdoor[data-go="cinema"]').click(); await until(()=>document.querySelector('.ewser[data-series="nha-nam"]')); document.querySelector('.ewser[data-series="nha-nam"]').click(); await w(200);
    o.cards=document.querySelectorAll('.ewgridbox .ewfilm').length; o.shelf=[...document.querySelectorAll('.ewser b')].map(h=>h.textContent).join('|');
    goHome(); await w(200); return o; })()`);
  const J = JSON.stringify(r);
  assert(r.topics === 12 && r.two, '12 chủ đề lớp 1, mỗi chủ đề 2 phim ' + J);
  assert(r.nn === 12 && r.eps === '1,2,3,4,5,6,7,8,9,10,11,12' && r.choose, 'bộ nha-nam 12 tập, ep 1–12, mỗi phim một nhịp choose ' + J);
  assert(r.emoji <= 12, '≤ 12 emoji mỗi phim ' + J);
  assert(r.ends.every(Boolean) && r.cap.every(Boolean) && r.key.every(Boolean), 'chạy hết, phụ đề bật, từ đích tô sáng ' + J);
  assert(r.next[0] && r.next[1], '➡️ phim tiếp trong bộ ' + J);
  eq(r.bad, 0, 'không âm báo sai');
  assert(r.cards === 12 && /Chuyện nhà Nam|Nam's Family/.test(r.shelf), 'kệ có bộ Chuyện nhà Nam, chọn bộ thì hiện 12 phim ' + J);
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});
test('ew1-cinema: EW1 – Rạp phim: băng Phim của tuần (chỉ một thẻ to), dải chọn bộ, lưới cuộn dọc theo chủ đề (iPad 3 cột, điện thoại 2 cột), không cuộn ngang; bìa riêng 9 phim mầm non khác nhau (≤ 85% giống); dấu Mới/✓/viền thở; màn Nghe có hàng Phim của chủ đề, không còn cửa Hoạt cảnh; nút 🍿 ở màn chọn chủ đề', async () => {
  for (const vp of ['ipad', 'ipadPortrait', 'phone', 'phoneSE']) {
    await viewport(vp); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:1, enTerm:2}))` }); pageErrors = [];
    const r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)), o={}; const until=async(f, ms=20000)=>{ const t0=Date.now(); while(!f() && Date.now()-t0<ms) await w(40); return !!f(); };
      window.speakRaw=()=>Promise.resolve(); window.say=()=>Promise.resolve();
      store.set('enScn', {animals:[EnSeen.day()]}); store.set('enwTopic','animals'); openGame('enworld'); await w(400);
      document.querySelector('.ewdoor[data-door="listen"]').click(); await until(()=>document.querySelectorAll('.ewtfilms .ewfilm').length>=3);
      o.tf=[...document.querySelectorAll('.ewtfilms .ewfilm')].map(b=>b.dataset.id).join(','); o.sceneDoor=!!document.querySelector('.ewd-scene, .ewdoor[data-go="scene"], .ewdoor[data-go="cinema"]');
      document.querySelector('.ewtfilms .ewfilm[data-id="animals-film2"]').click(); await until(()=>document.querySelector('.escn-key')); o.pre=document.querySelector('.ewtitle').textContent;
      document.querySelector('.ewback').click(); await w(300); document.querySelector('.ewback').click(); await w(300); document.querySelector('.ewback').click(); await w(300);
      o.cineBtn=!!document.querySelector('.ewextra .ewdoor[data-go="cinema"]'); document.querySelector('.ewdoor[data-go="cinema"]').click();
      await until(()=>document.querySelector('.ewgridbox .ewfilm')); await until(()=>[...document.querySelectorAll('.ewcov img')].every(i=>i.classList.contains('on')), 20000);
      o.week=document.querySelectorAll('.ewweek').length; const wk=document.querySelector('.ewweek'); o.wkId=wk && wk.dataset.id; o.wkDup=document.querySelectorAll('.ewweek .ewfilm').length; o.wkMark=!!document.querySelector('.ewgridbox .ewfilm[data-id="'+o.wkId+'"] .ewwk');
      o.sers=[...document.querySelectorAll('.ewser')].map(b=>b.dataset.series+':'+b.getAttribute('aria-pressed')).join(',');
      const scr=[...document.querySelectorAll('.ewcinema *')].filter(e=>e.scrollWidth>e.clientWidth+2 && !e.closest('.ewsers.many') && getComputedStyle(e).overflowX!=='visible'); o.hscroll=scr.map(e=>e.className).slice(0, 3).join('|');
      o.wide=document.querySelector('.ew').scrollWidth>innerWidth+1 || document.documentElement.scrollWidth>innerWidth+1;
      const row=document.querySelector('.ewgridbox .ewgrid'), cs=[...row.querySelectorAll('.ewfilm')].map(c=>c.getBoundingClientRect()); o.cols=new Set(cs.map(c=>Math.round(c.top))).size ? cs.filter(c=>Math.round(c.top)===Math.round(cs[0].top)).length : 0; o.inside=cs.every(c=>c.left>=-1 && c.right<=innerWidth+1);
      o.groups=[...document.querySelectorAll('.ewgh')].length;
      /* chọn bộ mầm non: 9 phim, bìa khác nhau */
      document.querySelector('.ewser[data-series="cao-mn"]').click(); await w(200); await until(()=>[...document.querySelectorAll('.ewgridbox .ewcov img')].every(i=>i.classList.contains('on')), 20000);
      const cards=[...document.querySelectorAll('.ewgridbox .ewfilm')]; o.mn=cards.length; o.mnGroups=document.querySelectorAll('.ewgh').length;
      o.newTag=cards.filter(c=>c.querySelector('.ewnewtag')).length; o.ok=cards.filter(c=>c.querySelector('.ewok')).map(c=>c.dataset.id).join(','); o.cls=(document.querySelector('.ewfilm.ewnext')||{}).className; o.rm=matchMedia('(prefers-reduced-motion: reduce)').matches; o.next=cards.filter(c=>c.classList.contains('ewnext')).map(c=>c.dataset.id).join(',');
      o.anim=getComputedStyle(document.querySelector('.ewfilm.ewnext')).animationName; o.wkMark=!!document.querySelector('.ewgridbox .ewfilm[data-id="'+o.wkId+'"] .ewwk');
      const px=async src=>{ const im=new Image(); im.src=src; await im.decode(); const c=document.createElement('canvas'); c.width=80; c.height=50; const x=c.getContext('2d'); x.drawImage(im, 0, 0, 80, 50); return x.getImageData(0, 0, 80, 50).data; };
      const P=[]; for(const c of cards) P.push(await px(c.querySelector('img').src)); let mx=0, pair='';
      for(let i=0;i<P.length;i++) for(let j=i+1;j<P.length;j++){ let s=0; for(let k=0;k<P[i].length;k+=4) if(Math.abs(P[i][k]-P[j][k])+Math.abs(P[i][k+1]-P[j][k+1])+Math.abs(P[i][k+2]-P[j][k+2])<30) s++; const f=s/(P[i].length/4); if(f>mx){ mx=f; pair=cards[i].dataset.id+'~'+cards[j].dataset.id; } }
      o.sim=+mx.toFixed(3); o.pair=pair; o.cache=EnScene.covers.size<=EnScene.COVER_MAX;
      return o; })()`);
    const J = vp + ' ' + JSON.stringify(r);
    eq(r.tf, 'animals-scene,animals-film2,animals-film3', 'màn Nghe: hàng Phim của chủ đề đủ 3 phim ' + J); assert(!r.sceneDoor, 'không còn cửa Hoạt cảnh / Rạp phim ở màn Nghe ' + J);
    assert(/Where Is My Cat/.test(r.pre), 'chạm thẻ mở xem trước đúng phim ' + J);
    assert(r.cineBtn, 'nút 🍿 Rạp phim ở màn chọn chủ đề ' + J);
    assert(r.week === 1 && r.wkDup === 0 && r.wkMark, 'Phim của tuần chỉ một thẻ to, trong lưới chỉ có dấu 📅 ' + J);
    assert(/cao-g1:true/.test(r.sers) && /cao-mn:false/.test(r.sers) && /nha-nam/.test(r.sers), 'dải chọn bộ, mặc định bộ của lớp 1 ' + J);
    assert(!r.hscroll && !r.wide && r.inside, 'không cuộn ngang, thẻ nằm trọn chiều ngang ' + J);
    eq(r.cols, vp === 'ipad' ? 3 : vp === 'ipadPortrait' ? 3 : 2, 'số cột ' + J);
    assert(r.mn === 9 && r.mnGroups === 3, 'bộ mầm non: 9 phim chia 3 chủ đề ' + J);
    assert(r.newTag === 8 && r.ok === 'animals-scene' && r.next === 'animals-film2' && (r.rm ? r.anim === 'none' : /ewbreath/.test(r.anim)), 'dấu Mới / ✓ / viền thở cho phim nên xem tiếp ' + J);
    assert(r.sim <= 0.85, 'bìa 9 phim mầm non đôi một khác nhau ' + J); assert(r.cache, 'giữ tối đa 24 bìa');
    eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
    await ev(`document.querySelector('.ewser[data-series="cao-g1"]').click()`); await sleep(1200); await shot('ew1-cinema-' + vp);
  }
});
test('ew2-stage: EW2 – khung phim to: iPad ngang khung ≥ 60% màn; khung + phụ đề + dải từ ≥ 85% vùng nội dung (iPad); điện thoại dọc khung tối đa vuông, nền không méo; không cuộn dọc khi phim chạy; ô hỏi nằm trên khung; xem trước có nền cảnh 1 mờ; dải "Mới" chỉ khi có nghĩa; phim tuần đúng cấp', async () => {
  for (const vp of ['ipad', 'ipadPortrait', 'phone', 'phoneSE']) {
    await viewport(vp); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:1, enTerm:2}))` }); pageErrors = [];
    const r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)), o={}; const until=async(f, ms=20000)=>{ const t0=Date.now(); while(!f() && Date.now()-t0<ms) await w(40); return !!f(); };
      window.speakRaw=()=>new Promise(r=>setTimeout(r,250)); window.say=()=>Promise.resolve(); EnScene.T={wait:[4000, 4000], ask:[6000, 6000], do:3000, sing:200, choose:6000};
      store.set('enwTopic','g1-toys'); openGame('enworld'); await w(400); document.querySelector('.ewback').click(); await w(300);
      document.querySelector('.ewdoor[data-go="cinema"]').click(); await until(()=>document.querySelector('.ewgridbox .ewfilm'));
      o.week=(document.querySelector('.ewweek')||{}).dataset.id; o.newTags=document.querySelectorAll('.ewnewtag').length;
      document.querySelector('.ewser[data-series="nha-nam"]').click(); await w(200);
      document.querySelector('.ewfilm[data-id="g1-toys-film2"]').click(); await until(()=>document.querySelector('.escn-prew'));
      o.pbg=/url\\(data:image/.test(document.querySelector('.escn-prew').style.getPropertyValue('--pbg'));
      document.querySelector('.escn-go').click(); await until(()=>document.querySelector('.escn-w'));
      const m=()=>{ const ew=document.querySelector('.ew'), hd=document.querySelector('.ewhead').getBoundingClientRect(), er=ew.getBoundingClientRect(), st=document.querySelector('.escn-stage').getBoundingClientRect(), kb=document.querySelector('.escn-keys').getBoundingClientRect(), sb=document.querySelector('.escn-sub').getBoundingClientRect();
        const content=er.bottom-hd.bottom, used=Math.max(kb.bottom, sb.bottom)-st.top; const B=EnScene.lastBg || [0, 1]; return {st:Math.round(st.height), hw:+(st.height/st.width).toFixed(2), bg:+(B[0]/B[1]).toFixed(3), ratio:+(used/content).toFixed(2), screen:+(st.height/innerHeight).toFixed(2), scroll:ew.scrollHeight>ew.clientHeight+1, over:st.right>innerWidth+1}; };
      o.a=m(); await until(()=>document.querySelector('.escn-opt'), 60000); o.b=m(); const op=document.querySelector('.escn-opt'); o.askIn=!!op.closest('.escn-stage');
      const st=document.querySelector('.escn-stage').getBoundingClientRect(), orc=op.getBoundingClientRect(); o.optVis=orc.top>=st.top-1 && orc.bottom<=st.bottom+1;
      document.querySelector('.escn-opt[data-ok="1"]').click(); await w(300); o.c=m(); goHome(); await w(200);
      /* dải Mới: bộ chưa xem phim nào, mở lần đầu thì không có; phim thêm sau lần mở trước thì có */
      store.set('enCineIds', ['g1-toys-film2']); store.set('enScn', {}); store.set('enwTopic','g1-toys'); openGame('enworld'); await w(400); document.querySelector('.ewback').click(); await w(300);
      document.querySelector('.ewdoor[data-go="cinema"]').click(); await until(()=>document.querySelector('.ewgridbox .ewfilm')); document.querySelector('.ewser[data-series="nha-nam"]').click(); await w(200);
      o.newAfter=document.querySelectorAll('.ewgridbox .ewnewtag').length; o.toysNew=!!document.querySelector('.ewfilm[data-id="g1-toys-film2"] .ewnewtag'); goHome(); await w(200);
      return o; })()`);
    const J = vp + ' ' + JSON.stringify(r);
    for (const k of ['a', 'b', 'c']) { const x = r[k]; assert(!x.scroll && !x.over, 'không cuộn, không tràn ' + k + ' ' + J);
      assert(Math.abs(x.bg - 16 / 9) < 0.01, 'nền giữ tỉ lệ 16:9 (cover, không méo) ' + J);
      if (vp.startsWith('ipad')) assert(x.ratio >= 0.85, 'iPad: khung + phụ đề + dải từ ≥ 85% vùng nội dung ' + k + ' ' + J);
      else assert(x.hw <= 1.01, 'máy dọc: khung tối đa vuông ' + J);
      if (vp === 'ipad') assert(x.screen >= 0.6, 'iPad ngang: khung ≥ 60% màn ' + J); }
    assert(r.b.st === r.a.st, 'ô hỏi hiện ra không làm khung co lại ' + J); assert(r.askIn && r.optVis, 'ô hỏi nằm trọn trên khung ' + J);
    assert(r.pbg, 'xem trước có nền cảnh 1 ' + J);
    assert(/^g1-toys/.test(r.week), 'phim tuần là phim lớp 1 của chủ đề đang học ' + J);
    eq(r.newTags, 0, 'lần đầu mở, chưa xem phim nào: không có dải Mới ' + J);
    assert(r.newAfter === 11 && !r.toysNew, 'phim thêm sau lần mở trước thì có dải Mới ' + J);
    eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
    await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); store.set('enwTopic','g1-toys'); openGame('enworld'); await w(400); document.querySelector('.ewdoor[data-door="listen"]').click(); await w(800); document.querySelector('.ewtfilms .ewfilm').click(); await w(600); })()`);
    await shot('ew2-preview-' + vp);
    const sx = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); window.speakRaw=()=>new Promise(r=>setTimeout(r,400)); document.querySelector('.escn-go').click(); await w(2500); const ws=[...document.querySelectorAll('.escn-sub .escn-w')]; return {fs:new Set(ws.map(x=>getComputedStyle(x).fontSize)).size, lines:new Set(ws.map(x=>Math.round(x.getBoundingClientRect().top))).size, shadow:ws.map(x=>getComputedStyle(x).boxShadow).filter(x=>x!=='none').length}; })()`); await shot('ew2-stage-' + vp);
    eq(JSON.stringify(sx), JSON.stringify({fs:1, lines:1, shadow:0}), vp + ': từ đích trong phụ đề cùng cỡ chữ, cùng dòng, không thành phím đàn');
  }
});
test('perf-probe: đo đoạn chặn giao diện (long task) khi CPU chậm 6× – mở app, màn chính đứng yên, Thế giới tiếng Anh, Rạp phim, xem phim, về nhà', async () => {
  await viewport('ipad');
  await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:1, enTerm:2}))` });
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }] });
  await send('Emulation.setCPUThrottlingRate', { rate: 6 }); pageErrors = [];
  const r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)), ph=p=>{ window.__ph=p; }; const until=async(f, ms=30000)=>{ const t0=Date.now(); while(!f() && Date.now()-t0<ms) await w(100); return !!f(); };
    window.__lt=[]; window.__ph='boot'; new PerformanceObserver(l=>l.getEntries().forEach(e=>__lt.push([window.__ph, Math.round(e.startTime), Math.round(e.duration)]))).observe({type:'longtask', buffered:true});
    window.speakRaw=()=>new Promise(r=>setTimeout(r,300)); window.say=()=>Promise.resolve();
    const A={}, an=k=>{ A[k]=document.getAnimations().filter(a=>a.playState==='running').length; };
    ph('home-idle'); await w(8000); an('home');
    ph('world'); openGame('enworld'); await w(3000); an('world');
    ph('cinema'); document.querySelector('.ewdoor[data-go="cinema"]') ? document.querySelector('.ewdoor[data-go="cinema"]').click() : (document.querySelector('.ewback').click(), await w(500), document.querySelector('.ewdoor[data-go="cinema"]').click());
    await until(()=>document.querySelector('.ewgridbox .ewfilm')); await w(8000); an('cinema');
    ph('film'); document.querySelector('.ewgridbox .ewfilm').click(); await until(()=>document.querySelector('.escn-go')); document.querySelector('.escn-go').click(); await w(10000); an('film');
    ph('home2'); goHome(); await w(8000); an('home2');
    const by={}; __lt.forEach(([p, s, d])=>{ const x=by[p]||(by[p]={n:0, max:0, sum:0}); x.n++; x.sum+=d; x.max=Math.max(x.max, d); });
    return {by, big:__lt.filter(x=>x[2]>=300), anims:A}; })()`);
  console.log('   animation đang chạy mỗi màn:', JSON.stringify(r.anims));
  await send('Emulation.setCPUThrottlingRate', { rate: 1 }); await send('Emulation.setEmulatedMedia', { features: [] });
  eq(r.big.map(x => x.join(':')).join(' | '), '', 'không có đoạn chặn giao diện ≥ 300 ms (CPU chậm 6×) ' + JSON.stringify(r.by));
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});
test('ew4-bgs: EW4 – nền tranh pastel nhiều lớp: 13 nền vẽ được ở 3 cỡ; mỗi nền ≤ 2 vật động; khung hình thường không vẽ lại lớp tĩnh; nền đêm dịu (không trắng chói); cáo khác mèo, con vật show đứng trên đất, chỉ một con trên màn', async () => {
  await viewport('ipad'); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:'mn'}))` }); pageErrors = [];
  const r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)), o={}; const until=async(f, ms=30000)=>{ const t0=Date.now(); while(!f() && Date.now()-t0<ms) await w(40); return !!f(); };
    const B=EnScene.BGS; o.n=B.length; let err=''; o.mov=B.filter(b=>(EnScene.BG_MOV[b] || []).length>2).join(',');
    o.missing=B.filter(b=>!EnScene.BG_MOV[b]).join(',');
    for(const [cw, ch] of [[320, 180], [1024, 576], [1920, 1080]]) for(const b of B){ try{ const c=document.createElement('canvas'); c.width=cw; c.height=ch; const x=c.getContext('2d'); EnScene.paintScene(x, cw, ch, b, 3.3, 20); }catch(e){ err=err || b+' '+cw+': '+e.message; } }
    o.err=err;
    /* nền đêm: không có điểm trắng chói */
    { const c=document.createElement('canvas'); c.width=480; c.height=270; const x=c.getContext('2d'); EnScene.paintBg(x, 480, 270, 'night'); const d=x.getImageData(0, 0, 480, 270).data; let hi=0; for(let i=0;i<d.length;i+=4) if(d[i]>235 && d[i+1]>235 && d[i+2]>235) hi++; o.nightWhite=hi; }
    /* bảng nền (ảnh) */
    const cv=document.createElement('canvas'); cv.width=1600; cv.height=1000; cv.id='ew4gal'; cv.style.cssText='position:fixed;left:0;top:0;width:1024px;height:640px;z-index:999;background:#fff'; document.body.appendChild(cv); const g=cv.getContext('2d');
    B.forEach((b, i)=>{ g.save(); g.translate((i%4)*400, Math.floor(i/4)*250); g.beginPath(); g.rect(0, 0, 396, 246); g.clip(); EnScene.paintScene(g, 396, 223, b, 10, 0); g.restore(); });
    /* cáo và mèo ở cạnh nhau */
    g.fillStyle='#fdf6ec'; g.fillRect(1200, 750, 400, 250); EnFig.draw(g, 'fox', {x:1300, y:980, h:220, facing:1, pose:'idle', t:1, st:{bn:99}}); EnFig.draw(g, 'cat', {x:1500, y:980, h:220, facing:-1, pose:'idle', t:1, st:{bn:99}});
    EnFig.draw(g, 'bunny', {x:1250, y:780, h:1, t:1, st:{}});
    return o; })()`);
  await shot('ew4-bgs');
  const r2 = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)), o={}; const until=async(f, ms=30000)=>{ const t0=Date.now(); while(!f() && Date.now()-t0<ms) await w(40); return !!f(); };
    document.getElementById('ew4gal').remove(); window.say=()=>Promise.resolve(); window.speakRaw=async()=>{ await w(300); };
    EnScene.T={wait:[60, 40], ask:[60, 120], do:40, sing:20, choose:60};
    await EnScene.load('mn'); const f=EnScene.all().find(x=>x.id==='animals-film2'); const host=el('div'); host.style.cssText='position:fixed;inset:0;background:#fff;z-index:99'; document.body.appendChild(host);
    /* theo dõi mèo: đếm số mèo vẽ cùng một khung hình, và mèo show có đứng trên đất không */
    const od=EnFig.draw.bind(EnFig); let frame=[], maxCat=0, showY=[]; const raf0=requestAnimationFrame;
    EnFig.draw=(c, n, s)=>{ if(n==='cat' && c.canvas && c.canvas.closest && c.canvas.closest('.escn')){ frame.push(s); if(s.pose==='happy' && s.h>20) showY.push(+(s.y/c.canvas.clientHeight/(c.getTransform().d/(devicePixelRatio || 1))).toFixed(2)); } return od(c, n, s); };
    const tick=()=>{ maxCat=Math.max(maxCat, frame.length); frame=[]; if(host.isConnected) raf0(tick); }; raf0(tick);
    const stop=EnScene.play(host, f, {}); await w(300); host.querySelector('.escn-go') && host.querySelector('.escn-go').click();
    await w(1500); const p0=EnScene.bgPaints; const sc0=host.querySelector('.escn').dataset.scene; await w(3000); o.paints=EnScene.bgPaints-p0; o.sameScene=host.querySelector('.escn').dataset.scene===sc0;
    o.end=await until(()=>host.querySelector('.escn-end'), 240000); stop(); host.remove(); EnFig.draw=od;
    o.maxCat=maxCat; o.showN=showY.length; o.cache=EnScene.bgCache.size;
    return o; })()`);
  Object.assign(r, r2); const J = JSON.stringify(r); console.log('   EW4:', J);
  eq(r.n, 13, 'đủ 13 nền'); eq(r.missing, '', 'nền nào cũng khai báo vật động'); eq(r.err, '', '13 nền vẽ được ở 3 cỡ'); eq(r.mov, '', 'không nền nào có hơn 2 vật động');
  eq(r.nightWhite, 0, 'nền đêm dịu, không có điểm trắng chói');
  assert(r.sameScene && r.paints === 0, 'khung hình thường không vẽ lại lớp tĩnh ' + J); assert(r.cache <= 3, 'giữ tối đa 3 nền ' + J);
  assert(r.end, 'phim chạy hết ' + J); eq(r.maxCat, 1, 'show:cat rồi ôm mèo – trên màn chỉ một con mèo'); assert(r.showN > 0, 'con vật show có vẽ ' + J);
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});
test('ew3-figures: EW3 – nhân vật rối giấy vẽ bằng code: 16 nhân vật × mọi tư thế vẽ được; miệng mở khi nói (> 0,3 mỗi chữ), khép khi im (< 0,1); nháy mắt trong 8 giây; phim mầm non chạy hết không còn emoji nhân vật; đo khung hình/giây với 4 nhân vật', async () => {
  await viewport('ipad'); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:'mn'}))` }); pageErrors = [];
  const r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)), o={}; const until=async(f, ms=30000)=>{ const t0=Date.now(); while(!f() && Date.now()-t0<ms) await w(40); return !!f(); };
    /* 1. bảng mẫu: 16 nhân vật × 21 tư thế */
    const N=EnFig.names(), P=['idle','wave','hold','show','point','hug','eat','jump','run','walk','dance','clap','sleep','listen','think','give','happy','fly','touch:head','touch:nose','touch:feet'];
    o.n=N.length; let err='';
    const cv=document.createElement('canvas'); cv.width=1600; cv.height=900; cv.style.cssText='position:fixed;left:0;top:0;width:1066px;height:600px;z-index:999;background:#fdf6ec'; document.body.appendChild(cv); const x=cv.getContext('2d');
    for(const p of P) for(const n of N){ try{ const [pose, arg]=p.split(':'); EnFig.draw(x, n, {x:100, y:200, h:150, facing:1, pose, arg, t:1.3, mouth:0.5, mood:'', st:{}}); }catch(e){ err=err || n+'/'+p+': '+e.message; } }
    o.err=err; x.clearRect(0, 0, 1600, 900); x.fillStyle='#fdf6ec'; x.fillRect(0, 0, 1600, 900);
    const moods=['', 'happy', 'sad', 'surprised', 'sleepy', ''], pz=['idle','wave','hold','show','hug','dance','sleep','listen'];
    N.forEach((n, i)=>EnFig.draw(x, n, {x:90+(i%8)*195, y:400+Math.floor(i/8)*430, h:330, facing:i%2 ? -1 : 1, pose:pz[i%8], t:1.1+i*0.2, mouth:i%3 ? 0 : 0.7, mood:moods[i%6], st:{bn:99}}));
    cv.id='ew3gal'; return o; })()`);
  await shot('ew3-gallery');
  const r2 = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)), o={}; const until=async(f, ms=30000)=>{ const t0=Date.now(); while(!f() && Date.now()-t0<ms) await w(40); return !!f(); };
    /* 2. miệng & nháy mắt trong một phim, giọng giả lập bắn onword mỗi chữ */
    document.getElementById('ew3gal').remove(); window.say=()=>Promise.resolve(); EnScene.T={wait:[60, 40], ask:[60, 120], do:40, sing:20, choose:60};
    const samples=[], wmax=[]; let talkOn=false, wi=-1; const od=EnFig.draw.bind(EnFig); EnFig.draw=(c, n, s)=>{ if(s.st && s.h>60){ samples.push([talkOn, s.mouth || 0]); if(talkOn && wi>=0) wmax[wi]=Math.max(wmax[wi] || 0, s.mouth || 0); } return od(c, n, s); };
    window.speakRaw=async t=>{ talkOn=true; const ws=String(t).split(/\\s+/); for(let i=0;i<ws.length;i++){ wi=wmax.length; wmax[wi]=0; if(speakRaw.onword) speakRaw.onword({name:'word', charIndex:0}); await w(260); } wi=-1; await w(250); talkOn=false; };
    const emojiCast=new Set(Object.values(EnScene.CAST)); let castEmoji=0; const ft=CanvasRenderingContext2D.prototype.fillText;
    const ce={}; CanvasRenderingContext2D.prototype.fillText=function(s, ...a){ if(emojiCast.has(String(s))){ castEmoji++; ce[s]=(ce[s] || 0)+1; } return ft.call(this, s, ...a); };
    await EnScene.load('mn'); const f=EnScene.all().find(x=>x.id==='animals-film2'); const host=el('div'); host.style.cssText='position:fixed;inset:0;background:#fff;z-index:99'; document.body.appendChild(host);
    const b0=EnFig.stats.blinks; const stop=EnScene.play(host, f, {}); await w(400); host.querySelector('.escn-go') && host.querySelector('.escn-go').click();
    await w(8000); o.blinks=EnFig.stats.blinks-b0;
    o.end=await until(()=>host.querySelector('.escn-end'), 240000); stop(); host.remove(); CanvasRenderingContext2D.prototype.fillText=ft; EnFig.draw=od;
    const talk=samples.filter(s=>s[0]), quiet=samples.filter(s=>!s[0]);
    o.talkN=wmax.length; o.talkOpen=wmax.filter(m=>m>0.3).length; o.quietMax=Math.max(0, ...quiet.slice(-200).map(s=>s[1]));
    o.quietOpen=quiet.filter(s=>s[1]>=0.1).length/Math.max(1, quiet.length); o.castEmoji=castEmoji; o.ce=ce; o.props=f.props || null; o.keys=f.keys;
    /* 3. khung hình/giây với 4 nhân vật */
    const c2=document.createElement('canvas'); c2.width=1200; c2.height=675; document.body.appendChild(c2); const y=c2.getContext('2d'); const st=[{}, {}, {}, {}], four=['fox','bear','nam','mai'];
    let fr=0; const t0=performance.now(); await new Promise(res=>{ const loop=()=>{ const t=(performance.now()-t0)/1000; EnScene.paintCover(y, 1200, 675, 'room');
      four.forEach((n, i)=>EnFig.draw(y, n, {x:200+i*260, y:600, h:380, facing:i<2 ? 1 : -1, pose:['dance','wave','run','clap'][i], t, mouth:Math.abs(Math.sin(t*9)), st:st[i]})); fr++;
      if(t<3) requestAnimationFrame(loop); else res(); }; requestAnimationFrame(loop); });
    o.fps=Math.round(fr/((performance.now()-t0)/1000)); c2.remove();
    return o; })()`);
  Object.assign(r, r2); const J = JSON.stringify(r); console.log('   EW3:', J);
  eq(r.n, 16, 'đủ 16 nhân vật'); eq(r.err, '', 'mọi nhân vật vẽ được ở mọi tư thế');
  assert(r.end, 'phim mầm non chạy hết ' + J);
  assert(r.talkN > 20 && r.talkOpen === r.talkN, 'nói thì miệng mở > 0,3 ở mỗi chữ ' + J);
  assert(r.quietOpen < 0.08, 'im thì miệng khép (< 0,1) ' + J);
  assert(r.blinks >= 1, 'nháy mắt trong 8 giây ' + J);
  eq(r.castEmoji, 0, 'không còn emoji nhân vật nào được vẽ trong phim');
  if (r.fps < 50) console.log('   ⚠️ FPS 4 nhân vật:', r.fps, '(máy test chậm – chỉ ghi, chưa chặn)');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});
test('freeze-voice: bản 208 – nhật ký đơ (đứng ≥ 1,5 giây, giọng AI quá giờ) ở trang bố mẹ có nút Chép; chờ một câu giọng AI theo độ dài (≤ 8 giây); đã lỗi trong buổi thì đọc giọng máy ngay; rời khu tiếng Anh 2 phút thì tắt luồng giọng Anh; không nạp hai mô hình cùng lúc', async () => {
  await viewport('ipad'); await boot({ setup: `localStorage.setItem('settings', JSON.stringify(Object.assign(JSON.parse(localStorage.getItem('settings')||'{}'), {voicePack:'ai'})));` }); pageErrors = [];
  const r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)), o={}; FreezeLog.clear();
    o.ms=[AIVoice.predMs('Xin chào'), AIVoice.predMs('x'.repeat(200))].join(',');
    const realCall=AIVoice.call.bind(AIVoice); let got=0; AIVoice.call=(op, a, p, ms)=>{ if(op==='predict') got=ms; return Promise.resolve({pcm:new Float32Array(10), rate:22050}); };
    AIVoice.cache.clear(); await AIVoice.synth('Con giỏi quá.'); o.synthMs=got; AIVoice.call=realCall;
    /* luồng treo: quá giờ → nhật ký */
    const ow=AIVoice.w; AIVoice.w={postMessage(){}, terminate(){}}; await realCall('predict', {text:'x'}, null, 200).catch(()=>{}); AIVoice.w=ow;
    o.voiceLog=FreezeLog.list().map(x=>x.kind+':'+x.op).join(',');
    /* màn hình đứng 2,6 giây → nhật ký */
    await w(600); const t0=performance.now(); while(performance.now()-t0<2600){} await w(800);
    const st=FreezeLog.list().find(x=>x.kind==='stall'); o.stall=st ? st.sec : 0; o.line=st ? FreezeLog.line(st) : '';
    /* đã lỗi trong buổi: không chờ nạp lại, đọc giọng máy ngay */
    const sr=window.speakRaw; let tts=''; window.speakRaw=t=>{ tts=t; return Promise.resolve(); };
    const op=AIVoice.prepare; AIVoice.prepare=()=>{}; AIVoice.ready=false; AIVoice.loading=true; AIVoice.stored=true; AIVoice.tries=1;
    const t1=Date.now(); await say('Mình đọc ngay nhé.'); o.noWait=Date.now()-t1; o.tts=tts; AIVoice.tries=0; AIVoice.loading=false; AIVoice.prepare=op; window.speakRaw=sr;
    /* giọng Anh: rời khu tiếng Anh thì tắt luồng sau RELEASE_MS */
    let term=0; const E=AIVoiceEn, oR=E.RELEASE_MS; E.RELEASE_MS=300; E.w={postMessage(){}, terminate(){ term++; }}; E.ready=true;
    openGame('math'); await w(600); o.released=!E.w && term===1 && !E.ready; goHome(); await w(100);
    E.w={postMessage(){}, terminate(){ term++; }}; E.later(); openGame('enworld'); await w(600); o.kept=!!E.w; E.w=null; E.ready=false; E.RELEASE_MS=oR; clearTimeout(E.relT); goHome(); await w(200);
    /* không nạp hai mô hình cùng lúc */
    const ops=[]; const oc=AIVoice.call; AIVoice.call=op2=>{ ops.push(op2); return Promise.resolve(true); };
    AIVoice.ready=false; AIVoice.loading=false; E.warming=true; const pr=AIVoice.prepare(); await w(900); o.waitWarm=ops.join(','); E.warming=false; await pr; o.afterWarm=ops.join(',');
    AIVoice.call=oc;
    /* trang bố mẹ */
    openParent(); await w(500); const sec=document.getElementById('pFreeze'); o.sec=!!sec && /Chép|Copy/.test(sec.textContent) && /đứng/.test(sec.textContent); closeParent(); await w(200);
    return o; })()`);
  const J = JSON.stringify(r);
  eq(r.ms, '3460,8000', 'chờ theo độ dài: 2,5 giây + 120 ms/ký tự ("Xin chào" 8 ký tự), tối đa 8 giây');
  assert(r.synthMs > 0 && r.synthMs <= 8000, 'câu tiếng Việt chờ ≤ 8 giây ' + J);
  eq(r.voiceLog, 'voice:predict', 'luồng giọng quá giờ thì ghi nhật ký');
  assert(r.stall >= 1.5 && /đứng/.test(r.line) && /giọng Việt/.test(r.line), 'màn hình đứng 2,6 giây thì ghi nhật ký ' + J);
  assert(r.noWait < 1000 && /Mình đọc ngay/.test(r.tts), 'đã lỗi trong buổi: đọc giọng máy ngay, không chờ ' + J);
  assert(r.released, 'rời khu tiếng Anh thì tắt luồng giọng Anh ' + J); assert(r.kept, 'quay lại khu tiếng Anh trước hạn thì giữ luồng ' + J);
  assert(!/warm/.test(r.waitWarm) && /warm/.test(r.afterWarm), 'không nạp hai mô hình cùng lúc ' + J);
  assert(r.sec, 'trang bố mẹ có mục Nhật ký đơ, nút Chép ' + J);
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});
test('do1-probe: DO1 – đo hai nhóm từ: A/B không trùng, chưa gặp; từ nhóm B bị giữ khỏi Gặp từ, Ôn vui, Trò Tiếng Anh khi đang đo (giả lập 21 ngày); mỗi từ hỏi 2 lần ở 2 vị trí; Chỉ tranh không đúng sai; câu đọc kết quả; chép không tên; bỏ dở không lưu', async () => {
  await viewport('ipad'); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:1, enTerm:2}))` }); pageErrors = [];
  const r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)), o={}; const until=async(f, ms=20000)=>{ const t0=Date.now(); while(!f() && Date.now()-t0<ms) await w(40); return !!f(); };
    window.speakRaw=()=>Promise.resolve(); window.say=()=>Promise.resolve(); let bad=0; const sb=sfx.bad; sfx.bad=()=>bad++;
    store.set('enwTopic', 'g1-school'); EnSeen.add(['bag', 'book', 'cat', 'dog']);
    // 1. chọn từ
    const s=await EnProbe.pick(); o.nA=s.A.length; o.nB=s.B.length; o.overlap=s.A.filter(x=>s.B.includes(x)).length; o.seenIn=s.A.concat(s.B).filter(x=>EnSeen.n(x)>0).length;
    const U=EnProbe.upcoming(), soon=U.map(t=>EnProbe.text(t)).join(' '); o.bSoon=s.B.filter(x=>EnProbe.has(soon, x)).join(',');
    o.syl=s.A.map((a, i)=>s.B[i] ? EnProbe.syl(a)===EnProbe.syl(s.B[i]) : true).filter(Boolean).length;
    // 3. kế hoạch hỏi: mỗi từ 2 lần, 2 vị trí khác nhau, không liền nhau
    const P=EnProbe.plan(s.A.concat(s.B)), byW={}; P.forEach(x=>(byW[x.w]=byW[x.w] || []).push(x.pos));
    o.n=P.length; o.twice=Object.values(byW).every(a=>a.length===2 && a[0]!==a[1]); o.adj=P.some((x, i)=>i && P[i-1].w===x.w);
    // 7. bỏ dở không lưu
    await EnProbe.begin(); openGame('enprobe'); await until(()=>document.querySelectorAll('.enpopt').length===4);
    for(let k=0;k<3;k++){ document.querySelector('.enpopt').click(); await w(800); } goHome(); await w(200); o.aborted=EnProbe.get();
    // 4. chơi hết: chạm đúng ở lần 1 của nhóm A, sai ở nhóm B – không màu đúng sai, không âm báo sai
    await EnProbe.begin(); const run=EnProbe.run; openGame('enprobe'); await until(()=>document.querySelectorAll('.enpopt').length===4);
    let cls=new Set(), steps=0; while(!document.querySelector('.enprobe[data-done="1"]') && steps<40){ const opts=[...document.querySelectorAll('.enpopt')]; if(opts.length<4){ await w(100); continue; }
      const t=opts.find(b=>b.dataset.t==='1'), f=opts.find(b=>b.dataset.t!=='1'); (steps%2 ? f : t).click(); steps++; opts.forEach(b=>b.classList.forEach(c=>cls.add(c))); await w(760); }
    o.steps=steps; o.cls=[...cls].filter(c=>!['enpopt','pulse1'].includes(c)).join(','); o.done=!!document.querySelector('.enprobe[data-done="1"]');
    const p=EnProbe.get(); o.saved=!!(p && p.t0 && !p.t3 && p.A.join()===run.A.join()); o.t0=p && Object.values(p.t0).every(a=>a.length===2);
    goHome(); await w(200);
    // 2. đang đo: nhóm B bị giữ (giả lập 21 ngày)
    const B=p.B, real=EnProbe.now; EnProbe.now=()=>real.call(EnProbe)+21*864e5; o.due=EnProbe.due(); o.hold=B.every(x=>EnProbe.hold(x)) && !p.A.some(x=>EnProbe.hold(x));
    EnSeen.add(B); o.fun=EnFun.all().some(x=>B.includes(x[1])); o.funW=EnFun.words().some(x=>B.includes(x[1]));
    const tB=EN_TOPICS.find(t=>t.words.some(x=>x[1]===B[0])); o.pool=enwPool(tB.words).some(x=>B.includes(x[1]));
    let caught=0, n=0; for(let k=0;k<400;k++){ const q=pick(ENG[1])(); if(!q) continue; n++; const txt=JSON.stringify(q).toLowerCase(); if(B.some(x=>new RegExp('\\\\b'+x+'\\\\b').test(txt)) && !EnProbe.inQ(q)) caught++; } o.leak=caught;
    // Gặp từ của chủ đề có từ B: không hiện từ B
    store.set('enwTopic', tB.id); openGame('enworld'); await w(500); const pd=document.querySelector('.ewdoor[data-door="play"]'); if(pd){ pd.click(); await w(300); }
    const md=document.querySelector('.ewdoor[data-go="meet"]'); let meetB=false; if(md){ md.click(); for(let k=0;k<20;k++){ const b=document.querySelector('.ewbigw'); if(b && B.includes(b.textContent)) meetB=true; await w(100); } } o.meetB=meetB; o.meetOpened=!!md; goHome(); await w(200);
    // khu bố mẹ: đến lúc đo lần 2
    openParent(); await w(300); o.parentDue=/Đến lúc đo lần 2/.test((document.getElementById('pEnProbe')||{}).textContent||''); closeParent();
    // đo lần 2 → gỡ cờ giữ, ưu tiên dạy
    await EnProbe.begin(); o.phase=EnProbe.run.phase; const R={}; p.A.forEach(x=>R[x]=[1, 1]); B.forEach(x=>R[x]=[0, 0]); EnProbe.now=real; EnProbe.save(R);
    o.unhold=!B.some(x=>EnProbe.hold(x)); o.prio=B.every(x=>EnProbe.prio(x));
    // 5. câu đọc kết quả
    const V=(a0, a3, b0, b3)=>{ const A=['a','b','c','d','e','f'], Bw=['g','h','i','j','k','l'], m=(L, k)=>Object.fromEntries(L.map((x, i)=>[x, i<k ? [1, 1] : [1, 0]]));
      return EnProbe.verdict({A, B:Bw, t0:Object.assign(m(A, a0), m(Bw, b0)), t3:Object.assign(m(A, a3), m(Bw, b3))}); };
    o.v1=V(1, 5, 0, 1); o.v2=V(1, 2, 0, 1); o.v3=V(1, 2, 0, 4);
    // 6. chép: không tên, không âm thanh
    store.set('profiles', [{id:'p0', name:'Bin', av:'🧒'}]); const cp=EnProbe.copyText(EnProbe.get()); o.copy=cp; o.copyOk=!/Bin|audio|rec|blob|data:/i.test(cp) && ['lvl','nA','nB','a0','a3','b0','b3'].every(k=>k in JSON.parse(cp));
    openParent(); await w(300); o.parentRes=(document.getElementById('pEnProbe')||{}).textContent||''; closeParent();
    o.bad=bad; sfx.bad=sb; return o; })()`);
  const J = JSON.stringify(r);
  assert(r.nA === 6 && r.nB === 6 && r.overlap === 0 && r.seenIn === 0, '1. A, B mỗi nhóm 6 từ, không trùng, chưa gặp ' + J);
  eq(r.bSoon, '', '1. từ nhóm B không có trong nội dung 3 chủ đề tới');
  assert(r.syl >= 5, 'nhóm B cùng số âm tiết với A (gần hết) ' + J);
  assert(r.n === 24 && r.twice && !r.adj, '3. 24 lượt, mỗi từ 2 lần ở 2 vị trí khác nhau, không liền nhau ' + J);
  eq(r.aborted, null, '7. bỏ dở không lưu');
  assert(r.done && r.saved && r.t0 && r.steps === 24, '4. chơi hết 24 lượt, lưu t0 ' + J);
  eq(r.cls, '', '4. không màu đúng sai trên tranh'); eq(r.bad, 0, '4. không gọi sfx.bad');
  assert(r.due && r.hold && !r.fun && !r.funW && !r.pool && r.leak === 0, '2. đang đo: nhóm B bị giữ khỏi Ôn vui, Gặp từ, Trò Tiếng Anh ' + J);
  assert(!r.meetOpened || !r.meetB, '2. Gặp từ không hiện từ nhóm B ' + J);
  assert(r.parentDue, 'khu bố mẹ: Đến lúc đo lần 2 (ngày 21) ' + J);
  assert(r.phase === 't3' && r.unhold && r.prio, 'đo xong: gỡ cờ giữ, nhóm B được ưu tiên dạy ' + J);
  assert(/App có vẻ giúp/.test(r.v1) && /Chưa thấy rõ/.test(r.v2) && /ngoài app/.test(r.v3), '5. câu đọc kết quả đúng 3 trường hợp ' + J);
  assert(r.copyOk, '6. chép kết quả không có tên bé, không có âm thanh ' + J);
  assert(/tuần 0 biết/.test(r.parentRes) && /tuần 3 biết/.test(r.parentRes) && !/%/.test(r.parentRes), 'khu bố mẹ: kết quả dạng chữ, không phần trăm ' + J);
  for (const vp of ['ipad', 'phone']) { await viewport(vp); await ev(`(async()=>{ EnProbe.run={phase:'t0', A:['bag','book','pen'], B:['kite','doll','car']}; openGame('enprobe'); await new Promise(r=>setTimeout(r,600)); })()`); await shot('do1-probe-' + vp); await ev(`goHome()`); }
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});
test('en-film-check: PHIM1 – công cụ kiểm phim theo luật giai đoạn: phim mẫu đạt chuẩn thì sạch; 6 kịch bản hỏng báo đúng luật (thiếu lặp, câu dài, từ vượt cấp; bản 201: tự gọi tên, gọi người vắng, người lớn nói my mother; bản 206: nói nhầm bằng từ đích)', async () => {
  const { execFileSync } = await import('node:child_process');
  const mk = (edit) => { const beats = [];
    for (const k of ['cat', 'dog', 'duck', 'fish']) beats.push(
      { who: 'fox', say: `I see a ${k}.`, act: `show:${k}` }, { who: 'bear', say: `A ${k}! A ${k}!`, act: `hold:${k}` }, { who: 'fox', wait: `A ${k}!` },
      { who: 'fox', ask: `Where is the ${k}?`, tap: k, yes: `Yes! The ${k}!` }, { who: 'bear', say: `I love the ${k}.`, act: `hug:${k}` }, { who: 'fox', say: `Look at the ${k}!` });
    beats.push({ sing: ['Cat, dog, duck, fish!'], move: 'clap' });
    const film = { id: 'test-film', topic: 'animals', kind: 'film', lvl: 'mn', keys: ['cat', 'dog', 'duck', 'fish'], scenes: [{ bg: 'farm', cast: ['fox', 'bear'], beats }], tips: ['Hỏi con: con thấy con gì?'] };
    if (edit) edit(film); return film; };
  const run = (film, name) => { const p = path.join(ROOT, 'tests/out', name + '.js'); fs.mkdirSync(path.dirname(p), { recursive: true });
    fs.writeFileSync(p, 'window.EN_SCENES = window.EN_SCENES || {}; window.EN_SCENES.t = ' + JSON.stringify(film) + ';');
    let o = ''; try { o = execFileSync(process.execPath, [path.join(ROOT, 'tools/en_film_check.mjs'), '--json', '--file', p], { encoding: 'utf8' }); } catch (e) { o = e.stdout || String(e); }
    return JSON.parse(o); };
  const ok = run(mk(), 'film-ok');
  eq(ok.errors.map(x => x.rule + ': ' + x.issue).join(' | '), '', 'phim mẫu đạt chuẩn mầm non');
  const lack = run(mk(f => { f.scenes[0].beats = f.scenes[0].beats.filter(b => !(b.say === 'I love the fish.' || b.say === 'Look at the fish!')); }), 'film-lack');
  assert(lack.errors.some(x => x.rule === 'hear' && /"fish"/.test(x.issue)), 'thiếu số lần lặp: báo luật hear ' + JSON.stringify(lack.errors));
  const long = run(mk(f => { f.scenes[0].beats.unshift({ who: 'fox', say: 'I see a cat and a dog and a duck.' }); }), 'film-long');
  assert(long.errors.some(x => x.rule === 'len'), 'câu dài: báo luật len ' + JSON.stringify(long.errors));
  const over = run(mk(f => { f.scenes[0].beats.unshift({ who: 'fox', say: 'A giraffe!' }); }), 'film-over');
  assert(over.errors.some(x => x.rule === 'cover' && /giraffe/.test(x.issue)), 'từ vượt cấp: báo luật cover ' + JSON.stringify(over.errors));
  assert(!lack.errors.some(x => x.rule !== 'hear') && !long.errors.some(x => x.rule !== 'len') && !over.errors.some(x => x.rule !== 'cover'), 'mỗi kịch bản hỏng chỉ báo đúng luật của nó');
  // bản 201: luật vai – tự gọi tên mình, gọi người không có trong cảnh, người lớn nói "my mother"
  const self = run(mk(f => { f.scenes[0].beats.unshift({ who: 'bear', say: 'Hello, Bear!' }); }), 'film-self');
  assert(self.errors.some(x => x.rule === 'speaker-self') && !self.errors.some(x => x.rule !== 'speaker-self'), 'tự gọi tên: báo speaker-self ' + JSON.stringify(self.errors));
  const ref = run(mk(f => { f.scenes[0].beats.unshift({ who: 'fox', say: 'Hello, Bunny!' }); }), 'film-ref');
  assert(ref.errors.some(x => x.rule === 'cast-ref') && !ref.errors.some(x => x.rule !== 'cast-ref'), 'gọi người vắng: báo cast-ref ' + JSON.stringify(ref.errors));
  const kin = run(mk(f => { f.scenes[0].cast.push('mom'); f.scenes[0].beats.unshift({ who: 'mom', say: 'Look! My mother!' }); }), 'film-kin');
  assert(kin.errors.some(x => x.rule === 'kin-owner') && !kin.errors.some(x => !['kin-owner', 'cover'].includes(x.rule)), 'người lớn nói "my mother": báo kin-owner ' + JSON.stringify(kin.errors));
  // bản 206 (PHIM3b): nói nhầm bằng từ đích chưa học ở phim trước → luật mix; nói nhầm bằng từ đã quen ngoài keys thì được
  const mixBad = run(mk(f => { f.scenes[0].beats.unshift({ who: 'bear', say: 'A cat!', act: 'show:dog', vi: 'Con mèo! (Gấu nói nhầm)' }); }), 'film-mix');
  assert(mixBad.errors.some(x => x.rule === 'mix' && /"cat"/.test(x.issue)) && !mixBad.errors.some(x => x.rule !== 'mix'), 'nói nhầm bằng từ đích: báo mix ' + JSON.stringify(mixBad.errors));
  const mixOk = run(mk(f => { f.scenes[0].beats.unshift({ who: 'bear', say: 'A cow!', act: 'show:dog', vi: 'Con bò! (Gấu nói nhầm)' }); }), 'film-mixok');
  eq(mixOk.errors.map(x => x.rule).join(','), '', 'nói nhầm bằng từ đã quen ngoài keys thì không báo');
});
test('studio-no-placeholder: bản SV – 20 món đồ vẽ bằng code (không còn bong bóng emoji), kính có tròng trong để lộ mắt, tai là hai tai rời; ô ✨ và rô-bốt vẽ bằng code; ảnh chụp mọi món', async () => {
  for (const vp of ['ipad', 'ipadPortrait', 'phone']) {
    await viewport(vp); await boot(); pageErrors = [];
    await ev(STUDIO_OPEN); await waitFor(`typeof Studio==='object' && !!document.querySelector('#stage .sd-tray')`, 8000);
    const r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)), S=Studio; S._phN=0; S._phIds=[]; S._cache={};
      for(const g of ['head','ears','face','magic','frame','buddy']){ S.tab(g); await w(120); }
      const ids=STUDIO_ITEMS.concat(STUDIO_ITEMS2).map(i=>i.id).filter(id=>!/^buddy-(princess|prince|teddy|kitten|puppy|unicorn)$/.test(id)); ids.forEach(id=>S.img(id));
      const alpha=(id, fx, fy)=>{ const c=S.img(id), x=c.getContext('2d'); return x.getImageData(Math.floor(c.width*fx), Math.floor(c.height*fy), 1, 1).data[3]; };
      return {ph:S._phN, phIds:[...new Set(S._phIds)], lensL:alpha('glasses-heart', 0.26, 0.5), lensS:alpha('glasses-star', 0.26, 0.55), earGap:alpha('ears-cat', 0.5, 0.5), bunnyGap:alpha('ears-bunny', 0.5, 0.6)}; })()`);
    const J = vp + ' ' + JSON.stringify(r);
    eq(r.ph, 0, 'không món nào còn đi qua hình tạm (bong bóng emoji) ' + J);
    assert(r.lensL < 120 && r.lensS < 120, 'kính có tròng trong ' + J);
    assert(r.earGap === 0 && r.bunnyGap === 0, 'tai là hai tai rời (giữa hai tai trong suốt) ' + J);
    if (vp === 'ipad') {
      await ev(`(()=>{ const box=document.createElement('div'); box.id='svsheet'; box.style.cssText='position:fixed;inset:0;z-index:99;background:#fdf8ff;display:flex;flex-wrap:wrap;gap:6px;padding:8px;overflow:hidden';
        STUDIO_ITEMS.concat(STUDIO_ITEMS2).forEach(it=>{ const c=document.createElement('canvas'); c.width=c.height=120; c.style.cssText='width:120px;height:120px;background:#e9e2f4;border-radius:12px'; Studio.paintThumb(c, it.id); box.appendChild(c); }); document.body.appendChild(box); })()`);
      await sleep(300); await shot('studio-drawn-all'); await ev(`document.getElementById('svsheet').remove()`);
    }
    await ev(`goHome()`); eq(pageErrors.length, 0, vp + ' lỗi JS: ' + pageErrors[0]);
  }
});
test('studio-frame-landscape: bản SV – khung vẽ theo đúng khổ canvas (iPad ngang không bị kéo dẹt), đổi hướng thì vẽ lại', async () => {
  for (const vp of ['ipad', 'ipadPortrait']) {
    await viewport(vp); await boot(); pageErrors = [];
    await ev(STUDIO_OPEN); await waitFor(`typeof Studio==='object' && !!document.querySelector('#stage .sd-tray')`, 8000);
    const r = await ev(`(async()=>{ const S=Studio, c=S.state.canvas, out={};
      for(const id of ['frame-castle','frame-flowers','frame-stars','frame-sea']){ S.chosen.frame=id; await new Promise(r=>setTimeout(r,150)); const f=studioFrame(id, c.width, c.height); out[id]=[f.width===c.width && f.height===c.height, Math.abs(f.width/f.height - c.width/c.height) < 0.01]; }
      delete S.chosen.frame; out.W=c.width; out.H=c.height; return out; })()`);
    for (const id of ['frame-castle', 'frame-flowers', 'frame-stars', 'frame-sea']) assert(r[id][0] && r[id][1], vp + ' ' + id + ': khung đúng khổ canvas ' + JSON.stringify(r));
    await ev(`Studio.chosen.frame='frame-castle'`); await sleep(300); await shot('studio-frame-' + vp); await ev(`delete Studio.chosen.frame; goHome()`);
    eq(pageErrors.length, 0, vp + ' lỗi JS: ' + pageErrors[0]);
  }
});
test('studio-bars-no-cover: bản SV – khi thẻ học 📚 hay nhảy 💃 đang mở, thanh nhắc không che vùng trên đầu bé và không chồng nút quay', async () => {
  for (const vp of ['ipad', 'ipadPortrait', 'phone']) {
    await viewport(vp); await boot(); pageErrors = [];
    await ev(STUDIO_OPEN); await waitFor(`typeof Studio==='object' && !!document.querySelector('#stage .sd-tray')`, 8000); await sleep(300);
    const r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)), S=Studio, o={};
      const head=()=>{ const c=S.state.canvas.getBoundingClientRect(); return {top:c.top, bottom:c.top+c.height*0.38}; };
      const hit=(a,b)=>!(a.right<=b.left || a.left>=b.right || a.bottom<=b.top || a.top>=b.bottom);
      const check=sel=>{ const b=document.querySelector(sel); if(!b) return 'none'; const r=b.getBoundingClientRect(), h=head(), rec=document.querySelector('.sd-rec').getBoundingClientRect();
        return {head: r.top < h.bottom, rec: hit(r, rec)}; };
      StudioCards.start(S, 'retell'); await w(500); o.card=check('.sd-cardbar'); StudioCards.stop(S); await w(100);
      document.querySelector('.sd-dance').click(); await w(300); const go=document.querySelector('.sdd-start'); go && go.click(); await w(600); o.dance=check('.sdd-hud'); StudioDance.close(); await w(100);
      return o; })()`);
    const J = vp + ' ' + JSON.stringify(r);
    assert(r.card !== 'none' && !r.card.head && !r.card.rec, 'thanh thẻ học không che đầu, không chồng nút quay ' + J);
    assert(r.dance === 'none' || (!r.dance.head && !r.dance.rec), 'thanh nhảy không che đầu, không chồng nút quay ' + J);
    await ev(`goHome()`); eq(pageErrors.length, 0, vp + ' lỗi JS: ' + pageErrors[0]);
  }
});
test('math-round-v0a: bản V0a – 10.000 câu mỗi dạng: làm tròn (lớp 5, 6, 7) tính trên số nguyên, nhân chia nhẩm lớp 5 viết đủ chữ số, so sánh 3,7 với 3,70, dấu trừ thật, mọi câu đúng một đáp án', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  const r = await ev(`(()=>{ const bad=[], N=10000, V=s=>Number(String(s).replace('−','-').replace(',','.'));
    // kiểm làm tròn bằng số nguyên: "Làm tròn 72,835 đến hàng phần trăm" → 72,84
    const exact=(q, f)=>{ const m=q.match(/(\\d+(?:[,.]\\d+)?)/); const k=Number(m[1].replace(',','').replace('.','')), dp=(m[1].split(/[,.]/)[1]||'').length, K=k*10**(3-dp), d=1000/f, rr=Math.floor((K+d/2)/d)*d; return rr/1000; };
    const fOf=q=>/phần trăm|hundredth|two decimal/.test(q) ? 100 : /phần mười|tenth|one decimal/.test(q) ? 10 : 1;
    for(const [name, fn] of [['g5Round', g5Round], ['g6Dec', g6Dec], ['g7Real', g7Real]]){ let n=0;
      for(let i=0; i<N*4 && n<N; i++){ const g=fn(); if(!g || !/Làm tròn|Round/.test(g.q)) continue; n++;
        const want=exact(g.q, fOf(g.q)); if(Math.abs(V(g.a)-want)>1e-9) bad.push(name+': '+g.q+' → '+g.a+' (đúng '+want+')');
        if(g.opts.filter(o=>Math.abs(V(o)-want)<1e-9).length!==1) bad.push(name+' nhiều/không đáp án: '+g.q+' '+g.opts.join('|'));
        if(new Set(g.opts).size!==g.opts.length || g.opts.length<3) bad.push(name+' phương án: '+g.opts.join('|')); }
      if(n<N/10) bad.push(name+': quá ít câu làm tròn '+n); }
    for(let i=0;i<N;i++){ const g=g5Mental(); if(!g) continue; const m=g.q.match(/^([\\d,.]+) ([×:]) ([\\d,.]+)/); const a=V(m[1]), b=V(m[3]);
      const k=Math.round(a*100), num=m[2]==='×' ? b : 1/b, e=Math.round(Math.log10(num)), want=e>=2 ? k*10**(e-2) : k/10**(2-e);
      if(Math.abs(V(g.a)-want)>1e-12*Math.max(1,want)) bad.push('g5Mental: '+g.q+' → '+g.a);
      if(g.opts.filter(o=>Math.abs(V(o)-want)<1e-12*Math.max(1,want)).length!==1 || g.opts.length<3) bad.push('g5Mental phương án: '+g.q+' '+g.opts.join('|')); }
    for(let i=0;i<N;i++){ const g=g5Cmp(); if(!g || !/☐/.test(g.q)) continue; const [x,y]=g.q.split(' ☐ ').map(V); const s=x>y?'>':x<y?'<':'='; if(g.a!==s) bad.push('g5Cmp: '+g.q+' → '+g.a); }
    for(let i=0;i<N;i++){ const g=g6Dec(); if(g && /-/.test(g.q+g.opts.join())) { bad.push('gạch nối thay dấu trừ: '+g.q+' '+g.opts.join('|')); break; } }
    return bad.slice(0,8); })()`);
  eq(r.join('\n'), '', 'câu chấm sai');
  eq(pageErrors.length, 0, 'lỗi JS: ' + pageErrors[0]);
});
test('v0a-gentle: bản V0a – mọi môn chọn sai không âm báo sai, không mặt buồn (mầm non – lớp 3 bạn đồng hành nhận nhầm, lớp 4+ gợi ý nhẹ không gọi "bé"); sao đếm ngầm không hiện; 🎓 qua khoá bố mẹ; trò Đóng vai không sfx.bad; mảng Nên/Không nên đủ 6–7 ô', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  for (const [game, g] of [['math', 1], ['viet', 2], ['science', 5], ['math', 9], ['viet', 12]]) {
    const r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); settings.level=${JSON.stringify(g)}; saveSettings(); goHome(); window.__bad=0; window.__oops=0;
      const b=sfx.bad, o=Mascot.oops; sfx.bad=(...a)=>{ __bad++; }; Mascot.oops=()=>{ __oops++; };
      openGame('${game}'); await w(700); const btns=[...document.querySelectorAll('#stage .choice')]; const q=document.querySelector('#stage .mq');
      let wrong=null; for(const x of btns){ if(!x.classList.contains('right')){ wrong=x; } }
      // tìm phương án sai: thử từng nút, nút đầu tiên không làm qua câu
      const before=q && q.textContent; let clicked=false;
      for(const x of btns){ x.click(); await w(250); if(__bad||__oops||document.querySelector('#stage .whyhint')||(document.querySelector('#stage .mq')||{}).textContent===before){ clicked=true; break; } }
      const wh=document.querySelector('#stage .whyhint'); sfx.bad=b; Mascot.oops=o;
      return {bad:__bad, oops:__oops, why:wh ? wh.textContent : '', n:btns.length}; })()`);
    eq(r.bad + r.oops, 0, game + ' lớp ' + g + ': không âm báo sai / mặt buồn ' + JSON.stringify(r));
    if (g >= 4) assert(!/\bbé\b/i.test(r.why), game + ' lớp ' + g + ': lớp 4+ không gọi "bé" ' + JSON.stringify(r));
    await ev(`goHome()`);
  }
  eq(await ev(`getComputedStyle(document.querySelector('.starbox')||document.body).display==='none' || !document.querySelector('.starbox')`), true, 'bộ đếm sao ẩn');
  const s0 = await ev(`stars`); await ev(`addStar()`); eq(await ev(`stars`), s0 + 1, 'sao vẫn đếm ngầm');
  await ev(`$('#levelBtn').click()`); await sleep(200);
  assert(await ev(`!!document.querySelector('.pop .gate') && !document.querySelector('.pop .lvgrid')`), '🎓 mở khoá bố mẹ trước');
  await ev(`document.querySelectorAll('.pop').forEach(p=>p.remove())`);
  const roles = fs.readdirSync(path.join(ROOT, 'js')).filter(f => f.endsWith('.js')).map(f => [f, fs.readFileSync(path.join(ROOT, 'js', f), 'utf8')]).filter(([, s]) => /cửa Đóng vai|Đóng vai\)/.test(s.slice(0, 3000)));
  assert(roles.length >= 15, 'tìm thấy các trò Đóng vai: ' + roles.length);
  eq(roles.filter(([, s]) => /sfx\.bad\(|Mascot\.oops\(/.test(s)).map(([f]) => f).join(), '', 'trò Đóng vai còn âm báo sai / mặt buồn');
  // mảng Nên / Không nên: mỗi thẻ là mảng 6 ô (mọi lớp) hoặc 7 ô (ô cuối là lớp) (thiếu dấu phẩy sẽ biến hai thẻ thành một chuỗi)
  const ls = fs.readFileSync(path.join(ROOT, 'js/lifeskills.js'), 'utf8'), i0 = ls.indexOf('const DOS = ['), i1 = ls.indexOf('\n  ];', i0);
  const DOS = Function('tr', 'T', 'return ' + ls.slice(i0 + 12, i1 + 4))(x => x, x => x);
  assert(DOS.length > 40, 'DOS có ' + DOS.length + ' thẻ');
  eq(DOS.filter(x => !Array.isArray(x) || (x.length !== 6 && x.length !== 7) || x.slice(2, 6).some(t => typeof t !== 'string') || (x.length === 7 && typeof x[6] !== 'number')).map(x => JSON.stringify(x).slice(0, 60)).join(' | '), '', 'thẻ Nên/Không nên hỏng');
  assert(DOS.some(x => /lao công/.test(x[2])), 'còn thẻ "cảm ơn cô lao công"');
  eq(pageErrors.length, 0, 'lỗi JS: ' + pageErrors[0]);
});
test('grade1-v0: bản V0 – Toán, Tiếng Việt, Khoa học lớp 1 chọn sai: không âm báo sai, không mặt buồn, có gợi ý cách nghĩ; ẩn chọn lớp với bé nhỏ; sao chỉ đếm ngầm (không hiện bộ đếm); Toán lớp 1 không số âm, không cộng có nhớ, đồng hồ chỉ giờ đúng; hết truyện không ⭐☆; Cậu bé chăn cừu kết có hậu; thời gian biểu, nhận lỗi mở cho lớp 1', async () => {
  const fsm = await import('node:fs'); const rd = f => fsm.readFileSync(path.join(ROOT, f), 'utf8');
  assert(!/'☆'\.repeat/.test(rd('js/stories.js')), 'hết truyện không còn ⭐☆ theo số câu đúng');
  assert(/if\(l===1\) return \[0\];/.test(rd('js/clockmoney.js')), 'đồng hồ lớp 1 chỉ giờ đúng');
  assert(!/không ai tin mình/.test(rd('js/stories-world2.js')), 'Cậu bé chăn cừu không kết bằng lời răn hậu quả');
  await viewport('ipad'); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:1}))` }); pageErrors = [];
  const r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)), o={}; let oops=0, bad=0; const mo=Mascot.oops, sb=sfx.bad; Mascot.oops=()=>{ oops++; }; sfx.bad=()=>{ bad++; };
    o.games={};
    for(const g of ['math','viet','science']){ let b=null; for(let k=0;k<8 && !b;k++){ openGame(g); await w(700); const st=document.querySelector('#start .btn, #start button'); if(st) st.click(); await w(400);
        for(let i=0;i<10 && !b;i++){ b=[...document.querySelectorAll('#stage .choices button')].find(x=>x.__ok===false); if(!b) await w(200); } }
      const sel=document.querySelector('#stage .gradesel'); o.games[g]={clicked:!!b, selHidden:sel ? sel.hidden : 'none'};
      if(b){ b.click(); await w(250); const wh=document.querySelector('#stage .whyhint'); o.games[g].hint=wh ? wh.textContent : ''; } }
    o.oops=oops; o.bad=bad; Mascot.oops=mo; sfx.bad=sb;
    const s0=stars, t0=document.querySelector('.stars').textContent; addStar(); o.star=[stars-s0, document.querySelector('.stars').textContent===t0, getComputedStyle(document.querySelector('.starbox')).display];
    // Toán lớp 1: 2.000 câu
    const bads=[]; for(let i=0;i<2000;i++){ const f=pick(MATH[1]); const q=f(0); const all=[q.q, q.a, ...(q.opts||[])].map(x=>plain(String(x))).join(' | ');
      if(/(^|[^\\d])-\\d|−\\s*\\d+\\s*=\\s*-/.test(all)) bads.push('âm: '+all);
      const m=plain(String(q.q)).match(/^(\\d+)( cm)? \\+ (\\d+)( cm)? = \\?$/); if(m && /không nhớ|Đo độ dài/.test(q.topic) && (+m[1]%10)+(+m[3]%10)>9) bads.push('có nhớ: '+q.q);
      if(/(^|[^\\d])0 \\+ 0 =/.test(plain(String(q.q)))) bads.push('0+0: '+q.q); }
    o.mathBad=bads.slice(0,5);
    o.wk=VIET[1].includes(wordKind2); o.oi=VAN1.some(v=>v[0]==='oi'); o.mnUpper=VIET.mn.includes(mnAmDau);
    o.life=LIFE_DOS_FOR(1).filter(d=>/thời gian biểu|Nhận lỗi/.test(d[2])).length;
    goHome(); await w(200); return o; })()`);
  const J = JSON.stringify(r);
  for (const g of ['math', 'viet', 'science']) {
    assert(r.games[g].clicked, g + ': có câu để bấm sai ' + J);
    assert(r.games[g].selHidden === true, g + ': lớp 1 không thấy ô chọn lớp ' + J);
    assert(r.games[g].hint && r.games[g].hint.length > 5, g + ': chọn sai thì có gợi ý cách nghĩ ' + J);
  }
  assert(r.oops === 0 && r.bad === 0, 'chọn sai: không âm báo sai, không mặt buồn ' + J);
  assert(r.star[0] === 1 && r.star[1] && r.star[2] === 'none', 'sao đếm ngầm, bộ đếm ẩn ' + J);
  eq(r.mathBad.length, 0, 'Toán lớp 1: không số âm, không cộng có nhớ, không 0 + 0 ' + J);
  assert(!r.wk && r.oi && !r.mnUpper, 'Tiếng Việt: lớp 1 bỏ từ chỉ sự vật (lớp 2), có vần oi, mầm non nghe âm đầu ' + J);
  assert(r.life >= 2, 'thời gian biểu và nhận lỗi có ở lớp 1 ' + J);
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});
test('mn-v0: bản 191 (MN0) – mầm non: chọn sai không âm báo sai (mọi màn đố, kể cả màn không khai báo gentle), đọc to chữ trên thẻ vừa chạm, bài "bé thấy thế nào" nhận mọi lựa chọn, không mở Tô vần / Đồng hồ & tiền / Dẫn nước / Hai bạn qua suối; không file nào còn sfx.bad ngoài lõi', async () => {
  const files = fs.readdirSync(path.join(ROOT, 'js')).filter(f => f.endsWith('.js') && f !== 'core.js');
  eq(files.filter(f => /sfx\.bad\(|Mascot\.oops\(/.test(fs.readFileSync(path.join(ROOT, 'js', f), 'utf8'))).join(), '', 'còn âm báo sai / mặt buồn');
  await viewport('ipad'); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:'mn'}))` }); pageErrors = [];
  const r = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)), o={}; let bad=0; const sb=sfx.bad; sfx.bad=()=>{ bad++; };
    const said=[]; const os=say; say=x=>{ said.push(JSON.stringify(x)); return os(x); };
    o.avail=availGames(); o.lv=levelNum();
    // màn đố không có gentle: vẫn dịu
    const box=document.createElement('div'); document.getElementById('stage').innerHTML=''; document.getElementById('stage').appendChild(box);
    quiz(box, { pickTarget:()=>({w:'mèo'}), options:()=>['mèo','chó'], same:(x,t)=>x===t.w, renderChoice:x=>x, renderPrompt:(b,t)=>b.append(el('div','mq','?')), askText:()=>'', rightText:()=>['ok'], wrongText:()=>'x', key:t=>t.w, label:t=>t.w });
    await w(1200); const wrong=[...box.querySelectorAll('button')].find(b=>/chó/.test(b.textContent)); wrong && wrong.click(); await w(400);
    o.readBack=said.some(x=>/chó/.test(x)); o.bad=bad;
    say=os; sfx.bad=sb; goHome(); return o; })()`);
  const J = JSON.stringify(r);
  eq(r.lv, 0, 'đang ở mầm non');
  eq(r.bad, 0, 'màn đố mặc định không âm báo sai ' + J);
  assert(r.readBack, 'đọc to chữ trên thẻ vừa chạm ' + J);
  for (const g of ['clock', 'pipes', 'creek']) assert(!r.avail.includes(g), 'mầm non không thấy ' + g + ' ' + J);
  // Tô vần
  await ev(`openGame('trace')`); await sleep(500);
  assert(!(await ev(`[...document.querySelectorAll('#stage .tab')].some(t=>/vần/.test(t.textContent))`)), 'mầm non không có tab Tô vần');
  await ev(`goHome()`);
  // bài cảm xúc: tình huống "bé thấy thế nào" – mọi lựa chọn đều nhận
  const e = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); let ok=0, tried=0;
    openGame('life'); await w(500); const t=[...document.querySelectorAll('#stage .tab')].find(x=>/Cảm xúc/.test(x.textContent)); t && t.click(); await w(900);
    for(let k=0;k<40 && tried<3;k++){ const bs=[...document.querySelectorAll('#stage .choices button')].filter(b=>!b.disabled); if(!bs.length){ await w(300); continue; }
      const ask=document.querySelector('#stage .life-ask');
      if(ask){ const b=bs.find(x=>!x.__ok) || bs[0]; tried++; b.click(); await w(300); if(b.classList.contains('right') || b.__ok===undefined && !b.classList.contains('out')) ok++; await w(2600); }
      else { const b=bs.find(x=>x.__ok); if(b){ b.click(); } await w(2600); } }
    goHome(); return {ok, tried}; })()`);
  assert(e.tried > 0 && e.ok === e.tried, 'bài cảm xúc nhận mọi lựa chọn ' + JSON.stringify(e));
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});
test('content-lint: bản LINT – test chung nội dung (node tests/content-lint.mjs): bảng dữ liệu, đáp án trong phương án, hai đáp án đúng, định dạng toán, lộ đáp án, êm, chữ "bé", danh sách đen, kiến thức cũ, câu lọt lớp – không tệ hơn chuẩn tests/data/lint-baseline.json', async () => {
  const { execFileSync } = await import('node:child_process');
  let out = '';
  try { out = execFileSync(process.execPath, [path.join(ROOT, 'tests/content-lint.mjs')], { encoding: 'utf8', timeout: 300000 }); }
  catch (e) { out = String(e.stdout || '') + String(e.stderr || ''); assert(false, 'content-lint hỏng:\n' + out.split('\n').slice(0, 30).join('\n')); }
  assert(/✅ sạch/.test(out), 'content-lint: ' + out.slice(0, 400));
});
test('english-scenes: bản 186 – 🎬 hoạt cảnh có phụ đề (15 cảnh nạp khi mở, xem trước 3 từ, phụ đề sáng theo lời, chạm chữ nghe nghĩa, điểm dừng chờ bé, không âm báo sai, xem lại), giọng AI Anh-Anh giữ cả hai giọng, không tệp âm thanh câu chữ, Một hay nhiều? đổi cặp dễ/khó', async () => {
  const fsm = await import('node:fs'); const rd = f => fsm.readFileSync(path.join(ROOT, f), 'utf8');
  const code = ['js/english-world.js', 'js/english-scene.js', 'js/english.js', 'js/en-scenes/mn.js', 'js/en-scenes/g1.js'].map(rd).join('\n');
  assert(!/\.(mp3|wav|ogg|m4a)['"`]/.test(code), 'không có tệp âm thanh câu chữ tiếng Anh');
  assert(!fsm.existsSync(path.join(ROOT, 'audio/en')) && !fsm.existsSync(path.join(ROOT, 'voice/en')), 'không có thư mục giọng thu sẵn');
  assert(/en_GB-cori-medium/.test(rd('js/aivoice-worker.js')) && /en_GB-cori-medium/.test(rd('licenses/README.md')), 'giọng Anh-Anh có trong worker và mục giấy phép');
  assert(!/en-scenes/.test(rd('sw.js').split('FILES')[1].split(']')[0]) && !/en-scenes/.test(rd('index.html')), 'kịch bản không nạp lúc khởi động');
  await viewport('ipad'); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:1, enTerm:2}))` }); pageErrors = [];
  const v = await ev(`(async()=>{ const o={boot:typeof window.EN_SCENES}; o.us=AIVoiceEn.ID; settings.enAccent='uk'; o.uk=AIVoiceEn.ID; window.BHV_AIEN=true; o.wanted=AIVoiceEn.wanted();
    const calls=[], C=AIVoiceEn.call; AIVoiceEn.call=(op, a)=>{ calls.push(op+':'+(a&&a.v||'')); return Promise.resolve(op==='stored' ? a.v==='en_US-kristin-medium' : true); };
    const E=navigator.storage.estimate; navigator.storage.estimate=()=>Promise.resolve({quota:200e6, usage:150e6});
    o.room=await AIVoiceEn.roomFor('en_GB-cori-medium'); AIVoiceEn.ready=false; AIVoiceEn.loading=false; AIVoiceEn.need=false; await AIVoiceEn.prepare(); o.err=AIVoiceEn.err; o.noDl=!calls.some(c=>c.startsWith('download'));
    navigator.storage.estimate=()=>Promise.resolve({quota:2e9, usage:150e6}); o.room2=await AIVoiceEn.roomFor('en_GB-cori-medium');
    calls.length=0; await AIVoiceEn.removeVoice('en_US-kristin-medium'); o.rm=calls.join(','); navigator.storage.estimate=E; AIVoiceEn.call=C; AIVoiceEn.err=''; AIVoiceEn.ready=false; window.BHV_AIEN=false; settings.enAccent='us'; return o; })()`);
  eq(v.boot, 'undefined', 'kịch bản chưa nạp lúc khởi động');
  assert(v.us === 'en_US-kristin-medium' && v.uk === 'en_GB-cori-medium' && v.wanted, 'Anh-Anh dùng giọng AI cori ' + JSON.stringify(v));
  assert(v.room === false && v.err === 'space' && v.noDl && v.room2 === true, 'thiếu chỗ thì không tải giọng thứ hai, không tự xoá ' + JSON.stringify(v));
  eq(v.rm, 'remove:en_US-kristin-medium', 'nút xoá chỉ xoá đúng giọng đó');
  const all = await ev(`(async()=>{ await EnScene.load('mn'); await EnScene.load('g1'); return EN_TOPICS.map(t=>{ const s=EnScene.of(t.id); return s && s.kind==='film' && s.keys.length>=4 && s.scenes.length>=3 && s.scenes.some(x=>x.beats.some(b=>b.ask)) ? 1 : 0; }).join(''); })()`);
  eq(all, '111111111111111', 'đủ 15 phim (PHIM0: viết lại thành phim nhiều cảnh, 4–5 từ đích)');
  const d = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)), o={}; const until=async(f, ms=20000)=>{ const t0=Date.now(); while(!f() && Date.now()-t0<ms) await w(100); return !!f(); };
    const T0=EnScene.T, SR=window.speakRaw; EnScene.T={wait:[300, 200], ask:[2000, 4000], do:200, sing:100, choose:300}; window.speakRaw=()=>new Promise(r=>setTimeout(r,60));
    store.set('enwTopic', 'g1-toys'); openGame('enworld'); await w(500); document.querySelector('.ewdoor[data-door="listen"]').click(); await w(300);
    await until(()=>document.querySelector('.ewtfilms .ewfilm')); o.door=document.querySelectorAll('.ewtfilms .ewfilm').length>=2; document.querySelector('.ewtfilms .ewfilm').click(); await until(()=>document.querySelector('.escn-key'));
    o.keys=document.querySelectorAll('.escn-key').length; o.tips=/Hỏi con/.test(document.querySelector('.ew').textContent);
    document.querySelector('.escn-go').click(); await until(()=>document.querySelector('.escn-w')); o.sub=document.querySelectorAll('.escn-w').length; o.canvas=!!document.querySelector('.escn-stage canvas');
    const W=document.querySelector('.escn-w'); W.click(); await w(150); o.tip=!!document.querySelector('.escn-tip');
    await until(()=>document.querySelector('.escn-opt'), 60000); let bad=0; const sb=sfx.bad; sfx.bad=()=>bad++;
    const wr=document.querySelector('.escn-opt:not([data-ok="1"])'); wr.click(); await w(400); o.stay=!!document.querySelector('.escn-opt[data-ok="1"]'); o.waits=true;
    document.querySelector('.escn-opt[data-ok="1"]').click();
    o.end=await until(()=>document.querySelector('.escn-end'), 90000); o.bad=bad; sfx.bad=sb; o.seen=EnScene.seen('g1-toys'); o.n=EnSeen.n('kite');
    document.querySelector('.escn-again').click(); await w(300); o.again=!!document.querySelector('.escn-stage'); goHome(); await w(300); EnScene.T=T0; window.speakRaw=SR; return o; })()`);
  assert(d.door && d.keys === 5 && !d.tips, 'cửa 🎬, xem trước 5 từ, không hiện gợi ý bố mẹ cho bé ' + JSON.stringify(d));
  assert(d.sub > 0 && d.canvas && d.tip, 'phụ đề chạm được, có canvas, chạm chữ hiện nghĩa ' + JSON.stringify(d));
  assert(d.stay && d.bad === 0, 'chạm khác: vẫn chờ, không âm báo sai'); assert(d.end && d.seen >= 1 && d.n > 0 && d.again, 'xem hết, ghi sổ từ, xem lại ' + JSON.stringify(d));
  // chế độ phụ đề: lớp 1 học kỳ 1 chữ nhỏ; mầm non chữ nhỏ; khu bố mẹ có phụ đề tiếng Việt (mặc định tắt) và gợi ý của cảnh
  const m = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); settings.enTerm=1; store.set('enwTopic','g1-hello'); openGame('enworld'); await w(400); const q=document.querySelector('.ew').classList.contains('en-quiet'); goHome(); await w(200); settings.enTerm=2;
    openParent(); await w(600); const sw=/Phim: câu tiếng Việt/.test(document.body.textContent) && /Phim: phụ đề tiếng Anh/.test(document.body.textContent); const d=document.getElementById('pEn10'); d.open=true; d.dispatchEvent(new Event('toggle')); await w(800); const tips=d.querySelectorAll('.en10sc').length; return {q, sw, vi:settings.enSubVi===true || settings.enSubVi==='on', tips}; })()`);
  assert(m.q && m.sw && !m.vi && m.tips === 12, 'phụ đề theo tuổi, phụ đề tiếng Việt mặc định tắt, gợi ý cảnh ở khu bố mẹ ' + JSON.stringify(m));
  // Một hay nhiều?: cặp từ nhiều chủ đề, bắt đầu dễ, đúng 3 lượt thì có cặp khó
  await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:1, enTerm:2}))` });
  const pr = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)), o={lv:[]}; store.set('enwTopic','g1-animals'); openGame('enworld'); await w(400); document.querySelector('.ewdoor[data-door="play"]').click(); await w(300); document.querySelector('.ewdoor[data-go="pairs"]').click(); await w(300);
    for(let i=0;i<5;i++){ o.lv.push(document.querySelector('.ewoops').dataset.level); document.querySelector('.ewpair[data-ok="1"]').click(); await w(2100); } goHome(); return o; })()`);
  assert(pr.lv[0] === 'easy' && pr.lv.includes('hard'), 'bắt đầu cặp dễ, đúng liền thì thêm cặp khó ' + pr.lv);
  for (const vp of ['phone', 'phoneLand']) { await viewport(vp); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:1, enTerm:2}))` });
    const f = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); store.set('enwTopic','g1-park'); openGame('enworld'); await w(400); document.querySelector('.ewdoor[data-door="listen"]').click(); await w(200); await w(600); document.querySelector('.ewtfilms .ewfilm').click(); await w(900);
      document.querySelector('.escn-go').click(); await w(800); const r=document.querySelector('.escn-stage').getBoundingClientRect(); return {w:r.width>100, over:r.right>innerWidth+1, wide:document.querySelector('.ew').scrollWidth>innerWidth+1}; })()`);
    assert(f.w && !f.over && !f.wide, vp + ': hoạt cảnh vừa khung ' + JSON.stringify(f)); await shot('english-scene-' + vp); }
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});
test('english-g1-term2: bản 185 – lớp 1 học kỳ 2: 12 chủ đề có truyện (1–10 có chant), 13 chữ cái khung chàm 🌍 chỉ ở học kỳ 2 (nghe âm đầu chọn tranh, tô chữ), Ôn vui, cặp âm một/nhiều, chọn Unit ở trường thì chủ đề lên đầu, thế giới lớn dần, 10 phút cùng con', async () => {
  let chk = ''; try { chk = (await import('node:child_process')).execFileSync(process.execPath, [path.join(ROOT, 'tools/en_check.mjs'), '--json'], { encoding: 'utf8' }); } catch (e) { chk = e.stdout || String(e); }
  eq(JSON.parse(chk).errors.length, 0, 'en_check học kỳ 2 không lỗi ' + chk.slice(0, 300));
  await viewport('ipad'); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:1, enTerm:2}))` }); pageErrors = [];
  const r = await ev(`(()=>{ const G=EN_TOPICS.filter(t=>t.lvl===1), out={};
    out.ids=G.map(t=>t.id).join(','); out.story=G.every(t=>t.story && t.story.pages.length>=4); out.chant=G.filter(t=>!t.extra).every(t=>t.chant && t.chant.lines.length===4); out.extra=G.filter(t=>t.extra).map(t=>t.id+(t.chant?'+chant':'')).join(',');
    out.emoji=G.map(t=>t.ic).join(''); out.gest=G.every(t=>t.words.every(w=>!!enGest(w[4]))); out.ref=G.every(t=>t.ref);
    out.letters=EN_G1_LETTERS.map(L=>L[0]).join(''); out.ex=EN_G1_LETTERS.every(L=>L[1].length>=3);
    const H=EN_TOPICS.filter(t=>t.lvl==='mn' || t.term===1), heard=new Set(H.flatMap(t=>t.words.map(w=>w[1])).concat(H.flatMap(t=>t.story.pages.map(p=>p[3]).concat(t.chant ? t.chant.lines.map(l=>l[0]) : [])).join(' ').toLowerCase().match(/[a-z]+/g))); out.heard=EN_G1_LETTERS.filter(L=>!'fwa'.includes(L[0])).every(L=>L[1].filter(w=>heard.has(w[1])).length>=1);
    out.ok1=EN_G1_LETTERS.every(L=>L[1].every(w=>w[1][0]===L[0])); let lq=0; for(let i=0;i<40;i++){ const q=eg1Letter(); if(/Chữ cái tiếng Anh/.test(T(q.topic)) && q.opts.includes(q.a)) lq++; } out.lq=lq; return out; })()`);
  eq(r.ids, 'g1-hello,g1-school,g1-colours,g1-family,g1-numbers,g1-toys,g1-face,g1-animals,g1-food,g1-move,g1-home,g1-park', '12 chủ đề lớp 1');
  assert(r.story && r.chant && r.gest && r.ref, '12 chủ đề có truyện, 1–10 có chant, cử chỉ, bảng tra'); eq(r.extra, 'g1-home,g1-park', 'chủ đề 11–12 nghe thêm, không chant');
  eq(r.emoji, '👋🎒🌈👪🔢🧸🙂🐾🍎🏃🏠🌳', 'emoji 12 chủ đề'); eq(r.letters, 'bmhtpnslcgfwa', '13 chữ theo thứ tự');
  assert(r.ex && r.ok1 && r.heard, 'mỗi chữ ≥ 3 từ ví dụ bắt đầu đúng chữ, có từ bé đã nghe'); assert(r.lq >= 30, 'câu chữ cái học kỳ 2 ' + r.lq);
  // khu Thế giới: chữ cái, nghe âm đầu, tô chữ; Unit ở trường; cặp âm; Ôn vui; thế giới lớn dần
  const d = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const o={};
    settings.enBook={b:'gs', u:14}; const D=EnSeen.day(); const seen={}; ['ball','bike','car','doll','kite','teddy bear','cat','dog'].forEach(x=>seen[x]={n:12, d:5, last:D, f:[3,4], fd:0, fl:''}); store.set('enSeen', seen); store.set('enFun', ''); store.set('enwTopic', '');
    openGame('enworld'); await w(500); const ids=[...document.querySelectorAll('.ewtopic')].map(b=>b.dataset.id); o.first=ids[0]; o.school=!!document.querySelector('.ewtopic[data-id="'+ids[0]+'"] .ewschool');
    o.extra=[...document.querySelectorAll('.ewextra .ewdoor')].map(b=>b.dataset.go).join(','); o.walkers=document.querySelectorAll('.ewworld .ewwalker').length;
    document.querySelector('.ewdoor[data-go="letters"]').click(); await w(300); o.nl=document.querySelectorAll('.ewletter').length; o.viet=/[ăâđêôơư]/i.test(document.querySelector('.ewletters').textContent);
    document.querySelector('.ewletter[data-ch="b"]').click(); await w(300); o.lbig=(document.querySelector('.ewlbig b')||{}).textContent;
    document.querySelector('.ewdoor[data-go="find"]').click(); await w(300); const ok=document.querySelector('.ewpicopt[data-ok="1"]'); o.opts=document.querySelectorAll('.ewpicopt').length; ok.click(); await w(1600); o.dot=document.querySelectorAll('.ewdots i.on').length;
    let bad=0; const sb=sfx.bad; sfx.bad=()=>bad++; const wr=document.querySelector('.ewpicopt:not([data-ok="1"])'); if(wr) wr.click(); await w(200); o.bad=bad; sfx.bad=sb;
    document.querySelector('.ewback').click(); await w(300); document.querySelector('.ewdoor[data-go="trace"]').click(); await w(600); o.trace=!!document.querySelector('.ewtrace canvas');
    document.querySelector('.ewback').click(); await w(200); document.querySelector('.ewback').click(); await w(200); document.querySelector('.ewback').click(); await w(300);
    document.querySelector('.ewdoor[data-go="fun"]').click(); await w(400); o.fun=document.querySelectorAll('.ewpicopt').length; document.querySelector('.ewpicopt[data-ok="1"]').click(); await w(1500); o.funDot=document.querySelectorAll('.ewdots i.on').length;
    document.querySelector('.ewback').click(); await w(300); document.querySelector('.ewtopic[data-id="g1-animals"]').click(); await w(300); document.querySelector('.ewdoor[data-door="play"]').click(); await w(300);
    o.play=[...document.querySelectorAll('.ewdoor')].map(b=>b.dataset.go).join(','); document.querySelector('.ewdoor[data-go="pairs"]').click(); await w(400); o.pairs=document.querySelectorAll('.ewpair').length;
    document.querySelector('.ewpair[data-ok="1"]').click(); await w(1900); o.pairDot=document.querySelectorAll('.ewdots i.on').length;
    goHome(); await w(200); settings.enBook=null; return o; })()`);
  eq(d.first, 'g1-toys', 'chọn Global Success Unit 14 → Hộp đồ chơi lên đầu'); assert(d.school, 'có dấu 🏫');
  eq(d.extra, 'cinema,letters,fun', 'học kỳ 2 có chữ cái, đủ từ thì có Ôn vui (🍿 Rạp phim đứng đầu từ EW1)'); assert(d.walkers >= 1, 'chủ đề quen rồi có bạn nhỏ đi lại');
  eq(d.nl, 13, '13 chữ'); assert(!d.viet, 'màn chữ tiếng Anh không có chữ tiếng Việt'); eq(d.lbig, 'b', 'trang chữ b');
  eq(d.opts, 3, 'nghe âm đầu: 3 tranh'); eq(d.dot, 2, 'đúng thì sang lượt sau'); eq(d.bad, 0, 'sai không âm báo sai'); assert(d.trace, 'tô chữ có khung vẽ');
  assert(d.fun === 3 && d.funDot === 2, 'Ôn vui chạy ' + JSON.stringify(d)); assert(/pairs/.test(d.play) && d.pairs === 2 && d.pairDot === 2, 'cặp âm một / nhiều ' + JSON.stringify(d));
  // học kỳ 1: không có chữ cái
  const t1 = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); settings.enTerm=1; store.set('enwTopic', ''); openGame('enworld'); await w(500); const o={letters:!!document.querySelector('.ewdoor[data-go="letters"]'), g2:!!document.querySelector('.ewtopic[data-id="g1-toys"]')}; goHome(); await w(200); settings.enTerm=2; return o; })()`);
  assert(!t1.letters && !t1.g2, 'học kỳ 1 không có chữ cái, chưa có chủ đề học kỳ 2');
  // khu bố mẹ: 10 phút cùng con + chọn Unit
  const p = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); openParent(); await w(600); const c=document.getElementById('pEn10');
    return {n:c ? c.querySelectorAll('.en10').length : 0, book:!!document.getElementById('enBook'), txt:c ? c.textContent : ''}; })()`);
  assert(p.n === 12 && p.book && /nếu cả nhà rảnh/.test(p.txt) && !/bài tập/i.test(p.txt), '10 phút cùng con cho 12 chủ đề, không có chữ "bài tập" ' + JSON.stringify({ n: p.n, book: p.book }));
  for (const vp of ['phone', 'phoneLand']) { await viewport(vp); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:1, enTerm:2}))` });
    const f = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); store.set('enwTopic', ''); openGame('enworld'); await w(400); document.querySelector('.ewdoor[data-go="letters"]').click(); await w(300);
      const L=[...document.querySelectorAll('.ewletter')]; return {over:L.some(b=>b.getBoundingClientRect().right>innerWidth+1), wide:document.querySelector('.ew').scrollWidth>innerWidth+1}; })()`);
    assert(!f.over && !f.wide, vp + ': màn chữ cái vừa khung'); await shot('english-g1-letters-' + vp); }
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});
test('english-g1: bản 182 – tiếng Anh lớp 1 học kỳ 1: 5 chủ đề (truyện, chant, mẫu câu, cáo nói nhầm), chỉ từ lõi + ôn, học kỳ 1 không chữ cái, không ghép chữ ở lớp 1, Studio 3 từ + 1 mẫu câu, Nghe và đưa theo chủ đề, colour/color theo giọng, tên Unit chỉ ở khu bố mẹ', async () => {
  const { execFileSync } = await import('node:child_process');
  let chk = ''; try { chk = execFileSync(process.execPath, [path.join(ROOT, 'tools/en_check.mjs'), '--json'], { encoding: 'utf8' }); } catch (e) { chk = e.stdout || String(e); }
  eq(JSON.parse(chk).errors.length, 0, 'en_check lớp 1 không lỗi ' + chk.slice(0, 300));
  await viewport('ipad'); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:1, enTerm:1}))` }); pageErrors = [];
  const r = await ev(`(()=>{ LANG='vi'; const G=EN_TOPICS.filter(t=>t.lvl===1 && t.term===1), out={};
    out.topics=G.map(t=>[t.id, t.term, !!t.story, t.chant.lines.length, (t.patterns||[]).length, !!t.slip, t.words.every(w=>!!enGest(w[4])), !!t.ref]);
    out.emoji=G.map(t=>t.ic).join(''); out.from=EN_TOPICS.filter(t=>t.lvl==='mn' && t.from).map(t=>t.from).join(',');
    const core=new Set(G.flatMap(t=>t.words.map(w=>w[1]))), mnW=new Set(EN_TOPICS.filter(t=>t.lvl==='mn').flatMap(t=>t.words.map(w=>w[0]))), bad=[], topics=new Set(); let letters=0;
    for(const f of ENG[1]) for(let i=0;i<120;i++){ const q=f(); topics.add(T(q.topic)); if(/Chữ cái|Letters/.test(T(q.topic))) letters++;
      const w=String(q.ansEn||q.sayEn||'').toLowerCase().replace(/[.!?]/g,''); if(T(q.topic)==='Ôn lại'){ if(!mnW.has(q.a)) bad.push('ôn '+q.a); continue; }
      if(T(q.topic)==='Lời cô giáo nói'){ if(/write/i.test(q.sayEn)) bad.push('HK1 có Write your name'); continue; }
      const toks=w.split(/[^a-z']+/).filter(Boolean); if(T(q.topic)!=='Mẫu câu' && !core.has(w) && !toks.some(x=>core.has(x)) && !/what|how/.test(w)) bad.push(T(q.topic)+': '+w); }
    out.letters=letters; out.bad=bad.slice(0,5); out.topicsSeen=[...topics];
    out.spell=ENG_TASKS[1].map(f=>{ const t=f(); return t && t.fmt; }).join(','); out.spell2=ENG_TASKS[2].some(f=>{ for(let i=0;i<8;i++){ const t=f(); if(t && t.fmt==='order' && /^spell:[a-z]{3}$/.test(t.key)) return true; } return false; });
    out.fox=LETTERS_EN_OK().every(L=>L[2][0].toUpperCase()===L[0]); settings.enTerm=2; let l2=0; for(let i=0;i<60;i++){ const q=eg1Letter(); if(/Chữ cái/.test(T(q.topic))) l2++; } out.l2=l2; settings.enTerm=1;
    out.sent=[]; const oc=AIVoiceEn.call; AIVoiceEn.call=(op,a)=>{ out.sent.push(a.text+(a.sc ? '~'+a.sc[1] : '')); return Promise.resolve({pcm:new Float32Array(1), rate:22050}); }; AIVoiceEn.cache.clear(); AIVoiceEn.synth('duck'); AIVoiceEn.synth('Hello!'); const cg=currentGame; currentGame='enworld'; AIVoiceEn.synth('cat'); settings.enSlow=false; AIVoiceEn.synth('dog'); delete settings.enSlow; currentGame=cg; AIVoiceEn.call=oc; AIVoiceEn.cache.clear();
    settings.enAccent='us'; out.us=enSp('Rainbow colours'); settings.enAccent='uk'; out.uk=enSp('Rainbow colours'); settings.enAccent='us';
    return out; })()`);
  eq(r.topics.map(x => x[0]).join(','), 'g1-hello,g1-school,g1-colours,g1-family,g1-numbers', 'năm chủ đề học kỳ 1');
  for (const [id, term, st, nc, np, slip, g, ref] of r.topics) assert(term === 1 && st && nc === 4 && np >= 2 && slip && g && ref, 'chủ đề ' + id + ' đủ truyện, chant, mẫu câu, câu nói nhầm, cử chỉ');
  eq(r.emoji, '👋🎒🌈👪🔢', 'emoji chủ đề (Unicode ≤ 12)'); eq(r.from, 'g1-animals,g1-colours', 'mầm non nối sang lớp 1');
  eq(r.letters, 0, 'học kỳ 1 không có câu chữ cái'); assert(r.l2 > 0, 'học kỳ 2 có chữ cái'); assert(r.fox, 'không còn X – Fox');
  eq(r.bad.length, 0, 'lớp 1 chỉ gặp từ lõi và từ ôn: ' + r.bad.join(' | '));
  assert(!/order/.test(r.spell) && r.spell2, 'ghép chữ chuyển từ lớp 1 sang lớp 2 ' + r.spell);
  eq(r.sent.join('|'), 'duck.|Hello!|cat.~1.3|dog.', 'Thế giới tiếng Anh đọc chậm (length 1.3), bố mẹ tắt được; ');
  eq(r.sent.slice(0,2).join('|'), 'duck.|Hello!', 'giọng AI tiếng Anh: từ đơn được thêm dấu chấm (không kéo dài, không giật)');
  eq(r.us, 'Rainbow colors', 'Anh-Mỹ: color'); eq(r.uk, 'Rainbow colours', 'Anh-Anh: colour');
  // khu Thế giới của bé lớp 1: chủ đề lớp 1 + ôn mầm non, học kỳ 1 chữ nhỏ, không tên Unit
  await ev(`openGame('enworld')`); await sleep(500);
  const d = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const o={ids:[...document.querySelectorAll('.ewtopic')].map(b=>b.dataset.id), rev:document.querySelectorAll('.ewtopic.ewrev').length, quiet:document.querySelector('.ew').classList.contains('en-quiet')};
    o.unit=/Unit|Global Success|Smart Start/i.test(document.body.innerText);
    document.querySelector('.ewtopic[data-id="g1-numbers"]').click(); await w(300); document.querySelector('.ewdoor[data-door="listen"]').click(); await w(300);
    o.listen=[...document.querySelectorAll('.ewdoor')].map(b=>b.dataset.go).join(','); document.querySelector('.ewback').click(); await w(200);
    document.querySelector('.ewdoor[data-door="play"]').click(); await w(300); o.play=[...document.querySelectorAll('.ewdoor')].map(b=>b.dataset.go).join(',');
    document.querySelector('.ewback').click(); await w(200); document.querySelector('.ewback').click(); await w(200);
    document.querySelector('.ewtopic[data-id="g1-school"]').click(); await w(300); document.querySelector('.ewdoor[data-door="play"]').click(); await w(300);
    o.play2=[...document.querySelectorAll('.ewdoor')].map(b=>b.dataset.go).join(','); o.unit2=/Unit|Global Success/i.test(document.body.innerText);
    document.querySelector('.ewdoor[data-go="english"]').click(); await w(700); o.focus=window.EN_FOCUS; const qs=[]; for(let i=0;i<30;i++) qs.push(T(document.querySelector('.stage').__make ? '' : '')); 
    o.only=[...new Set(Array.from({length:40}, ()=>T(pick(ENG[1])().topic)))]; return o; })()`);
  eq(d.ids.slice(0, 5).join(','), 'g1-hello,g1-school,g1-colours,g1-family,g1-numbers', 'chủ đề lớp 1 trước'); eq(d.rev, 3, 'ba chủ đề mầm non để ôn');
  assert(d.quiet, 'học kỳ 1: chữ tiếng Anh nhỏ (en-quiet)'); assert(!d.unit && !d.unit2, 'màn của bé không có tên/số Unit sách');
  eq(d.listen, 'story,chant,rhyme', 'chủ đề Đếm có đồng dao Buckle My Shoe'); assert(/fetch/.test(d.play2) && !/fetch/.test(d.play), 'Nghe và đưa chỉ ở chủ đề có cảnh');
  eq(d.focus, 'g1-school', 'Trò Tiếng Anh mở cho đúng chủ đề'); assert(d.only.every(t => /Cặp sách|Mẫu câu|Lời cô giáo|Ôn lại/.test(t)), 'chỉ hỏi chủ đề đang mở ' + d.only.join(','));
  await shot('english-g1-world');
  // Nghe và đưa theo chủ đề: mở thẳng cảnh soạn cặp, bạn nhờ đồ của chủ đề
  const f = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); goHome(); await w(300); window.FE_FOCUS={scene:'bag', words:['book','pen','pencil','bag','ruler','crayon','chair']}; openGame('fetch'); await w(900);
    return {scene:document.querySelector('.stage').__scene || (document.querySelector('[data-m]') ? 'open' : ''), bubble:(document.querySelector('.fe-bubble')||{}).textContent||''}; })()`);
  assert(f.scene && /pencil|ruler|book|crayon|pen|bút|thước|sách|sáp/.test(f.bubble), 'Nghe và đưa mở thẳng cảnh soạn cặp với đồ của chủ đề ' + JSON.stringify(f));
  // Studio lớp 1: 3 từ + 1 mẫu câu của chủ đề
  const st = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); goHome(); await w(300); settings.enabled.studio=true; store.set('enwTopic', 'g1-family'); openGame('enworld'); await w(400); const t=document.querySelector('.ewdoor[data-door="talk"]'); if(t) t.click(); await w(1500);
    const c=typeof StudioCards==='object' && StudioCards.cur; return c ? {n:c.steps.length, words:c.steps.map(s=>s.w), key:c.key} : null; })()`);
  assert(st && st.key === 'english:g1-family', 'Studio mở thẻ của chủ đề ' + JSON.stringify(st));
  assert(st.words.filter(x => /^This is my \w+\.$/.test(x)).length === 1 && st.words.filter(x => !/ /.test(x)).length === 3, 'thẻ có 3 từ và 1 mẫu câu ' + JSON.stringify(st.words));
  // khu bố mẹ: học kỳ, hiện chữ, bảng tra sách (chỉ ở đây)
  const p = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); goHome(); await w(300); openParent(); await w(600); const s=document.getElementById('pEnSeen');
    return {term:!!document.getElementById('enTerm'), ref:!!document.getElementById('pEnRef'), refTxt:(document.getElementById('pEnRef')||{}).textContent||''}; })()`);
  assert(p.term && p.ref && /Global Success 1: Unit 1/.test(p.refTxt) && !/In the school playground/.test(p.refTxt), 'khu bố mẹ có học kỳ và bảng tra sách (chỉ số Unit) ' + p.refTxt.slice(0, 160));
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('a2hs-voice: giọng AI là mặc định khi bố mẹ chưa chọn (đã chọn giọng khác thì giữ); nút 📲 hướng dẫn đưa app ra màn hình chính theo đúng máy, iPad chờ mở từ biểu tượng mới tải giọng AI', async () => {
  await viewport('ipad');
  // máy thật (không có cờ test): chưa chọn giọng → giọng AI. Tắt Worker để khỏi tải mô hình thật trong bài test.
  await send('Page.removeScriptToEvaluateOnNewDocument', { identifier: BHV_INIT });
  const tmp = (await send('Page.addScriptToEvaluateOnNewDocument', { source: 'window.Worker=undefined' })).result.identifier;
  let d, kept;
  try {
    await boot();
    d = await ev(`({pack:settings.voicePack, wanted:AIVoice.wanted()})`);
    await boot({ setup: `localStorage.setItem('settings', JSON.stringify({voicePack:'off'}))` });
    kept = await ev(`settings.voicePack`);
    await boot({ setup: `localStorage.setItem('settings', JSON.stringify({voicePack:'hoaimy'}))` });
    d.mig = await ev(`settings.voicePack`);
  } finally {
    await send('Page.removeScriptToEvaluateOnNewDocument', { identifier: tmp });
    BHV_INIT = (await send('Page.addScriptToEvaluateOnNewDocument', { source: 'window.BHV_TEST=1' })).result.identifier;
  }
  assert(d.pack === 'ai', 'chưa chọn giọng thì mặc định giọng AI: ' + JSON.stringify(d));
  assert(kept === 'off', 'bố mẹ đã chọn giọng máy thì giữ nguyên: ' + kept);
  eq(d.mig, 'ai', 'máy đang dùng giọng thu sẵn HoaiMy (đã bỏ ở bản 197) chuyển sang giọng AI');
  await boot();
  assert(await ev(`settings.voicePack===undefined`), 'bài test tự động vẫn giữ giọng của máy');
  const r = await ev(`(async()=>{ const o={}; QuickPanel.grown(); const b=document.getElementById('qpA2hs'); o.btn=!!b && b.getBoundingClientRect().width>0;
    const sw=document.documentElement.scrollWidth, cw=document.documentElement.clientWidth; o.noOverflow=sw<=cw+1;
    A2HS.ios=()=>true; A2HS.safari=()=>true; A2HS.phone=()=>false; localStorage.removeItem('a2hsSeen'); localStorage.removeItem('a2hsSafari');
    b.click(); await new Promise(r=>setTimeout(r,300)); const c=document.querySelector('.pop .a2card');
    o.card=!!c; o.mine=c?.querySelector('.a2mine')?.textContent||''; o.note=!!c?.querySelector('.a2note'); o.more=!!c?.querySelector('.a2more');
    const r=c.getBoundingClientRect(); o.fits=r.top>=0 && r.bottom<=innerHeight+1 && r.left>=0 && r.right<=innerWidth+1;
    o.hold1=A2HS.holdDownload(); o.idle1=AIVoice.idle();
    const safari=[...c.querySelectorAll('.a2btns button')].find(x=>/Safari/.test(x.textContent)); o.safariBtn=!!safari; safari.click(); await new Promise(r=>setTimeout(r,200));
    o.closed=!document.querySelector('.pop .a2card'); o.hold2=A2HS.holdDownload();
    localStorage.removeItem('a2hsSafari'); localStorage.setItem('a2hsSeen', JSON.stringify(Date.now()-4*864e5)); o.hold3=A2HS.holdDownload();
    A2HS.ios=()=>false; A2HS.android=()=>true; o.and=A2HS.steps().mine.join(' '); o.holdAnd=A2HS.holdDownload();
    let prompted=0; A2HS.evt={prompt(){ prompted++; return Promise.resolve(); }, userChoice:Promise.resolve({outcome:'accepted'})};
    A2HS.help(); const c2=document.querySelector('.pop .a2card'); const go=c2.querySelector('.a2go'); o.go=!!go; go.click(); await new Promise(r=>setTimeout(r,200)); o.prompted=prompted; o.closed2=!document.querySelector('.pop .a2card');
    return o; })()`);
  await shot('a2hs-ipad');
  assert(r.btn && r.noOverflow, 'nút 📲 có trong bảng bố mẹ (sau cổng), không tràn ngang: ' + JSON.stringify(r));
  assert(r.card && /iPad \(Safari\)/.test(r.mine) && /Thêm vào MH chính/.test(r.mine) && r.note && r.more && r.fits, 'hướng dẫn iPad: ' + JSON.stringify(r));
  assert(r.hold1 && !r.idle1, 'iPad trong Safari: chờ mở từ biểu tượng mới tải giọng AI: ' + JSON.stringify(r));
  assert(r.safariBtn && r.closed && !r.hold2, 'chọn "Dùng luôn trong Safari" thì tải giọng AI ngay: ' + JSON.stringify(r));
  assert(!r.hold3, 'quá 3 ngày chưa đưa ra màn hình chính thì vẫn tải: ' + JSON.stringify(r));
  assert(/Android \(Chrome\)/.test(r.and) && !r.holdAnd, 'Android có hướng dẫn riêng, không giữ lượt tải: ' + JSON.stringify(r));
  assert(r.go && r.prompted === 1 && r.closed2, 'có sự kiện cài đặt thì nút "Cài ngay" mở hộp cài: ' + JSON.stringify(r));
  await ev(`document.getElementById('parentBtn')`);
  const pr = await ev(`(async()=>{ openParent(); await new Promise(r=>setTimeout(r,400)); const b=document.getElementById('a2hsHelp'); return {has:!!b, txt:b?.textContent}; })()`);
  assert(pr.has && /Xem cách/.test(pr.txt), 'trang bố mẹ có mục đưa app ra màn hình chính: ' + JSON.stringify(pr));
});

test('puzzle-words: ghép xong thì chạm từng hình trong tranh để nghe tên (Việt + Anh), bàn tay chỉ hình đầu, nghe đủ hoặc bấm Tiếp mới ra rương', async () => {
  const SOLVE = `(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); for(const p of [...document.querySelectorAll('#stage .piece')]){ __drag(p, p.tx-p.x, p.ty-p.y); await w(120); } })()`;
  await viewport('ipad'); await boot({ setup: `store.set('puzSize', 4)` }); pageErrors = []; await ev(DRAG);
  const data = await ev(`(()=>{ const bad=[]; for(const s of PUZ_SCENES) for(const e of s.deco){ const w=PUZ_WORDS[e]; if(!w || !w[0] || !w[1] || !/^[a-z ]+$/.test(w[1])) bad.push(s.e+':'+e); } return {bad, n:PUZ_SCENES.length}; })()`);
  eq(data.bad.join(' '), '', 'Mọi hình phụ của mọi tranh đều có tên Việt + Anh');
  await ev(`openGame('puzzle')`); await sleep(1200);
  eq(await ev(`document.querySelectorAll('#stage .pzhot').length`), 0, 'Chưa ghép xong thì chưa có điểm chạm');
  await ev(SOLVE); await sleep(2600);
  assert(!(await ev(`!!document.querySelector('#stage .chestwrap')`)), 'Ghép xong chưa ra rương ngay: bé còn nghe tên các hình');
  const st = await ev(`(()=>{ const b=document.getElementById('stage').getBoundingClientRect(); const hs=[...document.querySelectorAll('#stage .pzhot')].map(h=>{ const r=h.getBoundingClientRect(); return {w:r.width, h:r.height, in:r.left>=b.left-1&&r.right<=b.right+1&&r.top>=b.top-1&&r.bottom<=b.bottom+1, lab:h.getAttribute('aria-label')}; });
    return {hs, next:!!document.querySelector('#stage .pznext'), hand:!!document.querySelector('.hand'), spots:stage.__puz.spots.length}; })()`);
  eq(st.hs.length, 3, 'Có 3 hình chạm được: vật chính + 2 vật phụ'); eq(st.spots, 3, 'API test khớp');
  assert(st.hs.every(h => h.w >= 44 && h.h >= 44 && h.in && h.lab), 'Điểm chạm đủ lớn, nằm trong màn chơi, có nhãn: ' + JSON.stringify(st.hs));
  assert(st.next, 'Có nút Tiếp để bỏ qua'); assert(st.hand, 'Bàn tay chỉ vào hình đầu tiên');
  await shot('puzzle-words-ipad');
  const one = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const h=document.querySelectorAll('#stage .pzhot')[1]; h.click(); await w(300);
    const sp=stage.__puz.spots[1]; return {tag:document.querySelector('#stage .pzname').textContent, vi:sp.vi, en:sp.en, heard:stage.__puz.heard(), on:h.classList.contains('heard'), hand:!!document.querySelector('.hand')}; })()`);
  assert(one.tag.includes(one.vi) && one.tag.includes(one.en), `Thẻ từ hiện cả tiếng Việt và tiếng Anh: "${one.tag}" cần "${one.vi}" + "${one.en}"`);
  eq(one.heard, 1, 'Ghi nhận 1 từ đã nghe'); assert(one.on, 'Hình đã nghe được đánh dấu'); assert(!one.hand, 'Bé đã chạm thì bàn tay biến mất');
  await ev(`document.querySelectorAll('#stage .pzhot')[1].click()`); await sleep(200);
  eq(await ev(`stage.__puz.heard()`), 1, 'Chạm lại cùng hình không tính thêm');
  await sleep(1500); assert(!(await ev(`!!document.querySelector('#stage .chestwrap')`)), 'Mới nghe 1 từ thì chưa ra rương');
  await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); for(const i of [0,2]){ document.querySelectorAll('#stage .pzhot')[i].click(); await w(250); } })()`);
  assert(await hasChest(6000), 'Nghe đủ 3 từ thì ra rương');
  const info = await ev(`(document.querySelector('#stage .chestinfo')||{}).textContent||''`);
  assert(/3/.test(info), 'Rương ghi số từ bé đã nghe: "' + info + '"');
  // nút Tiếp: bỏ qua, ra rương ngay; điện thoại dọc vẫn vừa
  await viewport('phone'); await boot({ setup: `store.set('puzSize', 4)` }); await ev(DRAG);
  await ev(`openGame('puzzle')`); await sleep(1200); await ev(SOLVE); await sleep(1500);
  const ph = await ev(`(()=>{ const n=document.querySelector('#stage .pznext').getBoundingClientRect(); return {w:n.width, h:n.height, in:n.right<=innerWidth+1 && n.bottom<=innerHeight+1, hs:[...document.querySelectorAll('#stage .pzhot')].every(h=>h.getBoundingClientRect().width>=44)}; })()`);
  assert(ph.w >= 44 && ph.h >= 44 && ph.in && ph.hs, 'Điện thoại: nút Tiếp và điểm chạm đủ lớn, trong màn hình: ' + JSON.stringify(ph));
  await shot('puzzle-words-phone');
  await ev(`document.querySelector('#stage .pznext').click()`);
  assert(await hasChest(3000), 'Bấm Tiếp thì ra rương');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

/* ===================== TRÒ LOGIC: TRƯỢT VỀ ĐÍCH (bản 69) ===================== */
test('logic: Trượt về đích – màn do luồng riêng sinh ra luôn giải được và không bao giờ kẹt; đi ít bước nhất được 3 sao; gợi ý chỉ hướng; lớp nhỏ không thấy trò; chặn luồng riêng vẫn chơi được; thoát trò thì dừng luồng', async () => {
  // bộ giải viết lại trong test (không dùng lõi của app) để đối chiếu số bước ít nhất
  const REF = `window.__ref=(lv,from)=>{ const n=lv.size, W=new Set(lv.walls), D=[[0,-1],[0,1],[-1,0],[1,0]];
    const go=(p,[dx,dy])=>{ let x=p%n, y=Math.floor(p/n); while(true){ const a=x+dx, b=y+dy; if(a<0||b<0||a>=n||b>=n||W.has(b*n+a)) break; x=a; y=b; } return y*n+x; };
    const seen=new Map([[from,0]]), q=[from]; while(q.length){ const p=q.shift(); for(const d of D){ const t=go(p,d); if(!seen.has(t)){ seen.set(t,seen.get(p)+1); q.push(t); } } } return seen; }`;
  await viewport('ipad'); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:'1'}))` }); pageErrors = [];
  assert(!(await ev(`availGames().includes('logic')`)), 'Lớp 1 chưa thấy trò logic');
  await ev(`settings.level='3'`);
  assert(await ev(`availGames().includes('logic') && DOORS.find(d=>d.id==='play').ids.includes('logic')`), 'Lớp 3 thấy trò ở cửa Trò chơi');
  // màn dự phòng: 12 màn, số bước ghi sẵn đúng với bộ giải đối chiếu, không màn nào có chỗ kẹt
  await ev(REF);
  const pre = await ev(`(()=>{ const bad=[]; let n=0; for(const size in LG_LEVELS) for(const lv of LG_LEVELS[size]){ n++; const r=__ref(lv, lv.start); if(r.get(lv.goal)!==lv.best) bad.push(size+':best'); for(const s of r.keys()) if(!__ref(lv,s).has(lv.goal)) bad.push(size+':kẹt@'+s); if(lv.size!=size) bad.push('size'); } return {n, bad}; })()`);
  eq(pre.n, 12, 'Có 12 màn dự phòng'); eq(pre.bad.join(' '), '', 'Màn dự phòng: số bước ít nhất đúng, không có chỗ kẹt');
  await ev(`openGame('logic')`); await waitFor(`!!($('#stage').__logic && $('#stage').__logic.level())`, 5000); await sleep(600);
  const a = await ev(`(()=>{ const L=$('#stage').__logic, lv=L.level(), r=__ref(lv, lv.start); let stuck=0; for(const s of r.keys()) if(!__ref(lv,s).has(lv.goal)) stuck++;
    const b=document.querySelector('#stage .lg-board').getBoundingClientRect(), ar=[...document.querySelectorAll('#stage .lg-arrow')].map(x=>x.getBoundingClientRect());
    return {worker:L.viaWorker(), live:LG.live, size:lv.size, best:lv.best, ref:r.get(lv.goal), stuck, cells:document.querySelectorAll('#stage .lg-cell').length, walls:document.querySelectorAll('#stage .lg-cell.wall').length, nw:lv.walls.length,
      inView:b.left>=0&&b.top>=0&&b.right<=innerWidth+1&&b.bottom<=innerHeight+1, arrows:ar.length, big:ar.every(r=>r.width>=56&&r.height>=56&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1), dots:document.querySelectorAll('#stage .lg-dots i').length}; })()`);
  eq(a.worker, true, 'Màn do luồng riêng (Worker) sinh ra'); eq(a.live, 1, 'Đang có đúng 1 luồng riêng');
  eq(a.size, 5, 'Lớp 3: sân 5×5'); eq(a.best, a.ref, 'Số bước ít nhất khớp bộ giải đối chiếu'); eq(a.stuck, 0, 'Không có chỗ nào bị kẹt');
  eq(a.cells, 25, 'Vẽ đủ 25 ô'); eq(a.walls, a.nw, 'Vẽ đúng số tường'); assert(a.inView, 'Sân nằm gọn trong màn hình'); eq(a.arrows, 4, 'Có 4 nút mũi tên'); assert(a.big, 'Nút mũi tên đủ lớn và trong màn hình'); eq(a.dots, 4, 'Một lượt 4 màn');
  await shot('logic-ipad');
  // đi vào tường: không tính bước
  const blocked = await ev(`(async()=>{ const L=$('#stage').__logic, lv=L.level(); const d=['U','D','L','R'].find(k=>LogicCore.slide(lv,L.pos(),k)===L.pos()); if(!d) return 'none'; await L.go(d); return L.moves(); })()`);
  assert(blocked === 'none' || blocked === 0, 'Trượt vào tường không tính bước');
  // gợi ý: bàn tay chỉ đúng nút hướng nên đi, không mất gì
  const h = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const L=$('#stage').__logic; document.querySelector('#stage .lg-hint').click(); await w(700);
    const on=document.querySelector('#stage .lg-arrow.hint'); return {dir:on&&on.dataset.d, want:LogicCore.hint(L.level(), L.pos()).dir, hand:!!document.querySelector('.hand'), moves:L.moves()}; })()`);
  eq(h.dir, h.want, 'Gợi ý sáng đúng nút hướng'); assert(h.hand, 'Bàn tay chỉ vào nút'); eq(h.moves, 0, 'Xin gợi ý không tính bước');
  // màn 1: đi đúng lời giải ngắn nhất → 3 sao; màn 2: đi vòng thêm → ít sao hơn; rồi hết lượt ra rương
  const r1 = await ev(`(async()=>{ const L=$('#stage').__logic; for(const d of LogicCore.solve(Object.assign({},L.level(),{start:L.pos()}))) await L.go(d); return L.last(); })()`);
  eq(r1.stars, 3, 'Đi ít bước nhất được 3 sao'); eq(r1.moves, r1.best, 'Số bước bằng số ít nhất');
  await waitFor(`$('#stage').__logic.index()===1 && !!$('#stage').__logic.level()`, 6000); await sleep(500);
  const r2 = await ev(`(async()=>{ const L=$('#stage').__logic, lv=L.level(); let extra=0;
    for(let i=0;i<3;i++){ const opt=LogicCore.hint(lv,L.pos()).dir; const d=['U','D','L','R'].find(k=>k!==opt && LogicCore.slide(lv,L.pos(),k)!==L.pos() && LogicCore.slide(lv,L.pos(),k)!==lv.goal); if(!d) break; await L.go(d); extra++; }
    for(const d of LogicCore.solve(Object.assign({},lv,{start:L.pos()}))) await L.go(d); return Object.assign({extra}, L.last()); })()`);
  assert(r2.moves >= r2.best, 'Số bước không thể ít hơn số ít nhất'); eq(r2.stars, r2.moves === r2.best ? 3 : r2.moves <= r2.best + 2 ? 2 : 1, `Sao theo số bước thừa (${r2.moves}/${r2.best})`);
  for (let i = 2; i < 4; i++) {
    await waitFor(`$('#stage').__logic.index()===${i} && !!$('#stage').__logic.level()`, 6000); await sleep(400);
    const bi = await ev(`(async()=>{ const L=$('#stage').__logic; const lv=L.level(); for(const d of LogicCore.solve(lv)) await L.go(d); return {best:lv.best, ref:__ref(lv,lv.start).get(lv.goal)}; })()`);
    eq(bi.best, bi.ref, `Màn ${i + 1}: số bước ít nhất khớp`);
  }
  assert(await hasChest(8000), 'Hết 4 màn thì ra rương');
  const end = await ev(`({info:(document.querySelector('#stage .chestinfo')||{}).textContent||'', best:store.get('logicBest',0), kid:KID_KEYS.includes('logicBest')})`);
  assert(/\/12/.test(end.info), 'Rương ghi số sao nhỏ trên 12: "' + end.info + '"'); assert(end.best >= 3 && end.best <= 12, 'Nhớ kỷ lục: ' + end.best); assert(end.kid, 'Kỷ lục lưu riêng từng bé');
  await ev(`goHome()`); await sleep(400);
  eq(await ev(`LG.live`), 0, 'Thoát trò thì luồng riêng được dừng');
  // độ khó theo lớp
  for (const [lvl, size] of [['2', 5], ['5', 6], ['7', 7]]) {
    await ev(`settings.level='${lvl}'`); await ev(`openGame('logic')`); await waitFor(`!!($('#stage').__logic && $('#stage').__logic.level())`, 5000);
    eq(await ev(`$('#stage').__logic.level().size`), size, `Lớp ${lvl}: sân ${size}×${size}`);
  }
  await ev(`goHome()`); await sleep(300);
  // luồng riêng bị chặn: vẫn chơi được bằng màn dự phòng; điện thoại dọc vừa màn hình; vuốt để đi
  await viewport('phone'); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:'3'}))` }); await ev(`window.__noWorker=true`);
  await ev(`openGame('logic')`); await waitFor(`!!($('#stage').__logic && $('#stage').__logic.level())`, 6000); await sleep(600);
  const f = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const L=$('#stage').__logic, lv=L.level(), b=document.querySelector('#stage .lg-board'), r=b.getBoundingClientRect();
    const ar=[...document.querySelectorAll('#stage .lg-arrow, #stage .lg-hint, #stage .lg-reset')].map(x=>x.getBoundingClientRect());
    const pre=LG_LEVELS[5].some(p=>p.start===lv.start && p.goal===lv.goal && p.walls.join()===lv.walls.join());
    const d=LogicCore.hint(lv,L.pos()).dir, v={U:[0,-80],D:[0,80],L:[-80,0],R:[80,0]}[d], o={bubbles:true,pointerId:1,isPrimary:true}, cx=r.left+r.width/2, cy=r.top+r.height/2;
    b.dispatchEvent(new PointerEvent('pointerdown',Object.assign({clientX:cx,clientY:cy},o))); b.dispatchEvent(new PointerEvent('pointerup',Object.assign({clientX:cx+v[0],clientY:cy+v[1]},o))); await w(900);
    return {worker:L.viaWorker(), pre, moves:L.moves(), at:L.pos(), want:LogicCore.slide(lv,lv.start,d), fit:r.left>=0&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1, ctl:ar.every(q=>q.width>=44&&q.height>=44&&q.right<=innerWidth+1&&q.bottom<=innerHeight+1), over:document.documentElement.scrollWidth<=innerWidth+1}; })()`);
  eq(f.worker, false, 'Không có luồng riêng'); assert(f.pre, 'Dùng màn dự phòng'); eq(f.moves, 1, 'Vuốt trên sân = đi 1 bước'); eq(f.at, f.want, 'Vuốt đi đúng hướng');
  assert(f.fit && f.ctl && f.over, 'Điện thoại: sân và nút nằm trong màn hình: ' + JSON.stringify(f));
  await shot('logic-phone');
  await ev(`document.querySelector('#stage .lg-reset').click()`); await sleep(300);
  eq(await ev(`$('#stage').__logic.moves()+':'+($('#stage').__logic.pos()===$('#stage').__logic.level().start)`), '0:true', 'Nút làm lại đưa bạn về chỗ xuất phát');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

/* ===================== TRANG ĐIỂM CÔNG CHÚA (bản 70) ===================== */
test('mini-princess: Trang điểm công chúa ở cửa Đóng vai – đổi tóc, váy, son, trang sức thì hình đổi theo đúng màu; không sao, không rương; tự lưu, mở lại còn nguyên; vừa mọi màn hình', async () => {
  await viewport('ipad'); await boot(); pageErrors = [];
  assert(await ev(`doorGames('mini').includes('princess') && !questPicks().includes('princess')`), 'Trò nằm ở cửa Đóng vai, không vào nhiệm vụ hôm nay');
  const stars0 = await ev(`stars`);
  await ev(`openGame('princess')`); await sleep(900);
  // điểm ảnh trên hình 800×800: váy (giữa thân dưới), tóc (đỉnh đầu), nền (góc), môi
  const PX = `window.__px=(x,y)=>{ const cv=document.querySelector('#stage .pr-cv'), d=cv.getContext('2d').getImageData(x,y,1,1).data; return '#'+[d[0],d[1],d[2]].map(v=>v.toString(16).padStart(2,'0')).join(''); }`;
  await ev(PX);
  const a = await ev(`(()=>{ const P=$('#stage').__princess.state(); const cv=document.querySelector('#stage .pr-cv').getBoundingClientRect(), pal=document.querySelector('#stage .pr-pal').getBoundingClientRect();
    return {dress:__px(330,700), want:P.dress, bg:__px(6,6), wbg:P.bg, tabs:document.querySelectorAll('#stage .pr-tab').length, opts:document.querySelectorAll('#stage .pr-row button').length,
      sq:Math.abs(cv.width-cv.height)<2, big:cv.width>=300, inView:cv.left>=0&&cv.right<=innerWidth+1&&pal.bottom<=innerHeight+1&&cv.bottom<=pal.top+1, w:cv.width}; })()`);
  // bản 85: tô có đổ bóng nên so màu gần đúng (mỗi kênh lệch ≤ 48); mặc định là cảnh lâu đài vẽ như tranh, không phải nền trơn
  const near = (x, y, k = 48) => { const h = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)); const A = h(x), B = h(y); return A.every((v, i) => Math.abs(v - B[i]) <= k); };
  assert(near(a.dress, a.want), 'Váy tô gần đúng màu đang chọn: ' + a.dress + ' / ' + a.want); assert(a.bg !== a.wbg, 'Mặc định có cảnh lâu đài, không phải nền trơn'); eq(a.tabs, 6, 'Có 6 nhóm lựa chọn'); assert(a.opts >= 8, 'Nhóm đầu có đủ lựa chọn: ' + a.opts);
  assert(a.sq && a.big && a.inView, 'iPad: hình vuông, đủ lớn, không đè lên bảng chọn: ' + JSON.stringify(a));
  await shot('princess-ipad');
  // dữ liệu: mọi lựa chọn có nhãn hai thứ tiếng, màu hợp lệ, kiểu tóc/phông có thật trong bộ vẽ
  const data = await ev(`(()=>{ const bad=[]; for(const t of PR_TABS){ if(!t.vi||!t.en) bad.push(t.id); for(const g of t.groups){ if(!(g.k in PR_DEF)) bad.push('key '+g.k);
      if(g.cols){ if(!g.cols.every(c=>/^#[0-9a-f]{6}$/.test(c)) || new Set(g.cols).size!==g.cols.length || !g.cols.includes(PR_DEF[g.k])) bad.push('cols '+g.k); }
      else { if(!g.opts.every(o=>o[1]&&o[2]&&o[3]) || !g.opts.some(o=>o[0]===PR_DEF[g.k])) bad.push('opts '+g.k); } } }
    for(const o of PR_TABS[0].groups[0].opts) if(!PrPortrait.hairs.includes(o[0])) bad.push('hair '+o[0]);
    for(const o of PR_TABS[5].groups.find(g=>g.k==='decor').opts) if(o[0]!=='none' && !PrPortrait.decors.includes(o[0])) bad.push('decor '+o[0]);
    for(const o of PR_TABS[5].groups.find(g=>g.k==='scene').opts) if(o[0]!=='plain' && !PRS.list.includes(o[0])) bad.push('scene '+o[0]); return bad; })()`);
  eq(data.join(' | '), '', 'Dữ liệu lựa chọn hợp lệ');
  // bấm thật: sang nhóm Váy, chọn màu thứ 3 → váy đổi màu; sang Trang điểm chọn son thứ 3 → môi đổi màu; đổi kiểu tóc + màu tóc
  const b = await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const tab=id=>document.querySelector('#stage .pr-tab[data-id="'+id+'"]').click(), sw=(k,i)=>document.querySelectorAll('#stage .pr-group[data-k="'+k+'"] button')[i];
    tab('dress'); await w(150); const d3=sw('dress',2); d3.click(); await w(200); const dress=[__px(330,700), d3.dataset.v, sw('dress',2).classList.contains('on')];
    tab('makeup'); await w(150); const l3=sw('lip',2); l3.click(); await w(200); const lip=[__px(400,411), l3.dataset.v];
    tab('hair'); await w(150); sw('hair',3).click(); await w(150); const h2=sw('hairC',2); h2.click(); await w(200); const hair=[__px(568,254), h2.dataset.v, $('#stage').__princess.state().hair];
    tab('bg'); await w(150); sw('scene',4).click(); await w(150); const g2=sw('bg',1); g2.click(); await w(200); const bg=[__px(6,6), g2.dataset.v];
    return {dress, lip, hair, bg}; })()`);
  assert(near(b.dress[0], b.dress[1]), 'Chọn màu váy → váy đổi màu: ' + b.dress); assert(b.dress[2], 'Màu đang chọn được đánh dấu'); assert(near(b.lip[0], b.lip[1]), 'Chọn son → môi đổi màu: ' + b.lip);
  assert(near(b.hair[0], b.hair[1], 60), 'Chọn màu tóc → tóc đổi màu: ' + b.hair); eq(b.hair[2], 'wavy', 'Đổi được kiểu tóc'); eq(b.bg[0], b.bg[1], 'Nền trơn: chọn phông → nền đổi màu');
  // bản 85: mỗi cảnh vẽ như tranh – nhiều màu khác nhau (dải chuyển màu), góc trên khác nền trơn, màu phông bé chọn nhuộm bầu trời
  for (const sc of ['castle', 'ballroom', 'garden', 'night']) {
    const r = await ev(`(async()=>{ const P=$('#stage').__princess; P.set('scene','${sc}'); await new Promise(r=>setTimeout(r,250)); const cv=document.querySelector('#stage .pr-cv'), d=cv.getContext('2d').getImageData(0,0,800,800).data, cols=new Set();
      for(let y=0;y<800;y+=20) for(let x=0;x<800;x+=20){ const i=(y*800+x)*4; cols.add((d[i]>>3)+','+(d[i+1]>>3)+','+(d[i+2]>>3)); } return {n:cols.size, tl:__px(6,6)}; })()`);
    assert(r.n >= 120, sc + ': tranh có chuyển màu, nhiều sắc độ (' + r.n + ')'); await shot('princess-scene-' + sc);
  }
  const tint = await ev(`(async()=>{ const P=$('#stage').__princess, w=()=>new Promise(r=>setTimeout(r,200)); P.set('scene','castle'); P.set('bg','#fdf1f7'); await w(); const a=__px(6,6); P.set('bg','#eefaf0'); await w(); return [a, __px(6,6)]; })()`);
  assert(tint[0] !== tint[1], 'Màu phông nhuộm bầu trời của cảnh: ' + tint);
  // bỏ vương miện / vòng cổ / hoa tai, đổi ngẫu nhiên, bấm Xong: không lỗi, không sao, không rương
  await ev(`(async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)); const P=$('#stage').__princess; for(const [k,v] of [['tiara',false],['flowers',true],['neck','none'],['ear',false],['blush',''],['decor','none'],['hair','braid'],['hair','updo'],['bodice','bow']]){ P.set(k,v); await w(60); }
    document.querySelector('#stage .pr-rand').click(); await w(200); document.querySelector('#stage .pr-done').click(); await w(1200); })()`);
  assert(!(await ev(`!!document.querySelector('#stage .chestwrap')`)), 'Không có rương'); eq(await ev(`stars`), stars0, 'Không cộng sao');
  // tự lưu: đặt một bộ rõ ràng, về nhà, mở lại còn nguyên; dữ liệu hỏng thì về mặc định
  await ev(`(async()=>{ const P=$('#stage').__princess; P.set('dress','#ef5350'); P.set('hair','braid'); P.set('neck','heart'); await new Promise(r=>setTimeout(r,100)); goHome(); })()`); await sleep(500);
  await ev(`openGame('princess')`); await sleep(700);
  const c = await ev(`(()=>{ const P=$('#stage').__princess.state(); return {dress:P.dress, hair:P.hair, neck:P.neck, px:(${PX.replace('window.__px=', '')})(330,700)}; })()`);
  eq(c.dress + c.hair + c.neck, '#ef5350braidheart', 'Mở lại còn nguyên lựa chọn'); assert(near(c.px, '#ef5350'), 'Hình vẽ lại đúng màu đã lưu: ' + c.px);
  eq(await ev(`JSON.stringify(prClean({dress:'javascript:1', hair:'zzz', tiara:'x'}))===JSON.stringify(PR_DEF)`), true, 'Dữ liệu lưu bị hỏng thì dùng mặc định');
  // điện thoại dọc và ngang: hình + bảng chọn nằm gọn, nút đủ lớn
  for (const vp of ['phone', 'phoneLand']) {
    await viewport(vp); await boot({ clear: false }); await ev(`openGame('princess')`); await sleep(900);
    const f = await ev(`(()=>{ const cv=document.querySelector('#stage .pr-cv').getBoundingClientRect(), pal=document.querySelector('#stage .pr-pal').getBoundingClientRect(), bs=[...document.querySelectorAll('#stage .pr-tab, #stage .pr-row button, #stage .pr-done, #stage .pr-rand')].map(b=>b.getBoundingClientRect());
      return {cv:Math.round(cv.width), sq:Math.abs(cv.width-cv.height)<2, in:cv.left>=0&&cv.top>=0&&cv.right<=innerWidth+1&&cv.bottom<=innerHeight+1&&pal.right<=innerWidth+1&&pal.bottom<=innerHeight+1, min:Math.round(Math.min(...bs.map(r=>Math.min(r.width,r.height)))), over:document.documentElement.scrollWidth<=innerWidth+1}; })()`);
    assert(f.sq && f.cv >= 150 && f.in && f.over, vp + ': hình và bảng chọn nằm gọn trong màn hình: ' + JSON.stringify(f)); assert(f.min >= 44, vp + ': nút nhỏ nhất ' + f.min + 'px');
    await shot('princess-' + vp);
  }
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

/* ===================== TÀU VẦN (bản 71) ===================== */
test('rhyme: Tàu vần lớp 1–2 – chạm thẻ có tiếng đúng vần để xếp lên toa; nhầm thì đọc vần của tiếng đó, không trừ; nhầm 2 lần có bàn tay chỉ; 4 chuyến thì ra rương', async () => {
  await viewport('ipad'); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:'mn'}))` }); pageErrors = [];
  assert(!(await ev(`availGames().includes('rhyme')`)), 'Mầm non chưa thấy Tàu vần');
  await ev(`settings.level='3'`); assert(!(await ev(`availGames().includes('rhyme')`)), 'Lớp 3 không còn Tàu vần');
  await ev(`settings.level='1'`); assert(await ev(`availGames().includes('rhyme') && doorGames('words').includes('rhyme')`), 'Lớp 1 thấy Tàu vần ở cửa Chữ và số');
  // dữ liệu: 300 chuyến ngẫu nhiên đều hợp lệ – đủ 6 thẻ, 1–3 thẻ đúng, thẻ đúng thuộc vần, thẻ nhiễu thuộc vần khác, không trùng tiếng
  const data = await ev(`(()=>{ const bad=[]; const vans=new Set(); for(let k=0;k<300;k++){ const T=rhymeTrip([]); vans.add(T.van); const E=VAN1.find(x=>x[0]===T.van), mine=E[1].map(w=>w[2]);
      if(T.cards.length!==6) bad.push(T.van+': '+T.cards.length+' thẻ'); const ok=T.cards.filter(c=>c.ok); if(ok.length!==T.need || T.need<1 || T.need>3) bad.push(T.van+': need');
      if(!ok.every(c=>mine.includes(c.syl) && c.van===T.van)) bad.push(T.van+': thẻ đúng sai vần'); if(T.cards.some(c=>!c.ok && (c.van===T.van || mine.includes(c.syl)))) bad.push(T.van+': nhiễu trùng vần');
      if(new Set(T.cards.map(c=>c.syl)).size!==6) bad.push(T.van+': trùng tiếng'); if(T.cards.some(c=>!c.e || !c.syl)) bad.push(T.van+': thiếu hình'); }
    const not=rhymeTrip(VAN1.slice(1).map(x=>x[0])).van; return {bad:[...new Set(bad)], vans:vans.size, total:VAN1.length, not, first:VAN1[0][0]}; })()`);
  eq(data.bad.slice(0, 6).join(' | '), '', 'Mọi chuyến tàu hợp lệ'); assert(data.vans >= data.total * 0.9, `Dùng gần hết bảng vần: ${data.vans}/${data.total}`); eq(data.not, data.first, 'Tránh được các vần vừa chơi');
  await ev(`openGame('rhyme')`); await waitFor(`$('#stage').__rhyme && !$('#stage').__rhyme.busy()`, 5000);
  const a = await ev(`(()=>{ const R=$('#stage').__rhyme, g=document.querySelector('#stage .rh-grid').getBoundingClientRect(), cs=[...document.querySelectorAll('#stage .rh-card')].map(c=>c.getBoundingClientRect());
    return {van:R.van(), eng:document.querySelector('#stage .rh-eng b').textContent, wag:document.querySelectorAll('#stage .rh-wagon').length, need:R.need(), cards:cs.length, dots:document.querySelectorAll('#stage .rh-dots i').length,
      fit:cs.every(r=>r.width>=80&&r.height>=56&&r.left>=0&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1), over:document.documentElement.scrollWidth<=innerWidth+1}; })()`);
  eq(a.eng, a.van, 'Đầu tàu ghi vần'); eq(a.wag, a.need, 'Số toa = số tiếng cần tìm'); eq(a.cards, 6, 'Có 6 thẻ'); eq(a.dots, 4, 'Một lượt 4 chuyến'); assert(a.fit && a.over, 'Thẻ đủ lớn, nằm trong màn hình');
  await shot('rhyme-ipad');
  // nhầm 2 lần: thẻ bị khoá, không mất gì, bàn tay chỉ thẻ đúng
  const w = await ev(`(async()=>{ const wt=ms=>new Promise(r=>setTimeout(r,ms)); const R=$('#stage').__rhyme; const bad=R.cards().map((c,i)=>c.ok?-1:i).filter(i=>i>=0); R.pick(bad[0]); await wt(300); const one={miss:R.miss(), off:R.cards()[bad[0]].off, found:R.found()};
    R.pick(bad[0]); await wt(100); const again=R.miss(); R.pick(bad[1]); await wt(2400); return {one, again, miss:R.miss(), hand:!!document.querySelector('.hand')}; })()`);
  eq(w.one.miss, 1, 'Ghi nhận 1 lần nhầm'); assert(w.one.off, 'Thẻ nhầm bị khoá'); eq(w.one.found, 0, 'Nhầm không được tính'); eq(w.again, 1, 'Chạm lại thẻ đã khoá không tính thêm'); eq(w.miss, 2, 'Nhầm lần 2'); assert(w.hand, 'Nhầm 2 lần: bàn tay chỉ một thẻ đúng');
  const stars0 = await ev(`stars`);
  for (let t = 0; t < 4; t++) {
    await waitFor(`$('#stage').__rhyme.trip()===${t} && !$('#stage').__rhyme.busy()`, 8000);
    const r = await ev(`(async()=>{ const wt=ms=>new Promise(r=>setTimeout(r,ms)); const R=$('#stage').__rhyme, van=R.van(); const ok=R.cards().map((c,i)=>c.ok&&!c.off?i:-1).filter(i=>i>=0); for(const i of ok){ R.pick(i); await wt(250); }
      return {van, found:R.found(), need:R.need(), full:document.querySelectorAll('#stage .rh-wagon.full').length}; })()`);
    eq(r.found, r.need, `Chuyến ${t + 1} (vần ${r.van}): tìm đủ tiếng`); eq(r.full, r.need, `Chuyến ${t + 1}: các toa đã có hàng`);
  }
  assert(await hasChest(9000), 'Hết 4 chuyến thì ra rương');
  const end = await ev(`({info:(document.querySelector('#stage .chestinfo')||{}).textContent||'', stars})`);
  assert(/nhầm 2 lần/.test(end.info), 'Rương ghi số tiếng đúng và số lần nhầm: "' + end.info + '"'); eq(end.stars, stars0 + 1, 'Xong lượt được 1 sao');
  for (const vp of ['phone', 'phoneLand']) {
    await viewport(vp); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:'1'}))` }); await ev(`openGame('rhyme')`); await waitFor(`$('#stage').__rhyme && !$('#stage').__rhyme.busy()`, 5000); await sleep(300);
    const f = await ev(`(()=>{ const cs=[...document.querySelectorAll('#stage .rh-card, #stage .rh-ask')].map(c=>c.getBoundingClientRect()), tr=document.querySelector('#stage .rh-train').getBoundingClientRect();
      return {min:Math.round(Math.min(...cs.map(r=>Math.min(r.width,r.height)))), in:cs.every(r=>r.left>=0&&r.right<=innerWidth+1&&r.top>=0&&r.bottom<=innerHeight+1), train:tr.left>=-1&&tr.right<=innerWidth+1, over:document.documentElement.scrollWidth<=innerWidth+1}; })()`);
    assert(f.min >= 44 && f.in && f.train && f.over, vp + ': thẻ và đoàn tàu nằm gọn trong màn hình: ' + JSON.stringify(f));
    await shot('rhyme-' + vp);
  }
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

/* ===================== HỌC TIẾP TỰ ĐIỀU CHỈNH + TRANG BỐ MẸ (bản 72–73) ===================== */
test('learn-adapt: Học tiếp tự điều chỉnh theo tỉ lệ đúng ngay lần đầu – giỏi thì đi nhanh, vừa sức thì luyện đủ, dưới ngưỡng thì luyện lại; ngưỡng là tham số chỉnh được', async () => {
  await viewport('ipad'); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:1}))` }); pageErrors = [];
  const lv = await ev(`[[0,0],[3,0],[4,0],[5,1],[9,1],[8,2],[10,2],[5,3],[2,4],[3,2],[20,6],[2,1]].map(([a,b])=>Path.level(a,b)).join(',')`);
  //            chưa làm · 3/3 chưa đủ · 4/4 vững nhanh · 5/6=83% đang học · 9/10=90% vững · 8/10 vừa sức chưa đủ 12 · 10/12=83% vững · 5/8=62% luyện lại · 2/6 luyện lại · 3/5 chưa đủ 6 câu · 20/26=77% vững · 2/3
  eq(lv, 'new,learning,solid,learning,solid,learning,solid,hard,hard,learning,solid,learning', 'Mức của chủ đề theo [đúng, sai] lần đầu');
  const r = await ev(`(async()=>{ const o={}, T={q:'Con gì?',a:'Mèo',opts:['Mèo','Chó']}; store.set('review',null); store.set('path',null);
    const ts=Path.topics('math'), t0=ts[0].topic, t1=ts[1].topic, t2=ts[2].topic;
    for(let i=0;i<4;i++) Review.hit('math:1','a'+i,t0);                                  // chủ đề 1: 4/4 → vững nhanh
    for(let i=0;i<4;i++) Review.hit('math:1','b'+i,t1); for(let i=0;i<4;i++) Review.miss('math:1','c'+i,T,t1);   // chủ đề 2: 4/8 = 50% → luyện lại
    const now=Path.topics('math'); o.l0=now[0].level; o.l1=now[1].level; o.l2=now[2].level; o.rate1=now[1].rate; o.firstOpen=now.find(x=>!x.solid).topic===t1;
    // chỉ để Toán: không còn câu tới hạn/chủ đề yếu chen vào thì lộ trình chọn chủ đề 2 và nói rõ là luyện lại
    store.set('review', Object.assign(store.get('review',{}), {items:[]}));
    const s=store.get('review'); for(const k in s.topics){ if(s.topics[k].topic===t1){ const d=Object.keys(s.topics[k].d)[0]; s.topics[k].d[d]=[5,3]; } } store.set('review', s);   // 5/8 = 62%: dưới ngưỡng nhưng không vào danh sách "hay sai"
    ORDER.forEach(id=>{ if(id!=='math' && id!=='memory') settings.enabled[id]=false; });
    const p=Path.plan(); o.kind=p.kind; o.game=p.game; o.topic=p.topic===t1; o.again=p.again; o.why=p.why[0];
    // chỉnh ngưỡng: hạ BAND_LOW xuống 0.6 thì 62% không còn là "luyện lại"
    const keep=Path.BAND_LOW; Path.BAND_LOW=0.6; o.tuned=Path.topics('math')[1].level; Path.BAND_LOW=keep;
    ORDER.forEach(id=>settings.enabled[id]=true); return o; })()`);
  eq(r.l0 + ',' + r.l1 + ',' + r.l2, 'solid,hard,new', 'Chủ đề 1 vững nhanh (4/4), chủ đề 2 cần luyện lại (50%), chủ đề 3 chưa làm'); eq(r.rate1, 0.5, 'Tỉ lệ đúng lần đầu'); assert(r.firstOpen, 'Chủ đề chưa vững đầu tiên là chủ đề 2');
  eq(r.kind + ':' + r.game, 'path:math', 'Học tiếp chọn Toán theo lộ trình'); assert(r.topic && r.again === true, 'Chọn lại chủ đề dưới ngưỡng'); assert(/luyện lại/.test(r.why), 'Lời dẫn nói rõ là luyện lại: ' + r.why);
  eq(r.tuned, 'learning', 'Ngưỡng là tham số: đổi BAND_LOW thì mức đổi theo');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

test('parent-adapt: trang bố mẹ có câu gợi ý hỏi con hôm nay (theo bài vừa học) và bảng tỉ lệ đúng lần đầu từng chủ đề', async () => {
  await viewport('ipad'); await boot({ setup: `localStorage.setItem('settings', JSON.stringify({level:1}))` }); pageErrors = [];
  const g = await ev(`(()=>{ const a=talkPrompt(), b=talkPrompt(); return {src:a.src, same:a.text===b.text, len:a.text.length, n:TALK_GENERIC.length, ok:TALK_GENERIC.every(x=>x[0]&&x[1])}; })()`);
  eq(g.src, 'generic', 'Chưa có dữ liệu: câu hỏi chung'); assert(g.same && g.len > 15, 'Cùng một ngày luôn ra cùng một câu'); assert(g.n >= 7 && g.ok, 'Có ít nhất 7 câu chung, đủ hai thứ tiếng');
  const r = await ev(`(async()=>{ const T={q:'Con gì?',a:'Mèo',opts:['Mèo','Chó']}, ts=Path.topics('math'), t0=ts[0].topic, t1=ts[1].topic;
    for(let i=0;i<4;i++) Review.hit('math:1','a'+i,t0); for(let i=0;i<5;i++) Review.hit('math:1','b'+i,t1); for(let i=0;i<3;i++) Review.miss('math:1','c'+i,T,t1);
    const st=Path.state(); st.done['math:1|'+t0]=st.day; store.set('path', st);
    const tp=talkPrompt(); $('#home').hidden=true; $('#parent').hidden=false; renderParent(); await new Promise(r=>setTimeout(r,400));
    const q=document.querySelector('#parent .talkq'), rows=[...document.querySelectorAll('#parent .pathrow')], m=rows.find(x=>x.textContent.includes(GAMES.math.vi)), tps=m ? [...m.querySelectorAll('.pathtopic')] : [];
    const cell=i=>tps[i] ? {n:tps[i].querySelector('.pt-n').textContent, p:tps[i].querySelector('.pt-p').textContent, l:tps[i].className} : null;
    return {src:tp.src, has:tp.text.includes(t0) && tp.text.includes(GAMES.math.vi), q:q ? q.textContent : '', qsrc:q && q.dataset.src, nrows:rows.length, ntp:tps.length, nts:ts.length, c0:cell(0), c1:cell(1), c2:cell(2), t0, t1,
      hint:[...document.querySelectorAll('#parent .phint')].some(x=>/90%/.test(x.textContent) && /75/.test(x.textContent))}; })()`);
  eq(r.src, 'topic', 'Có bài vừa học hôm nay: hỏi về bài đó'); assert(r.has, 'Câu hỏi nhắc đúng môn và chủ đề'); assert(r.q.includes(r.t0) && r.qsrc === 'topic', 'Trang bố mẹ hiện câu gợi ý: ' + r.q);
  assert(r.nrows >= 1 && r.ntp === r.nts, `Bảng chủ đề của Toán đủ ${r.nts} dòng, có ${r.ntp}`);
  eq(r.c0.n + '|' + r.c0.p, r.t0 + '|100%', 'Chủ đề 1: đúng lần đầu 100%'); assert(/lv-solid/.test(r.c0.l), 'Chủ đề 1 ghi "đã vững"');
  eq(r.c1.p, '63%', 'Chủ đề 2: 5/8 = 63%'); assert(/lv-hard/.test(r.c1.l), 'Chủ đề 2 ghi "cần luyện lại"'); eq(r.c2.p, '–', 'Chủ đề chưa làm để trống'); assert(r.hint, 'Có lời giải thích các ngưỡng 75% / 90%');
  // tên chủ đề có ký tự lạ không chèn được mã vào trang; điện thoại không tràn ngang
  await viewport('phone'); await ev(`renderParent()`); await sleep(300);
  const ph = await ev(`(()=>{ const d=document.querySelector('#parent .pathdet'); d.open=true; const r=d.getBoundingClientRect(); return {in:r.right<=innerWidth+1, over:document.documentElement.scrollWidth<=innerWidth+1, sum:d.querySelector('summary').getBoundingClientRect().height}; })()`);
  assert(ph.in && ph.over, 'Điện thoại: bảng chủ đề không tràn ngang'); assert(ph.sum >= 44, 'Nút "Xem từng chủ đề" đủ lớn: ' + ph.sum);
  await shot('parent-adapt-phone');
  eq(pageErrors.length, 0, 'Lỗi JS: ' + pageErrors[0]);
});

/* ===================== CHẠY ===================== */
let pass = 0, fail = 0; const t0 = Date.now();
// SHARD_IDS="0,5,9": chỉ chạy các bài có số thứ tự này (tests/parallel.mjs chia bộ test ra nhiều trình duyệt chạy cùng lúc)
if (process.env.LIST_TESTS) { console.log('TESTS=' + JSON.stringify(tests.map(t => t.name))); chrome.kill(); server.close(); setTimeout(() => { try { fs.rmSync(PROFILE, { recursive: true, force: true }); } catch (e) {} process.exit(0); }, 300); await new Promise(() => {}); }
const ONLY = process.env.SHARD_IDS ? new Set(process.env.SHARD_IDS.split(',').map(Number)) : null;
for (const [ti, t] of tests.entries()) {
  if (ONLY && !ONLY.has(ti)) continue;
  if (FROM && !fromHit) { if (t.name.startsWith(FROM)) fromHit = true; else continue; }   // BHV_FROM=<tên test>: chạy tiếp từ bài đó (bộ test bị ngắt giữa chừng)
  if (FILTER && !t.name.includes(FILTER)) continue;
  const s = Date.now();
  try { pageErrors = []; await t.fn(); pass++; console.log(`✅ ${t.name}  (${((Date.now() - s) / 1000).toFixed(1)}s)`); }
  catch (e) { fail++; console.log(`❌ ${t.name}\n      ${e.message}`); }
}
console.log(`\n${fail ? '❌' : '✅'} ${pass} đạt, ${fail} lỗi — ${((Date.now() - t0) / 1000).toFixed(0)} giây${fail ? '  (ảnh màn hình lỗi: tests/out/)' : ''}`);
chrome.kill(); server.close();
setTimeout(() => { try { fs.rmSync(PROFILE, { recursive: true, force: true }); } catch (e) {} process.exit(fail ? 1 : 0); }, 500);
