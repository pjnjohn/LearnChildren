#!/usr/bin/env node
/* =========================================================
   GOM CÂU TIẾNG VIỆT APP ĐỌC (để thống kê / dựng khung câu cho phần lõi)
   Từ bản 50 giọng thu sẵn chỉ gồm PHẦN LÕI: xem tools/core_voice.mjs. Không chạy make_voice.py với sentences.json nữa.
   Chạy:  node tools/collect_sentences.mjs
   Kết quả: tools/sentences.json (gộp với lần trước, không mất câu cũ)
   Sau đó: python tools/make_voice.py tools/sentences.json hoaimy   (rồi namminh)
           (mảnh ghép câu có số được gộp sẵn vào sentences.json — KHÔNG chạy make_voice với fragments.json: nó xoá mp3 không có trong danh sách)
   Cách làm: mở app trong Chrome không giao diện, bấm qua mọi trò / cấp độ,
   ghi lại mọi câu app định đọc; cộng thêm các câu viết sẵn trong code (tr('…'), say('…')).
   Cần Node 22+ và Chrome (hoặc đặt biến CHROME=...).
   ========================================================= */
import { spawn } from 'node:child_process';
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildFragments } from './fragments.mjs';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUTFILE = path.join(ROOT, 'tools', 'sentences.json');
const sleep = ms => new Promise(r => setTimeout(r, ms));

