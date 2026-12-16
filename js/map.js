'use strict';
/* =========================================================
   🗺️ BẢN ĐỒ THẾ GIỚI – MÀN CHÍNH (bản 161, bố cục phần 3, spec docs/superpowers/specs/2026-12-14-bo-cuc-toan-man-design.md)
   Màn chính là một cảnh: mỗi "nơi chốn" là một cửa (trường học = Chữ và số, vườn thú = Khám phá, nhà hát = Vẽ và truyện,
   sân chơi = Trò chơi, dãy phố = Đóng vai), bảng tin = Học tiếp, cột mốc = Nhiệm vụ hôm nay, ngôi nhà = Góc của bé.
   TRANH: mỗi nơi một file trong img/map/ (xem img/map/README.md). Muốn thay tranh: thả file mới đúng tên vào img/map/;
   tranh PNG thì đổi đuôi ở dòng `file` bên dưới. Toạ độ x, y, w tính theo cảnh 1600 × 1000; chiều cao lấy theo tỉ lệ của tranh.
   Bố mẹ chọn "dạng bản đồ / dạng cửa" trong Cài đặt chung (settings.homeStyle). Bài test tự động giữ dạng cửa trừ khi đặt 'map'.
   ========================================================= */
const MAP = {
  W:1600, H:1000, dir:'img/map/', bg:'bg.svg',
  places:[
    {id:'words',   file:'school.svg',     x:30,   y:150, w:320, ar:400/320},
    {id:'explore', file:'zoo.svg',        x:380,  y:130, w:320, ar:400/320},
    {id:'create',  file:'theater.svg',    x:730,  y:140, w:300, ar:400/320},
    {id:'play',    file:'playground.svg', x:1060, y:150, w:330, ar:400/320},
    {id:'mini',    file:'street.svg',     x:460,  y:540, w:560, ar:560/300},
    {id:'learn',   file:'board.svg',      x:40,   y:570, w:380, ar:320/240},
    {id:'quest',   file:'signpost.svg',   x:1050, y:560, w:250, ar:240/260},
    {id:'corner',  file:'home.svg',       x:1330, y:560, w:250, ar:320/300}
  ],
  CORNER:{id:'corner', ic:'🏠', vi:'Nhà của bé', en:'My house'},
  /* bản 162: màn ngang thấp (iPhone ngang) – một hàng kéo ngang, mọi nơi đứng trên mặt đất; [id, bề rộng] theo thứ tự từ trái */
  ROW:{H:560, gap:50, ground:40, order:[['learn',360],['words',330],['explore',330],['create',310],['play',340],['mini',520],['quest',250],['corner',270]]}
};
/* bố cục đang dùng: {W, H, places, row} */
function mapLayout(row){
  if(!row) return {W:MAP.W, H:MAP.H, places:MAP.places, row:false};
  const R=MAP.ROW, places=[]; let x=R.gap;
  for(const [id, w] of R.order){ const P=MAP.places.find(p=>p.id===id); if(!P) continue; const h=w/P.ar;
    places.push({...P, x, y:R.H-R.ground-h, w}); x+=w+R.gap; }
  return {W:x, H:R.H, places, row:true};
}
const MapHome = {
  on(){ return settings.homeStyle==='map' || (settings.homeStyle===undefined && !window.BHV_TEST); },
  pct(v, of){ return (v/of*100)+'%'; },
  /* cỡ cảnh: vừa khung nếu màn đủ rộng; màn hẹp (iPhone dọc) thì theo chiều cao và kéo ngang */
  // chỗ còn lại: tới đáy khung #tiles trừ phần đệm dưới (chừa chỗ cho gấu), không quá đáy màn
  room(scroll){ const r=scroll.getBoundingClientRect(), host=scroll.parentElement, hb=host.getBoundingClientRect(), pb=parseFloat(getComputedStyle(host).paddingBottom)||0;
    return {W:Math.max(1, r.width), H:Math.max(1, Math.min(innerHeight-6, hb.bottom-pb) - r.top)}; },
  useRow(scroll){ const {W,H}=this.room(scroll); return H<380 && W>H*1.5; },   // khung thấp và rộng: một hàng
  fit(scroll, scene, Lay){
    const {W,H}=this.room(scroll);
    let s;
    if(Lay.row) s=Math.min(H/Lay.H, 0.8);
    else { s=Math.min(W/Lay.W, H/Lay.H); if(s<0.42) s=Math.min(Math.max(H/Lay.H, 0.42), 0.8); }
    scene.style.width=Math.round(Lay.W*s)+'px'; scene.style.height=Math.round(Lay.H*s)+'px'; scene.style.setProperty('--s', s.toFixed(3));
    scroll.style.height=Math.min(Math.round(Lay.H*s)+4, Math.round(H))+'px';
    return s;
  },
  render(box, tile){
    box.classList.add('maphome');
    const scroll=el('div','map-scroll'), scene=el('div','map-scene');
    box.appendChild(scroll);   // gắn trước để đo khung còn lại, chọn bố cục
    const Lay=mapLayout(this.useRow(scroll)); scroll.classList.toggle('map-row', Lay.row);
    const bg=el('img','map-bg'); bg.src=MAP.dir+MAP.bg; bg.alt=''; bg.draggable=false; scene.appendChild(bg);
    // chuyển động nhẹ: mây trôi, khói ống khói (chỉ transform/opacity; tắt khi máy bật giảm chuyển động)
    for(let i=0;i<3;i++){ const c=el('span','map-cloud'); c.style.top=(4+i*9)+'%'; c.style.animationDelay=(-i*23)+'s'; c.style.setProperty('--cs', (0.8+i*0.25).toFixed(2)); scene.appendChild(c); }
    const L=homeLayout();
    for(const P of Lay.places){
      const h=P.w/P.ar, spot=el('div','map-place mp-'+P.id);   // tiền tố mp- (không trùng .map-learn, .map-q…)
      spot.style.left=this.pct(P.x, Lay.W); spot.style.top=this.pct(P.y, Lay.H); spot.style.width=this.pct(P.w, Lay.W); spot.style.height=this.pct(h, Lay.H);
      const im=el('img','map-art'); im.src=MAP.dir+P.file; im.alt=''; im.draggable=false; spot.appendChild(im);
      const D=L.find(d=>d.id===P.id);
      if(D){ const ids=doorGames(D.id); if(!ids.length) continue;
        const b=el('button','map-hit'); b.dataset.id=D.id; b.setAttribute('aria-label', tr(D.vi, D.en)); spot.appendChild(b);
        const chip=el('span','map-chip', `<b>${D.ic}</b> ${tr(D.vi, D.en)}`); chip.style.setProperty('--hc', deepBg(D.c)); spot.appendChild(chip);
        const nw=ids.filter(id=>NewTag.is(id)).length; if(nw) spot.appendChild(el('span','newtag map-new', nw>1 ? tr(`🆕 ${nw} trò mới`, `🆕 ${nw} new`) : tr('🆕 Trò mới','🆕 New')));
        b.onclick=()=>{ sfx.boing(); animateOnce(spot, 'map-pop'); openDoor(D.id); };
      }
      else if(P.id==='learn'){ if(!this.board(spot)) spot.classList.add('map-quiet'); }
      else if(P.id==='quest'){ if(!this.quest(spot)) spot.classList.add('map-quiet'); }
      else if(P.id==='corner'){
        if(!(Corner.has('color') || Corner.has('princess') || Corner.has('design'))) continue;
        const C=MAP.CORNER, b=el('button','map-hit'); b.dataset.id='corner'; b.setAttribute('aria-label', tr(C.vi, C.en)); spot.appendChild(b);
        const chip=el('span','map-chip', `<b>${C.ic}</b> ${tr(C.vi, C.en)}`); chip.style.setProperty('--hc', deepBg('#e07a8f')); spot.appendChild(chip);
        for(let i=0;i<3;i++){ const sm=el('span','map-smoke'); sm.style.animationDelay=(i*1.3)+'s'; spot.appendChild(sm); }
        b.onclick=()=>{ sfx.boing(); currentDoor='corner'; renderHome(); };
      }
      scene.appendChild(spot);
    }
    scroll.appendChild(scene);
    const s=this.fit(scroll, scene, Lay);
    if(scene.offsetWidth>scroll.clientWidth+2) scroll.scrollLeft=0;   // màn hẹp: bắt đầu từ bên trái (trường học / bảng Học tiếp)
    clearTimeout(this._rz); this._onrz && removeEventListener('resize', this._onrz);
    // xoay máy: đổi giữa bản đồ và một hàng thì vẽ lại, không thì chỉ co giãn
    this._onrz=()=>{ clearTimeout(this._rz); this._rz=setTimeout(()=>{ if(!scroll.isConnected) return; if(this.useRow(scroll)!==Lay.row) renderHome(); else this.fit(scroll, scene, Lay); }, 120); };
    addEventListener('resize', this._onrz);
    if(!scroll.getBoundingClientRect().width) this.whenShown(scroll);
    return s;
  },
  /* vẽ lúc màn chính đang ẩn (đóng trang bố mẹ, đổi bé…) thì đo ra 0 và bản đồ cao 1px – màn trắng trơn.
     Chờ khung hiện ra rồi đo lại (đổi bố cục nếu cần). */
  whenShown(scroll){
    const go=()=>{ if(!scroll.isConnected) return true; if(!scroll.getBoundingClientRect().width) return false; this._onrz(); return true; };
    if(window.ResizeObserver){ const ro=new ResizeObserver(()=>{ if(go()) ro.disconnect(); }); ro.observe(scroll); }
    else { const tick=()=>{ if(!go()) setTimeout(tick, 250); }; setTimeout(tick, 250); }
  },
  /* 📋 bảng tin: Học tiếp (bé chạm là gấu dẫn vào bài) + 🐢🐰🦁 bé tự chọn mức */
  board(spot){
    const nx=Path.plan(); if(!nx) return false;
    const G=GAMES[nx.game], card=el('div','map-board');
    const go=el('button','map-learn', `<span class="mbic">▶️</span><span class="mbt">${tr('Học tiếp','Keep learning')}</span><span class="mbwhy">${G.ic} ${tr(G.vi,G.en)}${nx.topic ? ' · '+Path.esc(nx.topic) : ''}</span>`);
    go.onclick=()=>{ if(Path.busy) return; sfx.boing(); go.classList.add('going'); Path.go(true); };
    const md=el('div','map-mode'), cm=Path.mode();
    [['easy','🐢','Dễ','Easy'],['mid','🐰','Vừa sức','Just right'],['hard','🦁','Thử thách','Challenge']].forEach(([id,ic,vi,en])=>{
      const m=el('button','lnm'+(id===cm?' on':''), ic); m.dataset.m=id; m.setAttribute('aria-label', tr(vi,en)); m.title=tr(vi,en);
      m.onclick=()=>{ if(Path.busy) return; sfx.tap(); Path.setMode(id); say(tr(vi,en)); renderHome(); }; md.appendChild(m); });
    card.append(go, md); spot.appendChild(card); return true;
  },
  /* cột mốc: 3 việc hôm nay trên 3 mũi tên, xong thì có ✅ */
  quest(spot){
    const picks=Quest.active().filter(id=>GAMES[id]); if(!picks.length) return false;
    const done=todayDone(), dn=picks.filter(id=>done.includes(id)).length;
    picks.slice(0,3).forEach((id,i)=>{ const G=GAMES[id], b=el('button','map-q map-q'+i+(done.includes(id)?' done':''), `<span>${G.ic}</span>${done.includes(id)?'<i>✅</i>':''}`);
      b.dataset.id=id; b.setAttribute('aria-label', tr(G.vi,G.en)); b.onclick=()=>{ sfx.boing(); openGame(id); }; spot.appendChild(b); });
    const chip=el('button','map-chip map-qchip', `<b>🎯</b> ${tr('Nhiệm vụ','Quests')} ${dn}/${picks.length}`); chip.style.setProperty('--hc', deepBg('#d9925b'));
    chip.onclick=()=>say([dn>=picks.length ? tr('Hôm nay bé làm xong nhiệm vụ rồi, giỏi quá!','You finished today\'s quests, well done!') : tr('Hôm nay bé làm ba nhiệm vụ này nhé!','Let\'s do these three quests today!')]);
    spot.appendChild(chip);
    if(Reward.on() && Quest.goldReady()){ const gb=el('button','qgold map-gold','🏆'); gb.setAttribute('aria-label', tr('Mở rương vàng','Open the golden chest')); gb.onclick=()=>{ sfx.boing(); Reward.showGold(); }; spot.appendChild(gb); }
    return true;
  }
};
