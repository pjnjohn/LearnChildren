'use strict';
/* =========================================================
   🎬 STUDIO – CAMERA AI (bản 166)
   - Đồ bám đúng chỗ trên mặt (at: 'nose' | 'lipTop' | 'mouth' | ['cheekL','cheekR'] …, dùng pts từ js/studio-face-calc.js),
     xoay theo đầu (yaw: quay trái/phải thì đồ hẹp lại như thật).
   - Đồ mới vẽ bằng code (sắc nét, không cần hình AI): mũi heo, mũi cún (há miệng thì thè lưỡi), ria mép.
   - ✨ Phép màu theo nét mặt (nhóm 'fx', nằm trong thẻ 😎): há miệng ra tim / cầu vồng, nháy mắt ra lấp lánh, cười tươi ra pháo giấy.
     Hạt vẽ lên canvas nên có trong clip. Tối đa FX_MAX hạt. Không nhận diện được mặt (kéo tay) thì thỉnh thoảng tự bắn nhẹ.
   Mọi thứ chạy trên máy, không gửi hình đi đâu.
   ========================================================= */
const STUDIO_ITEMS2 = [
  {id:'nose-pig',    group:'nose', tab:'face', at:'nose',   w:0.36, dy:0.02,  vi:'mũi heo',   en:'pig nose',   ipa:'/pɪɡ noʊz/',     ic:'🐷', c:'#f7a8b8'},
  {id:'nose-puppy',  group:'nose', tab:'face', at:'nose',   w:0.32, dy:0,     vi:'mũi cún',   en:'puppy nose', ipa:'/ˈpʌpi noʊz/',   ic:'🐶', c:'#3a2c2c', tongue:true},
  {id:'mustache',    group:'nose', tab:'face', at:'lipTop', w:0.6,  dy:-0.04, vi:'ria mép',   en:'mustache',   ipa:'/ˈmʌstæʃ/',      ic:'👨', c:'#5a3b2a'},
  {id:'fx-hearts',   group:'fx', tab:'face', trig:'mouth', vi:'há miệng ra trái tim', en:'open your mouth for hearts',  ipa:'/hɑːrts/',    ic:'💖', c:'#ffd3e2'},
  {id:'fx-rainbow',  group:'fx', tab:'face', trig:'mouth', vi:'há miệng ra cầu vồng', en:'open your mouth for a rainbow', ipa:'/ˈreɪnboʊ/', ic:'🌈', c:'#d8ecff'},
  {id:'fx-sparkle',  group:'fx', tab:'face', trig:'blink', vi:'nháy mắt ra lấp lánh', en:'blink for sparkles',          ipa:'/ˈspɑːrkəlz/', ic:'🌟', c:'#fff3c4'},
  {id:'fx-confetti', group:'fx', tab:'face', trig:'smile', vi:'cười tươi ra pháo giấy', en:'smile for confetti',       ipa:'/kənˈfeti/',  ic:'🎊', c:'#e6dcff'}
];
const STUDIO_DRAG0_2 = {nose:{x:0.5, y:0.5, s:0.14}};

/* hình vẽ bằng code: trả canvas (nền trong suốt) */
const STUDIO_DRAWN = {
  'nose-pig'(){ const c=studioCanvas(256, 190), x=c.getContext('2d');
    const g=x.createRadialGradient(110, 70, 10, 128, 95, 130); g.addColorStop(0, '#ffd0da'); g.addColorStop(1, '#f28aa3');
    x.fillStyle=g; x.strokeStyle='#d86a86'; x.lineWidth=8; x.beginPath(); x.ellipse(128, 95, 118, 85, 0, 0, Math.PI*2); x.fill(); x.stroke();
    x.fillStyle='#b9476a'; [[88, 1],[168, -1]].forEach(([cx, k])=>{ x.beginPath(); x.ellipse(cx, 98, 20, 34, k*0.18, 0, Math.PI*2); x.fill(); });
    x.fillStyle='rgba(255,255,255,.6)'; x.beginPath(); x.ellipse(92, 52, 30, 12, -0.3, 0, Math.PI*2); x.fill(); return c; },
  'nose-puppy'(){ const c=studioCanvas(256, 200), x=c.getContext('2d');
    x.fillStyle='#2d2226'; x.beginPath(); x.moveTo(128, 186); x.bezierCurveTo(60, 160, 8, 96, 22, 50); x.bezierCurveTo(40, 6, 216, 6, 234, 50); x.bezierCurveTo(248, 96, 196, 160, 128, 186); x.fill();
    x.fillStyle='rgba(255,255,255,.55)'; x.beginPath(); x.ellipse(96, 50, 38, 16, -0.2, 0, Math.PI*2); x.fill();
    x.fillStyle='rgba(255,255,255,.3)'; x.beginPath(); x.ellipse(170, 58, 16, 8, 0.3, 0, Math.PI*2); x.fill(); return c; },
  'mustache'(){ const c=studioCanvas(320, 130), x=c.getContext('2d');
    x.fillStyle='#5a3b2a'; x.beginPath(); x.moveTo(160, 40);
    x.bezierCurveTo(130, 10, 70, 20, 50, 60); x.bezierCurveTo(34, 92, 6, 96, 4, 70); x.bezierCurveTo(0, 116, 70, 124, 110, 96); x.bezierCurveTo(132, 82, 150, 74, 160, 70);
    x.bezierCurveTo(170, 74, 188, 82, 210, 96); x.bezierCurveTo(250, 124, 320, 116, 316, 70); x.bezierCurveTo(314, 96, 286, 92, 270, 60); x.bezierCurveTo(250, 20, 190, 10, 160, 40); x.fill();
    x.strokeStyle='rgba(255,255,255,.25)'; x.lineWidth=5; x.beginPath(); x.moveTo(140, 44); x.quadraticCurveTo(100, 34, 72, 56); x.moveTo(180, 44); x.quadraticCurveTo(220, 34, 248, 56); x.stroke(); return c; }
};
function studioCanvas(w, h){ const c=document.createElement('canvas'); c.width=w; c.height=h; return c; }

