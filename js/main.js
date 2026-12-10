'use strict';
/* =========================================================
   MÀN HÌNH CHÍNH & ĐIỀU HƯỚNG
   ========================================================= */
const ORDER = ['math','viet','english','science','count','letters','animals','shapes','compare','memory','puzzle','sort','color','trace','music','stories','bedtime','numpaint','dots','life','clock'];
const levelNum = () => settings.level==='mn' ? 0 : (+settings.level||0);
const levelShort = () => settings.level==='mn' ? tr('🎓 Mầm non','🎓 Preschool') : tr('🎓 Lớp ','🎓 Grade ')+settings.level;
let cleanup=null;
function stopAll(){
  session++; if(cleanup){ cleanup(); cleanup=null; }
  stopSpeech(); Mascot.quiet();
  document.querySelectorAll('.pop:not(#start):not(.timeup)').forEach(p=>p.remove());
}
function renderHome(){
  $('#homeTitle').textContent = tr('🌈 Bé Học Vui','🌈 Happy Learning');
  $('#langBtn').textContent = LANG==='en' ? 'EN' : 'VI';
  $('#bgmBtn').textContent = settings.bgm ? '🎵' : '🔇';
  const box=$('#tiles'); box.innerHTML='';
  $('#levelBtn').textContent = levelShort();
  renderKidBtn();
  const lv=levelNum();
  const avail=ORDER.filter(id=>GAMES[id] && settings.enabled[id]!==false && lv>=(GAMES[id].minLevel||0) && lv<=(GAMES[id].maxLevel??99));
  const groupOf=id=>(HOME_GROUPS.find(g=>g.ids.includes(id))||HOME_GROUPS[HOME_GROUPS.length-1]).id;
  let n=0;
  const tile=(id,cls='tile')=>{
    const g=GAMES[id], done=cls.includes('today') && todayDone().includes(id);
    const t=el('button',cls+(done?' done':''),`<span class="ic">${g.ic}</span><span class="tn">${tr(g.vi,g.en)}</span>${done?'<span class="tick">✅</span>':''}`);
    t.style.background=g.bg; t.style.animationDelay=(n++*0.04)+'s';
    t.onclick=()=>{ sfx.boing(); openGame(id); };
    return t;
  };
  // ⭐ hôm nay chơi gì: mỗi ngày gợi ý 3 trò (mỗi khu 1 trò), đổi theo ngày
  const picks=todayPicks(avail, groupOf);
  if(picks.length){
    const sec=el('section','hsec today-sec'), h=el('h2','htitle',`⭐ ${tr('Hôm nay chơi gì?','Today\'s picks')}`), row=el('div','trow');
    const dn=picks.filter(id=>todayDone().includes(id)).length;
    h.appendChild(el('span','hcount',`${dn}/${picks.length}`));
    h.onclick=()=>say(dn>=picks.length ? tr('Hôm nay bé chơi đủ rồi, giỏi quá!','You did all of today\'s games, well done!') : tr('Hôm nay bé chơi ba trò này nhé!','Let\'s play these three games today!'));
    picks.forEach(id=>row.appendChild(tile(id,'tile today')));
    sec.append(h,row); box.appendChild(sec);
  }
  HOME_GROUPS.forEach(gr=>{
    const ids=avail.filter(id=>groupOf(id)===gr.id); if(!ids.length) return;
    const sec=el('section','hsec'), h=el('h2','htitle',`${gr.ic} ${tr(gr.vi,gr.en)}`), grid=el('div','tgrid');
    sec.style.setProperty('--hc', gr.c); h.onclick=()=>say(tr(gr.vi,gr.en));
    ids.forEach(id=>grid.appendChild(tile(id)));
    sec.append(h,grid); box.appendChild(sec);
  });
  renderVoiceNotice();
  showStars();
}
const HOME_GROUPS = [
  {id:'learn',  ic:'📚', vi:'Học',      en:'Learn',  c:'#42a5f5', ids:['math','viet','english','science','life','clock','count','letters','animals','trace']},
  {id:'create', ic:'🎨', vi:'Sáng tạo', en:'Create', c:'#ab47bc', ids:['color','numpaint','music','stories','bedtime']},
  {id:'play',   ic:'🧩', vi:'Trò chơi', en:'Games',  c:'#66bb6a', ids:[]}
];
const dayKey = () => { const d=new Date(); return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate(); };
function todayDone(){ const t=store.get('today',{}); return t.day===dayKey() ? t.done : []; }
function markToday(id){ const t=store.get('today',{}); const done=t.day===dayKey()?t.done:[]; if(!done.includes(id)){ done.push(id); store.set('today',{day:dayKey(),done}); } }
function todayPicks(avail, groupOf){
  let h=0; for(const ch of dayKey()+(settings.level||'')) h=(h*31+ch.charCodeAt(0))>>>0;
  const rnd=()=>{ h=(h*1103515245+12345)>>>0; return h/4294967296; };
  return HOME_GROUPS.map(gr=>{ const c=avail.filter(id=>groupOf(id)===gr.id); return c.length ? c[Math.floor(rnd()*c.length)] : null; }).filter(Boolean);
}
function renderVoiceNotice(){
  const n=$('#voiceNotice'), has=Voices.has(LANG);
  if(has!==false){ n.hidden=true; return; }
  n.hidden=false;
  n.innerHTML=`<span>⚠️ ${tr('Máy này chưa có giọng đọc Tiếng Việt nên game sẽ không đọc to.','This device has no English voice, so the game cannot speak.')}</span>`;
  const b=el('button',null,tr('Cách cài','How to fix')); b.onclick=showVoiceHelp; n.appendChild(b);
}
function openGame(id){
  stopAll(); currentGame=id;
  const g=GAMES[id];
  $('#home').hidden=true; $('#game').hidden=false;
  $('#gameTitle').textContent=g.ic+' '+tr(g.vi,g.en);
  const stage=$('#stage'); stage.innerHTML=''; stage.removeAttribute('style');
  Mascot.show(g.mascot!==false);
  Music.paused = g.bgm===false;
  cleanup = g.start(stage) || null;
  Tele.game(id);
  const sess=session; setTimeout(()=>{ if(session===sess && currentGame===id) markToday(id); }, 20000);
}
function goHome(){
  stopAll(); currentGame=null; Music.paused=false;
  $('#game').hidden=true; $('#home').hidden=false; $('#stage').innerHTML='';
  Mascot.show(true); sfx.whoosh(); renderHome();
  setTimeout(reloadIfIdle, 600);
}
function setLang(l, fromParent){
  settings.lang=l; saveSettings(); LANG=l;
  document.documentElement.lang=l;
  if(fromParent){ renderParent(); return; }
  renderHome(); say(tr('Tiếng Việt','English'));
}

