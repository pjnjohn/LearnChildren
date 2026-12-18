'use strict';
/* =========================================================
   MÀN HÌNH CHÍNH & ĐIỀU HƯỚNG
   ========================================================= */
const ORDER = ['math','viet','english','enworld','science','circuit','count','wordday','letters','animals','flags','shapes','compare','memory','puzzle','sort','color','trace','music','stories','bedtime','numpaint','dots','studio','life','clock','place','cook','clean','dance','design','fetch','tapfast','chef','dressup','logic','pipes','shadow','nonogram','fence','creek','princess','rhyme','stack','hide','garden','treasure','race','rescue','clinic','post','pizza','balance','train','float','band','tiles','village','aquarium','magic','robot','lantern','numline','jar'];
const levelNum = () => settings.level==='mn' ? 0 : (+settings.level||0);
const levelShort = () => settings.level==='mn' ? tr('🎓 Mầm non','🎓 Preschool') : tr('🎓 Lớp ','🎓 Grade ')+settings.level;
let cleanup=null;
function stopAll(){
  session++; if(cleanup){ cleanup(); cleanup=null; }
  stopSpeech(); Mascot.quiet(); Hand.clear(); if(typeof TapDrag!=='undefined') TapDrag.clear();
  document.querySelectorAll('.pop:not(#start):not(.timeup)').forEach(p=>p.remove());
}
let currentDoor=null, doorAll=null, arranging=null;   // arranging: cửa đang ở chế độ ✏️ xếp trò (bản 214)
   // doorAll: cửa đang hiện đủ trò (đã bấm Thêm trò)   // cửa đang mở ở màn chính (null = màn chính 5 cửa)
/* ✏️ một ô trong chế độ xếp: chạm không mở trò; kéo thả lên ô khác → chèn vào chỗ ô đó; chạm ô này rồi chạm ô khác cũng được */
function arrangeTile(t, id, grid, order){
  t.onclick=null;
  let far=0;
  const moveTo=to=>{ const j=order.indexOf(to); if(j<0 || to===id) return false;
    const next=order.filter(x=>x!==id); next.splice(j, 0, id);
    const before=new Map([...grid.children].filter(n=>n.dataset.gid).map(n=>[n.dataset.gid, n.getBoundingClientRect()]));
    setDoorOrder(currentDoor, next, true); sfx.drop ? sfx.drop() : sfx.tap(); renderHome();
    /* các ô dịch chỗ mượt 150 ms (FLIP) */
    document.querySelectorAll('#tiles .dgrid [data-gid]').forEach(n=>{ const a=before.get(n.dataset.gid); if(!a) return; const b=n.getBoundingClientRect(), dx=a.left-b.left, dy=a.top-b.top;
      if(!dx && !dy) return; n.style.transition='none'; n.style.translate=dx+'px '+dy+'px'; requestAnimationFrame(()=>{ n.style.transition='translate .15s ease-out'; n.style.translate='0px 0px'; }); });
    return true; };
  draggable(t, {
    onStart(){ far=0; t.classList.add('dragging'); },
    onMove(dx, dy){ far=Math.max(far, Math.hypot(dx, dy)); t.style.translate=dx+'px '+dy+'px'; },
    onDrop(x, y){ t.classList.remove('dragging'); t.style.translate='';
      if(far<10){ const S=TapDrag.sel; if(S && S.n!==t && S.n.dataset.gid && grid.contains(S.n)){ TapDrag.clear(); const from=S.n.dataset.gid;
          const next=order.filter(z=>z!==from), j=order.indexOf(id); next.splice(j, 0, from); setDoorOrder(currentDoor, next, true); sfx.tap(); renderHome(); } return; }
      t.style.pointerEvents='none'; const under=document.elementFromPoint(x, y); t.style.pointerEvents='';
      const to=under && under.closest && under.closest('#tiles .dgrid [data-gid]'); if(to) moveTo(to.dataset.gid); } });
}
function openDoor(id){
  const ids=doorGames(id), D=homeLayout().find(d=>d.id===id);
  if(ids.length===1){ currentDoor=null; openGame(ids[0]); return; }
  currentDoor=id; arranging=null; renderHome(); $('#tiles').scrollTop=0;
  say([tr(D.vi,D.en), tr('Bé chọn một trò nhé!','Pick a game!')]);
}
/* 🆕 bản 126: cho bé và bố mẹ biết có trò mới – nhãn "Mới" trên trò và trên cửa chứa trò mới.
   Bé mở trò thì nhãn tắt; nhãn tự hết sau 8 bản cập nhật. Thêm trò mới thì ghi số bản vào NEW_GAMES. */