/* vị trí một món theo điểm trên mặt (bản 166). Mặt cũ (không có pts) hay món không khai at thì dùng studioAnchor như trước.
   Trả mảng vị trí (gò má: hai chỗ); mỗi vị trí {x, y, s, rot, sx} – sx: quay đầu thì hẹp lại */
function studioAnchors(item, face, W, H){
  const sx=face.yaw!=null ? Math.max(0.35, Math.cos(face.yaw)) : 1;
  const ats=item.at ? [].concat(item.at) : null;
  if(!ats || !face.pts || !ats.every(k=>face.pts[k])) return [Object.assign(studioAnchor(item, face, W, H), {sx})];
  const fw=face.w*W, rot=face.rot||0, off=(item.ady!=null ? item.ady : STUDIO_ITEMS2.includes(item) ? (item.dy||0) : 0)*fw, w=item.aw||item.w||1;   // món cũ: dy tính từ mắt nên bỏ khi đã bám điểm
  return ats.map(k=>{ const p=face.pts[k]; return {x:p.x*W - Math.sin(rot)*off, y:p.y*H + Math.cos(rot)*off, s:w*fw, rot, sx}; });
}

/* ---------- ✨ phép màu: hạt bay ---------- */
const FX_MAX = 160;
const StudioFx = {
  parts:[], last:0, prev:[], idle:0,
  reset(){ this.parts=[]; this.last=0; this.prev=[]; this.idle=0; },
  // mỗi khung: faces = các mặt (đã lên toạ độ canvas 0–1, có ex) hoặc rỗng; drag = vị trí mặt khi kéo tay
  step(ctx, W, H, id, faces, drag, tongue){
    const now=performance.now(), dt=this.last ? Math.min(0.05, (now-this.last)/1000) : 0.016; this.last=now;
    const calm=window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, rate=calm ? 0.5 : 1;
    const it=id && STUDIO_ITEMS2.find(x=>x.id===id);
    if(it){
      if(faces.length) faces.forEach((f, i)=>this.trigger(it, f, this.prev[i], W, H, dt*rate));
      else if(drag){ this.idle+=dt; if(this.idle>1.6){ this.idle=0; this.burst(it, drag, W, H, calm ? 4 : 8); } }
    }
    this.prev=faces.map(f=>f.ex || null);
    if(tongue) faces.forEach(f=>this.tongue(ctx, f, W, H, now));
    // cập nhật + vẽ hạt
    const P=this.parts; let j=0;
    for(let i=0;i<P.length;i++){ const p=P[i]; p.t+=dt; if(p.t>=p.life) continue;
      p.vy+=p.g*dt; p.x+=p.vx*dt; p.y+=p.vy*dt; p.r+=p.spin*dt; this.drawPart(ctx, p); P[j++]=p; }
    P.length=j;
  },
  add(p){ if(this.parts.length>=FX_MAX) this.parts.shift(); this.parts.push(Object.assign({t:0, g:0, spin:0, r:0}, p)); },
  // nét mặt → bắn hạt. Há miệng: bắn liên tục khi đang há; nháy mắt / cười: bắn một chùm khi vừa bắt đầu
  trigger(it, f, prev, W, H, dt){
    const e=f.ex; if(!e || !f.pts) return; const fw=f.w*W, pe=prev || {mouth:0, blink:0, smile:0};
    if(it.trig==='mouth' && e.mouth>0.35){ this._acc=(this._acc||0)+dt*(it.id==='fx-rainbow' ? 30 : 9)*(0.6+e.mouth);
      while(this._acc>=1){ this._acc--; this.emit(it.id, f.pts.mouth.x*W, f.pts.mouth.y*H, fw, f); } }
    if(it.trig==='blink' && e.blink>0.55 && pe.blink<=0.55){ [f.pts.eyeL, f.pts.eyeR].forEach(p=>{ for(let k=0;k<7;k++) this.emit(it.id, p.x*W, p.y*H, fw, f); }); }
    if(it.trig==='smile' && e.smile>0.6 && pe.smile<=0.6){ for(let k=0;k<26;k++) this.emit(it.id, f.pts.top.x*W, f.pts.top.y*H, fw, f); }
    if(it.trig==='smile' && e.smile>0.6){ this._acc2=(this._acc2||0)+dt*10; while(this._acc2>=1){ this._acc2--; this.emit(it.id, f.pts.top.x*W, f.pts.top.y*H, fw, f); } }
  },
  // kéo tay: không đọc được nét mặt, thỉnh thoảng bắn một chùm nhẹ quanh chỗ mặt
  burst(it, pos, W, H, n){ const fw=pos.s*W*1.6; for(let k=0;k<n;k++) this.emit(it.id, pos.x*W, pos.y*H+fw*0.3, fw, null); },
  emit(id, x, y, fw, f){
    const R=Math.random, dir=f && f.yaw ? Math.sin(f.yaw) : 0;
    if(id==='fx-hearts') this.add({kind:'heart', x, y, vx:(R()-0.5)*fw*0.9+dir*fw*0.6, vy:-fw*(0.5+R()*0.7), g:-fw*0.15, s:fw*(0.08+R()*0.07), life:1.6+R()*0.6, c:['#ff5c8a','#ff8fb1','#ff3d6e','#ffb3c9'][R()*4|0], spin:(R()-0.5)*1.5});
    else if(id==='fx-rainbow'){ this._hue=((this._hue||0)+1)%6; this.add({kind:'dot', x, y, vx:dir*fw*1.2+(R()-0.5)*fw*0.15, vy:fw*(0.9+R()*0.2), g:fw*0.6, s:fw*0.09, grow:fw*0.08, life:1.1, c:['#ff5a5a','#ffa64d','#ffe14d','#5fd068','#4da6ff','#9b6bff'][this._hue]}); }
    else if(id==='fx-sparkle') this.add({kind:'star', x:x+(R()-0.5)*fw*0.3, y:y+(R()-0.5)*fw*0.2, vx:(R()-0.5)*fw*1.4, vy:(R()-0.5)*fw*1.4-fw*0.3, g:fw*0.4, s:fw*(0.05+R()*0.05), life:0.9+R()*0.4, c:['#fff3a6','#ffffff','#ffd84d','#bfe8ff'][R()*4|0], spin:(R()-0.5)*6});
    else if(id==='fx-confetti') this.add({kind:'paper', x:x+(R()-0.5)*fw*2.2, y:y-fw*0.2, vx:(R()-0.5)*fw*1.6, vy:-fw*(0.4+R()*0.9), g:fw*1.6, s:fw*(0.05+R()*0.04), life:1.8+R()*0.6, c:['#ff6b9a','#ffd23f','#5ecbf2','#7ed957','#b388ff','#ff9f43'][R()*6|0], spin:(R()-0.5)*12});
  },
  drawPart(ctx, p){
    const k=p.t/p.life, a=k<0.15 ? k/0.15 : 1-Math.max(0, (k-0.6)/0.4), s=p.s+(p.grow||0)*k;
    ctx.save(); ctx.globalAlpha=Math.max(0, a); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle=p.c;
    if(p.kind==='heart'){ ctx.beginPath(); ctx.moveTo(0, s*0.35); ctx.bezierCurveTo(-s*1.1, -s*0.35, -s*0.5, -s*1.15, 0, -s*0.5); ctx.bezierCurveTo(s*0.5, -s*1.15, s*1.1, -s*0.35, 0, s*0.35); ctx.fill(); }
    else if(p.kind==='dot'){ ctx.beginPath(); ctx.arc(0, 0, s, 0, Math.PI*2); ctx.fill(); }
    else if(p.kind==='star'){ ctx.beginPath(); for(let i=0;i<8;i++){ const r=i%2 ? s*0.3 : s, an=i*Math.PI/4; ctx.lineTo(Math.cos(an)*r, Math.sin(an)*r); } ctx.closePath(); ctx.fill(); }
    else { ctx.fillRect(-s, -s*0.45, s*2, s*0.9); }
    ctx.restore();
  },
  // mũi cún: há miệng thì thè lưỡi (to dần theo độ há, ve vẩy nhẹ)
  tongue(ctx, f, W, H, now){
    if(!f.ex || !f.pts || f.ex.mouth<0.3) return; const fw=f.w*W, m=f.pts.mouth, k=Math.min(1, (f.ex.mouth-0.3)/0.4), L=fw*(0.12+0.22*k), w=fw*0.16;
    ctx.save(); ctx.translate(m.x*W, m.y*H); ctx.rotate((f.rot||0)+0.12*Math.sin(now/180)); ctx.scale(f.yaw!=null ? Math.max(0.35, Math.cos(f.yaw)) : 1, 1);
    ctx.fillStyle='#ff7d9c'; ctx.strokeStyle='#e0577b'; ctx.lineWidth=Math.max(1.5, fw*0.012);
    ctx.beginPath(); ctx.moveTo(-w, 0); ctx.lineTo(-w, L*0.6); ctx.quadraticCurveTo(-w, L, 0, L); ctx.quadraticCurveTo(w, L, w, L*0.6); ctx.lineTo(w, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, L*0.15); ctx.lineTo(0, L*0.7); ctx.stroke(); ctx.restore();
  }
};
