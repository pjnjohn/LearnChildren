'use strict';
/* =========================================================
   10. TẬP TÔ CHỮ & SỐ: bé dùng ngón tay tô theo nét chấm
   ========================================================= */
function traceView(area, kind){
  const S=600;
  const list = kind==='num' ? [...Array(10).keys()].map(n=>({ch:String(n), n})) : kind==='van' ? VAN1.map(([v,ws])=>({ch:v, V:ws[0]})) : LETTERS().map(L=>({ch:L[0], L}));
  let idx = kind==='num' ? 1 : 0;
  const wrap=el('div','twrap'), box=el('div','canvasbox'), side=el('div','tside');
  const gc=document.createElement('canvas'), ic=document.createElement('canvas');
  gc.width=gc.height=ic.width=ic.height=S; gc.className='lines'; gc.style.pointerEvents='none';
  box.append(gc, ic); wrap.append(box, side); area.appendChild(wrap);
  const g=gc.getContext('2d'), k=ic.getContext('2d');
  const ex=el('div','tex'), exw=el('div','texw'), tools=el('div','ttools');
  side.append(ex, exw, tools);
  let targets=[], zone=null, pts=0, outPts=0, done=false, hue=0, lineW=30, reach=60, path=[];
  const trk=Reward.tracker(area, 3);   // tô xong 3 chữ = 1 lượt
  const font = F => `900 ${F}px ui-rounded,"Arial Rounded MT Bold","Segoe UI",Arial,sans-serif`;
  const talkOf = it => it.V ? `vần ${it.ch}` : it.L ? (LANG==='en' ? `${it.L[1]}` : `chữ ${it.L[1]}`) : tr(`số ${num(it.n)}`, `number ${num(it.n)}`);
  const talkDone = it => it.V ? `vần ${it.ch}, ${it.V[1]}` : it.L ? letterTalk(it.L) : tr(`Số ${num(it.n)}`, `Number ${num(it.n)}`);

  function draw(){
    const it=list[idx]; done=false; pts=0; outPts=0; path=[];
    k.clearRect(0,0,S,S); g.clearRect(0,0,S,S);
    // tính cỡ chữ vừa khung
    g.font=font(400); let m=g.measureText(it.ch);
    const h=(m.actualBoundingBoxAscent||300)+(m.actualBoundingBoxDescent||0), w=m.width||300;
    const F=Math.floor(400*Math.min(470/h, 470/w)); g.font=font(F); m=g.measureText(it.ch);
    const asc=m.actualBoundingBoxAscent||F*0.72, desc=m.actualBoundingBoxDescent||0;
    const y=S/2+(asc-desc)/2; g.textAlign='center'; g.textBaseline='alphabetic';
    lineW=Math.max(26, F*0.085);
    g.fillStyle='#e9ecf7'; g.fillText(it.ch,S/2,y);
    g.setLineDash([12,10]); g.lineWidth=5; g.strokeStyle='#9aa3cc'; g.lineJoin='round'; g.strokeText(it.ch,S/2,y); g.setLineDash([]);
    // điểm cần tô và vùng cho phép
    const off=document.createElement('canvas'); off.width=off.height=S; const o=off.getContext('2d');
    o.font=font(F); o.textAlign='center'; o.fillText(it.ch,S/2,y);
    const td=o.getImageData(0,0,S,S).data; targets=skeleton(td);
    glyphN=0; for(let yy=0;yy<S;yy+=6) for(let xx=0;xx<S;xx+=6) if(td[(yy*S+xx)*4+3]>128) glyphN++;
    o.lineWidth=lineW+20; o.lineJoin='round'; o.strokeText(it.ch,S/2,y);
    zone=o.getImageData(0,0,S,S).data; window.__traceT=targets;
    reach=halfW*0.8+lineW*0.5;
    // gợi ý bên cạnh
    if(it.V){ ex.className='tex'; ex.innerHTML=it.V[0]; exw.textContent=it.V[1]; ex.style.fontSize=''; }
    else if(it.L){ ex.className='tex '+animOf(it.L[3]); ex.innerHTML=pic(it.L[3]); exw.textContent=it.L[2]; }
    else { ex.className='tex'; ex.innerHTML=it.n ? '🍎'.repeat(it.n) : '🧺'; ex.style.fontSize=it.n>5?'min(4.5vh,28px)':''; exw.textContent=num(it.n); }
    animateOnce(box,'pulse1');
    say(tr(`Bé tô ${talkOf(it)} nhé!`, `Trace ${talkOf(it)}!`));
  }
  function pos(e){ const r=ic.getBoundingClientRect(); return [(e.clientX-r.left)*S/r.width, (e.clientY-r.top)*S/r.height]; }
  let drawing=false, lx=0, ly=0, lastSnd=0;
  ic.addEventListener('pointerdown', e=>{
    e.preventDefault(); if(done) return;
    try{ ic.setPointerCapture(e.pointerId); }catch(_){}
    drawing=true; [lx,ly]=pos(e); stroke(lx,ly,lx,ly);
  });
  ic.addEventListener('pointermove', e=>{
    if(!drawing) return;
    const [x,y]=pos(e); stroke(lx,ly,x,y); lx=x; ly=y;
    const now=performance.now();
    if(now-lastSnd>70){ lastSnd=now; tone(300+(1-y/S)*700,0.07,'sine',0,0.06); if(Math.random()<0.25) burst(e.clientX,e.clientY,2,['✨','⭐']); }
  });
  const end=()=>{ if(!drawing) return; drawing=false; check(); };
  ic.addEventListener('pointerup', end); ic.addEventListener('pointercancel', end);
  function stroke(x1,y1,x2,y2){
    hue=(hue+4)%360;
    k.strokeStyle=`hsl(${hue},90%,55%)`; k.lineWidth=lineW; k.lineCap='round'; k.lineJoin='round';
    k.beginPath(); k.moveTo(x1,y1); k.lineTo(x2,y2); k.stroke();
    pts++; const i=((y2|0)*S+(x2|0))*4+3; if(!(zone[i]>0)) outPts++;
    const steps=Math.max(1, Math.ceil(Math.hypot(x2-x1,y2-y1)/8));
    for(let j=1;j<=steps;j++) path.push([x1+(x2-x1)*j/steps, y1+(y2-y1)*j/steps]);
  }
  /* Xương giữa của chữ (thuật toán làm mảnh Zhang–Suen trên lưới 4px):
     bé phải đi qua gần khắp đường xương này, nên thiếu một nét (VD nét ngang chữ A) là chưa đạt,
     còn tô lệch vào mép trong hay mép ngoài của nét chữ to vẫn được tính. */
  const Q=4, M=S/Q; let halfW=20, grid=null, glyphN=1;
  function skeleton(td){
    const b=new Uint8Array(M*M);
    for(let y=0;y<M;y++) for(let x=0;x<M;x++) b[y*M+x]= td[((y*Q+2)*S+(x*Q+2))*4+3]>128 ? 1:0;
    const fill=b.slice();
    const at=(x,y)=>b[y*M+x]; let changed=true;
    while(changed){ changed=false;
      for(const pass of [0,1]){ const del=[];
        for(let y=1;y<M-1;y++) for(let x=1;x<M-1;x++){ if(!at(x,y)) continue;
          const p=[at(x,y-1),at(x+1,y-1),at(x+1,y),at(x+1,y+1),at(x,y+1),at(x-1,y+1),at(x-1,y),at(x-1,y-1)];
          const B=p[0]+p[1]+p[2]+p[3]+p[4]+p[5]+p[6]+p[7]; if(B<2||B>6) continue;
          let A=0; for(let k=0;k<8;k++) if(!p[k]&&p[(k+1)%8]) A++; if(A!==1) continue;
          if(pass===0 ? (p[0]*p[2]*p[4]||p[2]*p[4]*p[6]) : (p[0]*p[2]*p[6]||p[0]*p[4]*p[6])) continue;
          del.push(y*M+x); }
        if(del.length){ changed=true; del.forEach(i=>b[i]=0); } } }
    // nửa độ dày nét chữ = khoảng cách từ xương ra tới nền (lấy trung vị)
    const ds=[], P=[]; grid=new Int32Array(M*M).fill(-1);
    for(let y=0;y<M;y++) for(let x=0;x<M;x++) if(b[y*M+x]){
      grid[y*M+x]=P.length; P.push([x*Q+2,y*Q+2]);
      if(P.length%3===0){ let r=1;
        outer: for(;r<40;r++) for(let a=0;a<16;a++){ const xx=Math.round(x+r*Math.cos(a*Math.PI/8)), yy=Math.round(y+r*Math.sin(a*Math.PI/8)); if(xx<0||yy<0||xx>=M||yy>=M||!fill[yy*M+xx]) break outer; }
        ds.push(r*Q); }
    }
    ds.sort((a,c)=>a-c); halfW = ds.length ? ds[ds.length>>1] : 20;
    return P;
  }
  function check(){
    if(done || !targets.length) return;
    const R2=reach*reach, cov=new Uint8Array(targets.length); let hit=0;
    targets.forEach(([tx,ty],i)=>{ for(const [px,py] of path){ const dx=px-tx, dy=py-ty; if(dx*dx+dy*dy<=R2){ cov[i]=1; hit++; break; } } });
    // đoạn xương liền nhau dài nhất mà bé chưa tô qua
    let gap=0; const seen=new Uint8Array(targets.length);
    targets.forEach((t,i)=>{ if(cov[i]||seen[i]) return; let n=0; const st=[i]; seen[i]=1;
      while(st.length){ const k=st.pop(); n++; const gx=(targets[k][0]-2)/Q, gy=(targets[k][1]-2)/Q;
        for(let dy=-1;dy<=1;dy++) for(let dx=-1;dx<=1;dx++){ const xx=gx+dx, yy=gy+dy; if(xx<0||yy<0||xx>=M||yy>=M) continue;
          const j=grid[yy*M+xx]; if(j>=0&&!cov[j]&&!seen[j]){ seen[j]=1; st.push(j); } } }
      gap=Math.max(gap,n*Q); });
    // phần mực nằm ngoài chữ (cho phép lem nửa nét cọ + 10px)
    const ink=k.getImageData(0,0,S,S).data; let inkN=0, inkOut=0;
    for(let yy=0;yy<S;yy+=6) for(let xx=0;xx<S;xx+=6){ const i=(yy*S+xx)*4+3; if(ink[i]>100){ inkN++; if(!(zone[i]>0)) inkOut++; } }
    const cover=hit/targets.length, out=inkN?inkOut/inkN:0, maxGap=Math.max(20, halfW*0.6);
    const much=inkN/glyphN;   // tô bừa kín khung → mực nhiều hơn hẳn diện tích chữ
    window.__trace={cover, out, gap, maxGap, halfW, reach, much}; window.__tracePath=path;
    if(cover>=0.9 && gap<=maxGap && out<=0.15 && much<=0.9){
      done=true; const it=list[idx];
      addStar(); sfx.win(); animateOnce(box,'win'); burstAt(box,24);
      track(true, it.ch, (it.V?'Vần ':it.L?tr('Chữ ','Letter '):tr('Số ','Number '))+it.ch);
      afterSay([praise(), talkDone(it)], ()=>later(()=>trk.step(()=>{ idx=(idx+1)%list.length; draw(); }), 400));
    } else if((out>0.25 || much>1) && pts>30){
      say(tr('Bé tô theo nét chấm nhé!','Follow the dotted line!'));
    }
  }
  [['◀️',()=>{ sfx.whoosh(); idx=(idx+list.length-1)%list.length; draw(); }],
   ['▶️',()=>{ sfx.whoosh(); idx=(idx+1)%list.length; draw(); }],
   ['🗑️',()=>{ sfx.whoosh(); k.clearRect(0,0,S,S); pts=0; outPts=0; path=[]; done=false; }],
   ['🔊',()=>{ say(talkDone(list[idx])); }]
  ].forEach(([t,fn])=>{ const b=el('button','tool',t); b.onclick=fn; tools.appendChild(b); });
  function size(){
    const r=area.getBoundingClientRect(), land=r.width>=r.height, sr=side.getBoundingClientRect();
    const s = land ? Math.min(r.height-10, r.width-sr.width-40) : Math.min(r.width-10, r.height-sr.height-30);
    box.style.width=box.style.height=Math.max(200,s)+'px';
  }
  window.addEventListener('resize', size);
  requestAnimationFrame(()=>{ size(); draw(); });
  return ()=>window.removeEventListener('resize', size);
}
GAMES.trace = {ic:'✍️', vi:'Tập tô', en:'Tracing', bg:'#4fc3f7', mascot:false, maxLevel:2, packVoice:true,
  start:s=>tabbed(s,[[tr('🔢 Tô số','🔢 Numbers'),a=>traceView(a,'num')],[tr('🔤 Tô chữ','🔤 Letters'),a=>traceView(a,'abc')], ...(LANG==='vi'?[['🔡 Tô vần',a=>traceView(a,'van')]]:[])])};
