/* 🎬 Studio: xử lý hình AI của chủ dự án thành hình dùng trong app.
   Chạy:  node tools/studio-assets.mjs
   Mặc định đọc promo/studio-raw/*.png, ghi img/studio/<id>.webp, cập nhật dòng `const STUDIO_ART = [...]` trong js/studio-items.js.
   Tuỳ chọn: --in <thư mục> --out <thư mục> --items <file js>
   Cách làm (trong Chrome headless, không cần thư viện):
   - xoá nền (trắng, đen hay màu khác – lấy màu ở mép ảnh): loang từ mép ảnh qua các điểm gần màu nền;
   - chỉ giữ vật lớn nhất, bỏ đốm nhỏ tách rời (dấu ✦ của Gemini ở góc) (chấm trắng nằm trong vật không nối ra mép thì giữ), viền mềm 1 px;
   - ảnh đã có nền trong suốt thì giữ nguyên độ trong;
   - cắt sát vật, thu về cạnh dài tối đa 512 px (buddy-*: 768 px, frame-*: đúng 540×960, không cắt), ghi webp chất lượng 0.85. */
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? path.resolve(process.argv[i + 1]) : d; };
const IN = arg('--in', path.join(ROOT, 'promo/studio-raw')), OUT = arg('--out', path.join(ROOT, 'img/studio')), ITEMS = arg('--items', path.join(ROOT, 'js/studio-items.js'));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const CHROME = [process.env.CHROME, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium']
  .filter(Boolean).find(p => fs.existsSync(p));

const files = fs.existsSync(IN) ? fs.readdirSync(IN).filter(f => /^[a-z0-9-]+\.png$/i.test(f) && !/-(body|head|arm)\.png$/i.test(f)) : [];
if (!files.length) { console.log('Không có ảnh .png nào trong ' + IN); process.exit(0); }
if (!CHROME) { console.error('Không tìm thấy Chrome/Edge'); process.exit(1); }
fs.mkdirSync(OUT, { recursive: true });

const PORT = 9900 + Math.floor(Math.random() * 90), PROFILE = fs.mkdtempSync(path.join(os.tmpdir(), 'sd-assets-chrome-'));
const chrome = spawn(CHROME, ['--headless=new', '--no-first-run', `--remote-debugging-port=${PORT}`, `--user-data-dir=${PROFILE}`, 'about:blank'], { stdio: 'ignore' });
let tabs; for (let i = 0; i < 60 && !tabs; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json(); } catch (e) { await sleep(250); } }
const ws = new WebSocket(tabs.find(t => t.type === 'page').webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
let id = 0; const pend = {};
ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && pend[d.id]) { pend[d.id](d); delete pend[d.id]; } };
const send = (method, params = {}) => new Promise(r => { const i = ++id; pend[i] = r; ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async expr => { const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
  if (r.result?.exceptionDetails) throw new Error(r.result.exceptionDetails.exception?.description || r.result.exceptionDetails.text); return r.result.result.value; };

const PROCESS = `async (b64, kind) => {
  const im = new Image(); im.src = 'data:image/png;base64,' + b64; await im.decode();
  const W = im.naturalWidth, H = im.naturalHeight, c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d'); x.drawImage(im, 0, 0); const d = x.getImageData(0, 0, W, H), p = d.data;
  // màu nền = trung vị các điểm ở mép ảnh (nền trắng, đen hay màu khác đều được)
  const edge = []; for (let i = 0; i < W; i += 4) { edge.push(i * 4, ((H - 1) * W + i) * 4); } for (let j = 0; j < H; j += 4) { edge.push(j * W * 4, (j * W + W - 1) * 4); }
  const med = k => { const a = edge.map(i => p[i + k]).sort((x, y) => x - y); return a[a.length >> 1]; }, BG = [med(0), med(1), med(2)];
  const near = i => p[i+3] > 0 && Math.abs(p[i] - BG[0]) + Math.abs(p[i+1] - BG[1]) + Math.abs(p[i+2] - BG[2]) <= 60;
  const bg = new Uint8Array(W * H), q = new Int32Array(W * H); let h = 0, t = 0;
  const push = k => { if (!bg[k] && near(k * 4)) { bg[k] = 1; q[t++] = k; } };
  for (let i = 0; i < W; i++) { push(i); push((H - 1) * W + i); }
  for (let j = 0; j < H; j++) { push(j * W); push(j * W + W - 1); }
  while (h < t) { const k = q[h++], i = k % W, j = (k / W) | 0;
    if (i > 0) push(k - 1); if (i < W - 1) push(k + 1); if (j > 0) push(k - W); if (j < H - 1) push(k + W); }
  for (let k = 0; k < W * H; k++) if (bg[k]) p[k * 4 + 3] = 0;
  for (let j = 1; j < H - 1; j++) for (let i = 1; i < W - 1; i++) { const k = j * W + i; if (bg[k]) continue;
    if (bg[k - 1] || bg[k + 1] || bg[k - W] || bg[k + W]) p[k * 4 + 3] = Math.min(p[k * 4 + 3], 150); }
  // chỉ giữ vật lớn nhất (bỏ đốm nhỏ tách rời như dấu ✦ của Gemini ở góc) – trừ khung phủ màn hình
  if (kind !== 'frame') {
    const lab = new Int32Array(W * H); let best = 0, bestN = 0, L = 0;
    for (let k0 = 0; k0 < W * H; k0++) { if (bg[k0] || lab[k0] || p[k0 * 4 + 3] <= 12) continue;
      L++; let n = 0; h = 0; t = 0; q[t++] = k0; lab[k0] = L;
      while (h < t) { const k = q[h++], i = k % W, j = (k / W) | 0; n++;
        for (const nb of [i > 0 ? k - 1 : -1, i < W - 1 ? k + 1 : -1, j > 0 ? k - W : -1, j < H - 1 ? k + W : -1])
          if (nb >= 0 && !lab[nb] && !bg[nb] && p[nb * 4 + 3] > 12) { lab[nb] = L; q[t++] = nb; } }
      if (n > bestN) { bestN = n; best = L; } }
    for (let k = 0; k < W * H; k++) if (lab[k] && lab[k] !== best) p[k * 4 + 3] = 0;
  }
  x.putImageData(d, 0, 0);
  let x0 = W, y0 = H, x1 = -1, y1 = -1;
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) if (p[(j * W + i) * 4 + 3] > 12) { if (i < x0) x0 = i; if (i > x1) x1 = i; if (j < y0) y0 = j; if (j > y1) y1 = j; }
  if (x1 < 0) return null;
  let sx = x0, sy = y0, sw = x1 - x0 + 1, sh = y1 - y0 + 1, ow, oh;
  if (kind === 'frame') { sx = 0; sy = 0; sw = W; sh = H; ow = 540; oh = 960; }
  else { const m = kind === 'buddy' ? 768 : 512, s = Math.min(1, m / Math.max(sw, sh)); ow = Math.round(sw * s); oh = Math.round(sh * s); }
  const o = document.createElement('canvas'); o.width = ow; o.height = oh; const ox = o.getContext('2d'); ox.imageSmoothingQuality = 'high';
  ox.drawImage(c, sx, sy, sw, sh, 0, 0, ow, oh);
  return { url: o.toDataURL('image/webp', 0.85), w: ow, h: oh };
}`;

let total = 0; const done = [];
for (const f of files) {
  const name = f.replace(/\.png$/i, '').toLowerCase(), kind = name.startsWith('frame-') ? 'frame' : name.startsWith('buddy-') ? 'buddy' : 'item';
  const b64 = fs.readFileSync(path.join(IN, f)).toString('base64');
  const r = await ev(`(${PROCESS})(${JSON.stringify(b64)}, ${JSON.stringify(kind)})`);
  if (!r) { console.log('⚠️  ' + f + ': ảnh trống sau khi xoá nền, bỏ qua'); continue; }
  const buf = Buffer.from(r.url.split(',')[1], 'base64'); fs.writeFileSync(path.join(OUT, name + '.webp'), buf);
  total += buf.length; done.push(name); console.log(`✓ ${name}.webp ${r.w}×${r.h} ${(buf.length / 1024).toFixed(0)} KB`);
}
ws.close(); chrome.kill(); try { fs.rmSync(PROFILE, { recursive: true, force: true }); } catch (e) {}

// danh sách món đã có hình thật = mọi .webp trong thư mục ra
const have = fs.readdirSync(OUT).filter(f => f.endsWith('.webp')).map(f => f.replace(/\.webp$/, '')).sort();
if (fs.existsSync(ITEMS)) {
  const src = fs.readFileSync(ITEMS, 'utf8'), next = src.replace(/const STUDIO_ART = \[[^\]]*\];/, `const STUDIO_ART = [${have.map(x => `'${x}'`).join(', ')}];`);
  if (next !== src) fs.writeFileSync(ITEMS, next);
}
console.log(`Xong ${done.length} ảnh, tổng ${(total / 1024 / 1024).toFixed(2)} MB. STUDIO_ART có ${have.length} món.`);
process.exit(0);
