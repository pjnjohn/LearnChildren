'use strict';
/* Tranh công chúa: chân dung (bản 67) – nét mảnh, nhiều chi tiết hơn: mắt có tròng và mi, môi, tóc từng lọn, vương miện đính đá, vòng cổ, váy bèo.
   Vẽ bằng đường cong trong khung đơn vị quanh tâm khuôn mặt (1 đơn vị = R px). Mọi vùng tô được đều là đường khép kín (shape). */
(()=>{
const U=(x,y,R,f,m=1)=>c=>{ c.save(); c.translate(x,y); c.scale(R*m,R); f(c); c.restore(); };
const DARK='#2d2d3a';
/* chế độ có màu (trò Trang điểm công chúa): PAL = bảng màu theo tên vùng, T(tên) đặt vùng sắp vẽ. Tranh tô màu thì PAL = null: vùng được để trống. */
let PAL=null, TONE='';
const T=t=>{ TONE=t; };
/* đường khép kín đối xứng qua trục dọc: nửa phải từ (x0,y0); đoạn [x,y] | [qx,qy,x,y] | [c1x,c1y,c2x,c2y,x,y]; nửa trái tự lật gương */
const sp=(x0,y0,segs)=>c=>{ const C=[]; let px=x0,py=y0; c.moveTo(x0,y0);
  for(const s of segs){ let a; if(s.length===2) a=[px,py,s[0],s[1],s[0],s[1]];
    else if(s.length===4){ const [qx,qy,x,y]=s; a=[px+2/3*(qx-px),py+2/3*(qy-py),x+2/3*(qx-x),y+2/3*(qy-y),x,y]; } else a=s;
    C.push([px,py,...a]); c.bezierCurveTo(...a); px=a[4]; py=a[5]; }
  c.lineTo(-px,py);
  for(let i=C.length-1;i>=0;i--){ const [p0x,p0y,c1x,c1y,c2x,c2y]=C[i]; c.bezierCurveTo(-c2x,c2y,-c1x,c1y,-p0x,p0y); }
  c.closePath(); };
const bumps=(pts,k)=>c=>{ c.moveTo(...pts[0]); for(let i=1;i<pts.length;i++){ const [ax,ay]=pts[i-1],[bx,by]=pts[i], dx=bx-ax, dy=by-ay; c.quadraticCurveTo((ax+bx)/2+dy*k,(ay+by)/2-dx*k,bx,by); } };

/* bộ bút cho một bức: K.S = vùng khép kín (tô được), K.L = nét chi tiết, K.F = tô đặc */
function kit(c, x, y, R){
  const base=c.lineWidth, lw=base*0.6;          // nét mảnh hơn tranh thường; ảnh thu nhỏ (nét 14) vẫn theo tỉ lệ
  c.lineWidth=lw;
  const S=(f,m=1)=>{ if(!PAL) return shape(c, U(x,y,R,f,m)); c.beginPath(); U(x,y,R,f,m)(c); c.fillStyle=PAL[TONE]||'#fff'; c.fill(); c.stroke(); };
  const L=(f,w=1,m=1)=>{ c.beginPath(); U(x,y,R,f,m)(c); c.save(); c.lineWidth=lw*w; c.stroke(); c.restore(); };
  const F=(f,col,m=1)=>{ c.beginPath(); U(x,y,R,f,m)(c); c.fillStyle=col; c.fill(); };
  const K={S, L, F, both:fn=>{ fn(1); fn(-1); }, done:()=>{ c.lineWidth=base; }};
  /* bản sao của bộ bút, mọi nét dịch xuống dy đơn vị và phóng s lần quanh trục giữa */
  K.at=(dy,s=1)=>{ const w=f=>c2=>{ c2.translate(0,dy); c2.scale(s,s); f(c2); }; const K2={S:(f,m)=>S(w(f),m), L:(f,ww,m)=>L(w(f),ww,m), F:(f,col,m)=>F(w(f),col,m), both:K.both}; return K2; };
  return K;
}
const ell=(x,y,rx,ry,rot=0)=>c=>c.ellipse(x,y,rx,ry,rot,0,Math.PI*2);
const gem=(K,x,y,s)=>{ T('gem'); K.S(c=>{ c.moveTo(x,y-s); c.lineTo(x+s*0.7,y); c.lineTo(x,y+s); c.lineTo(x-s*0.7,y); c.closePath(); }); };
const spark=(K,x,y,s)=>{ T('spark'); K.S(c=>{ c.moveTo(x,y-s); c.quadraticCurveTo(x+s*0.15,y-s*0.15,x+s,y); c.quadraticCurveTo(x+s*0.15,y+s*0.15,x,y+s); c.quadraticCurveTo(x-s*0.15,y+s*0.15,x-s,y); c.quadraticCurveTo(x-s*0.15,y-s*0.15,x,y-s); c.closePath(); }); };
const rose=(K,x,y,r)=>{ T('flower'); for(let i=0;i<5;i++){ const a=i*Math.PI*2/5-Math.PI/2; K.S(ell(x+Math.cos(a)*r*0.62,y+Math.sin(a)*r*0.62,r*0.52,r*0.44,a)); }
  T('flowerc'); K.S(ell(x,y,r*0.42,r*0.42)); K.L(c=>{ c.arc(x,y,r*0.2,0.3,Math.PI*1.7); },0.8); };
const leaf=(K,x,y,s,rot)=>{ T('leaf'); K.S(c=>{ c.translate(x,y); c.rotate(rot); c.moveTo(0,0); c.quadraticCurveTo(s*0.55,-s*0.45,s,0); c.quadraticCurveTo(s*0.55,s*0.45,0,0); c.closePath(); }); };

/* ---------- khuôn mặt: mắt to có tròng, mi cong, mày, mũi, môi ---------- */
function face(K, o={}){
  T('skin'); K.S(sp(0,-1.25,[[0.66,-1.27,1.07,-0.8,1.06,-0.15],[1.05,0.55,0.76,1.0,0.3,1.2],[0.13,1.28,0,1.28]]));
  const ex=0.47, ey=0.2;
  K.both(m=>{
    if(PAL && PAL.blush) K.F(ell(ex+0.2,ey+0.52,0.26,0.15), PAL.blush, m);
    T('white'); K.S(c=>{ c.moveTo(ex-0.31,ey+0.05); c.quadraticCurveTo(ex-0.03,ey-0.42,ex+0.32,ey-0.02); c.quadraticCurveTo(ex+0.03,ey+0.32,ex-0.31,ey+0.05); c.closePath(); },m);   // lòng trắng
    T('eye'); K.S(ell(ex,ey-0.02,0.19,0.215),m);                                                                                            // tròng mắt (tô được)
    K.F(ell(ex,ey-0.02,0.095,0.115),DARK,m); K.F(ell(ex+0.07,ey-0.11,0.06,0.06),'#fff',m); K.F(ell(ex-0.075,ey+0.08,0.03,0.03),'#fff',m);
    K.L(c=>{ c.moveTo(ex-0.33,ey+0.06); c.quadraticCurveTo(ex-0.03,ey-0.46,ex+0.34,ey-0.05); c.quadraticCurveTo(ex+0.4,ey-0.02,ex+0.46,ey-0.12); },2.0,m);       // mí trên đậm + đuôi mắt
    K.L(c=>{ c.moveTo(ex+0.3,ey-0.14); c.quadraticCurveTo(ex+0.4,ey-0.2,ex+0.45,ey-0.3); c.moveTo(ex+0.2,ey-0.23); c.quadraticCurveTo(ex+0.28,ey-0.32,ex+0.3,ey-0.42); },1.1,m);   // mi cong
    K.L(c=>{ c.moveTo(ex-0.18,ey+0.21); c.quadraticCurveTo(ex+0.06,ey+0.3,ex+0.27,ey+0.13); },0.7,m);                                               // mí dưới
    K.L(c=>{ c.moveTo(ex-0.27,ey-0.6); c.quadraticCurveTo(ex+0.06,ey-0.72,ex+0.38,ey-0.53); },0.9,m);                                               // lông mày mềm
    if(o.blush!==false && !PAL) K.L(c=>{ c.moveTo(ex+0.1,ey+0.46); c.lineTo(ex+0.05,ey+0.54); c.moveTo(ex+0.21,ey+0.46); c.lineTo(ex+0.16,ey+0.54); c.moveTo(ex+0.32,ey+0.46); c.lineTo(ex+0.27,ey+0.54); },0.6,m);
  });
  K.L(c=>{ c.moveTo(-0.02,0.6); c.quadraticCurveTo(0.05,0.68,-0.03,0.7); },0.8);                                                                    // mũi
  T('lip'); K.S(c=>{ c.moveTo(-0.22,0.9); c.quadraticCurveTo(-0.1,0.85,0,0.89); c.quadraticCurveTo(0.1,0.85,0.22,0.9); c.quadraticCurveTo(0,1.22,-0.22,0.9); c.closePath(); });   // môi cười
  K.L(c=>{ c.moveTo(-0.22,0.9); c.quadraticCurveTo(0,0.97,0.22,0.9); },0.7);
}
/* ---------- cổ, vai, váy trễ vai có bèo, tay phồng, vòng cổ ---------- */
function bust(K0, o={}){
  const K=K0.at(-0.3);
  // da: cổ + vai + ngực
  T('skin'); K.S(c=>{ c.moveTo(-0.3,1.0); c.lineTo(-0.33,1.7); c.bezierCurveTo(-0.8,2.05,-1.7,2.0,-2.05,2.55); c.lineTo(-2.2,5.0); c.lineTo(2.2,5.0); c.lineTo(2.05,2.55);
    c.bezierCurveTo(1.7,2.0,0.8,2.05,0.33,1.7); c.lineTo(0.3,1.0); c.closePath(); });
  K.both(m=>K.L(c=>{ c.moveTo(0.34,1.98); c.quadraticCurveTo(0.8,2.12,1.15,2.1); },0.7,m));                                // xương quai xanh
  // thân váy
  T('dress'); K.S(c=>{ c.moveTo(-1.62,2.78); c.quadraticCurveTo(-0.8,3.2,0,2.92); c.quadraticCurveTo(0.8,3.2,1.62,2.78); c.lineTo(1.5,5.0); c.lineTo(-1.5,5.0); c.closePath(); });
  K.L(c=>{ c.moveTo(0,2.98); c.lineTo(0,5.0); },0.8);
  K.both(m=>K.L(c=>{ c.moveTo(0.55,3.1); c.quadraticCurveTo(0.7,4.0,0.6,5.0); },0.7,m));
  if(o.bodice==='gems'){ [3.45,3.95,4.45].forEach(v=>gem(K,0,v,0.12)); }
  if(o.bodice==='bow'){ T('bow'); K.both(m=>K.S(c=>{ c.moveTo(0,3.3); c.bezierCurveTo(0.2,3.0,0.62,3.05,0.6,3.32); c.bezierCurveTo(0.62,3.6,0.2,3.62,0,3.3); c.closePath(); },m)); K.S(ell(0,3.3,0.11,0.13)); }
  // bèo cổ váy
  { const p=[]; for(let i=0;i<=10;i++){ const t=i/10, xx=-1.68+3.36*t; p.push([xx, 2.72+0.42*Math.sin(Math.PI*t)*(0.75+0.25*Math.cos(Math.PI*2*t))]); }
    T('frill'); K.S(c=>{ bumps(p,-0.28)(c); c.lineTo(1.62,2.5); c.quadraticCurveTo(0.8,2.86,0,2.62); c.quadraticCurveTo(-0.8,2.86,-1.62,2.5); c.closePath(); }); }
  // tay phồng
  K.both(m=>{ T('dress'); K.S(c=>{ c.moveTo(1.5,2.45); c.bezierCurveTo(1.75,2.0,2.55,2.15,2.6,2.85); c.bezierCurveTo(2.65,3.45,2.2,3.75,1.75,3.6); c.bezierCurveTo(1.55,3.3,1.5,2.9,1.5,2.45); c.closePath(); },m);
    K.L(c=>{ c.moveTo(1.85,2.35); c.quadraticCurveTo(2.0,2.9,1.95,3.55); c.moveTo(2.2,2.4); c.quadraticCurveTo(2.38,2.95,2.25,3.55); },0.7,m);
    T('frill'); K.S(c=>{ c.moveTo(1.72,3.58); c.quadraticCurveTo(2.05,3.86,2.45,3.56); c.lineTo(2.5,3.82); c.quadraticCurveTo(2.08,4.1,1.7,3.84); c.closePath(); },m); });
  // vòng cổ
  if(o.neck!==false){ K.L(c=>{ c.moveTo(-0.34,1.72); c.quadraticCurveTo(0,2.3,0.34,1.72); },0.9);
    for(let i=1;i<6;i++){ const t=i/6, xx=-0.34+0.68*t, yy=1.72+2*(1-t)*t*0.58; if(i!==3){ T('jewel'); K.S(ell(xx,yy,0.05,0.05)); } }
    T('gem'); if(o.neck==='heart') K.S(c=>{ const s=0.13, hx=0, hy=2.16; c.moveTo(hx,hy+s); c.bezierCurveTo(hx-1.5*s,hy-0.1*s,hx-0.7*s,hy-1.25*s,hx,hy-0.45*s); c.bezierCurveTo(hx+0.7*s,hy-1.25*s,hx+1.5*s,hy-0.1*s,hx,hy+s); c.closePath(); });
    else gem(K,0,2.14,0.14); }
}
/* ---------- vương miện đính đá ---------- */
function tiara(K0, y=-1.2){
  const K=K0.at(y*(1-1.3), 1.3);   // to hơn 1,3 lần, chân vẫn ở y
  T('gold'); K.S(c=>{ c.moveTo(-0.78,y+0.22); c.quadraticCurveTo(0,y-0.08,0.78,y+0.22); c.lineTo(0.72,y+0.08); c.lineTo(0.52,y-0.22); c.lineTo(0.38,y-0.02); c.lineTo(0.2,y-0.42); c.lineTo(0.1,y-0.12);
    c.lineTo(0,y-0.62); c.lineTo(-0.1,y-0.12); c.lineTo(-0.2,y-0.42); c.lineTo(-0.38,y-0.02); c.lineTo(-0.52,y-0.22); c.lineTo(-0.72,y+0.08); c.closePath(); });
  T('jewel'); K.S(ell(0,y-0.68,0.07,0.07)); K.both(m=>{ K.S(ell(0.2,y-0.47,0.055,0.055),m); K.S(ell(0.52,y-0.27,0.05,0.05),m); });
  gem(K,0,y-0.22,0.11); T('jewel'); K.both(m=>K.S(ell(0.36,y+0.02,0.055,0.055),m));
}
const earring=(K)=>K.both(m=>{ T('jewel'); K.S(ell(1.0,0.72,0.06,0.06),m); K.S(c=>{ c.moveTo(1.0,0.8); c.quadraticCurveTo(1.13,1.02,1.0,1.1); c.quadraticCurveTo(0.87,1.02,1.0,0.8); c.closePath(); },m); });

/* ---------- các kiểu tóc ---------- */
const HAIR = {
  /* tóc dài buông, rẽ ngôi giữa */
  flow:{
    back(K){ K.S(sp(0,-1.62,[[0.9,-1.68,1.52,-1.12,1.52,-0.2],[1.52,0.5,1.98,0.9,1.88,1.6],[1.8,2.2,2.32,2.55,2.18,3.25],[2.1,3.65,2.4,3.9,2.32,4.2],[0,4.2]]));
      K.both(m=>K.L(c=>{ c.moveTo(1.3,0.3); c.bezierCurveTo(1.32,0.9,1.72,1.2,1.66,1.8); c.bezierCurveTo(1.6,2.4,2.02,2.7,1.94,3.3); c.bezierCurveTo(1.9,3.7,2.1,3.9,2.08,4.2);
        c.moveTo(1.12,1.0); c.bezierCurveTo(1.15,1.5,1.42,1.7,1.42,2.2); c.bezierCurveTo(1.42,2.7,1.7,2.9,1.68,3.4);
        c.moveTo(1.3,-0.9); c.bezierCurveTo(1.4,-0.5,1.38,-0.1,1.4,0.2); },0.7,m)); },
    front(K){ K.both(m=>{ K.S(c=>{ c.moveTo(0,-1.34); c.bezierCurveTo(0.62,-1.42,1.18,-1.02,1.18,-0.35); c.bezierCurveTo(1.18,0.15,1.34,0.55,1.2,1.0); c.bezierCurveTo(1.16,1.18,1.26,1.3,1.4,1.3);
        c.bezierCurveTo(1.2,1.46,0.98,1.34,0.98,1.05); c.bezierCurveTo(1.0,0.7,0.98,0.45,0.94,0.2); c.bezierCurveTo(0.9,-0.2,0.6,-0.55,0,-1.02); c.closePath(); },m);
      K.L(c=>{ c.moveTo(0.18,-1.22); c.bezierCurveTo(0.62,-1.12,0.98,-0.78,1.03,-0.2); c.moveTo(0.4,-1.0); c.bezierCurveTo(0.74,-0.82,0.96,-0.45,1.02,0.35); c.moveTo(1.08,0.3); c.bezierCurveTo(1.14,0.6,1.14,0.85,1.1,1.1); },0.7,m); }); }
  },
  /* búi cao, hai lọn xoăn buông */
  updo:{
    back(K){ K.S(ell(0,-1.72,0.62,0.5)); K.L(c=>{ c.moveTo(-0.4,-1.9); c.quadraticCurveTo(0,-1.5,0.4,-1.9); c.moveTo(-0.5,-1.65); c.quadraticCurveTo(0,-1.3,0.5,-1.65); },0.7);
      K.S(sp(0,-1.42,[[0.8,-1.46,1.32,-1.0,1.3,-0.2],[1.3,0.3,1.2,0.6,1.1,0.8],[0,0.8]])); },
    front(K){ K.both(m=>{ K.S(c=>{ c.moveTo(0,-1.32); c.bezierCurveTo(0.6,-1.4,1.15,-1.0,1.14,-0.3); c.bezierCurveTo(1.13,0.0,1.1,0.25,1.02,0.42);
        c.bezierCurveTo(0.95,0.05,0.85,-0.45,0.5,-0.7); c.bezierCurveTo(0.3,-0.82,0.12,-0.9,0,-0.92); c.closePath(); },m);
      K.L(c=>{ c.moveTo(0.25,-1.2); c.bezierCurveTo(0.65,-1.1,0.95,-0.7,1.02,-0.1); },0.7,m);
      // lọn xoăn buông trước tai
      K.S(c=>{ c.moveTo(1.02,0.3); c.bezierCurveTo(1.32,0.6,0.92,0.9,1.14,1.2); c.bezierCurveTo(1.36,1.5,0.98,1.8,1.16,2.12); c.bezierCurveTo(1.36,1.92,1.44,1.7,1.32,1.45);
        c.bezierCurveTo(1.2,1.2,1.5,0.95,1.36,0.62); c.bezierCurveTo(1.3,0.42,1.18,0.3,1.02,0.3); c.closePath(); },m); }); }
  },
  /* tóc tết một bên vắt qua vai, mái bằng thưa */
  braid:{
    back(K){ K.S(sp(0,-1.6,[[0.9,-1.66,1.44,-1.1,1.42,-0.2],[1.4,0.4,1.34,0.8,1.12,1.02],[0,1.02]])); },
    front(K){ K.S(sp(0,-1.32,[[0.6,-1.4,1.15,-1.0,1.14,-0.3],[1.13,0.1,1.1,0.4,1.02,0.55],[0.98,0.2,0.94,-0.1,0.86,-0.3],[0.7,-0.52,0.56,-0.3],[0.42,-0.56,0.28,-0.32],[0.14,-0.58,0,-0.34]]));
      K.both(m=>K.L(c=>{ c.moveTo(0.2,-1.2); c.quadraticCurveTo(0.3,-0.8,0.28,-0.4); c.moveTo(0.55,-1.12); c.quadraticCurveTo(0.62,-0.8,0.56,-0.38); c.moveTo(0.85,-0.95); c.quadraticCurveTo(0.92,-0.6,0.86,-0.36); },0.7,m));
      // bím tóc vắt qua vai, nằm trước váy
      const seg=[[1.22,1.12],[1.36,1.52],[1.28,1.94],[1.42,2.36],[1.34,2.78],[1.46,3.2]];
      seg.forEach(([bx,by],i)=>{ K.S(c=>{ c.translate(bx,by); c.rotate(i%2?0.4:-0.4); c.ellipse(0,0,0.34,0.27,0,0,Math.PI*2); }); K.L(c=>{ c.translate(bx,by); c.rotate(i%2?0.4:-0.4); c.moveTo(-0.2,0); c.quadraticCurveTo(0,0.1,0.2,0); },0.6); });
      K.S(c=>{ c.moveTo(1.26,3.5); c.quadraticCurveTo(1.44,3.9,1.2,4.2); c.lineTo(1.72,4.2); c.quadraticCurveTo(1.5,3.9,1.64,3.5); c.closePath(); });
      T('bow'); K.S(c=>{ c.moveTo(1.44,3.5); c.bezierCurveTo(1.66,3.22,2.04,3.3,2.0,3.53); c.bezierCurveTo(2.04,3.76,1.66,3.78,1.44,3.5); c.closePath(); });
      K.S(c=>{ c.moveTo(1.44,3.5); c.bezierCurveTo(1.22,3.22,0.84,3.3,0.88,3.53); c.bezierCurveTo(0.84,3.76,1.22,3.78,1.44,3.5); c.closePath(); }); K.S(ell(1.44,3.5,0.1,0.11)); }
  },
  /* tóc xoăn sóng bồng bềnh */
  wavy:{
    back(K){ const R=[[0,-1.7],[0.62,-1.64],[1.16,-1.32],[1.52,-0.82],[1.66,-0.2],[1.62,0.45],[1.86,1.0],[1.78,1.62],[2.06,2.2],[1.94,2.82],[2.22,3.4],[2.1,4.0],[2.3,4.8]];
      K.S(c=>{ bumps(R,0.22)(c); c.lineTo(-2.3,4.8); const Lp=R.slice().reverse().map(([a,b])=>[-a,b]); for(let i=1;i<Lp.length;i++){ const [ax,ay]=Lp[i-1],[bx,by]=Lp[i], dx=bx-ax, dy=by-ay; c.quadraticCurveTo((ax+bx)/2+dy*0.22,(ay+by)/2-dx*0.22,bx,by); } c.closePath(); });
      K.both(m=>K.L(c=>{ c.moveTo(1.5,0.3); c.bezierCurveTo(1.3,0.9,1.9,1.2,1.6,1.9); c.bezierCurveTo(1.4,2.5,2.0,2.8,1.8,3.5); c.bezierCurveTo(1.7,4.0,2.0,4.3,1.9,4.7); },0.7,m)); },
    front(K){ K.both(m=>{ K.S(c=>{ c.moveTo(0,-1.32); c.bezierCurveTo(0.6,-1.4,1.15,-1.0,1.16,-0.3); c.bezierCurveTo(1.3,0.0,1.05,0.3,1.22,0.6); c.bezierCurveTo(1.36,0.9,1.1,1.1,1.2,1.4);
        c.bezierCurveTo(0.95,1.15,1.08,0.85,0.95,0.6); c.bezierCurveTo(0.8,0.3,1.0,0.0,0.86,-0.3); c.bezierCurveTo(0.7,-0.65,0.35,-0.82,0,-0.95); c.closePath(); },m);
      K.L(c=>{ c.moveTo(0.22,-1.2); c.bezierCurveTo(0.62,-1.1,0.95,-0.75,1.0,-0.25); },0.7,m); }); }
  }
};

/* một bức chân dung: tóc sau → vai váy → mặt → tóc trước → vương miện → trang sức → nền */
function portrait(c, o){
  const K=kit(c, 400, 290, 120), H=HAIR[o.hair];
  T('hair'); H.back(K); bust(K, o); face(K, o); T('hair'); H.front(K);
  if(o.tiara!==false) tiara(K, o.hair==='updo' ? -1.22 : -1.2);
  if(o.ear!==false) earring(K);
  if(o.extra) o.extra(K);
  K.done();
}
const snow=(K,x,y,s)=>{ for(let i=0;i<3;i++) K.L(c=>{ c.translate(x,y); c.rotate(i*Math.PI/3); c.moveTo(-s,0); c.lineTo(s,0); c.moveTo(s*0.55,0); c.lineTo(s*0.8,-s*0.25); c.moveTo(s*0.55,0); c.lineTo(s*0.8,s*0.25);
  c.moveTo(-s*0.55,0); c.lineTo(-s*0.8,-s*0.25); c.moveTo(-s*0.55,0); c.lineTo(-s*0.8,s*0.25); },0.8); };

/* cho trò Trang điểm công chúa (js/princess.js): vẽ có màu theo bảng pal; o = {hair, tiara, flowers, ear, neck, bodice, decor} */
const DECOR = {
  spark:K=>{ spark(K,-2.85,-1.85,0.3); spark(K,2.85,-1.85,0.3); spark(K,-2.9,0.2,0.2); spark(K,2.9,0.2,0.2); spark(K,-2.9,-1.2,0.14); spark(K,2.9,-1.2,0.14); },
  rose:K=>{ rose(K,-2.9,-1.9,0.34); leaf(K,-2.5,-1.5,0.45,0.6); rose(K,2.9,-1.9,0.34); leaf(K,2.5,-1.5,0.45,2.5); rose(K,-2.95,0.5,0.24); rose(K,2.95,0.5,0.24); },
  snow:K=>{ snow(K,-2.85,-1.85,0.34); snow(K,2.85,-1.85,0.34); snow(K,-2.9,0.3,0.26); snow(K,2.9,0.3,0.26); snow(K,-2.7,-0.9,0.18); snow(K,2.7,-0.9,0.18); }
};
window.PrPortrait = { hairs:Object.keys(HAIR), decors:Object.keys(DECOR),
  draw(c, o, pal){ PAL=pal||null;
    try{ portrait(c, Object.assign({}, o, {extra:K=>{ if(o.flowers){ rose(K,-1.0,-1.25,0.26); rose(K,1.0,-1.25,0.26); } if(DECOR[o.decor]) DECOR[o.decor](K); }})); }
    finally{ PAL=null; TONE=''; } } };

PICS.push(
  {cat:'princess', v2:true, fine:true, vi:'chân dung công chúa tóc mây', en:'portrait: flowing hair', draw(c){
    portrait(c, {hair:'flow', bodice:'gems', neck:'gem', extra:K=>{ spark(K,-2.85,-1.85,0.3); spark(K,2.85,-1.85,0.3); spark(K,-2.9,0.2,0.2); spark(K,2.9,0.2,0.2); spark(K,-2.9,-1.2,0.14); spark(K,2.9,-1.2,0.14); }}); }},
  {cat:'princess', v2:true, fine:true, vi:'chân dung công chúa búi tóc', en:'portrait: ballroom bun', draw(c){
    portrait(c, {hair:'updo', bodice:'bow', neck:'heart', extra:K=>{ rose(K,-2.9,-1.9,0.34); leaf(K,-2.5,-1.5,0.45,0.6); rose(K,2.9,-1.9,0.34); leaf(K,2.5,-1.5,0.45,2.5); spark(K,-2.9,0.4,0.22); spark(K,2.9,0.4,0.22); }}); }},
  {cat:'princess', v2:true, fine:true, vi:'chân dung công chúa tóc tết', en:'portrait: side braid', draw(c){
    portrait(c, {hair:'braid', bodice:'gems', neck:'heart', extra:K=>{ rose(K,-1.0,-1.25,0.26); rose(K,1.0,-1.25,0.26); spark(K,-2.85,-1.85,0.28); spark(K,2.85,-1.85,0.28); spark(K,-2.9,1.0,0.2); }, tiara:false}); }},
  {cat:'princess', v2:true, fine:true, vi:'chân dung công chúa tóc xoăn', en:'portrait: wavy hair', draw(c){
    portrait(c, {hair:'wavy', bodice:'bow', neck:'gem', extra:K=>{ spark(K,-2.85,-1.85,0.3); spark(K,2.85,-1.85,0.3); }}); }},
  {cat:'princess', v2:true, fine:true, vi:'chân dung công chúa mùa đông', en:'portrait: winter', draw(c){
    portrait(c, {hair:'flow', bodice:'gems', neck:'gem', extra:K=>{ snow(K,-2.85,-1.85,0.34); snow(K,2.85,-1.85,0.34); snow(K,-2.9,0.3,0.26); snow(K,2.9,0.3,0.26); snow(K,-2.7,-0.9,0.18); snow(K,2.7,-0.9,0.18); }}); }}
);
})();
