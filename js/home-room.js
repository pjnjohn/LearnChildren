'use strict';
/* =========================================================
   🏠 NHÀ CỦA BÉ – căn phòng toàn màn hình (bản 218, NB1). Kế hoạch: docs/superpowers/plans/2026-12-18-nha-cua-be.md
   - Cảnh vẽ bằng code một lần vào canvas (tường giấy dán rất nhạt, sàn gỗ, cửa sổ có rèm, kệ, giường, bể cá, giá sách, thảm),
     cùng bảng màu pastel EW4. Chỉ vẽ lại khi đổi cỡ / sáng–tối.
   - Món chạm được là NÚT HTML đặt tuyệt đối trên canvas (≥ 64 px, có aria-label song ngữ) – không bắt chạm theo toạ độ canvas.
   - Tường tranh 6 khung: tranh bé tô (Art.list, ảnh nhỏ, revoke khi rời). Khung trống: nét đứt + ➕ → Phòng vẽ.
     Chạm tranh → khung xem lớn ngay trong phòng (không .pop): 🖌️ Tô tiếp / ↩️. Kéo tranh sang khung khác để đổi chỗ (store 'corner'.wall).
   - Gấu rối giấy (EnFig) ngồi trên giường, nháy mắt. Chạm gấu → nói lời nhờ (Corner.askText). Món gấu nhờ hiện mờ đúng chỗ nó sẽ ở.
   - Kệ: công chúa, căn phòng Bé thiết kế, màn bé dựng, lọ sticker. Chưa có thì hình mờ + ➕ mở đúng trò.
   - Bé mới chưa làm gì: phòng vẫn đủ đồ mặc định, chỉ khung tranh và kệ là hình mờ ➕.
   - Máy dọc (bề ngang < 700): một cột cuộn – tường tranh, kệ + bể cá, giường + giá sách.
   Dữ liệu và lời nhờ dùng lại Corner (corner.js).
   ========================================================= */
