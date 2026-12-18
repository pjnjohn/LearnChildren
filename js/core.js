'use strict';
/* =========================================================
   CORE: tiện ích, âm thanh, giọng đọc, linh vật, hiệu ứng,
   cài đặt, thống kê, ảnh & giọng thu của bố mẹ, khung đố vui
   ========================================================= */
const $ = s => document.querySelector(s);
function el(tag, cls, html){ const e=document.createElement(tag); if(cls) e.className=cls; if(html!=null) e.innerHTML=html; return e; }
const rnd = n => Math.floor(Math.random()*n);
const randInt = (a,b) => a + rnd(b-a+1);
const pick = a => a[rnd(a.length)];
function shuffle(a){ for(let i=a.length-1;i>0;i--){ const j=rnd(i+1); [a[i],a[j]]=[a[j],a[i]]; } return a; }
const GAMES = {};          // mỗi file trò chơi tự đăng ký vào đây

/* ---------- lưu trữ ---------- */
/* nhiều bé dùng chung máy: các khoá dưới đây lưu riêng cho từng bé (bé đầu tiên 'p0' dùng khoá gốc) */
const KID_KEYS = ['stars','stats','stickerPage','stickerSeen','chest','storiesRead','today','songCat','memPairs','quest','streak','stkOwned','review','mini','homeLayout','lastPlayed','path','logicBest','logicMap','logicMine','reflexHits','corner','jokeSeen','pathMode','talkN','kidRec','askN','canDo','chapDone','metrics','demoSeen','enSeen','enBed','enMoments','enwTopic'];
let KID = (()=>{ try{ return localStorage.getItem('kid') || 'p0'; }catch(e){ return 'p0'; } })();
const store = {
  _k(k){ return (KID!=='p0' && KID_KEYS.includes(k)) ? k+'@'+KID : k; },
  get(k, def){ try{ const v=localStorage.getItem(this._k(k)); return v==null ? def : JSON.parse(v); }catch(e){ return def; } },
  set(k, v){ try{ localStorage.setItem(this._k(k), JSON.stringify(v)); }catch(e){} }
};
const kidList = () => store.get('profiles', null) || [{id:'p0', name:'', av:'🧒'}];
const kidCur = () => kidList().find(p=>p.id===KID) || kidList()[0];
const settings = Object.assign({enabled:{}, limitMin:0, bgm:false, sfx:true, rate:0.85, mascot:true, lang:'vi', theme:'auto', level:'mn', callName:'con'}, store.get('settings', {}));
// bản 125: nhạc nền đã có nhiều giai điệu theo cảnh → bật sẵn một lần (bố mẹ tắt lại bằng nút 🎵 hay trang bố mẹ); bộ test giữ tắt
if(!settings.musicV2 && !window.BHV_TEST){ settings.musicV2=true; settings.bgm=true; store.set('settings', settings); }
/* bản 106: chưa chọn giọng → mặc định giọng AI (đọc mọi câu, tải ngầm ~80 MB một lần lúc ở màn hình chính). Bố mẹ đã chọn giọng khác thì giữ.
   Bài test tự động (window.BHV_TEST) giữ giọng của máy để không tải mô hình. */
if(settings.voicePack===undefined && !window.BHV_TEST) settings.voicePack='ai';
// bản 153: 🎬 Studio đang thử nghiệm → ẩn cho tới khi bố mẹ bật trong danh sách trò
if(settings.enabled.studio===undefined) settings.enabled.studio=false;
// mỗi bé có cấp độ và cách gọi riêng (bé đầu tiên chưa đặt tên thì dùng cài đặt chung như trước)
if(kidCur().level) settings.level = kidCur().level;
settings.callName = kidCur().callName || kidCur().name || (KID==='p0' ? settings.callName : 'con');
function saveSettings(){ store.set('settings', settings);
  const L=kidList(), p=L.find(x=>x.id===KID);
  if(p && (p.level!==settings.level || p.callName!==settings.callName)){ p.level=settings.level; p.callName=settings.callName; store.set('profiles', L); } }