const NEW_GAMES = {train:120, float:121, band:122, tiles:123, village:124, aquarium:125, magic:127, robot:128, lantern:129, pipes:130, shadow:132, numline:133, nonogram:135, fence:136, creek:137, circuit:138, wordday:139, jar:140, studio:178, enworld:181};
const NewTag = {
  ver(){ return +String(APP_VERSION).split('·').pop().trim() || 0; },
  seen(){ return store.get('newSeen', []) || []; },
  is(id){ const v=NEW_GAMES[id]; return !!v && this.ver()-v <= 8 && !this.seen().includes(id); },
  mark(id){ if(!NEW_GAMES[id]) return; const s=this.seen(); if(!s.includes(id)){ s.push(id); store.set('newSeen', s); } }
};
function renderHome(){
  $('#homeTitle').textContent = tr('🌈 Bé Học Vui','🌈 Happy Learning');
  $('#langBtn').textContent = LANG==='en' ? 'EN' : 'VI';
  $('#bgmBtn').textContent = settings.bgm ? '🎵' : '🔇';
  const box=$('#tiles'); if(typeof HomeRoom==='object') HomeRoom.free(); box.innerHTML='';
  $('#levelBtn').textContent = levelShort();
  renderKidBtn();
  if(currentDoor && currentDoor!=='corner' && doorGames(currentDoor).length<2) currentDoor=null;   // cửa đã hết trò (bố mẹ tắt, đổi lớp): về màn chính
  box.classList.toggle('doorpage', !!currentDoor); box.classList.toggle('doorhome', !currentDoor); box.classList.remove('maphome');
  let n=0;
  const tile=(id,cls='tile')=>{
    const g=GAMES[id], done=cls.includes('today') && todayDone().includes(id);
    const t=el('button',cls+(done?' done':''),`<span class="ic">${g.ic}</span><span class="tn">${tr(g.vi,g.en)}</span>${done?'<span class="tick">✅</span>':''}`);
    t.style.background=deepBg(g.bg); t.style.animationDelay=(n++*0.04)+'s';
    if(NewTag.is(id)) t.appendChild(el('span','newtag', tr('Mới','New')));
    t.onclick=()=>{ sfx.boing(); if(cls.includes('today')) currentDoor=null; openGame(id); };   // từ ô nhiệm vụ: 🏠 về màn chính để thấy ✅ tiến độ
    return t;
  };
  // 🏠 bản 161: nhà của bé trên bản đồ → trang Góc của bé
  if(currentDoor==='corner'){
    const C=MAP.CORNER, head=el('div','dhead'), back=el('button','door-back iconbtn','⬅️'), h=el('h2','htitle dtitle',`${C.ic} ${tr(C.vi,C.en)}`);
    head.style.setProperty('--hc', deepBg('#e07a8f')); back.onclick=()=>{ sfx.whoosh(); currentDoor=null; renderHome(); }; h.onclick=()=>say(tr(C.vi,C.en));
    head.append(back,h); box.appendChild(head);
    const cn=typeof HomeRoom==='object' ? HomeRoom.render() : Corner.render(); box.appendChild(cn);   // bản 218 (NB1): căn phòng toàn màn hình
    renderVoiceNotice(); showStars(); return;
  }
  if(currentDoor){
    const D=homeLayout().find(d=>d.id===currentDoor), picks=Quest.active();
    const head=el('div','dhead'), back=el('button','door-back iconbtn','⬅️'), h=el('h2','htitle dtitle',`${D.ic} ${tr(D.vi,D.en)}`);
    head.style.setProperty('--hc', deepBg(D.c));
    back.onclick=()=>{ sfx.whoosh(); currentDoor=null; doorAll=null; arranging=null; renderHome(); };
    h.onclick=()=>say(tr(D.vi,D.en));
    head.append(back,h);
    const arr=arranging===currentDoor;
    /* bản 214: ✏️ xếp trò ngay trên màn chính (chỉ bằng nút rõ ràng, không giữ lâu): kéo ô hoặc chạm ô rồi chạm chỗ mới; ✓ Xong / ↩️ Như cũ */
    if(!arr){ const ed=el('button','iconbtn darr', '✏️'); ed.setAttribute('aria-label', tr('Xếp lại trò','Arrange games'));
      ed.onclick=()=>{ sfx.tap(); arranging=currentDoor; renderHome(); say(tr('Bé kéo trò tới chỗ mới nhé!','Drag a game to a new spot!')); }; head.appendChild(ed); }
    else { const ok=el('button','btn darrok', '✓ '+tr('Xong','Done')), undo=el('button','btn darrundo', '↩️ '+tr('Như cũ','Reset'));
      ok.onclick=()=>{ sfx.good && sfx.good(); arranging=null; renderHome(); };
      undo.onclick=()=>{ sfx.whoosh(); setDoorOrder(currentDoor, null, false); renderHome(); };
      const bx=el('div','darrbtns'); bx.append(ok, undo); head.appendChild(bx); }
    const grid=el('div','dgrid'+(arr ? ' arranging' : ''));   // hơn 6 trò: 4 cột trên màn rộng để vẫn vừa một màn (css .dgrid.many)
    // bản 160: rút gọn theo tuổi – trò còn lại sau nút "Thêm trò" (bấm thì hiện đủ, về màn chính thì gọn lại)
    // bản 214: thứ tự cố định – trò mới không còn nhảy lên đầu (chỉ có nhãn Mới); lúc xếp hiện cả trò sau "Thêm trò" (mờ hơn) để kéo lên được
    const sp=doorSplit(currentDoor), full=arr || doorAll===currentDoor, dg=full ? sp.shown.concat(sp.rest) : sp.shown;
    const more=!full && sp.rest.length>0, cnt=dg.length+(more?1:0);
    grid.classList.toggle('many', cnt>6); grid.classList.toggle('more', cnt>8); grid.classList.toggle('most', cnt>10);
    const lp=homeLastPlayed(), last=sp.shown.filter(id=>lp[id]).sort((a,b)=>lp[b]-lp[a])[0];
    dg.forEach(id=>{ const t=tile(id); t.dataset.gid=id; if(picks.includes(id)) t.appendChild(el('span','qmark','🎯'));
      if(id===last && !arr){ t.classList.add('lastplayed'); t.appendChild(el('span','lastlbl','▶ '+tr('Chơi tiếp','Play again'))); }
      if(arr){ if(sp.rest.includes(id)) t.classList.add('tile-rest'); arrangeTile(t, id, grid, dg); }
      grid.appendChild(t); });
    if(more){ const m=el('button','tile moregames',`<span class="ic">➕</span><span class="tn">${tr('Thêm trò','More games')} (${sp.rest.length})</span><span class="mgic">${sp.rest.slice(0,4).map(id=>GAMES[id].ic).join('')}</span>`);
      m.onclick=()=>{ sfx.boing(); doorAll=currentDoor; renderHome(); }; grid.appendChild(m); }
    box.append(head,grid);
    renderVoiceNotice(); showStars();
    return;
  }
  // 🗺️ bản 161: màn chính dạng bản đồ (bố mẹ chọn dạng cửa thì vẽ như cũ bên dưới)
  if(MapHome.on()){ renderVoiceNotice(); MapHome.render(box); showStars(); return; }   // dòng báo giọng vẽ trước để bản đồ đo đúng chỗ còn lại
  // ▶️ Học tiếp: app chọn hộ bài vừa sức (xem path.js); dòng nhỏ cho biết bài sắp mở
  const nextUp=Path.plan();
  if(nextUp){
    const G=GAMES[nextUp.game], b=el('button','learnnext',`<span class="lnic">▶️</span><span class="lnt">${tr('Học tiếp','Keep learning')}</span><span class="lnwhy">${G.ic} ${tr(G.vi,G.en)}${nextUp.topic ? ' · '+Path.esc(nextUp.topic) : ''}</span>`);
    b.style.background=deepBg('#5aa17a');
    { const ct=typeof Chapter!=='undefined' ? Chapter.tag(nextUp.game) : null; if(ct) b.insertBefore(ct, b.querySelector('.lnwhy')); }   // 🗺️ chương đang đi (bản 90)
    b.onclick=()=>{ if(Path.busy) return; sfx.boing(); b.classList.add('going'); Path.go(true); };
    // bé tự chọn mức: 🐢 dễ · 🐰 vừa · 🦁 thử thách (bản 82)
    const row=el('div','lnrow'), md=el('div','lnmode'), cm=Path.mode();
    [['easy','🐢','Dễ','Easy'],['mid','🐰','Vừa sức','Just right'],['hard','🦁','Thử thách','Challenge']].forEach(([id,ic,vi,en])=>{
      const m=el('button','lnm'+(id===cm?' on':''), ic); m.dataset.m=id; m.setAttribute('aria-label', tr(vi,en)); m.title=tr(vi,en);
      m.onclick=()=>{ if(Path.busy) return; sfx.tap(); Path.setMode(id); say(tr(vi,en)); renderHome(); }; md.appendChild(m); });
    row.append(b, md); box.appendChild(row);
  }
  // 🏠 Góc của bé: bày tranh, công chúa, căn phòng bé tự làm + lời nhờ nhỏ của gấu (xem corner.js)
  { const cn=Corner.render(); box.classList.toggle('hascorner', !!cn); if(cn){ box.appendChild(cn);
    if(typeof HomeRoom==='object'){ const go=el('button','cn-room', `<span>🏠</span><small>${tr('Vào nhà','My house')}</small>`); go.setAttribute('aria-label', tr('Vào nhà của bé','Go to my house')); go.onclick=()=>{ sfx.boing(); currentDoor='corner'; renderHome(); }; cn.appendChild(go); } } }
  // 🎯 nhiệm vụ hôm nay: 3 trò (mỗi khu 1 trò), xong cả 3 thì mở được rương vàng. Không hiện chuỗi ngày (bản 79): bé vắng không mất gì
  const picks=Quest.active().filter(id=>GAMES[id]);
  if(picks.length){
    const sec=el('section','hsec today-sec quest-sec'), h=el('h2','htitle',`🎯 ${tr('Nhiệm vụ hôm nay','Today\'s quests')}`), row=el('div','trow');
    const dn=picks.filter(id=>todayDone().includes(id)).length;
    h.appendChild(el('span','hcount',`${dn}/${picks.length}`));
    h.onclick=()=>say([dn>=picks.length ? tr('Hôm nay bé làm xong nhiệm vụ rồi, giỏi quá!','You finished today\'s quests, well done!') : tr('Hôm nay bé làm ba nhiệm vụ này nhé!','Let\'s do these three quests today!')]);
    picks.forEach(id=>row.appendChild(tile(id,'tile today')));
    sec.append(h,row);
    if(Reward.on() && Quest.goldReady()){ const gb=el('button','qgold','🏆 '+tr('Xong nhiệm vụ! Mở rương vàng','Quests done! Open the golden chest')); gb.onclick=()=>{ sfx.boing(); Reward.showGold(); }; sec.appendChild(gb); }
    box.appendChild(sec);
  }
  // 5 cửa lớn: bấm vào mới thấy trò (bé chỉ phải chọn giữa vài thứ)
  const doors=el('div','doors');
  homeLayout().forEach(D=>{
    const ids=doorGames(D.id); if(!ids.length) return;
    const nw=ids.filter(id=>NewTag.is(id)), show=nw.concat(ids.filter(id=>!nw.includes(id)));   // trò mới xếp lên đầu
    const d=el('button','door',`<span class="dic">${D.ic}</span><span class="dn">${tr(D.vi,D.en)}</span><span class="dmini">${show.slice(0,6).map(id=>GAMES[id].ic).join('')}</span>`);
    if(nw.length) d.appendChild(el('span','newtag door-new', nw.length>1 ? tr(`🆕 ${nw.length} trò mới`, `🆕 ${nw.length} new`) : tr('🆕 Trò mới','🆕 New')));
    d.dataset.id=D.id; d.style.background=deepBg(D.c); d.style.animationDelay=(n++*0.05)+'s';
    d.onclick=()=>{ sfx.boing(); openDoor(D.id); };
    doors.appendChild(d);
  });
  box.appendChild(doors);
  renderVoiceNotice();
  showStars();
}
const dayKey = () => { const d=new Date(); return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate(); };
function availGames(){ const lv=levelNum(); return ORDER.filter(id=>GAMES[id] && settings.enabled[id]!==false && lv>=(GAMES[id].minLevel||0) && lv<=(GAMES[id].maxLevel??99)); }
function questPicks(){ return todayPicks(availGames()); }
function todayDone(){ return Quest.today().done; }
function markToday(id){ Quest.mark(id); }
// mỗi ô nhiệm vụ (học, vẽ/truyện, trò chơi) lấy 1 trò từ các cửa cùng loại; cửa Đóng vai không vào nhiệm vụ
function todayPicks(avail){
  let h=0; for(const ch of dayKey()+(settings.level||'')) h=(h*31+ch.charCodeAt(0))>>>0;
  const rnd=()=>{ h=(h*1103515245+12345)>>>0; return h/4294967296; };
  const L=homeLayout();
  return ['learn','create','play'].map(q=>{ const c=L.filter(d=>d.quest===q).flatMap(d=>d.ids).filter(id=>avail.includes(id)); return c.length ? c[Math.floor(rnd()*c.length)] : null; }).filter(Boolean);
}
function renderVoiceNotice(){
  if(typeof RestoreOffer!=='undefined') RestoreOffer.render();
  const n=$('#voiceNotice'), has=Voices.has(LANG);
  if(has!==false){ n.hidden=true; return; }
  n.hidden=false;
  n.innerHTML=`<span>⚠️ ${tr('Máy này chưa có giọng đọc Tiếng Việt nên game sẽ không đọc to.','This device has no English voice, so the game cannot speak.')}</span>`;
  const b=el('button',null,tr('Cách cài','How to fix')); b.onclick=showVoiceHelp; n.appendChild(b);
}
/* bản 198: MỜI KHÔI PHỤC khi app vừa cài (máy mới / biểu tượng mới trống dữ liệu). Một dòng nhỏ chỉ ở màn hình chính – không hộp thoại, không hiện khi bé đang chơi.
   Mất sau 3 ngày, khi bố mẹ bấm ✕, khi đã khôi phục hoặc đã sao lưu. Bấm "Khôi phục" → hỏi phép tính của bố mẹ → mở thẳng mục 💾 Sao lưu & chuyển máy */