const HomeRoom = {
  urls:[], cvs:[],
  free(){ this.urls.forEach(u=>{ try{ URL.revokeObjectURL(u); }catch(e){} }); this.urls=[]; this.cvs.forEach(c=>{ c.width=c.height=0; }); this.cvs=[]; clearTimeout(this.bt); },
  /* bố cục theo khung toạ độ cảnh: ngang 1600×1000, dọc 1000×1960 */
  lay(portrait){
    if(!portrait){
      const F=[]; for(let r=0;r<2;r++) for(let c=0;c<3;c++) F.push({x:100+c*236, y:70+r*200, w:200, h:160});
      return {W:1600, H:1000, floor:690, frames:F, win:{x:1150, y:50, w:340, h:300}, plank:{x:850, y:600, w:690}, slots:[0,1,2,3].map(i=>({x:870+i*166, y:440, w:150, h:156})),
        bed:{x:50, y:720, w:540, h:230}, bear:{x:430, y:800, h:300}, tank:{x:660, y:640, w:250, h:160}, table:{x:690, y:800, w:190, h:150}, books:{x:1170, y:640, w:370, h:320}, rug:{x:860, y:955, rx:250, ry:34}, lamp:{x:610, y:640}};
    }
    const F=[]; for(let r=0;r<3;r++) for(let c=0;c<2;c++) F.push({x:110+c*420, y:60+r*300, w:360, h:260});
    return {W:1000, H:1960, floor:1500, frames:F, win:null, plank:{x:60, y:1300, w:880}, slots:[0,1,2,3].map(i=>({x:80+i*215, y:1110, w:195, h:186})),
      bed:{x:40, y:1560, w:520, h:240}, bear:{x:400, y:1640, h:300}, tank:{x:620, y:1500, w:320, h:180}, table:{x:660, y:1680, w:240, h:150}, books:{x:600, y:1840, w:0, h:0}, rug:{x:500, y:1920, rx:330, ry:30}, lamp:null};
  },
  /* ---------- vẽ lớp tĩnh ---------- */
  paint(cv, L, dark){
    const dpr=Math.min(2, window.devicePixelRatio||1), cw=cv.clientWidth||cv.parentElement.clientWidth||800, s=cw/L.W;
    cv.width=Math.round(cw*dpr); cv.height=Math.round(L.H*s*dpr); const x=cv.getContext('2d'); x.setTransform(s*dpr,0,0,s*dpr,0,0);
    const C=dark ? {wall:'#2c2946', dot:'#363258', floor:'#4a3a34', plank:'#5a463d', line:'#3e302b', wood:'#7a5a48', sky:'#26305a', cur:'#7c4f6a', bed:'#4d6a96', pil:'#d9d2ea', bk:['#7a5c8f','#4f7a8f','#8f6a4f','#5f8f6a','#8f4f5f'], tank:'#2f5878', sand:'#7a6a4a', rug:'#4b3f6a'}
                : {wall:'#fff4e6', dot:'#fbe6d2', floor:'#e9c9a0', plank:'#d9b183', line:'#cfa678', wood:'#b98657', sky:'#cfe9ff', cur:'#f7b6c8', bed:'#a9c8f2', pil:'#ffffff', bk:['#f6a6a6','#a6c8f6','#f6d77a','#a6e0b8','#c9b3ff'], tank:'#bfe6fb', sand:'#f1dca6', rug:'#e7d3f5'};
    x.fillStyle=C.wall; x.fillRect(0,0,L.W,L.floor);
    x.fillStyle=C.dot; for(let yy=30;yy<L.floor;yy+=60) for(let xx=(yy/60%2)*30+20;xx<L.W;xx+=60){ x.beginPath(); x.arc(xx,yy,5,0,7); x.fill(); }   // giấy dán tường chấm nhỏ
    x.fillStyle=C.floor; x.fillRect(0,L.floor,L.W,L.H-L.floor);
    x.strokeStyle=C.line; x.lineWidth=3; for(let yy=L.floor+40;yy<L.H;yy+=48){ x.beginPath(); x.moveTo(0,yy); x.lineTo(L.W,yy); x.stroke(); }
    x.fillStyle=C.wood; x.fillRect(0,L.floor-14,L.W,16);   // chân tường
    // thảm
    x.fillStyle=C.rug; x.beginPath(); x.ellipse(L.rug.x, L.rug.y, L.rug.rx, L.rug.ry, 0, 0, 7); x.fill();
    // cửa sổ có rèm
    if(L.win){ const w=L.win; x.fillStyle=C.wood; x.fillRect(w.x-12,w.y-12,w.w+24,w.h+24); x.fillStyle=C.sky; x.fillRect(w.x,w.y,w.w,w.h);
      if(dark){ x.fillStyle='#fff6c8'; x.beginPath(); x.arc(w.x+w.w*.7,w.y+w.h*.3,26,0,7); x.fill(); x.fillStyle='#fff'; [[.2,.2],[.4,.5],[.85,.7],[.3,.8]].forEach(([a,b])=>{ x.beginPath(); x.arc(w.x+w.w*a,w.y+w.h*b,3,0,7); x.fill(); }); }
      else { x.fillStyle='#fff'; [[.3,.35,40],[.45,.32,30],[.7,.55,34]].forEach(([a,b,r])=>{ x.beginPath(); x.arc(w.x+w.w*a,w.y+w.h*b,r,0,7); x.fill(); }); }
      x.strokeStyle=C.wood; x.lineWidth=10; x.beginPath(); x.moveTo(w.x+w.w/2,w.y); x.lineTo(w.x+w.w/2,w.y+w.h); x.moveTo(w.x,w.y+w.h/2); x.lineTo(w.x+w.w,w.y+w.h/2); x.stroke();
      x.fillStyle=C.cur; [[w.x-30, 1],[w.x+w.w+30, -1]].forEach(([cx, d])=>{ x.beginPath(); x.moveTo(cx,w.y-20); x.quadraticCurveTo(cx+d*70,w.y+w.h*.5,cx+d*20,w.y+w.h+30); x.lineTo(cx-d*20,w.y+w.h+30); x.lineTo(cx-d*20,w.y-20); x.closePath(); x.fill(); });
      x.fillStyle=C.wood; x.fillRect(w.x-50,w.y-30,w.w+100,14); }
    // kệ
    const P=L.plank; x.fillStyle=C.plank; x.fillRect(P.x,P.y,P.w,22); x.fillStyle=C.wood; x.fillRect(P.x+30,P.y+22,16,40); x.fillRect(P.x+P.w-46,P.y+22,16,40);
    // giường
    const B=L.bed; x.fillStyle=C.wood; x.fillRect(B.x,B.y-60,24,B.h+60); x.fillRect(B.x+B.w-24,B.y+30,24,B.h-30);
    x.fillStyle=C.bed; x.beginPath(); x.roundRect ? x.roundRect(B.x+10,B.y+30,B.w-20,B.h-70,26) : x.rect(B.x+10,B.y+30,B.w-20,B.h-70); x.fill();
    x.fillStyle=C.pil; x.beginPath(); x.ellipse(B.x+100,B.y+40,80,34,0,0,7); x.fill();
    x.fillStyle=C.wood; x.fillRect(B.x+10,B.y+B.h-46,B.w-20,22);
    // bàn nhỏ + bể cá
    const T=L.table, K=L.tank; x.fillStyle=C.wood; x.fillRect(T.x,T.y,T.w,18); x.fillRect(T.x+16,T.y+18,14,T.h-18); x.fillRect(T.x+T.w-30,T.y+18,14,T.h-18);
    x.fillStyle=C.tank; x.globalAlpha=.85; x.fillRect(K.x,K.y,K.w,K.h); x.globalAlpha=1; x.fillStyle=C.sand; x.fillRect(K.x,K.y+K.h-26,K.w,26);
    x.strokeStyle='#ffffffaa'; x.lineWidth=5; x.strokeRect(K.x,K.y,K.w,K.h);
    x.fillStyle='#7cc58a'; [[.2,60],[.28,44],[.82,52]].forEach(([a,h])=>{ x.beginPath(); x.ellipse(K.x+K.w*a,K.y+K.h-26-h/2,8,h/2,0,0,7); x.fill(); });
    [[.45,.45,'#ffb25e',1],[.66,.62,'#ff8a80',-1]].forEach(([a,b,c,d])=>{ const fx=K.x+K.w*a, fy=K.y+K.h*b; x.fillStyle=c; x.beginPath(); x.ellipse(fx,fy,22,14,0,0,7); x.fill(); x.beginPath(); x.moveTo(fx-d*18,fy); x.lineTo(fx-d*36,fy-12); x.lineTo(fx-d*36,fy+12); x.closePath(); x.fill(); x.fillStyle='#333'; x.beginPath(); x.arc(fx+d*10,fy-3,3,0,7); x.fill(); });
    // giá sách
    const S=L.books; if(S.w){ x.fillStyle=C.wood; x.fillRect(S.x,S.y,S.w,S.h); x.fillStyle=C.plank; for(let r=0;r<3;r++){ const yy=S.y+16+r*(S.h-20)/3; x.fillRect(S.x+14,yy,S.w-28,(S.h-20)/3-16);
        let bx=S.x+24; for(let i=0;bx<S.x+S.w-40;i++){ const bw=22+(i*7%14), bh=(S.h-20)/3-30-(i*13%20); x.fillStyle=C.bk[(i+r)%C.bk.length]; x.fillRect(bx,yy+(S.h-20)/3-16-bh,bw,bh); bx+=bw+6; } x.fillStyle=C.plank; } }
    // đèn bàn cạnh giường
    if(L.lamp){ const A=L.lamp; x.fillStyle=C.wood; x.fillRect(A.x-6,A.y+40,12,70); x.fillRect(A.x-34,A.y+106,68,12); x.fillStyle=dark ? '#ffe7a0' : '#ffd8a8'; x.beginPath(); x.moveTo(A.x-40,A.y+44); x.lineTo(A.x+40,A.y+44); x.lineTo(A.x+24,A.y); x.lineTo(A.x-24,A.y); x.closePath(); x.fill(); }
  },
  pos(n, r, L){ const p=v=>(v*100).toFixed(3)+'%'; n.style.left=p(r.x/L.W); n.style.top=p(r.y/L.H); n.style.width=p(r.w/L.W); n.style.height=p(r.h/L.H); },
  btn(cls, label, fn){ const b=el('button','hr-it '+cls); b.setAttribute('aria-label', label); if(fn) b.onclick=e=>{ if(b.dataset.dragged){ delete b.dataset.dragged; return; } sfx.boing(); fn(e); }; return b; },
  /* ---------- dựng phòng ---------- */
  render(){
    this.free();
    const canPaint=Corner.has('color'), canPr=Corner.has('princess'), canDz=Corner.has('design'), canLg=Corner.has('logic');
    const portrait=(document.getElementById('tiles')||document.body).clientWidth<700, L=this.lay(portrait), dark=document.documentElement.dataset.mode==='dark';
    const room=el('section','hroom'+(portrait ? ' hr-port' : '')); room.setAttribute('aria-label', tr('Nhà của bé','My house'));
    room.style.aspectRatio=L.W+' / '+L.H;
    const cv=el('canvas','hr-bg'); room.appendChild(cv); this.cvs.push(cv);
    /* khung ngang: vừa phần màn còn lại dưới thanh trên (đo chỗ phòng bắt đầu), không cắt đáy */
    requestAnimationFrame(()=>{ if(!room.isConnected) return; if(!portrait) room.style.setProperty('--hr-top', Math.max(80, Math.round(room.getBoundingClientRect().top+(window.scrollY||0)))+'px'); this.paint(cv, L, dark); });
    // ---- gấu rối giấy ngồi trên giường, nháy mắt ----
    const bear=this.btn('hr-bear', tr('Bạn gấu','Bear'), ()=>{ animateOnce(bear,'hr-hop'); say(cur ? Corner.askText(cur) : tr('Đây là nhà của bé. Bé làm gì đẹp, tớ bày hết ở đây!','This is your house. Everything you make goes here!')); });
    const bw=L.bear.h*0.9; this.pos(bear, {x:L.bear.x-bw/2, y:L.bear.y-L.bear.h, w:bw, h:L.bear.h}, L);
    const bc=el('canvas'); bear.appendChild(bc); this.cvs.push(bc);
    const drawBear=blink=>{ if(!bc.isConnected || typeof EnFig!=='object') return; const W=bc.clientWidth||100, H=bc.clientHeight||120, d=Math.min(2, devicePixelRatio||1); bc.width=W*d; bc.height=H*d;
      const x=bc.getContext('2d'); x.setTransform(d,0,0,d,0,0); try{ EnFig.draw(x, 'bear', {x:W/2, y:H*.98, h:H*.84, facing:1, pose:'idle', t:0.4, st:{bn: blink ? 0.35 : 99}}); }catch(e){} };
    const blinkLoop=()=>{ drawBear(true); setTimeout(()=>drawBear(false), 150); this.bt=setTimeout(blinkLoop, 3000+Math.random()*3000); };
    requestAnimationFrame(()=>{ drawBear(false); this.bt=setTimeout(blinkLoop, 3500); });
    room.appendChild(bear);
    // ---- kệ ----
    const shelf=[];
    const slot=(i, cls, label, has, game, fill)=>{ const b=this.btn('hr-slot '+cls+(has ? '' : ' hr-empty'), label, ()=>openGame(game)); this.pos(b, L.slots[i], L); if(has) fill(b); else b.innerHTML=`<span class="hr-ghost">${cls==='hr-pr' ? '👸' : cls==='hr-dz' ? '🛋️' : cls==='hr-lv' ? '🧩' : '🫙'}</span><span class="hr-plus">➕</span>`; room.appendChild(b); shelf[i]=b; return b; };
    const prD=canPr ? Mini.get('princess', null) : null;
    if(canPr) slot(0, 'hr-pr', tr('Công chúa của bé','Your princess'), !!prD, 'princess', b=>{ const c=document.createElement('canvas'); c.width=c.height=160; b.appendChild(c); this.cvs.push(c); setTimeout(()=>{ if(b.isConnected) try{ prDraw(c, prClean(prD)); }catch(e){} }, 60); });
    const Wd=canDz ? (Mini.get('designs', [])||[]) : [];
    if(canDz) slot(1, 'hr-dz', tr('Căn phòng bé thiết kế','Your design'), Wd.length>0, 'design', b=>{ const w=Wd[0], d=w.d||w, th=typeof dzTheme==='function' ? dzTheme(d.theme || w.theme) : null;
      const es=(d.items||[]).slice(0,3).map(it=>it.e).join('') || (d.L ? Object.values(d.L).slice(0,3).join('') : ''); b.innerHTML=`<span class="hr-big">${(th && th.ic) || '🏠'}</span><span class="hr-sm">${es}</span>`; });
    const myLv=canLg && typeof lgMine==='function' ? lgMine() : [];
    if(canLg) { const b=slot(2, 'hr-lv', tr('Màn bé dựng','Your level'), myLv.length>0, 'logic', b=>{ b.appendChild(lgMini(lgUnpack(myLv[0].l))); }); if(myLv.length) b.onclick=()=>{ sfx.boing(); LG.want={mine:myLv[0].id}; openGame('logic'); }; }
    const own=typeof Stk==='object' ? Stk.owned() : [];
    { const b=this.btn('hr-slot hr-stk'+(own.length ? '' : ' hr-empty'), tr('Lọ sticker của bé','Your sticker jar'), ()=>openStickerBook()); this.pos(b, L.slots[3], L);
      b.innerHTML=`<span class="hr-jar"><span>${own.slice(-3).join('') || '✨'}</span></span>`; room.appendChild(b); shelf[3]=b; }
    // ---- tường tranh ----
    const frames=L.frames.map((r, i)=>{ const b=this.btn('hr-frame hr-empty', tr('Khung tranh trống – bé tô một bức nhé','Empty frame – colour a picture'), ()=>openGame('color')); b.dataset.i=i;
      b.innerHTML='<span class="hr-plus">➕</span>'; this.pos(b, r, L); if(!canPaint) b.hidden=true; room.appendChild(b); return b; });
    let cur=null;
    const view=el('div','hr-view'); view.hidden=true; room.appendChild(view);
    const openView=(rec, u, label)=>{ view.innerHTML=''; const im=new Image(); im.src=u; im.alt=label; im.draggable=false;
      const go=el('button','btn hr-go','🖌️ '+tr('Tô tiếp','Keep colouring')), back=el('button','btn hr-back','↩️');
      go.onclick=()=>{ sfx.boing(); Corner.want={pic:rec.pic||'', id:rec.id}; openGame('color'); }; back.onclick=()=>{ sfx.whoosh(); view.hidden=true; };
      const row=el('div','hr-vrow'); row.append(go, back); view.append(im, row); view.hidden=false; say(label); };
    const fillWall=recs=>{
      if(!room.isConnected) return;
      const d=Corner.data(), byId=new Map(recs.map(r=>[r.id, r])), ok=r=>r.thumb && (r.pic ? PICS.some(p=>p.en===r.pic) : true);
      const wall=(Array.isArray(d.wall) ? d.wall : []).filter(id=>byId.has(id) && ok(byId.get(id)));
      recs.filter(ok).forEach(r=>{ if(!wall.includes(r.id)) wall.push(r.id); });
      const shown=wall.slice(0, 6), donePics=recs.map(r=>r.pic).filter(Boolean);
      if(canPaint) shown.forEach((id, i)=>{ const r=byId.get(id), b=frames[i], u=URL.createObjectURL(r.thumb); this.urls.push(u);
        const p=r.pic ? PICS.find(x=>x.en===r.pic) : null, label=p ? tr(p.vi, p.en) : tr('Tranh bé tự vẽ','Your drawing');
        b.className='hr-it hr-frame hr-art'; b.setAttribute('aria-label', label); b.dataset.id=id; b.dataset.pic=r.pic||''; b.innerHTML=''; const im=new Image(); im.alt=''; im.draggable=false; im.src=u; b.appendChild(im);
        b.onclick=()=>{ if(b.dataset.dragged){ delete b.dataset.dragged; return; } sfx.boing(); openView(r, u, label); };
        this.dragFrame(b, frames, id, shown); });
      /* lời nhờ của gấu (như Góc của bé cũ): xong thì cảm ơn, rồi chọn lời nhờ mới; món được nhờ hiện mờ đúng chỗ */
      let a=Corner.askOk(d.ask) ? d.ask : null, thanked=false;
      if(a && Corner.askDone(a, donePics)){ d.n=(+d.n||0)+1; thanked=true;
        const hit=a.t==='pic' ? frames.find(f=>f.dataset.pic===a.pic) : shelf[a.t==='princess' ? 0 : 1];
        if(hit){ hit.classList.add('hr-new'); try{ burstAt(hit, 14); }catch(e){} }
        a=null; sfx.good(); animateOnce(bear,'hr-hop'); later(()=>say(Corner.thanks()), 350); }
      if(!a){ a=Corner.nextAsk(d, donePics); d.ask=a; }
      d.wall=wall; Corner.save(d); cur=a;
      if(a){ const spot=a.t==='pic' ? frames.find(f=>f.classList.contains('hr-empty') && !f.hidden) : shelf[a.t==='princess' ? 0 : 1];
        if(spot && spot.classList.contains('hr-empty')){ spot.classList.add('hr-ask'); spot.setAttribute('aria-label', plain(Corner.askText(a)));
          if(a.t==='pic'){ const p=PICS.find(x=>x.en===a.pic); spot.innerHTML=''; spot.appendChild(Corner.lineThumb(p, 140)); spot.appendChild(el('span','hr-plus','➕')); }
          spot.onclick=()=>Corner.go(a); } }
      room.dataset.ready='1'; if(thanked) room.dataset.thanked='1';
    };
    setTimeout(()=>{ if(!room.isConnected) return; (canPaint ? Promise.resolve(Art.busy).then(()=>Art.list()) : Promise.resolve([])).then(fillWall, ()=>fillWall([])); }, 30);
    // đổi cỡ / xoay máy: vẽ lại lớp tĩnh (một lần sau khi thôi đổi)
    if(window.ResizeObserver){ let lw=0, t=0; const ro=new ResizeObserver(()=>{ if(!room.isConnected){ ro.disconnect(); return; } const w=room.clientWidth; if(Math.abs(w-lw)<4) return; lw=w; clearTimeout(t); t=setTimeout(()=>{ if(room.isConnected){ this.paint(cv, L, document.documentElement.dataset.mode==='dark'); drawBear(false); } }, 200); }); ro.observe(room); }
    return room;
  },
  /* kéo tranh sang khung khác để đổi chỗ (pointer – draggable của core); chạm thì xem lớn */
  dragFrame(b, frames, id, shown){
    let far=0;
    draggable(b, {
      onStart(){ far=0; b.classList.add('hr-drag'); },
      onMove(dx, dy){ far=Math.max(far, Math.hypot(dx, dy)); b.style.translate=dx+'px '+dy+'px'; },
      onDrop(x, y){ b.classList.remove('hr-drag'); b.style.translate=''; if(far<12) return; b.dataset.dragged='1';
        b.style.pointerEvents='none'; const u=document.elementFromPoint(x, y); b.style.pointerEvents='';
        const t=u && u.closest && u.closest('.hr-frame'); if(!t || t===b) return;
        const j=+t.dataset.i, d=Corner.data(), wall=(d.wall||shown).slice(), i=wall.indexOf(id); if(i<0) return;
        wall.splice(i, 1); wall.splice(Math.min(j, wall.length), 0, id); d.wall=wall; Corner.save(d); sfx.drop ? sfx.drop() : sfx.tap(); renderHome(); } });
  }
};