/* ---------- ngôn ngữ: 'vi' hoặc 'en' ---------- */
let LANG = settings.lang==='en' ? 'en' : 'vi';
/* bản 188: promise bị từ chối cũng ghi vào sổ lỗi trên máy (ErrLog ở telemetry.js) để 🔍 Kiểm tra Studio hiện ra */
window.addEventListener('unhandledrejection', e=>{ try{ const r=e.reason; ErrLog.add({msg:(r && r.name ? r.name+': ' : '')+((r && r.message) || r), where:'promise'}); }catch(x){} });
const APP_VERSION = '2026-12-18 · 195';   // hiện ở trang bố mẹ để biết máy đã nhận bản mới chưa
const STUDIO_CACHE_NAME = 'be-hoc-vui-studio-1';   // bộ nhớ riêng của Studio, phải trùng STUDIO_CACHE trong sw.js (test mini-studio-3d kiểm)
const tr = (vi, en) => LANG==='en' ? en : vi;
/* bản 89: bố mẹ tắt được phần thi đua với chính mình (kỷ lục, số bước ít nhất). Vẫn lưu số liệu, chỉ không hiện / không nói */
const recordsOn = () => settings.records!==false;
function applyTheme(){ const t=settings.theme, R=document.documentElement; if(t==='light'||t==='dark') R.dataset.theme=t; else delete R.dataset.theme;
  /* data-mode = chế độ đang hiện thật (tự động theo máy hoặc bố mẹ chọn): CSS các bài kéo-thả dùng [data-mode=dark] */
  R.dataset.mode = t==='dark' || (t!=='light' && matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light'; }
applyTheme();
try{ matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyTheme); }catch(e){}
/* màu nền có chữ trắng: đậm dần (giữ tông) tới khi chữ trắng đủ rõ (tương phản ≥ 3.2 – chữ to, đậm) */
function deepBg(hex){
  let c=String(hex).replace('#',''); if(c.length===3) c=[...c].map(x=>x+x).join(''); if(!/^[0-9a-f]{6}$/i.test(c)) return hex;
  let [r,g,b]=[0,2,4].map(i=>parseInt(c.slice(i,i+2),16));
  const lum=(...v)=>{ const f=x=>{ x/=255; return x<=0.03928?x/12.92:Math.pow((x+0.055)/1.055,2.4); }; return 0.2126*f(v[0])+0.7152*f(v[1])+0.0722*f(v[2]); };
  for(let i=0;i<30 && 1.05/(lum(r,g,b)+0.05)<3.2;i++){ r*=0.94; g*=0.94; b*=0.94; }
  return '#'+[r,g,b].map(v=>Math.round(v).toString(16).padStart(2,'0')).join(''); }
const stats = Object.assign({days:{}, bonus:{}, games:{}, known:{}}, store.get('stats', {}));
let statsTimer=null;
function saveStats(){ clearTimeout(statsTimer); statsTimer=setTimeout(()=>store.set('stats', stats), 300); }
function todayKey(d=new Date()){ return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
let currentGame = null;
/* ghi lại kết quả học: ok=true/false, key = mục đang hỏi */
function track(ok, key, label, emo){
  if(!currentGame) return;
  const g = stats.games[currentGame] || (stats.games[currentGame]={right:0, wrong:0});
  ok ? g.right++ : g.wrong++;
  // kết quả theo ngày + theo trò (cho báo cáo tuần)
  const dk=todayKey(); stats.res=stats.res||{};
  const dr=stats.res[dk]||(stats.res[dk]={}), gr=dr[currentGame]||(dr[currentGame]=[0,0]); gr[ok?0:1]++;
  if(key!=null){
    const k=currentGame+':'+key;
    const r = stats.known[k] || (stats.known[k]={ok:0, bad:0, label:label||String(key), e:emo||''});
    ok ? r.ok++ : r.bad++;
    // ôn tập ngắt quãng: đúng thì hẹn lâu hơn (0,1,2,4,7,14 ngày), sai thì về hộp 0 và hỏi lại sớm
    const DAYS=[0,1,2,4,7,14]; r.t=Date.now();
    if(ok){ if(!r.due || r.due<=Date.now()+3600e3) r.box=Math.min(5,(r.box||0)+1); }
    else r.box=0;
    r.due=Date.now()+DAYS[r.box||0]*86400e3;
  }
  saveStats();
}

/* ---------- session (chặn callback cũ khi đổi màn) ---------- */
let session = 0;
function later(fn, ms){ const s=session; setTimeout(()=>{ if(s===session) fn(); }, ms); }

/* ---------- âm thanh tổng hợp (không cần file) ---------- */
let actx = null, noiseBuffer = null;
/* iPhone/iPad: khi gạt công tắc im lặng, Safari tắt tiếng Web Audio (đàn, trống, hiệu ứng, giọng thu sẵn).
   Chuyển phiên âm thanh sang kiểu "phát nhạc" để vẫn nghe được: iOS 17+ có navigator.audioSession,
   máy cũ hơn thì phát lặp một đoạn âm thanh im lặng bằng thẻ <audio>. */
let silentEl=null;
const SILENT_MP3='data:audio/mpeg;base64,SUQzBAAAAAAAIlRTU0UAAAAOAAADTGF2ZjYzLjEuMTAxAAAAAAAAAAAAAAD/4zjAAAAAAAAAAAAASW5mbwAAAA8AAAAJAAADYABVVVVVVVVVVVVVVWpqampqampqampqgICAgICAgICAgICVlZWVlZWVlZWVlaqqqqqqqqqqqqqqwMDAwMDAwMDAwMDV1dXV1dXV1dXV1erq6urq6urq6urq//////////////8AAAAATGF2YzYzLjEuAAAAAAAAAAAAAAAAJAJgAAAAAAAAA2BQ32evAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/4xjEAAAAA0gAAAAATEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVX/4xjEOwAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVX/4xjEdgAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVX/4xjEsQAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVX/4xjExAAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVX/4xjExAAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/4xjExAAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/4xjExAAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/4xjExAAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=';
function mediaSession(){
  try{ if(navigator.audioSession){ navigator.audioSession.type=(typeof Studio==='object' && Studio.live && Studio.micTrack && Studio.micTrack()) ? 'play-and-record' : 'playback'; return; } }catch(e){}   // bản 188: Studio đang giữ micro thì không đặt lại 'playback' (iOS sẽ cắt micro)
  if(!silentEl && /iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent) && 'ontouchend' in document){
    silentEl=new Audio(SILENT_MP3); silentEl.loop=true; silentEl.setAttribute('playsinline','');
  }
  if(silentEl && silentEl.paused) silentEl.play().catch(()=>{});
}
/* iPad/iPhone: AudioContext hay bị chuyển sang "interrupted" (khi giọng máy đọc, có cuộc gọi, khoá màn hình…)
   và KHÔNG tự chạy lại → im bặt nhạc & tiếng "đúng rồi". Hễ chưa "running" là gọi resume(),
   kẹt quá lâu thì tạo AudioContext mới. */
let ttsPrimed=false, actxStuck=0;
function makeCtx(){
  const AC = window.AudioContext||window.webkitAudioContext; if(!AC) return null;
  try{ if(actx && actx.close) actx.close().catch(()=>{}); }catch(e){}
  actx = new AC(); noiseBuffer=null; actxStuck=0;
  if(typeof clipBuf!=='undefined') clipBuf.clear();
  actx.onstatechange=()=>{ if(actx && actx.state!=='running' && actx.state!=='closed') actx.resume().catch(()=>{}); };
  return actx;
}
function wakeAudio(){
  if(!actx) return;
  if(actx.state==='closed'){ makeCtx(); return; }
  if(actx.state!=='running'){
    actx.resume().catch(()=>{});
    if(++actxStuck>3) makeCtx();          // chạm 4 lần vẫn không chạy → làm mới
    if(actx.state==='suspended') actx.resume().catch(()=>{});
  } else actxStuck=0;
}
function unlockAudio(gesture=true){   // gesture=false: pointerdown (iOS chưa coi là cú chạm cho media) → chưa mồi tiếng
  mediaSession();
  try{ if(!actx) makeCtx(); wakeAudio(); }catch(e){}
  if(!ttsPrimed && 'speechSynthesis' in window){ ttsPrimed=true; const u=new SpeechSynthesisUtterance(' '); u.volume=0; speechSynthesis.speak(u); }
  if(gesture) primeSfx(); if(typeof Music!=='undefined') Music.sync();
}
// chạm vào màn hình là đánh thức âm thanh (cần cử chỉ của người dùng thì iPad mới cho phát)
/* iPhone: đưa app ra nền rồi mở lại (không tắt hẳn) → Safari hay để AudioContext báo "running" nhưng câm, giọng máy thì kẹt hàng đợi.
   Cú chạm đầu tiên sau khi quay lại: bật lại phiên âm thanh, gỡ kẹt và mồi lại giọng máy, tạm dừng rồi chạy lại AudioContext;
   sau đó nếu đồng hồ của nó vẫn đứng im thì tạo AudioContext mới (cú chạm kế tiếp sẽ cho nó chạy). */
let audioAway=false;
function reviveAudio(){
  audioAway=false; actxStuck=0; mediaSession();
  try{ if('speechSynthesis' in window){ speechSynthesis.cancel(); speechSynthesis.resume(); const u=new SpeechSynthesisUtterance(' '); u.volume=0; speechSynthesis.speak(u); } }catch(e){}
  const c=actx; if(!c || c.state!=='running') return;
  const t0=c.currentTime;
  try{ c.suspend().then(()=>c.resume()).catch(()=>{}); }catch(e){}
  setTimeout(()=>{ if(actx===c && (c.state!=='running' || c.currentTime===t0)) makeCtx(); }, 700);
}
['pointerdown','touchend','click'].forEach(ev=>document.addEventListener(ev, ()=>{ const g=ev!=='pointerdown'; if(g && audioAway) reviveAudio(); if(!actx || actx.state!=='running') unlockAudio(g); else { actxStuck=0; if(silentEl && silentEl.paused) silentEl.play().catch(()=>{}); if(g) primeSfx(); Music.sync(); } }, {passive:true, capture:true}));
document.addEventListener('visibilitychange', ()=>{ if(document.visibilityState==='visible') wakeAudio(); else audioAway=true; if(typeof Music!=='undefined') Music.sync(); });
window.addEventListener('pageshow', ()=>wakeAudio());
function getNoise(){
  if(!noiseBuffer && actx){
    noiseBuffer = actx.createBuffer(1, actx.sampleRate, actx.sampleRate);
    const d=noiseBuffer.getChannelData(0); for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1;
  }
  return noiseBuffer;
}
function env(g, t, vol, dur, attack=0.01){
  g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(vol,t+attack); g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
}
function tone(freq, dur=0.15, type='sine', when=0, vol=0.22, force=false){
  if(actx && actx.state!=='running') actx.resume().catch(()=>{});
  if(!actx || (!settings.sfx && !force)) return;
  const t=actx.currentTime+when, o=actx.createOscillator(), g=actx.createGain();
  o.type=type; o.frequency.setValueAtTime(freq,t); env(g,t,vol,dur,0.015);
  o.connect(g); g.connect(actx.destination); o.start(t); o.stop(t+dur+0.05);
}
function slide(f1, f2, dur=0.2, type='sine', when=0, vol=0.2, force=false){
  if(!actx || (!settings.sfx && !force)) return;
  const t=actx.currentTime+when, o=actx.createOscillator(), g=actx.createGain();
  o.type=type; o.frequency.setValueAtTime(f1,t); o.frequency.exponentialRampToValueAtTime(f2,t+dur); env(g,t,vol,dur);
  o.connect(g); g.connect(actx.destination); o.start(t); o.stop(t+dur+0.05);
}
function noise(dur=0.2, ftype='highpass', freq=1000, vol=0.2, when=0, force=false, q=1){
  if(!actx || (!settings.sfx && !force)) return;
  const t=actx.currentTime+when, s=actx.createBufferSource(), f=actx.createBiquadFilter(), g=actx.createGain();
  s.buffer=getNoise(); f.type=ftype; f.frequency.value=freq; f.Q.value=q; env(g,t,vol,dur,0.005);
  s.connect(f); f.connect(g); g.connect(actx.destination); s.start(t); s.stop(t+dur+0.05);
}
/* Tiếng đúng / sai / thắng: tạo sẵn thành file WAV và phát bằng thẻ <audio>.
   Trên iPad/điện thoại, Web Audio hay bị tắt ngang khi giọng đọc bắt đầu cùng lúc → mất tiếng "ting ting".
   Thẻ <audio> không bị như vậy. Không phát được thì quay về cách cũ. */
function wavURL(notes, total){
  const sr=22050, n=Math.ceil(sr*total), d=new Float32Array(n);
  notes.forEach(([f,at,dur,type,vol])=>{ const s0=Math.floor(at*sr), len=Math.floor(dur*sr);
    for(let i=0;i<len && s0+i<n;i++){ const t=i/sr, ph=(f*t)%1;
      const w = type==='tri' ? 1-4*Math.abs(ph-0.5) : Math.sin(2*Math.PI*ph);
      const env=Math.min(1,i/(0.012*sr))*Math.exp(-4.2*t/dur); d[s0+i]+=w*env*vol; } });
  const buf=new ArrayBuffer(44+n*2), v=new DataView(buf), w=(o,str)=>{ for(let i=0;i<str.length;i++) v.setUint8(o+i,str.charCodeAt(i)); };
  w(0,'RIFF'); v.setUint32(4,36+n*2,true); w(8,'WAVE'); w(12,'fmt '); v.setUint32(16,16,true); v.setUint16(20,1,true); v.setUint16(22,1,true);
  v.setUint32(24,sr,true); v.setUint32(28,sr*2,true); v.setUint16(32,2,true); v.setUint16(34,16,true); w(36,'data'); v.setUint32(40,n*2,true);
  for(let i=0;i<n;i++) v.setInt16(44+i*2, Math.max(-1,Math.min(1,d[i]))*32767, true);
  return URL.createObjectURL(new Blob([buf],{type:'audio/wav'}));
}
const SFX_WAV={}; let sfxWavOk=typeof Audio!=='undefined' && typeof Blob!=='undefined';
/* iPhone chỉ cho thẻ <audio> phát "tự động" (lúc tự chuyển câu, sau khi thả thẻ…) nếu thẻ đó đã từng phát trong một cú chạm.
   Nên tạo sẵn 3 thẻ mỗi tiếng và "mồi" chúng (phát tắt tiếng rồi dừng) ngay ở cú chạm đầu tiên. */
const SFX_N=3;
function sfxPool(name){
  if(!SFX_WAV[name]) sfxWav.make(name);
  const S=SFX_WAV[name];
  while(S.pool.length<SFX_N){ const a=new Audio(S.url); a.setAttribute('playsinline',''); a.preload='auto'; S.pool.push(a); }
  return S;
}
function primeSfx(){
  if(!sfxWavOk) return;
  try{ for(const n of ['good','bad','win']) for(const a of sfxPool(n).pool){ if(a.__primed) continue; a.__primed=true; a.__priming=true; a.muted=true;
    // mồi xong mà thẻ đã được dùng để phát thật (__claimed) thì không dừng nó
    const p=a.play(); const done=()=>{ a.__priming=false; if(a.__claimed){ a.__claimed=false; return; } try{ a.pause(); a.currentTime=0; }catch(e){} a.muted=false; };
    if(p && p.then) p.then(done, ()=>{ a.__priming=false; a.__claimed=false; a.__primed=false; a.muted=false; }); else done(); } }catch(e){}
}
const SFX_NOTES={
  good:[[523,0,.22,'tri',.5],[659,.08,.22,'tri',.5],[784,.16,.22,'tri',.5],[1047,.24,.3,'tri',.5]],
  win:[523,659,784,659,784,1047].map((f,i)=>[f,i*.11,.26,'tri',.5]),
  bad:[[392,0,.16,'tri',.4],[294,.12,.24,'tri',.4]]
};
function sfxWav(name){ return sfxPlayWav(name); }
sfxWav.make=name=>{ if(!SFX_WAV[name]) SFX_WAV[name]={url:wavURL(SFX_NOTES[name], name==='win'?0.95:0.6), pool:[]}; };
function sfxPlayWav(name){
  const S=sfxPool(name), free=x=>x.paused||x.ended, a=S.pool.find(x=>!x.__priming && free(x)) || S.pool.find(free) || S.pool[0];
  if(a.__priming) a.__claimed=true;   // đang mồi dở: báo để lúc mồi xong không dừng tiếng này
  try{ a.currentTime=0; }catch(e){}
  a.muted=false; a.volume=0.55; return a.play();
}
function sfxPlay(name, fallback){
  if(!settings.sfx) return;
  if(sfxWavOk){ try{ const p=sfxWav(name); if(p && p.catch) p.catch(()=>fallback()); return; }catch(e){ sfxWavOk=false; } }
  fallback();
}
const sfx = {
  tap(){ tone(660,0.07,'triangle',0,0.15); },
  pop(){ tone(880,0.07,'sine'); tone(1320,0.08,'sine',0.06); },
  good(){ sfxPlay('good', ()=>[523,659,784,1047].forEach((f,i)=>tone(f,0.18,'triangle',i*0.08))); },
  bad(){ sfxPlay('bad', ()=>slide(400,200,0.25,'triangle',0,0.18)); },
  win(){ sfxPlay('win', ()=>[523,659,784,659,784,1047].forEach((f,i)=>tone(f,0.2,'triangle',i*0.11))); },
  boing(){ slide(220,880,0.18,'sine',0,0.2); slide(880,440,0.15,'sine',0.17,0.12); },
  whoosh(){ noise(0.35,'bandpass',900,0.18,0,false,0.8); },
  sparkle(){ for(let i=0;i<5;i++) tone(1400+rnd(1400),0.09,'sine',i*0.05,0.07); },
  flip(){ slide(500,900,0.08,'triangle',0,0.12); },
  drop(){ slide(900,250,0.2,'sine',0,0.2); tone(1200,0.1,'sine',0.18,0.1); },
  giggle(){ [0,0.12,0.24,0.36].forEach((w,i)=>slide(700+i*60,1000+i*80,0.09,'sine',w,0.12)); }
};

/* ---------- nhạc nền nhẹ (ngũ cung, tự sinh) ----------
   Phát bằng một đoạn nhạc ~24 giây dựng sẵn thành WAV, lặp lại bằng thẻ <audio>:
   trên iPhone, Web Audio bị tạm ngắt mỗi khi giọng máy đọc nên nhạc cứ mất. Âm lượng nằm sẵn trong file
   (iPhone không cho chỉnh volume của thẻ <audio>). Không dựng được thì quay về cách cũ (Web Audio). */
const Music = {
  timer:null, step:0, note:0, paused:false, el:null, on:false, level:0.1,
  /* bản 125: nhiều giai điệu theo cảnh (biển, rừng, tuyết, đêm, vui nhộn, phiêu lưu); dựng một lần rồi giữ lại */
  theme:'calm', urls:{},
  THEMES:{
    sea:{root:220, scale:[0,2,4,7,9,12,14,16], step:0.4, mel:'sine', bassEvery:8, arp:true, seed:11},
    forest:{root:293.66, scale:[0,2,4,7,9,12,14], step:0.28, mel:'tri', bassEvery:4, chirp:true, seed:23, short:true},
    snow:{root:392, scale:[0,2,4,7,9,12,14,16], step:0.45, mel:'sine', bassEvery:8, bell:true, seed:5, sparse:true},
    night:{root:196, scale:[0,2,4,6,7,9,11,12], step:0.5, mel:'sine', bassEvery:8, seed:31, sparse:true},
    bouncy:{root:261.63, scale:[0,2,4,5,7,9,11,12], step:0.25, mel:'tri', bassEvery:2, kick:true, seed:17, short:true},
    adventure:{root:220, scale:[0,3,5,7,10,12,15], step:0.3, mel:'tri', bassEvery:2, kick:true, seed:41},
    // bản 153: hai điệu nhảy nhanh cho 🎬 Studio (không dùng làm nhạc nền cảnh)
    party:{root:293.66, scale:[0,2,4,7,9,12,14], step:0.24, mel:'tri', bassEvery:2, kick:true, arp:true, seed:53, short:true},
    disco:{root:246.94, scale:[0,3,5,7,10,12], step:0.22, mel:'tri', bassEvery:2, kick:true, seed:67, short:true}
  },
  make(name, level){
    const P=this.THEMES[name]; if(!P) return this.url();
    const notes=[], N=Math.round(24/P.step/2)*2, lv=level==null ? this.level : level; let note=2, seed=P.seed;
    const r=()=>{ seed=(seed*1103515245+12345)>>>0; return seed/4294967296; }, fr=s=>P.root*Math.pow(2,s/12);
    for(let i=0;i<N;i++){ const t=i*P.step;
      if(i%2===0 || r()<(P.sparse?0.15:0.4)){ const d=[-2,-1,-1,0,1,1,2][Math.floor(r()*7)]; note=Math.max(0,Math.min(P.scale.length-1, i>=N-6 ? note+Math.sign(2-note) : note+d));
        notes.push([fr(P.scale[note]), t, P.short?0.3:0.55, P.mel, lv*(P.mel==='tri'?0.8:1)]);
        if(P.bell && i%4===0) notes.push([fr(P.scale[note]+12), t+0.02, 0.9, 'sine', lv*0.35]); }
      if(i%P.bassEvery===0){ const b=[0,7,5,7][Math.floor(i/P.bassEvery)%4]; notes.push([P.root/2*Math.pow(2,b/12), t, P.bassEvery*P.step*0.9, 'tri', lv*1.1]); }
      if(P.arp && i%4===0) [0,4,7].forEach((s,j)=>notes.push([fr(s+12), t+j*0.12, 0.6, 'sine', lv*0.4]));
      if(P.kick && i%4===0) notes.push([62, t, 0.16, 'sine', lv*2.2]);
      if(P.chirp && r()<0.06) [0,1].forEach(j=>notes.push([fr(24+P.scale[Math.floor(r()*P.scale.length)]), t+j*0.07, 0.08, 'sine', lv*0.5]));
    }
    return wavURL(notes, N*P.step);
  },
  urlFor(name){ if(!this.urls[name]) this.urls[name] = name==='calm' || !this.THEMES[name] ? this.url() : this.make(name); return this.urls[name]; },
  /* bản 158: bài hát ~1 phút (vòng hợp âm, đoạn A–B–A, nhiều nhạc cụ), 3 bài mỗi chủ đề, dựng trong js/music-worker.js.
     Chưa có bài thì phát đoạn lặp cũ (dựng tức thì) rồi đổi sang bài khi Worker xong. Hết bài thì sang bài kế của chủ đề.
     Giữ tối đa SONG_CAP bài trong bộ nhớ (~2,6 MB mỗi bài). Bài test tự động dùng đoạn lặp cũ trừ khi bật BHV_SONGS. */
  SONG_THEMES:['calm','sea','forest','snow','night','bouncy','adventure','cafe','space'], SONG_N:3, SONG_CAP:4,
  songs:{}, songOrder:[], songVar:{}, _mw:null, _mwId:0, _mwWait:{},
  songsOn(){ return typeof Worker!=='undefined' && (!window.BHV_TEST || !!window.BHV_SONGS) && this._mw!==false; },
  songKey(name, v){ return name+':'+v; },
  songAsk(name, v){
    const k=this.songKey(name, v); if(this.songs[k]) return Promise.resolve(this.songs[k]); if(this._mwWait[k]) return this._mwWait[k].p;
    if(!this.songsOn()) return Promise.resolve(null);
    if(!this._mw){ try{ this._mw=new Worker('js/music-worker.js'); this._mw.onmessage=e=>this.songDone(e.data||{}); this._mw.onerror=()=>{ this._mw=false; Object.values(this._mwWait).forEach(w=>w.res(null)); this._mwWait={}; }; }
      catch(e){ this._mw=false; return Promise.resolve(null); } }
    let res; const p=new Promise(r=>res=r), id=++this._mwId; this._mwWait[k]={p, res, id};
    this._mw.postMessage({type:'song', id, theme:name, v, level:this.level});
    return p;
  },
  songDone(m){
    const k=Object.keys(this._mwWait).find(x=>this._mwWait[x].id===m.id); if(!k) return; const w=this._mwWait[k]; delete this._mwWait[k];
    if(!m.buf){ w.res(null); return; }
    const url=URL.createObjectURL(new Blob([m.buf], {type:'audio/wav'})); this.songs[k]=url; this.songOrder.push(k);
    // bộ nhớ có hạn: bỏ bài cũ nhất (không phải bài đang phát)
    while(this.songOrder.length>this.SONG_CAP){ const i=this.songOrder.findIndex(x=>!this.el || this.el.src!==this.songs[x]); if(i<0) break;
      const old=this.songOrder.splice(i,1)[0]; try{ URL.revokeObjectURL(this.songs[old]); }catch(e){} delete this.songs[old]; }
    this.lastMs=m.ms; w.res(url);
  },
  /* phát bài hiện tại của chủ đề (dựng nếu chưa có); bài kế được dựng sẵn khi bài này bắt đầu */
  playSong(name){
    if(!this.songsOn() || !this.SONG_THEMES.includes(name) || !this.on || !settings.bgm) return;   // tắt nhạc thì không dựng bài
    const v=this.songVar[name]||0;
    this.songAsk(name, v).then(url=>{
      if(!url || this.theme!==name || !this.el) return;
      if(this.el.src!==url){ const was=this.on && settings.bgm && !this.paused; try{ this.el.pause(); this.el.src=url; this.el.loop=false; this.el.currentTime=0; }catch(e){} if(was) this.sync(); }
      this.song=name+':'+v;
      setTimeout(()=>{ if(this.theme===name) this.songAsk(name, (v+1)%this.SONG_N); }, 4000);   // dựng sẵn bài kế, sau khi bài này đã phát
    });
  },
  songEnded(){
    if(!this.el) return; const name=this.theme;
    if(!this.SONG_THEMES.includes(name) || !this.songsOn()){ try{ this.el.currentTime=0; }catch(e){} this.sync(); return; }
    this.songVar[name]=((this.songVar[name]||0)+1)%this.SONG_N;
    const k=this.songKey(name, this.songVar[name]);
    if(!this.songs[k]){ try{ this.el.currentTime=0; }catch(e){} this.sync(); }   // bài kế chưa xong: phát lại bài này trong lúc chờ
    this.playSong(name);
  },
  setTheme(name){
    if(!name || name===this.theme) return; this.theme=name;
    if(!this.el) return;   // chưa bật nhạc: khi bật sẽ dùng giai điệu này
    // đã có bài dựng sẵn: đổi ngay; chưa có thì phát đoạn lặp cũ rồi đổi khi Worker xong
    clearTimeout(this._sw); this._sw=setTimeout(()=>{ if(this.theme!==name) return;
    const ready=this.songs[this.songKey(name, this.songVar[name]||0)];
    if(!ready){ try{ const was=!this.el.paused; this.el.pause(); this.el.src=this.urlFor(name); this.el.loop=true; if(was) this.el.currentTime=0; }catch(e){} }
    this.sync(); this.playSong(name); }, 350);
  },
  url(){
    const pent=[0,2,4,7,9,12,14,16], notes=[], STEP=0.33, N=72; let note=3, seed=7;
    const r=()=>{ seed=(seed*1103515245+12345)>>>0; return seed/4294967296; };
    for(let i=0;i<N;i++){
      if(i%2===0 || r()<0.4){ const d=[-2,-1,-1,0,1,1,2][Math.floor(r()*7)]; note=Math.max(0,Math.min(pent.length-1, i>=N-6 ? note+Math.sign(3-note) : note+d));
        notes.push([261.63*Math.pow(2,pent[note]/12), i*STEP, 0.5, 'sine', this.level]); }
      if(i%8===0) notes.push([130.81*Math.pow(2,[0,5,7][Math.floor(r()*3)]/12), i*STEP, 1.4, 'tri', this.level*1.2]);
    }
    return wavURL(notes, N*STEP);
  },
  start(){
    this.on=true;
    if(!this.el && typeof Audio!=='undefined'){
      try{ this.el=new Audio(this.urlFor(this.theme)); this.el.loop=true; this.el.setAttribute('playsinline',''); this.el.addEventListener('ended', ()=>this.songEnded()); }catch(e){ this.el=null; }
    }
    if(this.el){ this.sync(); this.playSong(this.theme); return; }
    this.startSynth();
  },
  /* phát / dừng theo cài đặt: bật nhạc nền, không ở trò tự có nhạc, app đang hiện */
  sync(){
    if(!this.el) return;
    const want=this.on && settings.bgm && !this.paused && !document.hidden;
    if(want && this.el.paused) this.el.play().catch(()=>{});
    else if(!want && !this.el.paused) this.el.pause();
  },
  startSynth(){
    if(this.timer || !actx) return;
    const pent=[0,2,4,7,9,12,14,16];
    this.timer=setInterval(()=>{
      if(document.hidden || this.paused || !settings.bgm) return;
      const i=this.step++;
      if(i%2===0 || Math.random()<0.4){
        this.note=Math.max(0,Math.min(pent.length-1,this.note+pick([-2,-1,-1,0,1,1,2])));
        tone(261.63*Math.pow(2,pent[this.note]/12), 0.5, 'sine', 0, 0.035, true);
      }
      if(i%8===0) tone(130.81*Math.pow(2,pick([0,5,7])/12), 1.4, 'triangle', 0, 0.045, true);
    }, 330);
  },
  stop(){ this.on=false; clearInterval(this.timer); this.timer=null; this.sync(); }
};
// iPhone có thể chặn nhạc khi đổi giai điệu ngoài cú chạm: cú chạm kế tiếp phát lại
document.addEventListener('pointerdown', ()=>{ if(Music.on && Music.el && Music.el.paused) Music.sync(); }, {passive:true});

/* ---------- giọng đọc + giọng thu của bố mẹ ----------
   Chỉ dùng giọng ĐÚNG ngôn ngữ. Máy không có giọng tiếng Việt thì KHÔNG đọc
   (tránh giọng tiếng Anh đọc sai chữ Việt) và báo cho bố mẹ cách cài. */
const Voices = {
  list:[], ready:false,
  load(){
    if(!('speechSynthesis' in window)) { this.ready=true; return; }
    this.list = speechSynthesis.getVoices() || [];
    if(this.list.length) this.ready=true;
    document.dispatchEvent(new Event('voiceschanged'));
  },
  /* iOS: bản rút gọn và bản Nâng cao đều tên "Linh", chỉ khác voiceURI (com.apple.voice.enhanced/premium…) */
  isGood(v){ return !!v && /enhanced|premium|natural|neural|nâng cao|hoaimy|namminh/i.test((v.name||'')+' '+(v.voiceURI||'')); },
  score(v, lang){
    let s=0;
    if(this.isGood(v)) s+=4;
    if(/premium/i.test(v.voiceURI||'')) s+=1;
    if(lang==='vi' && /linh|hoaimy|hoài my|namminh|nam minh|an \(|google tiếng việt/i.test(v.name)) s+=2;
    if(lang==='en' && /^en[-_]US/i.test(v.lang)) s+=2;
    if(lang==='en' && /samantha|aria|jenny|ava|allison|google us english|karen|moira/i.test(v.name)) s+=2;
    if(!v.localService && !navigator.onLine) s-=20;    // giọng online không dùng được khi offline
    if(v.localService) s+=1;
    return s;
  },
  /* bản 159: giọng báo hỏng (synthesis-failed…) thì bỏ qua giọng đó, như máy không có giọng: chỉ hiện chữ, chờ đủ lâu để bé đọc.
     Gặp trên Windows có giọng "Microsoft An" và trên máy cài giọng chưa tải xong. */
  bad:{},
  best(lang){
    const c=this.list.filter(v=>(v.lang||'').toLowerCase().replace('_','-').startsWith(lang) && !this.bad[v.name]);
    if(!c.length) return null;
    const want=(settings.voices||{})[lang], chosen=want && c.find(v=>v.name===want);   // bố mẹ tự chọn giọng
    if(chosen && (chosen.localService || navigator.onLine)) return chosen;
    return c.sort((a,b)=>this.score(b,lang)-this.score(a,lang))[0];
  },
  has(lang=LANG){ return !this.ready || !('speechSynthesis' in window) ? null : !!this.best(lang); }
};
if('speechSynthesis' in window){ Voices.load(); speechSynthesis.onvoiceschanged = ()=>Voices.load(); setTimeout(()=>{ Voices.load(); Voices.ready=true; document.dispatchEvent(new Event('voiceschanged')); }, 2500); }
let speakGen=0, curAudio=null;
let curClip=null;
function stopSpeech(){
  speakGen++;
  if(curClip){ try{ curClip.stop(); }catch(e){} curClip=null; }
  if('speechSynthesis' in window) speechSynthesis.cancel();
  if(curAudio){ try{ curAudio.pause(); }catch(e){} curAudio=null; }
}
/* bản 172: tốc độ đọc riêng khi học chữ (Tiếng Việt, Tiếng Anh, Chữ cái…) – mặc định chậm hơn cả app để bé nghe rõ.
   settings.learnRate: số (0.55 / 0.7 / 0.85) hoặc 'app' = theo tốc độ chung. Giọng thu sẵn (file) giữ nguyên tốc độ gốc. */
const LEARN_READ = ['viet','english','letters','wordday','rhyme','trace'];
function learnRate(){ const v=settings.learnRate; return v==='app' ? settings.rate : (+v>0.3 && +v<=1.2 ? +v : 0.7); }
function speechRate(){ return typeof currentGame!=='undefined' && currentGame && LEARN_READ.includes(currentGame) ? learnRate() : settings.rate; }
function speakRaw(text, lang=LANG, opt={}){
  if(lang==='en' && text && !opt.noAI && typeof AIVoiceEn==='object' && AIVoiceEn.wanted()){ const p=AIVoiceEn.say(text, opt); if(p) return p; }   // bản 180: tiếng Anh đọc bằng giọng AI chạy trong máy (Piper, js/aivoice.js)
  if(!('speechSynthesis' in window) || !text) return Promise.resolve();
  return new Promise(res=>{
    let done=false; const fin=()=>{ if(!done){ done=true; res(); } };
    const v=Voices.best(lang);
    if(!v && Voices.ready){ setTimeout(fin, 500 + text.length*45); return; }   // không có giọng đúng → im lặng, chỉ hiện chữ
    const u=new SpeechSynthesisUtterance(text);
    u.lang = lang==='en' ? 'en-US' : 'vi-VN'; if(v && !opt.noVoice) u.voice=v; u.rate=opt.rate||(lang==='en' && typeof AIVoiceEn==='object' && AIVoiceEn.slow && AIVoiceEn.slow() ? Math.min(speechRate(), 0.7) : speechRate());   /* bản 183: Thế giới tiếng Anh đọc chậm cả khi dùng giọng máy */ u.pitch = settings.pitch ? +settings.pitch : (lang==='vi' ? 1 : 1.1);   // tiếng Việt giữ cao độ gốc để không méo thanh điệu
    u.onend=fin; const t0=Date.now();
    u.onerror=e=>{ const er=e && e.error;
      if(!er || er==='interrupted' || er==='canceled' || !v) return fin();
      Voices.bad[v.name]=true;   // giọng hỏng: lần sau không dùng; lần này chờ như khi không có giọng
      setTimeout(fin, Math.max(0, 500 + text.length*45 - (Date.now()-t0))); };
    u.onboundary=e=>{ if(speakRaw.onword) try{ speakRaw.onword(e, text); }catch(x){} };   // truyện: chữ sáng theo đúng tiếng đang đọc (máy nào báo thì dùng)
    speechSynthesis.speak(u);
    setTimeout(fin, 1500 + text.length*110/(u.rate||1));   // phòng khi trình duyệt không báo đọc xong
  });
}
const vkey = k => LANG+'|'+k;      // giọng thu theo từng ngôn ngữ
function playVoice(key){
  const u=Media.voice(vkey(key)); if(!u) return Promise.resolve();
  return new Promise(res=>{
    let done=false; const fin=()=>{ if(!done){ done=true; res(); } };
    const a=new Audio(u); curAudio=a; a.onended=fin; a.onerror=fin;
    a.play().catch(fin); setTimeout(fin, 10000);
  });
}
/* ---- GIỌNG NAM NamMinh THU SẴN ----
   voice/<giọng>/index.json: {câu đã chuẩn hoá: tên file mp3}. Câu nào có file thì phát file, không có thì đọc bằng giọng máy.
   settings.voicePack: 'hoaimy' (nữ) | 'namminh' (nam) | 'off' hoặc chưa chọn (giọng của máy) */
const normKey = t => t.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}\s]/gu,' ').replace(/\s+/g,' ').trim();
const splitSent = t => (t.match(/[^.!?]+[.!?]*/g)||[]).map(s=>s.trim()).filter(s=>normKey(s));
/* giọng ghép mảnh: chỉ ghép khi câu không có ký hiệu (+ − × = % ☐… bị chuẩn hoá làm mất) và không có 2 số liền nhau.
   Phải khớp fragSafe() trong tools/fragments.mjs */
