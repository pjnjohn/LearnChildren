'use strict';
/* =========================================================
   MÀN HÌNH CHÍNH & ĐIỀU HƯỚNG
   ========================================================= */
const ORDER = ['math','viet','english','science','count','letters','animals','shapes','compare','memory','puzzle','sort','color','trace','music'];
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
  const lv=levelNum();
  ORDER.filter(id=>GAMES[id] && settings.enabled[id]!==false && lv>=(GAMES[id].minLevel||0) && lv<=(GAMES[id].maxLevel??99)).forEach((id,i)=>{
    const g=GAMES[id];
    const t=el('button','tile',`<span class="ic">${g.ic}</span>${tr(g.vi,g.en)}`);
    t.style.background=g.bg; t.style.animationDelay=(i*0.05)+'s';
    t.onclick=()=>{ sfx.boing(); openGame(id); };
    box.appendChild(t);
  });
  renderVoiceNotice();
  showStars();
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
Pack.load();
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