/* câu viết sẵn trong code: tr('…', …) và say('…') */
const literals = new Set();
const pat = /\b(?:tr|say)\(\s*(['"`])((?:\\.|(?!\1).)*?)\1/gs;
for (const f of fs.readdirSync(path.join(ROOT, 'js')).filter(f => f.endsWith('.js'))) {
  for (const m of fs.readFileSync(path.join(ROOT, 'js', f), 'utf8').matchAll(pat)) {
    const t = m[2]; if (t.includes('${') || t.includes('<') || !/[a-zA-ZÀ-ỹ]/.test(t)) continue;
    literals.add(t.replace(/\\'/g, "'").replace(/\\"/g, '"').replace(/\\n/g, ' '));
  }
}

/* máy chủ tĩnh + Chrome */
const MIME = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.css':'text/css', '.json':'application/json', '.png':'image/png', '.mp3':'audio/mpeg' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const CHROME = [process.env.CHROME, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].filter(Boolean).find(p => fs.existsSync(p));
if (!CHROME) { console.error('Không tìm thấy Chrome (đặt CHROME=...)'); process.exit(2); }
const port = 9900 + Math.floor(Math.random() * 90), PROFILE = fs.mkdtempSync(path.join(os.tmpdir(), 'bhv-collect-'));
const chrome = spawn(CHROME, ['--headless=new', '--no-first-run', `--remote-debugging-port=${port}`, `--user-data-dir=${PROFILE}`, 'about:blank'], { stdio: 'ignore' });
let tabs; for (let i = 0; i < 60 && !tabs; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); } catch (e) { await sleep(300); } }
const ws = new WebSocket(tabs.find(t => t.type === 'page').webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
let id = 0; const pend = {}; const errs = [];
ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && pend[d.id]) { pend[d.id](d); delete pend[d.id]; } if (d.method === 'Runtime.exceptionThrown') errs.push(d.params.exceptionDetails.exception?.description); };
const send = (method, params = {}) => new Promise(r => { const i = ++id; pend[i] = r; ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async e => { const r = await send('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true }); if (r.result.exceptionDetails) throw new Error(r.result.exceptionDetails.exception?.description); return r.result.result.value; };
await send('Runtime.enable'); await send('Emulation.setDeviceMetricsOverride', { width: 1180, height: 820, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url: `http://127.0.0.1:${server.address().port}/index.html?c=` + Date.now() }); await sleep(2500);
await ev(`(()=>{ document.getElementById('play').click(); LANG='vi'; settings.lang='vi'; settings.callName='bé'; settings.voicePack=false; settings.enabled={};
  window.__S=new Set(); window.__add=t=>{ for(const s of splitSent(String(t))) __S.add(s); };
  speakRaw=(t,lang='vi')=>{ if(lang==='vi') __add(t); return Promise.resolve(); };
  speakText=(t,lang)=>{ if(lang==='vi') __add(t); return Promise.resolve(); };
  playVoice=()=>Promise.resolve();
  window.__Q=[]; const oq=quiz; quiz=function(a,o){ __Q.push(o); return oq(a,o); };
})()`);
const clickAll = async sel => ev(`(async()=>{ const bs=[...document.querySelectorAll('${sel}')]; for(const b of bs){ try{ b.click(); }catch(e){} await new Promise(r=>setTimeout(r,5)); document.querySelectorAll('.pop').forEach(p=>p.remove()); } return bs.length; })()`);
const games=await ev(`ORDER.filter(g=>GAMES[g])`);
for(const g of games){
  const levels = ['math','viet','english','science'].includes(g) ? ['mn',1,2,3,4,5,6,7,8,9,10,11,12] : ['mn'];
  for(const lv of levels){
    await ev(`goHome(); settings.level=${JSON.stringify(lv)}; openGame('${g}')`); await sleep(700);
    const nt=await ev(`document.querySelectorAll('#stage .tab:not(span)').length`);
    for(let t=0;t<Math.max(1,nt);t++){
      if(nt) { await ev(`document.querySelectorAll('#stage .tab:not(span)')[${t}].click()`); await sleep(600); }
      await clickAll('#stage .cell'); await clickAll('#stage .key'); await clickAll('#stage .pad'); await clickAll('#stage .area button.animal, #stage .akey');
    }
  }
}
// trace: đi qua mọi chữ/số
await ev(`goHome(); openGame('trace')`); await sleep(500);
for(const t of [0,1]){ await ev(`document.querySelectorAll('#stage .tab')[${t}].click()`); await sleep(400);
  for(let k=0;k<30;k++){ await ev(`[...document.querySelectorAll('.tool')].find(b=>b.textContent==='▶️').click(); [...document.querySelectorAll('.tool')].find(b=>b.textContent==='🔊').click()`); await sleep(30); } }
// paint: mọi tranh, công cụ, màu
await ev(`goHome(); openGame('color')`); await sleep(500);
await ev(`if(typeof STORY_QUIZ!=='undefined') Object.values(STORY_QUIZ).forEach(qs=>qs.forEach((q,i)=>{ __add(q.vi); __add('Bé trả lời câu hỏi nhé! '+q.vi); })); __add('Chưa đúng rồi, bé thử lại nhé!');`);
await ev(`STORIES.forEach(st=>{ __add(st.vi); st.pages.forEach(pg=>__add(pg.vi)); });
  DOTS.forEach(d=>__add('A! Là '+d.vi+'!')); for(let n=1;n<=15;n++){ __add(numW(n)); __add('Tìm số '+numW(n)+' trước nhé!'); }
  for(let n=1;n<=8;n++){ __add('Chỗ này là số '+num(n)+' cơ!'); for(let m=1;m<=8;m++) if(m!==n) __add('Xong màu số '+num(n)+'! Giờ tô số '+num(m)+' nhé.'); }
  PICS.filter(p=>!p.blank).forEach(p=>{ __add('Bé tô màu theo số nhé! Tranh '+p.vi+'.'); __add('Hoàn thành '+p.vi+'! Bé giỏi quá!'); });
  [10,20,30].forEach(m=>__add('Nhạc sẽ tắt sau '+m+' phút')); __add('Tắt hẹn giờ');
  PIC_GROUPS.forEach(g=>__add(g.vi)); SONG_GROUPS.forEach(g=>__add(g.vi)); HOME_GROUPS.forEach(g=>__add(g.vi));
  ['Tranh của bé','Bé được một sticker mới!','Sổ sticker của bé','Ai đang chơi nào?','Hết truyện rồi! Bé giỏi quá!','Bé nối các điểm theo số từ một nhé!','Hôm nay bé chơi ba trò này nhé!','Hôm nay bé chơi đủ rồi, giỏi quá!','Chào bé!'].forEach(__add);
  JSON.parse(localStorage.getItem('profiles')||'[]').forEach(k=>__add('Chào '+(k.name||'bé')+'!'));`);
await ev(`PICS.forEach(p=>__add(p.blank?'Trang trắng! Bé vẽ gì cũng được nhé!':'Bé tô màu '+p.vi+' nhé!')); PIC_CATS.forEach(k=>__add(k.vi)); SONG_CATS.forEach(k=>__add(k.vi));`);
await clickAll('.cpanel .tool:not([data-x])'); await clickAll('.cpanel .sw');
// quiz: liệt kê thật nhiều đề
const nq=await ev(`__Q.length`); console.log('quizzes', nq);
await ev(`(async()=>{ for(const o of __Q){ for(let i=0;i<500;i++){ let t; try{ t=o.pickTarget(i%8); const opts=o.options(t,i%8);
  await say(o.askText(t)); await say(o.rightText(t)); for(const x of opts) if(!o.same(x,t)) await say(o.wrongText(x,t)); }catch(e){} } } })()`);
// bài kiểu mới (js/formats.js): lời yêu cầu, lời khen, tên thẻ, tên giỏ, lời khi tìm thấy
await ev(`(async()=>{ const sp=x=>{ if(!x) return; const s=typeof x==='string' ? fplain(x) : x; if(typeof s==='string' && !s) return; return say(s); };
  for(const o of __Q) for(const g of (o.tasks||[])) for(let i=0;i<120;i++){ let t; try{ t=g(i%8); }catch(e){ continue; }
    await say(t.ask); if(t.rightSay) await say([praise(), ...[].concat(t.rightSay)]);
    if(t.lang) continue;   // bài tiếng Anh: thẻ đọc giọng tiếng Anh
    for(const v of Object.values(t.names||{})) await sp(v);
    for(const x of (t.scene||[])) await sp(x.say);
    for(const g2 of (t.groups||[])) await sp(g2.name);
    for(const x of (t.items||[])) await sp(typeof x==='object' ? (x.say||x.e) : x);
    for(const x of (t.tiles||[])) await sp(x);
    for(const p of (t.pairs||[])) for(const v of p) await sp(v);
  }
  await say('Chưa đúng rồi, bé thử lại nhé!'); })()`);
// liệt kê thêm
await ev(`(async()=>{
  PRAISE.vi.forEach(__add); for(let n=0;n<=10;n++){ __add(num(n)); __add('Số '+num(n)+'.'); }
  for(let l=1;l<=12;l++) __add('Lớp '+l); SONGS.forEach(s=>{ __add('Bài '+s.vi); PRAISE.vi.forEach(p=>__add(p+' Bé đàn xong bài '+s.vi+' rồi!')); });
  LETTERS_VI.forEach(L=>{ await0; });
})().catch(()=>{})`.replace('LETTERS_VI.forEach(L=>{ await0; });',''));
await ev(`(async()=>{
  for(const c of CATS) for(const a of c.items){ await say([rec(a)]); await say(talk(a,c)); await say([rec(a), 'đâu nhỉ?']); await say(['Đây là', rec(a), '. Bé thử lại nhé!']);
    for(const c2 of CATS){ if(c2===c) await say([rec(a), 'thuộc nhóm '+catName(c2)+'!']); else await say([rec(a), 'không phải '+catName(c2)+'. Bé thử lại nhé!']); } }
  ANIMALS.forEach(a=>{ if(a[2]) __add(a[2]); });
  for(const L of LETTERS_VI){ await say(letterTalk(L)); }
})()`);
for(const l of literals){ if(!/\s$/.test(l)) await ev(`__add(${JSON.stringify(l)})`); }
const res=await ev(`(()=>{ const base=[...__S]; settings.callName='con'; const all=new Set(base); base.forEach(s=>all.add(callBe(s))); return [...all].filter(s=>/\\p{L}/u.test(s)); })()`);
const old = fs.existsSync(OUTFILE) ? JSON.parse(fs.readFileSync(OUTFILE, 'utf8')) : [];
// giọng ghép mảnh: câu có số ghép từ khung câu + số (xem tools/fragments.mjs); mảnh gộp vào danh sách câu để make_voice tạo luôn
const fr = buildFragments([...old, ...res]);
const all = [...new Set([...old, ...res, ...fr.fragments])];
fs.writeFileSync(OUTFILE, JSON.stringify(all, null, 1));
console.log(`Lần này gom được ${res.length} câu; tổng ${all.length} câu (mới ${all.length - old.length}) → tools/sentences.json`);
fs.writeFileSync(path.join(ROOT, 'tools', 'fragments.json'), JSON.stringify(fr.fragments, null, 1));
console.log(`Mảnh giọng: ${fr.fragments.length} mảnh → tools/fragments.json. Thu nguyên câu ${fr.stats.filesWithout} file, thu theo mảnh ${fr.stats.filesWith} file.`);
if (errs.length) console.log('Lỗi JS khi gom:', errs.length, errs.slice(0, 3));
ws.close(); chrome.kill(); server.close();
setTimeout(() => { try { fs.rmSync(PROFILE, { recursive: true, force: true }); } catch (e) {} process.exit(0); }, 500);