const fragSafe = s => !/[^\p{L}\p{N}\s.,!?:;…'"()–-]/u.test(s) && !/\p{N}[\s,.\-–]+\p{N}/u.test(s)
  && !/(^|[^\p{L}])(thứ|tháng|mùng|mồng)\s+\p{N}/iu.test(s);   // "thứ 4" = tư, "tháng 1" = giêng: cách đọc số theo ngữ cảnh
const PACKS = {hoaimy:'Nữ — HoaiMy', namminh:'Nam — NamMinh'};
const Pack = {
  name:null, base:'', map:null, avail:{}, tts:false,
  // mặc định giọng của máy (nhẹ, không tải hàng nghìn file); bố mẹ chọn HoaiMy/NamMinh ở trang bố mẹ
  choice(){ const v=settings.voicePack; return PACKS[v] ? v : 'off'; },
  async load(){
    for(const n of Object.keys(PACKS)) if(!(n in this.avail)){
      try{ const r=await fetch(`voice/${n}/index.json`); this.avail[n] = r.ok ? await r.json() : null; }catch(e){ this.avail[n]=null; } }
    let want=this.choice(); if(want!=='off' && !this.avail[want]) want=Object.keys(PACKS).find(n=>this.avail[n])||'off';
    this.name=want==='off'?null:want; this.map=this.name?this.avail[this.name]:null; this.base=this.name?`voice/${this.name}/`:'';
  },
  on(){ return !!this.map; },
  file(s){ return this.map ? this.map[normKey(s)] : null; },
  /* câu không có file nguyên câu: ghép từ các mảnh đã thu (cụm dài nhất trước). Phủ hết câu mới dùng, không thì null */
  split(s){
    if(!this.map || !fragSafe(s)) return null;
    const w=normKey(s).split(' '), out=[]; let i=0;
    while(i<w.length){
      let j=Math.min(w.length, i+12), f=null;
      for(; j>i; j--){ f=this.map[w.slice(i,j).join(' ')]; if(f) break; }
      if(!f) return null;
      out.push(f); i=j;
    }
    return out.length>1 ? out : null;
  },
  files(){ return this.map ? [...new Set(Object.values(this.map))] : []; }
};
/* ---- TỰ TẢI GIỌNG KHI MỞ APP ----
   Mỗi lần mở app: so các file của giọng đang chọn với bộ nhớ máy; thiếu file nào thì tải ngầm file đó, đủ rồi thì không tải gì.
   Câu ngắn (lời khen, số, tên đồ vật) tải trước. Mất mạng / lỗi liên tiếp thì dừng, lần sau tải tiếp. */
const VoiceSync = {
  CACHE:'be-hoc-vui-voice', total:0, have:0, running:null, onchange:null,
  status(){ return {have:this.have, total:this.total, busy:!!this.running}; },
  emit(){ try{ this.onchange && this.onchange(this.status()); }catch(e){} },
  async missing(){
    if(!Pack.map || !('caches' in window)){ this.total=this.have=0; return []; }
    const c=await caches.open(this.CACHE), got=new Set((await c.keys()).map(r=>new URL(r.url).pathname));
    const len={}; for(const [k,f] of Object.entries(Pack.map)) if(!(f in len) || k.length<len[f]) len[f]=k.length;
    const all=Pack.files(), miss=all.filter(f=>!got.has(new URL(Pack.base+f, location.href).pathname));
    this.total=all.length; this.have=all.length-miss.length;
    return miss.sort((a,b)=>(len[a]??999)-(len[b]??999));
  },
  start(){ if(this.running) return this.running;
    // xin máy giữ bộ nhớ lâu dài, để iOS không tự xoá giọng đã tải khi máy cần chỗ
    try{ if(!this.asked && navigator.storage && navigator.storage.persist){ this.asked=true; navigator.storage.persist().catch(()=>{}); } }catch(e){} this.running=this.run().catch(()=>{}).finally(()=>{ this.running=null; this.emit(); }); return this.running; },
  async run(){
    const miss=await this.missing(); this.emit(); if(!miss.length) return;
    const c=await caches.open(this.CACHE), base=Pack.base, name=Pack.name; let fails=0;
    const work=async()=>{ while(miss.length && fails<8 && Pack.name===name && navigator.onLine!==false){
      const u=base+miss.shift();
      try{ const r=await fetch(u, {cache:'no-store'}); if(!r.ok) throw new Error(r.status); await c.put(u, r); this.have++; fails=0; if(this.have%25===0) this.emit(); }
      catch(e){ fails++; } } };
    await Promise.all([work(), work(), work(), work()]);
  }
};
const clipBuf = new Map();
const CLIP_WAIT = 1200;   // file giọng chưa về sau chừng này ms → đọc bằng giọng máy, không để bé chờ trong im lặng
function playClip(url, g=speakGen){   // g: lượt nói; tải xong mà đã sang lượt khác (stopSpeech) thì không phát
  unlockAudio(); if(!actx) return Promise.reject(new Error('no audio'));
  const get = clipBuf.has(url) ? Promise.resolve(clipBuf.get(url))
    : Promise.race([
        fetch(url).then(r=>{ if(!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
          .then(ab=>new Promise((ok,err)=>actx.decodeAudioData(ab,ok,err)))
          .then(b=>{ if(clipBuf.size>120) clipBuf.clear(); clipBuf.set(url,b); return b; }),   // về muộn vẫn giữ lại cho lần sau
        new Promise((_,no)=>setTimeout(()=>no(new Error('slow')), CLIP_WAIT)) ]);
  return get.then(buf=>new Promise(res=>{
    if(g!==speakGen){ res(); return; }   // file về muộn sau khi đã chuyển câu: bỏ, không phát chồng
    const src=actx.createBufferSource(); src.buffer=buf; src.connect(actx.destination);
    let done=false; const fin=()=>{ if(!done){ done=true; if(curClip===src) curClip=null; res(); } };
    src.onended=fin; curClip=src; src.start(); setTimeout(fin, buf.duration*1000+400);
  }));
}
/* giọng máy đọc emoji thành tên dài ("bác sĩ nam", "hoa anh đào"…): bỏ emoji khi đọc, chữ hiện ra vẫn giữ hình */
const noEmo = t => String(t).replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}\u{20E3}\u{1F1E6}-\u{1F1FF}\u{1F3FB}-\u{1F3FF}]/gu,' ').replace(/\s+/g,' ').trim();
const ttsSay = (t, lang) => { const x=noEmo(callBe(t)); return x ? speakRaw(x, lang) : Promise.resolve(); };
/* đọc một đoạn: tiếng Việt thì ưu tiên từng câu NamMinh */
/* MỘT TRÒ MỘT GIỌNG, CHỐT KHI MỞ TRÒ: giọng thu sẵn chỉ có phần lõi (số, chữ cái, lời khen + trọn câu của vài trò).
   Trò có GAMES[id].packVoice (Đếm số, Chữ cái, Tập tô – lõi đã thu đủ câu) đọc giọng thu; mọi trò khác đọc giọng máy
   từ câu đầu tới hết (main.js đặt Pack.tts khi mở trò). Màn hình chính: giọng thu.
   Lưới an toàn: câu nào không phát được bằng giọng thu (gọi bé bằng tên riêng, file tải chậm…) thì từ đó tới hết trò đọc giọng máy,
   không đổi qua đổi lại. */
const packable = s => { const c=callBe(s); return !!(Pack.file(c) || Pack.split(c)); };
async function speakText(t, lang, g){
  if(lang!=='vi' || !Pack.on()) return ttsSay(t, lang);
  if(Pack.tts || !splitSent(t).every(packable)){ Pack.tts=true; return ttsSay(t, lang); }
  for(const s0 of splitSent(t)){
    if(g!==speakGen) return;
    const s=callBe(s0), f=Pack.file(s);   // tra theo cách gọi bé đang dùng ("con" mặc định)
    if(f){ try{ await playClip(Pack.base+f, g); continue; }catch(e){} }
    else { const fr=Pack.split(s);       // không có nguyên câu: ghép mảnh (vd "37" + "cộng" + "21" + "bằng mấy")
      if(fr){ let ok=true; for(const x of fr){ if(g!==speakGen) return; try{ await playClip(Pack.base+x, g); }catch(e){ ok=false; break; } }
        if(ok) continue; } }
    if(g!==speakGen) return;   // đã sang câu khác trong lúc chờ file giọng: không đọc câu cũ bằng giọng máy
    Pack.tts=true; await ttsSay(s0, 'vi');   // file chậm/lỗi: chuyển hẳn sang giọng máy, không quay lại giọng thu ở câu sau
  }
}

/* say("chữ") hoặc say(["Đúng rồi!", {rec:"🐱", text:"con mèo"}, "kêu meo meo"])
   {rec} = dùng giọng bố mẹ đã thu cho mục đó, nếu chưa thu thì đọc text */
/* Giọng Linh trên iPhone đọc "bé" thành "bớ" → khi nói với bé, thay "bé" bằng cách gọi bố mẹ chọn (mặc định "con").
   Giữ nguyên "em bé", "con bé", "nhỏ bé"… */
function callBe(t){
  const n=(settings.callName||'').trim();
  if(LANG!=='vi' || !n || n.toLowerCase()==='bé') return t;
  const isName = n.toLowerCase()!=='con';
  return t.replace(/(^|[^\p{L}])(em |con |nhỏ |cái |thằng )?([Bb])é(?![\p{L}])/gu, (m,pre,keep,B)=> keep ? m
    : pre + (isName || B==='B' ? n[0].toUpperCase()+n.slice(1) : n));
}
async function say(x){
  stopSpeech(); const g=speakGen;
  const raw = (Array.isArray(x) ? x : [x]).filter(Boolean);   // "bé" → tên bé: chỉ ở chữ hiện ra và giọng máy (speakText), để vẫn khớp file giọng thu sẵn
  const parts=[];               // gộp các đoạn liền nhau để đọc liền mạch
  for(const p of raw){
    if(p.lang){ parts.push(p); continue; }      // {lang:'en', text} = đọc bằng giọng của ngôn ngữ khác
    const txt = typeof p==='string' ? p : (Media.voice(vkey(p.rec)) ? null : p.text);
    if(txt!=null){ if(typeof parts[parts.length-1]==='string') parts[parts.length-1]+=' '+txt; else parts.push(txt); }
    else parts.push(p);
  }
  const tidy = t => t.replace(/\s+([?.!,])/g,'$1').replace(/\.\s*\./g,'.');
  for(let i=0;i<parts.length;i++) if(typeof parts[i]==='string') parts[i]=tidy(parts[i]);
  const shown = callBe(tidy(raw.map(p=>typeof p==='string'?p:p.text).join(' ')))
    .replace(/(^|[.!?]\s+)(\p{Ll})/gu, (m,a,b)=>a+b.toUpperCase());
  if(shown) Mascot.talk(shown);
  for(const p of parts){
    if(g!==speakGen) return;
    if(typeof p==='string') await speakText(p, LANG, g); else if(p.lang) await speakText(p.text, p.lang, g); else await playVoice(p.rec);
  }
  if(g===speakGen) Mascot.quiet();
}
function afterSay(x, fn){ const s=session; say(x).then(()=>{ if(s===session) fn(); }); }
const PRAISE = {vi:['Giỏi quá!','Đúng rồi!','Tuyệt vời!','Bé giỏi lắm!','Hoan hô!','Chính xác!','Siêu quá!'],
                en:['Great job!','Well done!','Awesome!','You got it!','Hooray!','Super!','Yes, that\'s right!']};
/* 🎓 bản 143 – KIỂU DÁNG CHO BÉ LỚN (lớp 4–9), theo báo cáo "Mini game thịnh hành có ích cho bé": trẻ 9–15 tuổi coi
   linh vật nói nhiều, pháo hoa sau mỗi câu đúng, lời khen ồn ào là "trẻ con". Bật mặc định (bố mẹ tắt được):
   lời khen ngắn, không pháo hoa, bạn đồng hành ở các trò không tự đọc to mỗi câu (vẫn hiện chữ), gấu ẩn trong trò. */
const Grown = {
  on(){ const lv = settings.level==='mn' ? 0 : (+settings.level||0); return settings.grownStyle!==false && lv>=4; },
  sync(){ document.body.classList.toggle('grown', this.on()); }
};
const PRAISE_GROWN = {vi:['Đúng.','Chính xác.','Đúng rồi.','Hay đấy.','Chuẩn.'], en:['Correct.','Right.','Exactly.','Nice.','Spot on.']};
const praise = () => pick((Grown.on() ? PRAISE_GROWN : PRAISE)[LANG]);

/* ---------- ảnh & giọng thu của bố mẹ (IndexedDB, dùng offline) ---------- */
const Media = {
  db:null, urls:new Map(),
  init(){
    return new Promise(res=>{
      if(!window.indexedDB) return res();
      const rq=indexedDB.open('behocvui-media', 1);
      rq.onupgradeneeded=()=>rq.result.createObjectStore('media', {keyPath:'key'});
      rq.onerror=()=>res();
      rq.onsuccess=()=>{
        this.db=rq.result;
        const all=this.db.transaction('media').objectStore('media').getAll();
        all.onsuccess=()=>{ (all.result||[]).forEach(r=>this._cache(r)); res(); };
        all.onerror=()=>res();
      };
    });
  },
  _cache(r){
    const old=this.urls.get(r.key); if(old){ old.photo&&URL.revokeObjectURL(old.photo); old.voice&&URL.revokeObjectURL(old.voice); }
    this.urls.set(r.key, {photo:r.photo?URL.createObjectURL(r.photo):null, voice:r.voice?URL.createObjectURL(r.voice):null});
  },
  photo(k){ const u=this.urls.get(k); return u&&u.photo; },
  voice(k){ const u=this.urls.get(k); return u&&u.voice; },
  _get(k){ return new Promise(res=>{ const q=this.db.transaction('media').objectStore('media').get(k); q.onsuccess=()=>res(q.result||{key:k}); q.onerror=()=>res({key:k}); }); },
  async set(k, kind, blob){
    if(!this.db) throw new Error('no-db');
    const r=await this._get(k); if(blob) r[kind]=blob; else delete r[kind];
    await new Promise((res,rej)=>{ const tx=this.db.transaction('media','readwrite'); tx.objectStore('media').put(r); tx.oncomplete=res; tx.onerror=()=>rej(tx.error); });
    this._cache(r);
  }
};
/* hiển thị hình của một mục: ảnh bố mẹ chụp nếu có, không thì emoji */
function pic(e){ const p=Media.photo(e); return p ? `<img class="ph" src="${p}" alt="">` : e; }

/* ---------- linh vật bạn Gấu ---------- */
const Mascot = {
  root:null, body:null, bub:null, t:null,
  init(){
    this.root=$('#mascot'); this.body=this.root.querySelector('.mbody'); this.bub=this.root.querySelector('.bubble');
    this.body.onclick=()=>{ this.anim('jump'); sfx.giggle(); say(pick(tr(['Hi hi, nhột quá!','Bé ơi, chơi tiếp nào!','Gấu yêu bé lắm!','Bé giỏi quá!'],['Hee hee, that tickles!','Let\'s play more!','I love you!','You are so smart!']))); };
  },
  show(on){ if(this.root) this.root.hidden = !(on && settings.mascot && !(Grown.on() && typeof currentGame!=='undefined' && currentGame)); },
  talk(text){
    if(!this.bub) return;
    this.bub.textContent=text; this.place(); this.bub.classList.add('on'); this.body.classList.add('talk');
    clearTimeout(this.t); this.t=setTimeout(()=>this.quiet(), 2000+text.length*90);
  },
  /* bản 95: bong bóng lời không được che ô bé cần chạm – đè lên nút/vật trong màn chơi thì chuyển lên giữa thanh trên (chỗ tên trò) */
  place(){
    const b=this.bub; b.classList.remove('top');
    const game=document.getElementById('game'); if(!game || game.hidden) return;
    const hit=()=>{ const r=b.getBoundingClientRect(); if(!r.width) return false;
      return [...document.querySelectorAll('#stage button, #stage .tapdrag, #stage .choice, #game > .bar button')].some(n=>{ const q=n.getBoundingClientRect();
        return q.width && q.height && q.left<r.right-4 && q.right>r.left+4 && q.top<r.bottom-4 && q.bottom>r.top+4 && getComputedStyle(n).visibility!=='hidden'; }); };
    b.classList.remove('nobub');
    if(hit()){ b.classList.add('top'); if(hit()) b.classList.add('nobub'); }   // chỗ nào cũng đè (màn hẹp, câu dài): không hiện chữ, gấu vẫn nói
  },
  quiet(){ if(!this.bub) return; this.bub.classList.remove('on'); this.body.classList.remove('talk'); },
  anim(name){
    if(!this.body) return;
    this.body.classList.remove('jump','sad','dance'); void this.body.offsetWidth;
    this.body.classList.add(name); setTimeout(()=>this.body.classList.remove(name), 1100);
  },
  cheer(){ this.anim(pick(['jump','dance'])); },
  oops(){ this.anim('sad'); },
  point(){ this.anim('jump'); this.talk(tr('Bé chọn đi nào!','Your turn!')); }
};

/* ---------- bàn tay chỉ: làm mẫu một cú chạm hoặc một đường kéo (không chặn cú chạm của bé, tự biến mất) ---------- */
const Hand = {
  node:null, tm:null,
  clear(){ clearTimeout(this.tm); if(this.node){ this.node.remove(); this.node=null; } },
  _at(n){ const r=n.getBoundingClientRect(); return {x:r.left+r.width/2, y:r.top+r.height*0.62}; },
  _make(p){ this.clear(); const h=el('div','hand','👆'); h.style.left=p.x+'px'; h.style.top=p.y+'px'; document.body.appendChild(h); this.node=h; return h; },
  // chạm: bàn tay nhún tại chỗ cho tới khi bé trả lời (hoặc hết ms)
  tap(node, {ms=0}={}){ if(!node || !node.isConnected) return; const h=this._make(this._at(node)); h.classList.add('tapping'); if(ms) this.tm=setTimeout(()=>this.clear(), ms); },
  // kéo: bàn tay đi từ a tới b, lặp lại vài lần rồi biến mất
  drag(a, b, {loops=2, dur=1300}={}){
    if(!a || !b || !a.isConnected || !b.isConnected) return;
    const p=this._at(a), q=this._at(b), h=this._make(p); let i=0;
    const run=()=>{ if(this.node!==h) return;
      h.style.transition='none'; h.style.transform='translate(0,0)'; h.style.opacity='1'; void h.offsetWidth;
      h.style.transition=`transform ${dur}ms ease-in-out`; h.style.transform=`translate(${q.x-p.x}px,${q.y-p.y}px)`;
      this.tm=setTimeout(()=>{ if(++i<loops) run(); else this.clear(); }, dur+450); };
    run();
  }
};

/* ---------- hình động ---------- */
const ANIM = {
  fly:  ['🐦','🦋','🐝','✈️','🚁','🚀','🎈','🕊️'],
  swim: ['🐟','🐬','🐳','🐙','🦀','⛵','🚢'],
  hop:  ['🐸','🐰','🐒','🦘','🐥','⚽'],
  drive:['🚗','🚌','🚲','🛵','🚒','🚑','🚓','🚜','🚂','🚚','🚛'],
  spin: ['⏰','🎡','🍩','🍪','⭐','🌻','🌸']
};
function animOf(e, def='a-jelly'){
  for(const k in ANIM) if(ANIM[k].includes(e)) return 'a-'+k;
  return def;
}
/* tia lấp lánh bung ra tại 1 điểm */
function burst(x, y, n=10, chars=['✨','⭐','💫','🌟']){
  if(Grown.on()) return;   // bé lớn: không pháo hoa
  const box=$('#fx');
  for(let i=0;i<n;i++){
    const s=el('span','spark',pick(chars)), a=Math.random()*Math.PI*2, d=60+Math.random()*90;
    s.style.left=x+'px'; s.style.top=y+'px';
    s.style.setProperty('--dx', Math.cos(a)*d+'px'); s.style.setProperty('--dy', Math.sin(a)*d+'px');
    s.style.fontSize=(16+Math.random()*18)+'px';
    box.appendChild(s); setTimeout(()=>s.remove(), 900);
  }
}
function burstAt(node, n, chars){ const r=node.getBoundingClientRect(); burst(r.left+r.width/2, r.top+r.height/2, n, chars); }
function animateOnce(node, cls){ node.classList.remove(cls); void node.offsetWidth; node.classList.add(cls); setTimeout(()=>node.classList.remove(cls), 900); }

/* ---------- sao thưởng & pháo hoa ---------- */
let stars = +store.get('stars', 0) || 0;
function showStars(){ document.querySelectorAll('.stars').forEach(s=>{ s.textContent=stars; animateOnce(s.parentNode,'pulse1'); }); }
function addStar(){ stars++; store.set('stars', stars); }   // V0a (phương án B): sao chỉ đếm ngầm – không hiện bộ đếm, không cổ vũ theo sao   // bản 112: không thả pháo giấy kín màn hình sau mỗi câu đúng (chỉ ở rương / lúc xong cả bài)
function confetti(){
  const box=$('#fx'), em=['⭐','🎉','🌟','✨','🎈','💖'];
  for(let i=0;i<18;i++){
    const s=el('span','conf',pick(em));
    s.style.left=Math.random()*100+'vw'; s.style.animationDelay=(Math.random()*0.35)+'s'; s.style.fontSize=(26+Math.random()*30)+'px';
    box.appendChild(s); setTimeout(()=>s.remove(), 2300);
  }
}
/* mọi popup (.pop) tự có nút ✕ – trừ màn hết giờ chơi (bé không tự tắt được) và câu đố cuối truyện */
new MutationObserver(ms=>{ for(const m of ms) for(const p of m.addedNodes){
  if(p.nodeType!==1 || !p.classList.contains('pop') || p.classList.contains('timeup') || p.classList.contains('squiz') || p.querySelector('.pclose')) continue;
  const x=el('button','pclose','✕'); x.setAttribute('aria-label','Đóng'); x.onclick=e=>{ e.stopPropagation(); sfx.tap&&sfx.tap(); p.remove(); }; p.appendChild(x); } })
  .observe(document.body, {childList:true});
function popup(html, speak, opt={}){
  const p=el('div','pop'), c=el('div','card',html); p.appendChild(c); document.body.appendChild(p);
  p.onclick=()=>{ p.remove(); };
  if(!opt.calm){ sfx.boing(); burstAt(c, 12); } if(speak) say(speak);
  return p;
}

/* ---------- khung đố vui dùng chung ---------- */
/* chọn câu hỏi thông minh: ưu tiên câu bé hay sai / đến hạn ôn, ít hỏi câu đã thuộc */
/* chống lặp: nhớ các câu & chủ đề vừa hỏi (theo từng trò, giữ khi đổi tab/đổi lớp) */
const QHIST={};
function smartPick(o, lvl, h, retry){
  const last=h.keys[h.keys.length-1];
  if(retry.length && retry[0].wait<=0){ const r=retry.shift(); if(o.key(r.t)!==last) return r.t; }
  // cửa sổ chống lặp co giãn theo số câu khác nhau đã thấy: ít câu (vd. 3) chỉ tránh câu vừa rồi, nhiều câu thì tránh tới 10 câu gần nhất
  const kWin=Math.min(10, Math.max(1, Math.floor(h.seen.size*0.6)));
  const tWin=Math.min(2, Math.max(0, h.seenT.size-1));
  const recentK=new Set(h.keys.slice(-kWin)), recentT=new Set(tWin ? h.topics.slice(-tWin) : []);
  const now=Date.now(), cands=[], soft=[], hard=[];
  for(let i=0;i<40 && cands.length<6;i++){
    const t=o.pickTarget(lvl), k=o.key(t), g=o.group?o.group(t):null;
    h.seen.add(k); if(g!=null) h.seenT.add(g);
    if(k===last) continue;
    if(recentK.has(k) || (h.roundK && h.roundK.has(k))){ hard.push(t); continue; }   // roundK: câu đã hỏi trong lượt này
    if(g!=null && recentT.has(g)){ soft.push(t); continue; }
    const r=stats.known[currentGame+':'+k];
    let w = !r ? 2 : (r.due && r.due<=now ? (r.bad>r.ok?5:3) : (r.box>=3 ? 0.4 : 1));
    cands.push([t,w]); }
  // hết lựa chọn mới: lấy câu đã hỏi lâu nhất trong cửa sổ
  if(!cands.length) return soft.length ? soft[0] : hard.length ? hard.reduce((a,b)=>h.keys.lastIndexOf(o.key(a))<=h.keys.lastIndexOf(o.key(b))?a:b) : o.pickTarget(lvl);
  let s=cands.reduce((a,c)=>a+c[1],0)*Math.random();
  for(const [t,w] of cands){ s-=w; if(s<=0) return t; }
  return cands[0][0];
}
/* số câu một lượt: mầm non 5, lớp 1–2 6, lớp 3 trở lên 8 */
function roundLen(level=settings.level){ return level==='mn' ? 5 : (+level<=2 ? 6 : 8); }
function quiz(area, o){
  let right=0, lvl=0, miss=0, busy=false, done=0, shownAt=0, first=0; const retry=[];   // first: số câu đúng ngay lần đầu trong lượt
  const sess=session;
  const RL=o.roundLen||roundLen();
  const hk=currentGame||'_', g0=QHIST[hk]||(QHIST[hk]={keys:[], topics:[]});
  const h={keys:g0.keys, topics:g0.topics, seen:new Set(), seenT:new Set()};
  const prompt=el('div','prompt'), choices=el('div','choices'), rep=el('button','repeat','🔊');
  /* con đường tiến độ: mỗi câu xong linh vật tiến một bước, cuối đường là rương */
  const trail=el('div','trail'), steps=[];
  for(let i=0;i<RL;i++) steps.push(trail.appendChild(el('span','step')));
  const runner=trail.appendChild(el('span','runner', o.world ? '🦊' : '🐻')); trail.appendChild(el('span','goal', o.world ? '🏡' : '🎁'));   // TA1: mở từ Thế giới tiếng Anh – cáo dẫn đường, không rương
  /* câu bí ẩn: mỗi lượt 1 câu (không phải câu đầu, không phải câu cuối) */
  const pickMys=()=>RL>=3 ? randInt(1, RL-2) : -1;
  let mysAt=pickMys(), qid=0, lastTouch=Date.now();
  // quiz còn sống: chưa đổi màn / đổi tab / đổi lớp (khung area có thể được dùng lại cho quiz khác)
  const alive=()=>sess===session && prompt.isConnected;
  const touched=()=>{ if(!alive()){ area.removeEventListener('pointerdown', touched, true); area.removeEventListener('click', touched, true); return; } lastTouch=Date.now(); };
  area.addEventListener('pointerdown', touched, true); area.addEventListener('click', touched, true);
  const drawTrail=()=>{ steps.forEach((s,i)=>s.classList.toggle('done', i<done)); runner.style.setProperty('--p', done/RL); };
  drawTrail();
  area.append(trail, prompt, choices, rep);
  function endRound(){
    // sao có thông tin: nói rõ bé làm được gì, không chỉ "hết lượt rồi"
    const info = tr(`Xong ${RL} câu – nghỉ tay rồi chơi tiếp nhé!`, `${RL} done – take a breath, then play on!`);   // bản 187: bỏ câu đếm đúng (không áp lực điểm)
    const again=()=>{ done=0; first=0; mysAt=pickMys(); drawTrail(); round(); };
    if(o.world){ o.world(area, again); return; }   // TA1: kết thúc yên tĩnh trong thế giới, không rương
    Reward.showChest(area, {info, again, home: goHome});
  }
  /* kiểu câu trong lượt: 'choice' (4 nút) hoặc các hàm sinh bài o.tasks[i] (js/formats.js) */
  const tasks=o.tasks||[], keyOf=t=>isTask(t)?t.key:o.key(t), fmtOf=t=>isTask(t)?t.fmt:'choice';
  const genFmt=tasks.map(g=>{ try{ return g(0).fmt; }catch(e){ return '?'; } });
  const taskO=tasks.map(g=>({pickTarget:g, key:t=>t.key}));
  let kinds=[], rk=[];   // kinds: các kiểu gần nhất (nối qua các lượt), rk: các kiểu trong lượt này
  const kindF=k=>k==='choice'?'choice':genFmt[k];
  // luật trộn kiểu chỉ áp dụng khi quiz có bài kiểu mới (không có thì mọi câu đều là 'choice' — không được chặn câu hỏi lại)
  const breaks=f=>{ if(!tasks.length) return false; const n=kinds.length; return (n>=2 && kinds[n-1]===f && kinds[n-2]===f) || (done===RL-1 && rk.length && new Set(rk).size===1 && rk[0]===f); };
  /* bản 112: chọn KIỂU trước rồi mới chọn bộ sinh bài – kiểu có nhiều bộ (vd. nhiều bài xếp thứ tự) không được ra dày hơn.
     Trong một lượt: không 2 câu liền cùng kiểu bài mới, mỗi kiểu bài mới tối đa 2 lần, mỗi bộ sinh bài 1 lần; khoảng nửa số câu là câu chọn đáp án. */
  let rg=new Set();
  function pickKind(){
    if(!tasks.length) return 'choice';
    const all=['choice', ...tasks.map((_,i)=>i)], lastF=kinds[kinds.length-1], cnt={};
    rk.forEach(f=>{ cnt[f]=(cnt[f]||0)+1; });
    let ok=all.filter(k=>!breaks(kindF(k)) && (k==='choice' || (!rg.has(k) && kindF(k)!==lastF && (cnt[kindF(k)]||0)<2)));
    if(!ok.length) ok=all.filter(k=>!breaks(kindF(k)));
    if(!ok.length) ok=all;
    const tk=ok.filter(k=>k!=='choice');
    if(!tk.length || (ok.includes('choice') && Math.random()<0.5)) return ok.includes('choice') ? 'choice' : pick(ok);
    const f=pick([...new Set(tk.map(kindF))]); return pick(tk.filter(k=>kindF(k)===f));
  }
  /* sổ ôn (js/review.js): quiz có o.review = mã sổ ôn thì ghi câu sai và chen câu tới hạn vào đầu mỗi lượt */
  const rid=o.review||null, rTaken=new Set();
  const okT=t=>{ try{ return isTask(t) ? validTask(t)===null : !!(o.validTarget && o.validTarget(t)); }catch(e){ return false; } };   // validTask: null = hợp lệ
  function addDue(){
    if(!rid || o.noDue || typeof Review==='undefined') return;   // luyện chủ đề: không chen câu ôn của chủ đề khác
    let n=0;
    for(const it of Review.due(rid)){
      if(n>=2) break;
      if(rTaken.has(it.k) || retry.some(r=>keyOf(r.t)===it.k)) continue;
      if(!okT(it.t)){ Review.drop(rid, it.k); continue; }       // câu hỏng / không còn hợp lệ: bỏ khỏi sổ
      rTaken.add(it.k); if(it.box===0 && it.t && typeof it.t==='object') it.t.__rev1=true; retry.unshift({t:it.t, wait:0}); n++;   // __rev1: lần ôn đầu (bản 83)
    }
  }
  function round(){
    busy=false;
    if(done===0){ rk=[]; rg=new Set(); h.roundK=new Set(); addDue(); }
    retry.forEach(r=>r.wait--);
    let target=null;
    const last=h.keys[h.keys.length-1];
    if(retry.length && retry[0].wait<=0 && keyOf(retry[0].t)!==last && !breaks(fmtOf(retry[0].t))) target=retry.shift().t;
    if(!target){ const k=pickKind(); if(k!=='choice') rg.add(k); target = k==='choice' ? smartPick(o, lvl, h, []) : smartPick(taskO[k], lvl, h, []); }
    const isT=isTask(target), fmt=fmtOf(target);
    kinds.push(fmt); if(kinds.length>2) kinds.shift(); rk.push(fmt);
    h.keys.push(keyOf(target)); if(h.keys.length>12) h.keys.shift(); if(h.roundK) h.roundK.add(keyOf(target));
    if(!isT && o.group){ h.topics.push(o.group(target)); if(h.topics.length>4) h.topics.shift(); }
    miss=0; area.__target=target; Hand.clear();
    const myq=++qid, isMys=done===mysAt; shownAt=Date.now();
    const isDemo = !isT && done<3 && Demo.want();   // câu chọn đầu tiên trong 3 câu đầu (câu đầu có thể là dạng bài kéo/xếp)   // bản 94: lần đầu mở trò (bé chưa đọc thạo) – gấu làm mẫu câu đầu
    const askText=()=>isT ? target.ask : o.askText(target);
    area.__ask=askText();
    const label=()=>isT ? (target.label||target.topic||fmt) : (o.label?o.label(target):null);
    prompt.innerHTML='';
    if(isT){ if(target.topic) prompt.appendChild(el('div','mtopic',target.topic)); if(target.show) prompt.appendChild(el('div','mq',target.show)); }
    else o.renderPrompt(prompt, target);
    prompt.classList.remove('mystery','reveal');
    if(isMys){ void prompt.offsetWidth; prompt.classList.add('mystery','reveal'); prompt.appendChild(el('span','mysbadge','⭐')); }
    choices.innerHTML=''; choices.className='choices'+(isT?' fbox f-'+fmt:''); delete choices.__auto;
    area.classList.toggle('fscroll', isT);   // bài kiểu mới cao hơn câu chọn: màn thấp thì cuộn được, không khuất nút
    /* đúng: dùng chung cho câu chọn và bài kiểu mới */
    function onRight(b){
      busy=true; Hand.clear(); right++; if(!miss){ lvl++; first++; } if(b) b.classList.remove('hintok'); if(b) b.classList.add('right'); sfx.good(); addStar(); burstAt(b||choices, 14);
      track(true, keyOf(target), label(), !isT && o.emo?o.emo(target):'');
      if(rid && !miss && !isDemo) Review.hit(rid, String(keyOf(target)), target.topic);   // câu làm mẫu không tính là đúng lần đầu
      if(!isT && o.onRight) o.onRight(prompt, target, b);
      if(isMys && !miss){ later(()=>{ addStar(); burstAt(prompt, 18); sfx.sparkle && sfx.sparkle(); if(typeof Surprise!=='undefined') Surprise.pop(prompt); }, 450); }
      done++; drawTrail();
      // sang câu tiếp: tự động sau lời khen, hoặc bé chạm vào màn hình để qua nhanh
      const tRight=Date.now(); let gone=false;
      const go=()=>{ if(gone || myq!==qid) return; gone=true; area.removeEventListener('click', skip, true); if(alive()) (done>=RL ? endRound : round)(); };
      const skip=e=>{
        if(!alive()){ area.removeEventListener('click', skip, true); return; }
        if(Date.now()-tRight<400) return;
        e.stopPropagation(); e.preventDefault();   // cú chạm này chỉ để qua câu, không được lọt vào nút của câu cũ
        stopSpeech(); go(); };
      area.addEventListener('click', skip, true);
      afterSay(isT ? [praise(), ...(target.rightSay?[].concat(target.rightSay):[])] : o.rightText(target), ()=>later(go, 600));
    }
    /* sai: dùng chung */
    function onWrong(b, text){
      if(b){ b.classList.add('wrong'); setTimeout(()=>b.classList.remove('wrong'), 600); }
      // bản 181: tiếng Anh cho bé nhỏ (o.gentle): không âm báo sai, không mặt buồn – bạn đồng hành tự nhận nhầm, cho nghe lại câu hỏi rồi thử lại
      const soft=o.gentle ? o.gentle() : (levelNum()<=3 ? true : 'teen');   // true | 'teen' | false – MN0: mặc định mọi màn đố đều dịu (không âm báo sai, không mặt buồn)
      if(soft==='teen'){ sfx.tap(); const why=(target && target.why) || (o.hintText ? o.hintText(target) : ''); text=why ? tr('Chưa khớp – xem gợi ý nhé.','Not quite – check the hint.')+' 💡 '+why : tr('Chưa khớp – đọc lại câu hỏi rồi thử lần nữa nhé.','Not quite – read the question again and have another go.');   // V0a: không có gợi ý thì không hứa gợi ý
        let wh=prompt.querySelector('.whyhint'); if(!wh){ wh=el('div','whyhint'); prompt.appendChild(wh); } wh.textContent=text; }   // bản 187: lớp 6–12 – không âm báo sai, không gọi "bé", có gợi ý ngữ pháp
      else if(soft){ sfx.tap(); const hint=o.hintText ? o.hintText(target) : '';   // V0a: môn nào có gợi ý cách nghĩ theo loại câu thì hiện ra
        if(hint){ let wh=prompt.querySelector('.whyhint'); if(!wh){ wh=el('div','whyhint'); prompt.appendChild(wh); } wh.textContent='💡 '+hint; }
        text=[hint || tr('Ồ, mình cũng hay nhầm hai cái này! Mình nghe lại nhé.','Oh, I mix those up too! Let\'s listen again.')].concat(askText() || []);
        const said=b && levelNum()===0 ? b.textContent.replace(/\s+/g,' ').trim() : '';   // MN0: bé chưa biết đọc – đọc to chữ trên thẻ vừa chạm
        if(said && /[A-Za-zÀ-ỹ0-9]/.test(said) && said.length<40) text=[said].concat(text); }
      else { sfx.bad(); Mascot.oops(); }
      // sai 2 lần một câu → dễ lại một bậc, và hỏi lại câu này sau 2 lượt
      if(++miss===2) lvl=Math.max(0, lvl-2);
      if(miss===1 && !retry.some(r=>keyOf(r.t)===keyOf(target))) retry.push({t:target, wait:2});
      if(miss===1 && rid) Review.miss(rid, String(keyOf(target)), target, target.topic);
      if(!isT || miss===1) track(false, keyOf(target), label(), !isT && o.emo?o.emo(target):'');   // bài kiểu mới: thả sai nhiều lần vẫn chỉ ghi 1 lần sai
      /* thang gợi ý 3 nấc (không phạt): 1) nói bé vừa chọn gì, ô đó mờ đi · 2) nhắc lại câu hỏi · 3) ô đúng sáng lên, bàn tay chỉ, chờ bé tự chạm */
      if(isT){
        /* bản 96: dạng bài mới cũng đủ 3 nấc – nấc 3: bàn tay chỉ bước đúng tiếp theo (kéo cái gì vào đâu / chạm cái nào), bé tự làm */
        const h=miss>=3 && choices.__hint ? choices.__hint() : null;
        if(h && h.a){
          later(()=>{ if(myq!==qid || busy || !h.a.isConnected) return;
            h.a.classList.add('fhint'); setTimeout(()=>h.a.classList.remove('fhint'), 3500);
            if(h.b && !h.tap) Hand.drag(h.a, h.b, {loops:2}); else Hand.tap(h.a); }, 400);
          say([].concat(text, h.b && !h.tap ? tr('Bé xem bàn tay rồi kéo theo nhé!','Watch the hand, then drag!') : tr('Bé chạm vào chỗ bàn tay chỉ nhé!','Tap where the hand points!')));
          return;
        }
        say(miss===2 ? [].concat(text, askText()) : text); return;
      }
      if(b){ b.disabled=true; b.classList.add('out'); }
      const open=[...choices.children].filter(x=>!x.disabled), okB=open.find(x=>x.__ok);
      if(okB && (miss>=3 || open.length<=1)){
        okB.classList.add('hintok'); later(()=>{ if(myq===qid && !busy) Hand.tap(okB); }, 500);
        say([].concat(text, tr('Bé chạm vào ô đang sáng nhé!','Tap the glowing one!')));
      } else say(miss===2 ? [].concat(text, askText()) : text);
    }
    const ready=()=>!busy && myq===qid && alive() && Date.now()-shownAt>=350;
    if(isT){
      const api={
        solve(){ if(ready()) onRight(null); },
        miss(){ if(ready()) onWrong(null, target.wrongSay || tr('Mình thử lại nhé!','Let\'s try again!')); },
        // chữ trên thẻ: đọc nguyên văn bằng giọng của bài (không đổi "Bé" thành cách gọi bé)
        say:x=>say(typeof x==='string' ? {lang:target.lang||LANG, text:x} : x)
      };
      FORMATS[fmt](choices, target, api);
    } else o.options(target, lvl).forEach((it,i)=>{
      const b=el('button', o.choiceClass||'choice', o.renderChoice(it, target)); b.__ok=o.same(it,target); b.__it=it;
      { const n=plain(b.textContent).length; if(/\bwide\b/.test(b.className) && n>18) b.classList.add(n>30?'xlong':'long'); }   // đáp án dài: chữ nhỏ lại cho vừa 2 dòng
      b.style.animationDelay=(i*0.09)+'s';
      later(()=>sfx.pop(), 120+i*90);
      b.onclick=()=>{
        if(!ready()) return;   // chạm vội (chạm đúp từ màn trước) lúc câu vừa hiện: bỏ qua
        if(o.same(it,target)) onRight(b); else onWrong(b, o.wrongText(it, target));
      };
      choices.appendChild(b);
    });
    /* bản 83: câu bé từng sai, lần ôn đầu có sẵn một bậc gợi ý (một ô sai mờ đi) để bé nhớ ra được ngay – ôn chỉ có ích khi nhớ ra thành công */
    { if(rid && target && target.__rev1){ delete target.__rev1; prompt.appendChild(Object.assign(el('span','revbadge','🔁'), {title:tr('Ôn lại','Review')}));
        if(!isT) later(()=>{ if(myq!==qid || busy) return; const wr=[...choices.children].filter(x=>!x.disabled && !x.__ok); if(wr.length>=2){ const x=wr[rnd(wr.length)]; x.disabled=true; x.classList.add('out','revout'); } }, 700); } }
    rep.onclick=()=>{ animateOnce(rep,'pulse1'); say(askText()); };
    // gợi ý khi bé lưỡng lự: đọc xong câu hỏi mà 8 giây không chạm → linh vật nhắc, khung đáp án nháy (không chỉ đáp án)
    let hints=0;
    later(()=>{ Promise.resolve(say(askText())).catch(()=>{}).then(()=>{ if(myq===qid && alive()){ lastTouch=Date.now(); if(isDemo) Demo.show(choices, ()=>myq===qid && !busy); later(checkIdle, 8000); } }); }, 450);
    const checkIdle=()=>{
      if(myq!==qid || busy) return;
      const idle=Date.now()-lastTouch; if(idle<8000) return later(checkIdle, 8000-idle);
      hints++; Mascot.point(choices); choices.classList.add('hintpulse'); say(askText());
      { const cs=[...choices.children].filter(x=>!x.disabled); if(cs.length>1) Hand.drag(cs[0], cs[cs.length-1], {loops:1}); }   // bàn tay lướt qua các ô: "bé chọn một ô", không chỉ đáp án
      later(()=>choices.classList.remove('hintpulse'), 3000);
      if(hints<2){ lastTouch=Date.now(); later(checkIdle, 8000); }
    };
  }
  round();
}
function tabbed(stage, tabs){
  const bar=el('div','tabs'), area=el('div','area');
  stage.append(bar, area);
  const btns = tabs.map(([label, fn])=>{
    const b=el('button','tab',label);
    b.onclick=()=>{
      session++; stopSpeech(); sfx.tap();
      btns.forEach(x=>x.classList.toggle('on', x===b));
      if(area._cleanup){ area._cleanup(); area._cleanup=null; }
      area.innerHTML=''; area.className='area';
      area._cleanup = fn(area) || null;
    };
    bar.appendChild(b); return b;
  });
  btns[0].click();
  return ()=>{ if(area._cleanup){ area._cleanup(); area._cleanup=null; } };
}
function pickOptions(pool, target, n, ok){
  const others = shuffle(pool.filter(x=>x!==target && (!ok || ok(x)))).slice(0, n-1);
  return shuffle([target, ...others]);
}
/* nút "Tiếp" to giữa màn hình */
function nextButton(stage, label, fn){
  const o=el('div','overlay-center'), b=el('button','nextbtn',label);
  b.onclick=()=>{ sfx.whoosh(); o.remove(); fn(); };
  o.appendChild(b); stage.appendChild(o); return o;
}
/* kéo-thả bằng ngón tay, dùng chung cho ghép hình & phân loại
   bản 93: CHẠM RỒI CHẠM thay cho kéo (tay bé 3–4 tuổi kéo chưa vững): chạm nhẹ một vật → vật được chọn (nhún, viền vàng);
   chạm tiếp vào chỗ muốn đặt → vật "được thả" ở đó qua đúng onStart/onMove/onDrop của trò (không trò nào phải sửa).
   Bỏ qua vật đã có việc riêng khi chạm (node.onclick) hoặc đánh dấu data-notap. */
/* bản 94: LÀM MẪU LẦN ĐẦU – trẻ chưa biết đọc phải hiểu cách chơi mà không cần chữ (tiêu chí thử nguyên mẫu của Lingokids 2026).
   Lần đầu bé mở một trò có câu chọn (Mầm non – lớp 2), đọc xong câu đầu thì bàn tay chạm mẫu vào ô đúng, gấu nói "làm như thế này".
   Mỗi trò một lần cho mỗi bé ('demoSeen'); câu làm mẫu không tính vào thống kê đúng lần đầu. */
const Demo = {
  want(){ const L=settings.level; if(!(L==='mn' || +L<=2) || typeof currentGame==='undefined' || !currentGame) return false;
    const s=store.get('demoSeen', []); return !(Array.isArray(s) && s.includes(currentGame)); },
  show(choices, still){
    const s=store.get('demoSeen', []), L=Array.isArray(s) ? s : []; if(!L.includes(currentGame)){ L.push(currentGame); store.set('demoSeen', L.slice(-80)); }
    const ok=[...choices.children].find(x=>x.__ok && !x.disabled); if(!ok || !still()) return;
    ok.classList.add('hintok', 'demo'); Hand.tap(ok, {ms:3200});
    say(tr('Gấu làm mẫu nhé: bé chạm vào đây, như thế này!','Watch the bear: tap here, like this!'));
    setTimeout(()=>{ ok.classList.remove('demo'); if(still()) ok.classList.remove('hintok'); }, 3200);
  }
};
/* bản 95: màn lớn (iPad Pro, máy tính, TV) phóng to khung bài kiểu mới theo màn hình – các dạng bài này đo bằng px cố định.
   iPad thường (1024×768) và điện thoại giữ nguyên (hệ số 1). */
const FitZoom = { set(){ let z=Math.min(1.8, Math.min(innerWidth/1000, innerHeight/700)); if(innerWidth<1150 || innerHeight<800 || z<1.1) z=1; document.documentElement.style.setProperty('--fz', z.toFixed(3)); } };
FitZoom.set(); window.addEventListener('resize', ()=>FitZoom.set());
const TapDrag = {
  sel:null,
  clear(){ if(this.sel){ this.sel.n.classList.remove('tapsel'); this.sel=null; } },
  pick(n, api){ this.clear(); this.sel={n, api}; n.classList.add('tapsel'); },
  /* thả vật đang chọn tại điểm (x, y) */
  drop(x, y){
    const s=this.sel; this.clear(); if(!s || !s.n.isConnected || s.n.locked) return false;
    const r=s.n.getBoundingClientRect(), cx=r.left+r.width/2, cy=r.top+r.height/2, ev=(X,Y)=>({clientX:X, clientY:Y, pointerId:-1, tap:true, preventDefault(){}});
    s.api.onStart && s.api.onStart(ev(cx,cy)); s.api.onMove && s.api.onMove(x-cx, y-cy, ev(x,y)); s.api.onDrop(x, y, ev(x,y));
    return true;
  }
};
document.addEventListener('pointerup', e=>{
  const s=TapDrag.sel; if(!s) return;
  if(!s.n.isConnected){ TapDrag.clear(); return; }
  const t=e.target; if(t && t.closest && t.closest('.tapdrag')) return;   // chạm vào một vật kéo được khác: vật đó tự xử lý
  if(t && t.closest && t.closest('#game > .bar, .tabs, .pclose')) { TapDrag.clear(); return; }   // thanh trên, tab, nút đóng: chỉ bỏ chọn
  TapDrag.drop(e.clientX, e.clientY);
}, true);
function draggable(node, {onStart, onMove, onDrop}){
  const api={onStart, onMove, onDrop};
  node.classList.add('tapdrag');
  node.addEventListener('pointerdown', e=>{
    if(node.locked) return;
    e.preventDefault();
    try{ node.setPointerCapture(e.pointerId); }catch(_){}
    const sx=e.clientX, sy=e.clientY, t0=Date.now(); let far=0;
    onStart && onStart(e);
    const move=ev=>{ far=Math.max(far, Math.hypot(ev.clientX-sx, ev.clientY-sy)); onMove(ev.clientX-sx, ev.clientY-sy, ev); };
    const up=ev=>{
      node.removeEventListener('pointermove',move); node.removeEventListener('pointerup',up); node.removeEventListener('pointercancel',up);
      onDrop(ev.clientX, ev.clientY, ev);
      const tap = ev.type==='pointerup' && far<10 && Date.now()-t0<700 && !node.onclick && !node.dataset.notap && !node.locked && node.isConnected;
      if(tap){ if(TapDrag.sel && TapDrag.sel.n===node) TapDrag.clear(); else TapDrag.pick(node, api); }
      else if(TapDrag.sel && TapDrag.sel.n===node) TapDrag.clear();
    };
    node.addEventListener('pointermove',move); node.addEventListener('pointerup',up); node.addEventListener('pointercancel',up);
  });
}