const RestoreOffer = {
  DAYS:3,
  on(){ const t=+localStorage.getItem('restoreOffer')||0; if(!t) return false; if(Date.now()-t>this.DAYS*86400e3){ this.off(); return false; } return true; },
  off(){ try{ localStorage.removeItem('restoreOffer'); }catch(e){} },
  render(){ let n=document.getElementById('restoreNotice');
    if(!this.on()){ if(n) n.remove(); return; }
    if(!n){ n=el('div','notice restorenote'); n.id='restoreNotice'; const v=$('#voiceNotice'); v.parentNode.insertBefore(n, v.nextSibling); }
    n.innerHTML=`<span>📂 ${tr('Bố mẹ: đã dùng Bé Học Vui trước đây? Khôi phục bản sao lưu để giữ sao và bài bé đã học.','Parents: used Happy Learning before? Restore your backup to keep progress.')}</span>`;
    const b=el('button',null,tr('Khôi phục','Restore')); b.id='restoreOfferBtn'; b.onclick=()=>{ sfx.tap(); parentGate(()=>{ ptab='data'; openParent(); }); };
    const x=el('button','rnx','✕'); x.setAttribute('aria-label', tr('Ẩn','Hide')); x.onclick=()=>{ sfx.tap(); this.off(); n.remove(); };
    n.append(b, x); }
};
/* bản 95: vào trò là toàn màn hình (iPad Safari, máy tính, Android) – iPhone Safari không cho, mở từ màn hình chính thì đã kín màn sẵn */
const FullScr = {
  can(){ const d=document.documentElement; return !!(d.requestFullscreen || d.webkitRequestFullscreen) && !(navigator.standalone || (window.matchMedia && matchMedia('(display-mode: standalone)').matches)); },
  isOn(){ return !!(document.fullscreenElement || document.webkitFullscreenElement); },
  on(){
    if(settings.fullscreen===false || !this.can() || this.isOn()) return;
    const d=document.documentElement;
    try{ const p=(d.requestFullscreen || d.webkitRequestFullscreen).call(d); if(p && p.catch) p.catch(()=>{}); }catch(_){}
  },
  off(){ if(!this.isOn()) return; try{ const p=(document.exitFullscreen || document.webkitExitFullscreen).call(document); if(p && p.catch) p.catch(()=>{}); }catch(_){} }
};
/* bản 106: ĐƯA APP RA MÀN HÌNH CHÍNH – nút 📲 trên thanh màn hình chính (ẩn khi đã mở từ biểu tượng) và mục trong trang bố mẹ.
   Hướng dẫn theo đúng máy đang dùng: iPad / iPhone Safari (Chia sẻ → Thêm vào MH chính), trình duyệt khác trên iPhone, Android, máy tính.
   Android / máy tính Chrome, Edge có sự kiện beforeinstallprompt → nút "Cài ngay" một chạm.
   iPad / iPhone: biểu tượng mới có bộ nhớ riêng, nên giọng AI (~80 MB) đợi bé mở từ biểu tượng rồi mới tải (khỏi tải 2 lần) –
   trừ khi bố mẹ chọn "Dùng luôn trong Safari" hoặc đã quá 3 ngày. */