/* ---------- khởi động ---------- */
$('#back').onclick=goHome;
$('#langBtn').onclick=()=>{ sfx.tap(); setLang(LANG==='vi'?'en':'vi'); };
$('#bgmBtn').onclick=()=>{ settings.bgm=!settings.bgm; saveSettings(); unlockAudio(); if(settings.bgm) Music.start(); renderHome(); };
$('#parentBtn').onclick=()=>parentGate(openParent);
$('#levelBtn').onclick=()=>{
  sfx.tap();
  const p=el('div','pop'), c=el('div','card'), g=el('div','lvgrid');
  LEVELS.forEach(l=>{
    const b=el('button','lvbtn'+(String(l)===String(settings.level)?' on':''), l==='mn'?'🧸<br>'+tr('Mầm non','Preschool'):`<b>${l}</b><br>${tr('Lớp','Grade')}`);
    b.onclick=()=>{ settings.level=l; saveSettings(); p.remove(); sfx.good(); renderHome(); say(l==='mn'?tr('Mầm non','Preschool'):tr('Lớp '+l,'Grade '+l)); };
    g.appendChild(b);
  });
  c.append(el('div','word','🎓 '+tr('Bé học lớp mấy?','Which grade?')), g);
  p.appendChild(c); p.onclick=e=>{ if(e.target===p) p.remove(); }; document.body.appendChild(p);
};
$('#pback').onclick=closeParent;
$('#play').onclick=()=>{
  unlockAudio(); $('#start').remove(); sfx.good(); Mascot.show(true);
  if(settings.bgm) Music.start();
  Mascot.anim('jump');
  say(tr('Chào bé! Bé muốn chơi trò gì nào?','Hi there! What do you want to play?'));
  checkTimeUp();
};
document.addEventListener('gesturestart', e=>e.preventDefault());   // chặn phóng to trên iPad
document.addEventListener('voiceschanged', ()=>{ if(!$('#home').hidden) renderVoiceNotice(); });
document.documentElement.lang=LANG;
Mascot.init(); Mascot.show(false);
// mở app: tải ngầm file giọng còn thiếu (chạy thử trên máy tính thì file có sẵn ở máy, không cần tải)
const autoVoice = () => { if(!Tele.local) VoiceSync.start(); };
Pack.load().then(autoVoice);
window.addEventListener('online', autoVoice);
Media.init().then(()=>{ if(!$('#home').hidden) renderHome(); });
renderHome();
setInterval(timeTick, 10000);

/* ---------- chơi offline ---------- */
/* Tự cập nhật: mỗi lần app được mở lại (kể cả mở từ nền trên iPhone) thì hỏi xem có bản mới không.
   Có bản mới → tải lại ngay nếu đang ở màn hình chính, còn đang chơi thì đợi bé quay về màn hình chính. */
let pendingReload=false;
function reloadIfIdle(){ if(pendingReload && !$('#home').hidden && document.visibilityState==='visible') location.reload(); }
if('serviceWorker' in navigator && window.isSecureContext){
  const hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register('sw.js').then(reg=>{
    const check=()=>{ if(navigator.onLine) reg.update().catch(()=>{}); };
    document.addEventListener('visibilitychange', ()=>{ if(document.visibilityState==='visible'){ check(); reloadIfIdle(); } });
    setInterval(check, 30*60*1000);
  }).catch(()=>{});
  navigator.serviceWorker.addEventListener('controllerchange', ()=>{ if(!hadController) return; pendingReload=true; reloadIfIdle(); });
}

/* thống kê ẩn danh (chỉ chạy khi đã điền TELEMETRY.goat trong js/telemetry.js) */
try{ Tele.start(); }catch(e){}
