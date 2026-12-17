'use strict';
/* =========================================================
   🎭 MẶT NẠ DO MẶT BÉ ĐIỀU KHIỂN (bản 174, việc 10 trong reports/Camera quay clip cho bé.md)
   Nhân vật vẽ bằng code che kín mặt bé: bé nháy mắt thì nhân vật nhắm mắt, há miệng thì nhân vật há miệng, cười thì nhân vật cười.
   Dùng cho bé ngại lộ mặt, hoặc muốn quay mà không lộ mặt. Dùng nét mặt đã qua StudioExpr (mức nền từng bé), không lưu gì.
   Không nhận camera / không thấy mặt: mặt nạ đứng ở chỗ bé kéo, tự chớp mắt và nhún theo nhạc.
   ========================================================= */
const STUDIO_MASKS = [
  {id:'mask-cat',   group:'mask', tab:'face', vi:'mặt nạ mèo',    en:'cat mask',   ipa:'/kæt mæsk/',   ic:'🐱', c:'#ffd9b0'},
  {id:'mask-bear',  group:'mask', tab:'face', vi:'mặt nạ gấu',    en:'bear mask',  ipa:'/ber mæsk/',   ic:'🐻', c:'#e8cfb4'},
  {id:'mask-robot', group:'mask', tab:'face', vi:'mặt nạ rô-bốt', en:'robot mask', ipa:'/ˈroʊbɑːt mæsk/', ic:'🤖', c:'#d6e4f0'}
];
if(typeof STUDIO_ITEMS2==='object') STUDIO_ITEMS2.push(...STUDIO_MASKS);
if(typeof STUDIO_DRAG0_2==='object') STUDIO_DRAG0_2.mask={x:0.5, y:0.42, s:0.42};