const A2HS = {
  evt:null,
  /* bố cục 2026-12-14 (1d): iPhone/iPad mở bằng Safari không chơi kín màn được – mời nhẹ một dải nhỏ đưa app ra màn hình chính.
     Không ở lượt mở trò đầu tiên của máy, tối đa 3 ngày một lần, ✕ tắt; dải nằm giữa thanh trên và vùng chơi nên không che nút */
  invite(){
    const old=document.getElementById('a2hsInvite'); if(old) old.remove();
    const kind=(typeof Tele==='object' && Tele.device) ? Tele.device().kind : '';
    if(!/^(iphone|ipad)$/.test(kind) || this.standalone() || FullScr.can()) return;
    if(!store.get('a2hsInvFirst', 0)){ store.set('a2hsInvFirst', 1); return; }
    if(Date.now()-(store.get('a2hsInvite', 0)||0) < 3*864e5) return;
    store.set('a2hsInvite', Date.now());
    const d=el('div','a2inv'); d.id='a2hsInvite';
    const go=el('button','a2go', '📲 '+tr('Đưa app ra màn hình chính để chơi kín màn hình','Add the app to your home screen to play full screen'));
    const x=el('button','a2x','✕'); x.setAttribute('aria-label', tr('Đóng','Close'));
    const gone=()=>{ d.remove(); window.dispatchEvent(new Event('resize')); };   // vùng chơi cao thêm: trò dàn lại
    go.onclick=()=>{ gone(); parentGate(()=>A2HS.help()); }; x.onclick=()=>{ sfx.tap(); gone(); };   // hướng dẫn có nút tải giọng ~80 MB → qua cổng bố mẹ
    d.append(go, x); $('#game').insertBefore(d, $('#stage'));
  },
  standalone(){ return !!(navigator.standalone || (window.matchMedia && matchMedia('(display-mode: standalone)').matches)); },
  ios(){ const u=navigator.userAgent||''; return /iPad|iPhone|iPod/.test(u) || (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1); },
  phone(){ return /iPhone|iPod/.test(navigator.userAgent||''); },
  safari(){ return this.ios() && !/CriOS|FxiOS|EdgiOS|OPiOS|GSA\/|FBAN|FBAV|Instagram|Zalo|Line\//i.test(navigator.userAgent||''); },
  android(){ return /Android/i.test(navigator.userAgent||''); },
  /* giữ lại lượt tải giọng AI lần đầu khi đang mở trong Safari của iPad / iPhone */
  holdDownload(){
    if(!this.ios() || this.standalone() || store.get('a2hsSafari', false)) return false;
    const t0=store.get('a2hsSeen', 0)||0; if(!t0){ store.set('a2hsSeen', Date.now()); return true; }
    return Date.now()-t0 < 3*864e5;
  },
  sync(){ const b=document.getElementById('a2hsBtn'); if(b) b.hidden=this.standalone(); },
  async install(){ const e=this.evt; if(!e) return false; this.evt=null;
    try{ await e.prompt(); const r=await e.userChoice; return r && r.outcome==='accepted'; }catch(_){ return false; } finally{ this.sync(); } },
  steps(){
    const ipad=`<b>iPad (Safari):</b> chạm nút <b>Chia sẻ</b> <span class="a2k">⬆️</span> ở góc trên bên phải, cạnh ô địa chỉ → chọn <b>Thêm vào MH chính</b> → bấm <b>Thêm</b>.`;
    const iphone=`<b>iPhone (Safari):</b> chạm nút <b>Chia sẻ</b> <span class="a2k">⬆️</span> ở thanh dưới cùng → kéo xuống chọn <b>Thêm vào MH chính</b> → bấm <b>Thêm</b>.`;
    const iosNew=`<small>Safari bản mới không thấy nút ⬆️ thì chạm <span class="a2k">•••</span> cạnh ô địa chỉ → <b>Chia sẻ</b>.</small>`;
    const iosOther=`<b>Đang mở bằng Chrome / Zalo / Facebook trên iPad, iPhone:</b> chạm nút Chia sẻ ⬆️ của trình duyệt (Chrome: ở ô địa chỉ) → <b>Thêm vào MH chính</b>. Không thấy thì chép địa chỉ trang, mở bằng <b>Safari</b> rồi làm như trên.`;
    const and=`<b>Android (Chrome):</b> chạm <span class="a2k">⋮</span> ở góc trên bên phải → <b>Thêm vào màn hình chính</b> (hoặc <b>Cài đặt ứng dụng</b>) → <b>Cài đặt</b>.`;
    const pc=`<b>Máy tính (Chrome, Edge):</b> bấm biểu tượng cài đặt <span class="a2k">⊕</span> ở cuối ô địa chỉ, hoặc menu <span class="a2k">⋮</span> / <span class="a2k">…</span> → <b>Cài đặt trang này dưới dạng ứng dụng</b>.`;
    const mine = this.ios() ? (this.safari() ? (this.phone() ? [iphone, iosNew] : [ipad, iosNew]) : [iosOther]) : this.android() ? [and] : [pc];
    const rest = [ipad, iphone, and, pc].filter(x=>!mine.includes(x));
    return {mine, rest};
  },
  help(){
    const {mine, rest}=this.steps(), ios=this.ios();
    const p=popup(`<div class="word">📲 Đưa Bé Học Vui ra màn hình chính</div>
      <p class="a2why">Bé chạm biểu tượng 🌈 là vào chơi ngay: <b>kín màn hình</b>, không lẫn thanh địa chỉ, <b>chơi được khi không có mạng</b>, và máy không tự xoá dữ liệu của app.</p>
      <div class="a2mine">${mine.join('<br>')}</div>
      ${ios ? `<p class="a2note">💡 Trên iPad / iPhone, biểu tượng mới có bộ nhớ riêng: sao, bài đã học trong Safari <b>không tự chuyển sang</b>. Bé đã học nhiều thì vào 👨‍👩‍👧 Bố mẹ → 💾 Sao lưu & chuyển máy để chuyển. Giọng AI sẽ tải ngầm khi bé mở từ biểu tượng mới.</p>` : ''}
      <div class="a2btns"></div>
      <details class="a2more"><summary>Máy khác</summary><p>${rest.join('<br><br>')}</p></details>`, null, {calm:true});
    const c=p.querySelector('.card'); c.classList.add('a2card'); c.onclick=e=>e.stopPropagation();
    const btns=c.querySelector('.a2btns');
    if(this.evt){ const b=el('button','pbtn a2go','📲 Cài ngay'); b.onclick=async()=>{ if(await this.install()) p.remove(); }; btns.appendChild(b); }
    if(ios && !this.standalone() && !store.get('a2hsSafari', false)){
      const b=el('button','pbtn','Dùng luôn trong Safari'); b.title='Tải giọng AI ngay trong Safari';
      b.onclick=()=>{ store.set('a2hsSafari', true); p.remove(); if(typeof AIVoice!=='undefined') AIVoice.prepare(); }; btns.appendChild(b); }
    const ok=el('button','pbtn','👍 Đã hiểu'); ok.onclick=()=>p.remove(); btns.appendChild(ok);
    return p;
  }
};
window.addEventListener('beforeinstallprompt', e=>{ e.preventDefault(); A2HS.evt=e; A2HS.sync(); });
window.addEventListener('appinstalled', ()=>{ A2HS.evt=null; A2HS.sync(); });
/* bản 213: đổi màn thì gỡ mọi lớp phủ còn sót (.pop, màn ngủ ngon) – sót lại là cả app "chết chạm"; có gỡ thì ghi nhật ký đơ để biết chỗ để sót.
   Giữ màn hết giờ chơi (.timeup), màn mở đầu (#start). */
function unstick(){
  const L=[...document.querySelectorAll('body > .pop:not(.timeup):not(#start), body > .sleepov, body > .zoomcard')];
  if(!L.length) return;
  if(typeof FreezeLog==='object') FreezeLog.add({kind:'unstuck', ov:L.map(n=>FreezeLog.name(n)).join(' ')});
  L.forEach(n=>n.remove());
}
function openGame(id){
  const g=GAMES[id];
  unstick();
  if(typeof HomeRoom==='object'){ HomeRoom.free(); document.querySelectorAll('#tiles .hroom').forEach(n=>n.remove()); }   // bản 218: rời phòng thì thu hồi URL ảnh, bỏ canvas
  FullScr.on();
  if(typeof Metrics!=='undefined') Metrics.opened(id);   // 📊 bản 91: đếm phiên dừng tự nhiên / bỏ ngang
  try{ Measure.end(); }catch(e){}
  stopAll(); currentGame=id; markPlayed(id); NewTag.mark(id); Path.active=false;   // chốt giọng cả trò ngay khi mở (xem speakText)
  $('#home').hidden=true; $('#game').hidden=false;
  $('#gameTitle').textContent=g.ic+' '+tr(g.vi,g.en);
  if(typeof Mini!=='undefined') Mini.unlift();
  const stage=$('#stage'); stage.innerHTML=''; stage.removeAttribute('style');
  Grown.sync(); Mascot.show(g.mascot!==false);
  Music.paused = g.bgm===false; Music.sync();
  // bản 213: bỏ dải mời 📲 khỏi màn bé – cách đưa ra màn hình chính chỉ còn ở trang bố mẹ
  cleanup = g.start(stage) || null;
  Tele.game(id); try{ Measure.open(id); }catch(e){}
  // trò không có lượt: chơi đủ thời gian là xong việc (trò có lượt xong khi mở rương cuối lượt)
  if(Quest.ROUNDLESS.includes(id)){ const sess=session; setTimeout(()=>{ if(session===sess && currentGame===id) Quest.mark(id); }, Quest.playMs); }
}
function goHome(){
  unstick();
  if(typeof Metrics!=='undefined') Metrics.left();
  try{ Measure.end(); }catch(e){}
  stopAll(); currentGame=null; Path.active=false; Music.paused=false; Music.setTheme('calm'); Music.sync();
  $('#game').hidden=true; $('#home').hidden=false; $('#stage').innerHTML=''; { const v=document.getElementById('a2hsInvite'); if(v) v.remove(); } if(typeof Mini!=='undefined') Mini.unlift();
  Grown.sync(); Mascot.show(true); sfx.whoosh(); renderHome();
  if(typeof Rest!=='undefined') Rest.maybe();   // về màn chính là một điểm dừng tự nhiên
  setTimeout(reloadIfIdle, 600);
}
function setLang(l, fromParent){
  settings.lang=l; saveSettings(); LANG=l;
  document.documentElement.lang=l;
  if(fromParent){ renderParent(); return; }
  renderHome(); say(tr('Tiếng Việt','English'));
}

/* ---------- 👨‍👩‍👧 Bảng nhanh (bố cục 2026-12-14, mục 1a): thanh trên màn chính chỉ còn một nút.
   Nhạc và đổi bé không cần hỏi; ngôn ngữ, lớp, 📲 và trang bố mẹ đầy đủ nằm sau câu hỏi phép cộng. ---------- */
const QuickPanel = {
  pop(cls){ document.querySelectorAll('.pop.qpop').forEach(x=>x.remove());
    const p=el('div','pop qpop'), c=el('div','card qp '+cls); p.appendChild(c);
    p.onclick=e=>{ if(e.target===p) p.remove(); }; document.body.appendChild(p); return [p,c]; },
  btn(id, ic, txt, fn){ const b=el('button','qpb',`<span class="qpic">${ic}</span><span class="qpt">${txt}</span>`); b.id=id; b.onclick=fn; return b; },
  open(){
    sfx.tap(); const [p,c]=this.pop('qp1'), k=kidCur();
    const mus=this.btn('qpMusic', settings.bgm?'🎵':'🔇', tr('Nhạc','Music'), ()=>{ toggleMusic(); mus.querySelector('.qpic').textContent=settings.bgm?'🎵':'🔇'; mus.classList.toggle('on', !!settings.bgm); });
    mus.classList.toggle('on', !!settings.bgm);
    c.append(el('div','word','👋 '+tr('Chọn nhanh','Quick menu')),
      el('div','qpgrid'));
    c.lastChild.append(mus,
      this.btn('qpKid', k.av, k.name || tr('Đổi bé','Switch kid'), ()=>{ p.remove(); openKidPicker(); }),
      this.btn('qpParent', '👨‍👩‍👧', tr('Bố mẹ','Parents'), ()=>{ p.remove(); parentGate(()=>QuickPanel.grown()); }));
  },
  grown(){
    const [p,c]=this.pop('qp2'), lvl=levelShort();
    const g=el('div','qpgrid');
    g.append(this.btn('qpLang', LANG==='en'?'🇬🇧':'🇻🇳', LANG==='en'?'English':'Tiếng Việt', ()=>{ p.remove(); toggleLang(); }),
      this.btn('qpLevel', '🎓', lvl, ()=>{ p.remove(); pickLevel(); }));
    if(!A2HS.standalone()) g.append(this.btn('qpA2hs', '📲', tr('Ra màn hình chính','Add to home screen'), ()=>{ p.remove(); A2HS.help(); }));
    g.append(this.btn('qpFull', '⚙️', tr('Trang bố mẹ','Parent page'), ()=>{ p.remove(); openParent(); }));
    c.append(el('div','word','👨‍👩‍👧 '+tr('Dành cho bố mẹ','For parents')), g);
  }
};

/* ---------- khởi động ---------- */
$('#back').onclick=()=>{ const b=window.BACK_TO; window.BACK_TO=null; goHome(); if(b) openGame(b); };   // TA1: trò mở từ Thế giới tiếng Anh → 🏠 về lại thế giới
function toggleLang(){ sfx.tap(); setLang(LANG==='vi'?'en':'vi'); }
$('#langBtn').onclick=toggleLang;
function toggleMusic(){ settings.bgm=!settings.bgm; saveSettings(); unlockAudio(); if(settings.bgm) Music.start(); else Music.sync(); renderHome(); }
$('#bgmBtn').onclick=toggleMusic;
$('#parentBtn').onclick=()=>{ sfx.tap(); parentGate(()=>openParent()); };   // bản 156: hỏi phép cộng rồi vào thẳng trang bố mẹ (bỏ bảng trung gian)
$('#a2hsBtn').onclick=()=>A2HS.help(); A2HS.sync();
$('#levelBtn').onclick=()=>{ sfx.tap(); parentGate(()=>pickLevel()); };   // V0a: đổi lớp là việc của bố mẹ
function pickLevel(){
  sfx.tap();
  const p=el('div','pop'), c=el('div','card'), g=el('div','lvgrid');
  LEVELS.forEach(l=>{
    const b=el('button','lvbtn'+(String(l)===String(settings.level)?' on':''), l==='mn'?'🧸<br>'+tr('Mầm non','Preschool'):`<b>${l}</b><br>${tr('Lớp','Grade')}`);
    b.onclick=()=>{ settings.level=l; saveSettings(); p.remove(); sfx.good(); renderHome(); if(!$('#parent').hidden) renderParent(); say(l==='mn'?tr('Mầm non','Preschool'):tr('Lớp '+l,'Grade '+l)); };
    g.appendChild(b);
  });
  c.append(el('div','word','🎓 '+(+settings.level>=4 ? tr('Bạn học lớp mấy?','Which grade?') : tr('Bé học lớp mấy?','Which grade?'))), g);   // bản 187: lớp 6+ không gọi "bé"
  p.appendChild(c); p.onclick=e=>{ if(e.target===p) p.remove(); }; document.body.appendChild(p);
}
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
// bản 197: bỏ giọng thu sẵn mp3 → xoá bộ nhớ file giọng cũ (~23 MB) trên máy đã tải
if('caches' in window) caches.delete('be-hoc-vui-voice').catch(()=>{});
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