const StudioMask = {
  /* ex: {mouth, blink, smile} 0–1. Vẽ tại tâm (cx, cy), rộng w, nghiêng rot, co ngang sx (quay đầu) */
  draw(ctx, id, cx, cy, w, rot, sx, ex){
    ex=this.ch(ex || {mouth:0, blink:0, smile:0});
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot||0); ctx.scale((sx||1)*w, w);
    ctx.lineJoin='round'; ctx.lineCap='round';
    if(id==='mask-robot') this.robot(ctx, ex); else this.animal(ctx, id, ex);
    ctx.restore();
  },
  /* bản 176: đọc 16 kênh ARKit (đã qua StudioExpr) theo kiểu soi gương – bên trái màn hình là mắt PHẢI của nhân vật.
     Thiếu kênh (không camera, máy cũ) thì dùng 3 mức chung mouth/blink/smile. */
  ch(ex){ const m=typeof StudioExpr==='object' && StudioExpr.mirror ? StudioExpr.mirror(ex) : ex, n=(v, d)=>typeof v==='number' ? v : d;
    const o=Object.assign({}, ex);
    o.bl=n(m.eyeBlinkRight, ex.blink||0); o.br=n(m.eyeBlinkLeft, ex.blink||0);   // mắt bên trái / bên phải màn hình
    o.sl=n(m.mouthSmileRight, ex.smile||0); o.sr=n(m.mouthSmileLeft, ex.smile||0);
    o.gx=Math.max(-1, Math.min(1, n(m.eyeLookOutLeft, 0)-n(m.eyeLookOutRight, 0)));   // nhìn sang phải màn hình: dương
    o.gy=Math.max(-1, Math.min(1, (n(m.eyeLookDownLeft, 0)+n(m.eyeLookDownRight, 0)-n(m.eyeLookUpLeft, 0)-n(m.eyeLookUpRight, 0))/2));
    o.bi=n(ex.browInnerUp, 0); o.bol=n(m.browOuterUpRight, 0); o.bor=n(m.browOuterUpLeft, 0); o.pk=n(ex.mouthPucker, 0); o.puff=n(ex.cheekPuff, 0);
    return o; },
  brows(ctx, y, gap, ex, col){ ctx.strokeStyle=col; ctx.lineWidth=0.026;
    [[-gap, ex.bol], [gap, ex.bor]].forEach(([x, o])=>{ const up=0.05*Math.max(ex.bi, o), k=Math.sign(x); ctx.beginPath(); ctx.moveTo(x-k*0.06, y-0.02*o-up); ctx.quadraticCurveTo(x, y-0.04-up-0.02*ex.bi, x+k*0.06, y+0.01-up*0.6); ctx.stroke(); }); },
  ell(ctx, x, y, rx, ry, fill){ ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI*2); ctx.fillStyle=fill; ctx.fill(); },
  eyes(ctx, y, gap, ex, col){
    [[-gap, ex.bl], [gap, ex.br]].forEach(([x, b])=>{ const open=Math.max(0, 1-b*1.15), px=x+0.022*ex.gx, py=y+0.025*ex.gy*open;   // từng mắt nhắm riêng, con ngươi nhìn theo bé
      if(open<0.18){ ctx.strokeStyle=col; ctx.lineWidth=0.028; ctx.beginPath(); ctx.arc(x, y-0.02, 0.055, 0.15*Math.PI, 0.85*Math.PI); ctx.stroke(); return; }   // nhắm: một vòng cung
      this.ell(ctx, px, py, 0.055, 0.075*open, col);
      this.ell(ctx, px+0.018, py-0.03*open, 0.016, 0.02*open, '#fff');
    });
  },
  mouth(ctx, y, ex, w){
    const m=ex.mouth, s=ex.smile;
    if(m<=0.12 && ex.pk>0.5){ ctx.strokeStyle='#5a2a35'; ctx.lineWidth=0.026; ctx.beginPath(); ctx.ellipse(0, y+0.01, w*0.35, w*0.42, 0, 0, Math.PI*2); ctx.stroke(); return; }   // chu môi
    if(m>0.12){ const h=0.03+0.16*m;   // há miệng: hình bầu dục tối, có lưỡi
      ctx.beginPath(); ctx.ellipse(0, y+h*0.5, w*(0.9-0.25*m), h, 0, 0, Math.PI*2); ctx.fillStyle='#5a2a35'; ctx.fill();
      ctx.save(); ctx.clip(); this.ell(ctx, 0, y+h*1.25, w*0.6, h*0.6, '#ff8fa3'); ctx.restore(); return; }
    ctx.strokeStyle='#5a2a35'; ctx.lineWidth=0.026; const ul=0.025+0.07*(typeof ex.sl==='number' ? ex.sl : s), ur=0.025+0.07*(typeof ex.sr==='number' ? ex.sr : s);   // khép: miệng chữ W, mỗi khoé cười riêng
    ctx.beginPath(); ctx.moveTo(-w, y-ul*0.6); ctx.quadraticCurveTo(-w*0.5, y+ul, 0, y); ctx.quadraticCurveTo(w*0.5, y+ur, w, y-ur*0.6); ctx.stroke();
  },
  animal(ctx, id, ex){
    const cat=id==='mask-cat', fur=cat ? '#f4a259' : '#a8754d', dark=cat ? '#d9823b' : '#8a5a36', inner=cat ? '#ffc2cf' : '#e9b99a', muz=cat ? '#fff4e6' : '#e8cba8';
    // tai
    if(cat){ [-1, 1].forEach(k=>{ ctx.beginPath(); ctx.moveTo(k*0.42, -0.2); ctx.lineTo(k*0.36, -0.58); ctx.lineTo(k*0.1, -0.38); ctx.closePath(); ctx.fillStyle=fur; ctx.fill();
      ctx.beginPath(); ctx.moveTo(k*0.36, -0.26); ctx.lineTo(k*0.33, -0.48); ctx.lineTo(k*0.17, -0.36); ctx.closePath(); ctx.fillStyle=inner; ctx.fill(); }); }
    else [-1, 1].forEach(k=>{ this.ell(ctx, k*0.34, -0.36, 0.15, 0.15, fur); this.ell(ctx, k*0.34, -0.36, 0.085, 0.085, inner); });
    // đầu
    ctx.beginPath(); ctx.ellipse(0, 0, 0.5, 0.46, 0, 0, Math.PI*2); ctx.fillStyle=fur; ctx.fill(); ctx.strokeStyle=dark; ctx.lineWidth=0.018; ctx.stroke();
    if(cat){ ctx.strokeStyle=dark; ctx.lineWidth=0.03; [[-0.06,-0.42,-0.04,-0.3],[0.06,-0.42,0.04,-0.3],[0,-0.44,0,-0.31]].forEach(([a,b,c,d])=>{ ctx.beginPath(); ctx.moveTo(a,b); ctx.lineTo(c,d); ctx.stroke(); }); }   // vằn trán
    this.ell(ctx, -0.3, 0.12, 0.09, 0.055, 'rgba(255,120,140,.35)'); this.ell(ctx, 0.3, 0.12, 0.09, 0.055, 'rgba(255,120,140,.35)');   // má hồng
    this.ell(ctx, 0, 0.16, 0.25, 0.19, muz);   // mõm
    this.eyes(ctx, -0.07, 0.19, ex, '#2d2433'); this.brows(ctx, -0.17, 0.19, ex, dark);
    ctx.beginPath(); ctx.moveTo(-0.05, 0.06); ctx.lineTo(0.05, 0.06); ctx.lineTo(0, 0.11); ctx.closePath(); ctx.fillStyle=cat ? '#ff7a95' : '#4a3226'; ctx.fill();   // mũi
    this.mouth(ctx, 0.15, ex, 0.09);
    if(cat){ ctx.strokeStyle='rgba(90,60,40,.55)'; ctx.lineWidth=0.012; [-1, 1].forEach(k=>[0.1, 0.15].forEach((y, j)=>{ ctx.beginPath(); ctx.moveTo(k*0.16, y); ctx.lineTo(k*0.42, y-0.04+j*0.06); ctx.stroke(); })); }   // râu
  },
  robot(ctx, ex){
    const t=performance.now()/1000;
    ctx.strokeStyle='#7d8ea3'; ctx.lineWidth=0.025; ctx.beginPath(); ctx.moveTo(0, -0.44); ctx.lineTo(0, -0.58); ctx.stroke();
    this.ell(ctx, 0, -0.6, 0.05, 0.05, (Math.sin(t*4)>0) ? '#ff6b8b' : '#ffb3c2');   // ăng-ten nhấp nháy
    [-1, 1].forEach(k=>{ ctx.fillStyle='#9fb2c6'; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(k*0.5-0.06, -0.12, 0.12, 0.22, 0.04) : ctx.rect(k*0.5-0.06, -0.12, 0.12, 0.22); ctx.fill(); });   // tai
    ctx.beginPath(); if(ctx.roundRect) ctx.roundRect(-0.46, -0.44, 0.92, 0.86, 0.16); else ctx.rect(-0.46, -0.44, 0.92, 0.86);
    ctx.fillStyle='#c9d6e3'; ctx.fill(); ctx.strokeStyle='#7d8ea3'; ctx.lineWidth=0.02; ctx.stroke();
    ctx.beginPath(); if(ctx.roundRect) ctx.roundRect(-0.36, -0.3, 0.72, 0.36, 0.08); else ctx.rect(-0.36, -0.3, 0.72, 0.36); ctx.fillStyle='#2f3d52'; ctx.fill();   // màn mặt
    [[-0.16, ex.bl], [0.16, ex.br]].forEach(([x, bk])=>{ const open=Math.max(0.08, 1-bk*1.15), px=x+0.03*ex.gx, py=0.03*ex.gy; ctx.fillStyle='#5ff0ff'; ctx.shadowColor='#5ff0ff'; ctx.shadowBlur=0.05; ctx.fillRect(px-0.07, py-0.12-0.06*open, 0.14, 0.12*open); ctx.shadowBlur=0; });   // mắt đèn: từng mắt riêng, nhìn theo bé
    const m=ex.mouth, s=ex.smile, n=7;
    for(let i=0;i<n;i++){ const x=-0.24+i*0.08, k=(i-(n-1)/2)/((n-1)/2), lift=s*0.06*k*k, h=0.03+0.13*m*(1-Math.abs(k)*0.5);   // miệng đèn: há thì cao, cười thì hai bên cong lên
      ctx.fillStyle=m>0.12 ? '#ffd84d' : '#8fe3a0'; ctx.fillRect(x-0.028, 0.22-lift-h/2, 0.056, h); }
  },
  /* ảnh nhỏ cho khay (vẽ một lần) */
  thumb(id){ const c=document.createElement('canvas'); c.width=c.height=256; const x=c.getContext('2d'); this.draw(x, id, 128, 140, 190, 0, 1, {mouth:0, blink:0, smile:0.6}); return c; }
};
if(typeof STUDIO_DRAWN==='object') STUDIO_MASKS.forEach(m=>{ STUDIO_DRAWN[m.id]=()=>StudioMask.thumb(m.id); });
