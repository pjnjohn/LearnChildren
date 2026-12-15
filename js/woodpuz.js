'use strict';
/* =========================================================
   GHÉP HÌNH GỖ (bản 101)
   Hình (con vật, đồ vật…) khắc lõm trên tấm gỗ, đặt giữa một khung cảnh vẽ kín màn hình.
   Mảnh ghép cắt theo dáng hình: vùng cong tự nhiên (không phải ô vuông), mép mảnh có viền như mảnh gỗ thật, có bóng đổ.
   Bé kéo (hoặc chạm mảnh rồi chạm chỗ) từng mảnh vào rãnh khắc trên gỗ. Ghép xong hình nảy lên, đọc tên, chạm các hình trong cảnh để nghe tên.
   Hình là Twemoji (© Twitter, CC BY 4.0) đóng gói trong img/tw/ để nét sắc khi phóng to; thiếu file thì vẽ bằng emoji của máy.
   Chế độ cũ (ô vuông) vẫn giữ, bé/bố mẹ đổi bằng nút 🐶/🔲 trên thanh chọn số mảnh.
   ========================================================= */
const twSrc = e => { const cps=[...e].map(c=>c.codePointAt(0)), z=cps.includes(0x200d); return 'img/tw/'+cps.filter(c=>z||c!==0xfe0f).map(c=>c.toString(16)).join('-')+'.svg'; };
const TW_CACHE = new Map();
/* ảnh SVG cần width/height để Safari vẽ được lên canvas */
function twImage(e){
  if(TW_CACHE.has(e)) return TW_CACHE.get(e);
  const p = fetch(twSrc(e)).then(r=>{ if(!r.ok) throw new Error('404'); return r.text(); })
    .then(t=>new Promise(res=>{ const im=new Image(); im.onload=()=>res(im); im.onerror=()=>res(null);
      im.src=URL.createObjectURL(new Blob([t.replace(/<svg\b(?![^>]*\bwidth=)/, '<svg width="512" height="512"')], {type:'image/svg+xml'})); }))
    .catch(()=>null);
  TW_CACHE.set(e, p); return p;
}
/* ---------- bản 102: thêm nhiều tranh, tập trung con vật và công chúa; chia thể loại để bé chọn ---------- */
const PUZ_WORDS_MORE = {
  '🥚':['quả trứng','egg'], '🌾':['bó lúa','rice'], '🌽':['bắp ngô','corn'], '🍌':['quả chuối','banana'], '🌵':['cây xương rồng','cactus'], '🌰':['hạt dẻ','chestnut'],
  '🍎':['quả táo','apple'], '🌲':['cây thông','fir tree'], '🧀':['miếng phô mai','cheese'], '👑':['vương miện','crown'], '💎':['viên kim cương','diamond'],
  '🌹':['hoa hồng','rose'], '🎀':['chiếc nơ','bow'], '💐':['bó hoa','bouquet'], '🦋':['con bướm','butterfly']};
Object.keys(PUZ_WORDS_MORE).forEach(k=>{ if(!PUZ_WORDS[k]) PUZ_WORDS[k]=PUZ_WORDS_MORE[k]; });
PUZ_SCENES.push(...[
  // con vật trang trại
  ['🐔','gà mái','a hen','farm',['🥚','🌾']], ['🐓','gà trống','a rooster','farm',['🌽','☀️']], ['🐣','gà con','a chick','farm',['🥚','🌼']],
  ['🐄','con bò','a cow','farm',['🌾','🥛']], ['🐖','con lợn','a pig','farm',['🌽','🌳']], ['🐑','con cừu','a sheep','farm',['🌼','☁️']],
  ['🐐','con dê','a goat','farm',['🌿','🌳']], ['🐎','con ngựa','a horse','farm',['🥕','🌾']], ['🦆','con vịt','a duck','pond',['🌿','☁️']],
  ['🐭','con chuột','a mouse','table',['🧀','🍎']],
  // con vật hoang dã
  ['🦉','cú mèo','an owl','night',['🌙','⭐']], ['🦅','đại bàng','an eagle','sky',['☁️','🌳']], ['🦜','con vẹt','a parrot','forest',['🍌','🌴']],
  ['🦚','con công','a peacock','forest',['🌸','🍃']], ['🦢','thiên nga','a swan','pond',['🌿','🌸']], ['🐊','cá sấu','a crocodile','pond',['🌿','🌴']],
  ['🦓','ngựa vằn','a zebra','savanna',['🌴','☀️']], ['🦏','tê giác','a rhino','savanna',['🌴','💧']], ['🦛','hà mã','a hippo','pond',['💧','🌿']],
  ['🐪','lạc đà','a camel','savanna',['🌵','☀️']], ['🦘','chuột túi','a kangaroo','savanna',['🌴','☀️']], ['🐒','con khỉ','a monkey','forest',['🍌','🌴']],
  ['🦍','khỉ đột','a gorilla','forest',['🍌','🍃']], ['🐿️','con sóc','a squirrel','forest',['🌰','🍂']], ['🦔','con nhím','a hedgehog','forest',['🍎','🍄']],
  ['🐺','chó sói','a wolf','night',['🌙','🌲']], ['🐻','con gấu','a bear','forest',['🍯','🌲']], ['🐌','ốc sên','a snail','forest',['🍃','🍄']],
  ['🐳','cá voi','a whale','sea',['🐟','🐚']], ['🦈','cá mập','a shark','sea',['🐠','🌿']], ['🦀','con cua','a crab','sea',['🐚','🌊']], ['🐅','hổ vằn','a striped tiger','forest',['🌿','🌲']],
  // công chúa
  ['👸','công chúa','a princess','pr:castle',['👑','✨']], ['🤴','hoàng tử','a prince','pr:castle',['👑','🌹']], ['🧚','nàng tiên','a fairy','pr:garden',['🦋','🌸']],
  ['🧜‍♀️','nàng tiên cá','a mermaid','sea',['🐚','🐠']], ['👑','vương miện','a crown','pr:ballroom',['💎','✨']], ['👗','chiếc váy','a dress','pr:ballroom',['🎀','✨']],
  ['👠','giày cao gót','a high heeled shoe','pr:ballroom',['💎','🎀']], ['💍','chiếc nhẫn','a ring','pr:night',['💎','✨']], ['💐','bó hoa','a bouquet','pr:garden',['🦋','🌹']]
].map(([e,vi,en,th,deco])=>({e,vi,en,th,deco})));
/* chân dung công chúa vẽ chi tiết (cùng nét vẽ với trò Trang điểm công chúa) */
PUZ_SCENES.push(...[
  ['pr-flow','công chúa tóc nâu','a princess with brown hair','pr:castle',['👑','✨'],{hair:'flow', hairC:'#6d4c41', dress:'#f48fb1', bodice:'gems', neck:'gem'}],
  ['pr-wavy','công chúa tóc vàng','a princess with golden hair','pr:ballroom',['💎','🎀'],{hair:'wavy', hairC:'#f6d365', dress:'#90caf9', gem:'#f48fb1', bodice:'bow', neck:'heart'}],
  ['pr-braid','công chúa tóc tết','a princess with a braid','pr:garden',['🦋','🌹'],{hair:'braid', hairC:'#e07a5f', dress:'#a5d6a7', gem:'#ffb74d', flowers:true}],
  ['pr-updo','công chúa tóc búi','a princess with a hair bun','pr:night',['⭐','🌙'],{hair:'updo', hairC:'#2d2d3a', dress:'#ce93d8', gem:'#4dd0e1'}],
  ['pr-pink','công chúa tóc hồng','a princess with pink hair','pr:castle',['🌸','👑'],{hair:'flow', hairC:'#f8a5c2', dress:'#b39ddb', gem:'#ffd54f', flowers:true}]
].map(([e,vi,en,th,deco,pr])=>({e,vi,en,th,deco,pr,ic:'👸'})));
const PUZ_CATS = [['all','🌈','Tất cả','Everything'],['animal','🐾','Con vật','Animals'],['princess','👸','Công chúa','Princesses'],['vehicle','🚗','Xe cộ','Vehicles'],['food','🍓','Đồ ăn','Food'],['nature','🌻','Thiên nhiên','Nature']];
const PUZ_CAT_OF = sc => sc.pr || /^pr:/.test(sc.th) || ['👸','🤴','🧚','🧜‍♀️','🏰','🦄','🎠','👑','👗','👠','💍','💐'].includes(sc.e) ? 'princess'
  : ['🚗','🚀','🚂','✈️','🚢','🚒'].includes(sc.e) ? 'vehicle' : ['🍉','🍓','🎂'].includes(sc.e) ? 'food' : ['🏠','🌈','🌻','⛄'].includes(sc.e) ? 'nature' : 'animal';
/* vẽ chân dung công chúa có màu lên canvas (không phông nền) */
function puzPrincess(x, R, p){
  const d=Object.assign({}, typeof PR_DEF==='object'?PR_DEF:{}, p); x.save(); x.scale(R/800, R/800); x.lineWidth=9; x.lineCap=x.lineJoin='round'; x.strokeStyle='#2d2d3a';
  PrPortrait.draw(x, {paint:true, hair:d.hair, tiara:true, flowers:!!d.flowers, ear:true, neck:d.neck||'gem', bodice:d.bodice||'gems', decor:'none'},
    {skin:d.skin||'#fde0cc', hair:d.hairC, white:'#ffffff', eye:d.eye||'#64b5f6', lip:d.lip||'#e57373', blush:'rgba(255,138,128,.45)', dress:d.dress, frill:'#ffffff', bow:d.gem||'#4dd0e1', gem:d.gem||'#4dd0e1',
     jewel:'#ffd54f', gold:'#ffd54f', spark:'#fff3a0', flower:'#f8a5c2', flowerc:'#ffe082', leaf:'#a5d6a7'});
  x.restore(); }
/* phông công chúa (lâu đài, phòng khiêu vũ, vườn, đêm) phủ kín khung W×H */
function puzPrScene(x, W, H, k){
  if(typeof PRS!=='object' || !PRS.list.includes(k)) return false;
  const s=Math.max(W,H)/800; x.save(); x.translate((W-800*s)/2, (H-800*s)/2); x.scale(s,s); PRS.draw(x, k, '#fdf1f7'); x.restore(); return true; }
/* số ngẫu nhiên có hạt: cùng tranh thì cảnh và cách cắt giữ nguyên khi xoay màn hình */
/* bản 155: mức nhiều mảnh (gỗ ≥8, ô vuông ≥12) mảnh bày ra bị xoay; bé chạm để xoay 90°, chỉ khớp khi đúng chiều (sai chiều: lắc nhẹ, nhắc một lần) */
const pzTurns = (n, seed) => { const r=seeded(seed); return [...Array(n)].map((_,k)=>k%5===0 ? 0 : 90*(1+Math.floor(r()*3))); };
function pzTurnSetup(p, k, keep, on){ p.turn = p.locked ? 0 : (keep.turn[k]||0); p.style.setProperty('--turn', p.turn+'deg'); if(on){ p.dataset.notap='1'; if(!p.locked) p.classList.add('turnable'); } }
function pzTurnTap(p, k, keep){ p.turn+=90; keep.turn[k]=p.turn; p.style.setProperty('--turn', p.turn+'deg'); sfx.tap(); if(p.turn%360===0) burstAt(p,4); }
function pzWrong(p, st){ p.classList.remove('pzno'); void p.offsetWidth; p.classList.add('pzno');
  if(!st.hinted){ st.hinted=true; say(tr('Mảnh này chưa đúng chiều. Bé chạm vào mảnh để xoay nhé!','This piece is turned. Tap it to turn it around!')); } }
function pzDone(p){ p.turn=0; p.style.setProperty('--turn','0deg'); p.classList.remove('turnable'); }
const seeded = s => () => { s|=0; s=s+0x6D2B79F5|0; let t=Math.imul(s^s>>>15,1|s); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; };

async function woodFigure(sc, R){
  const c=document.createElement('canvas'); c.width=c.height=R; const x=c.getContext('2d'), m=Math.round(R*0.03);
  const photo=Media.photo(sc.e);
  if(photo){ const im=await new Promise(res=>{ const i=new Image(); i.onload=()=>res(i); i.onerror=()=>res(null); i.src=photo; });
    if(im){ x.beginPath(); const r=R*0.08; x.moveTo(m+r,m); x.arcTo(R-m,m,R-m,R-m,r); x.arcTo(R-m,R-m,m,R-m,r); x.arcTo(m,R-m,m,m,r); x.arcTo(m,m,R-m,m,r); x.clip();
      const s=Math.max((R-2*m)/im.width,(R-2*m)/im.height); x.drawImage(im, R/2-im.width*s/2, R/2-im.height*s/2, im.width*s, im.height*s); return c; } }
  if(sc.pr && typeof PrPortrait==='object'){ puzPrincess(x, R, sc.pr); return c; }
  const im=await twImage(sc.e);
  if(im) x.drawImage(im, m, m, R-2*m, R-2*m);
  else { x.textAlign='center'; x.textBaseline='middle'; x.font=`${Math.round(R*0.82)}px ${EMOJI_FONT}`; x.fillText(sc.e, R/2, R*0.54); }
  return c;
}

/* cắt hình thành k mảnh theo dáng: chọn k hạt rải đều trên phần đặc (điểm xa nhất + vài vòng Lloyd),
   mỗi điểm ảnh thuộc hạt gần nhất, khoảng cách có thêm gợn sóng riêng từng hạt để đường cắt cong mềm;
   phần rời của một mảnh nhập vào mảnh bên cạnh để mảnh nào cũng liền một khối */
function woodCut(fig, k, rnd){
  const R=fig.width, N=R*R, D=fig.getContext('2d').getImageData(0,0,R,R).data;
  const A=new Uint8Array(N); for(let i=0;i<N;i++) A[i]=D[i*4+3];
  const pts=[]; for(let y=2;y<R;y+=5) for(let x=2;x<R;x+=5) if(A[y*R+x]>128) pts.push(x,y);
  const P=pts.length/2; if(P<k*4) k=Math.max(1, Math.floor(P/4));
  let S=[]; { const i=Math.floor(rnd()*P); S.push([pts[2*i],pts[2*i+1]]); }
  const dmin=new Float32Array(P).fill(1e12);
  while(S.length<k){ const [sx,sy]=S[S.length-1]; let bi=0, bd=-1;
    for(let i=0;i<P;i++){ const d=(pts[2*i]-sx)**2+(pts[2*i+1]-sy)**2; if(d<dmin[i]) dmin[i]=d; if(dmin[i]>bd){ bd=dmin[i]; bi=i; } }
    S.push([pts[2*bi],pts[2*bi+1]]); }
  for(let it=0;it<8;it++){ const ax=new Float64Array(k), ay=new Float64Array(k), an=new Float64Array(k);
    for(let i=0;i<P;i++){ const x=pts[2*i], y=pts[2*i+1]; let b=0, bd=1e12; for(let j=0;j<k;j++){ const d=(x-S[j][0])**2+(y-S[j][1])**2; if(d<bd){ bd=d; b=j; } } ax[b]+=x; ay[b]+=y; an[b]++; }
    S=S.map((s,j)=>an[j]?[ax[j]/an[j], ay[j]/an[j]]:s); }
  const ph=S.map(()=>[rnd()*6.283, rnd()*6.283, rnd()*6.283]), cell=R/Math.sqrt(k), amp=cell*0.1, f1=6.283/(cell*1.15), f2=6.283/(cell*0.85);
  const L=new Int16Array(N).fill(-1);
  for(let y=0;y<R;y++) for(let x=0;x<R;x++){ const i=y*R+x; if(!A[i]) continue; let b=0, bd=1e12;
    for(let j=0;j<k;j++){ const p=ph[j], d=Math.hypot(x-S[j][0], y-S[j][1]) + amp*(Math.sin(x*f1+p[0])*Math.cos(y*f1+p[1]) + 0.6*Math.sin((x-y)*f2+p[2])); if(d<bd){ bd=d; b=j; } }
    L[i]=b; }
  // giữ khối lớn nhất của mỗi mảnh
  const comp=new Int32Array(N).fill(-1), stack=new Int32Array(N), size=[], lab=[];
  for(let i=0;i<N;i++){ if(L[i]<0 || comp[i]>=0) continue; const id=size.length, l=L[i]; let n=0, sp=0; stack[sp++]=i; comp[i]=id;
    while(sp){ const c=stack[--sp]; n++; const x=c%R;
      if(x>0 && comp[c-1]<0 && L[c-1]===l){ comp[c-1]=id; stack[sp++]=c-1; } if(x<R-1 && comp[c+1]<0 && L[c+1]===l){ comp[c+1]=id; stack[sp++]=c+1; }
      if(c>=R && comp[c-R]<0 && L[c-R]===l){ comp[c-R]=id; stack[sp++]=c-R; } if(c<N-R && comp[c+R]<0 && L[c+R]===l){ comp[c+R]=id; stack[sp++]=c+R; } }
    size.push(n); lab.push(l); }
  const best=new Array(k).fill(-1); size.forEach((n,id)=>{ const l=lab[id]; if(best[l]<0 || n>size[best[l]]) best[l]=id; });
  for(let i=0;i<N;i++) if(L[i]>=0 && comp[i]!==best[L[i]]) L[i]=-2;
  for(let pass=0, ch=true; ch && pass<400; pass++){ ch=false;
    for(let i=0;i<N;i++){ if(L[i]!==-2) continue; const x=i%R;
      const n=(x>0&&L[i-1]>=0)?L[i-1]:(x<R-1&&L[i+1]>=0)?L[i+1]:(i>=R&&L[i-R]>=0)?L[i-R]:(i<N-R&&L[i+R]>=0)?L[i+R]:-2;
      if(n>=0){ L[i]=n; ch=true; } } }
  for(let i=0;i<N;i++) if(L[i]===-2){ const x=i%R, y=(i-x)/R; let b=0, bd=1e12; for(let j=0;j<k;j++){ const d=(x-S[j][0])**2+(y-S[j][1])**2; if(d<bd){ bd=d; b=j; } } L[i]=b; }
  // từng mảnh: khung bao + ảnh riêng, mép giáp mảnh khác tối đi một chút như rãnh cưa
  const pieces=[];
  for(let j=0;j<k;j++){ let x0=R, y0=R, x1=-1, y1=-1;
    for(let i=0;i<N;i++) if(L[i]===j){ const x=i%R, y=(i-x)/R; if(x<x0) x0=x; if(x>x1) x1=x; if(y<y0) y0=y; if(y>y1) y1=y; }
    if(x1<0) continue;
    const w=x1-x0+1, h=y1-y0+1, c=document.createElement('canvas'); c.width=w; c.height=h; const cx=c.getContext('2d'), img=cx.createImageData(w,h), o=img.data;
    const ec=document.createElement('canvas'); ec.width=w; ec.height=h; const eimg=ec.getContext('2d').createImageData(w,h), eo=eimg.data;
    for(let y=y0;y<=y1;y++) for(let x=x0;x<=x1;x++){ const i=y*R+x; if(L[i]!==j) continue; const q=((y-y0)*w+(x-x0))*4, s=i*4;
      const edge=(x>0&&L[i-1]>=0&&L[i-1]!==j)||(x<R-1&&L[i+1]>=0&&L[i+1]!==j)||(y>0&&L[i-R]>=0&&L[i-R]!==j)||(y<R-1&&L[i+R]>=0&&L[i+R]!==j);
      const f=edge?0.7:1; o[q]=D[s]*f; o[q+1]=D[s+1]*f; o[q+2]=D[s+2]*f; o[q+3]=D[s+3]; if(edge) eo[q+3]=255; }
    cx.putImageData(img,0,0); ec.getContext('2d').putImageData(eimg,0,0); pieces.push({c, e:ec, x:x0, y:y0, w, h}); }
  return {L, A, R, pieces};
}

/* tấm gỗ: vân gỗ, rãnh khắc giữa các mảnh, mép lõm (trên-trái tối, dưới-phải sáng) */
function woodBoard(cut, rnd){
  const {L, A, R}=cut, c=document.createElement('canvas'); c.width=c.height=R; const x=c.getContext('2d'), img=x.createImageData(R,R), o=img.data;
  const p1=rnd()*6.28, p2=rnd()*6.28, p3=rnd()*6.28, s=Math.max(3, Math.round(R/110));
  for(let y=0;y<R;y++) for(let X=0;X<R;X++){ const i=y*R+X, a=A[i]; if(!a) continue;
    const g=0.5+0.5*Math.sin((y+R*0.02*Math.sin(X*0.011+p1)+R*0.006*Math.sin(X*0.05+p2))*0.15);
    const g2=0.5+0.5*Math.sin((y*0.9+X*0.04+p3)*0.55);
    let r=238-26*g-8*g2, gg=204-26*g-8*g2, b=158-24*g-8*g2;
    const l=L[i], rl=X<R-1?L[i+1]:l, dl=y<R-1?L[i+R]:l, ll=X>0?L[i-1]:l, ul=y>0?L[i-R]:l;
    let f=1;
    if((rl>=0&&rl!==l)||(dl>=0&&dl!==l)) f=0.66; else if((ll>=0&&ll!==l)||(ul>=0&&ul!==l)) f=1.1;
    const tl=(X<s||y<s)?0:A[i-s*R-s], br=(X+s>=R||y+s>=R)?0:A[i+s*R+s];
    if(tl<80) f*=0.78; else if(br<80) f*=1.08;
    const n=(rnd()-0.5)*6;
    o[i*4]=Math.min(255,r*f+n); o[i*4+1]=Math.min(255,gg*f+n); o[i*4+2]=Math.min(255,b*f+n); o[i*4+3]=a; }
  x.putImageData(img,0,0); return c;
}

/* ---------- khung cảnh vẽ kín màn hình ---------- */
function woodScene(c, W, H, th, rnd){
  const x=c.getContext('2d'); const R=(a,b)=>a+rnd()*(b-a);
  const grad=(y0,y1,stops)=>{ const g=x.createLinearGradient(0,y0,0,y1); stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1), s)); return g; };
  const fillAll=g=>{ x.fillStyle=g; x.fillRect(0,0,W,H); };
  const circ=(cx,cy,r,col)=>{ x.fillStyle=col; x.beginPath(); x.arc(cx,cy,r,0,6.284); x.fill(); };
  const sun=(cx,cy,r)=>{ const g=x.createRadialGradient(cx,cy,r*0.6,cx,cy,r*2.4); g.addColorStop(0,'#fff6b0cc'); g.addColorStop(1,'#fff6b000'); x.fillStyle=g; x.beginPath(); x.arc(cx,cy,r*2.4,0,6.284); x.fill(); circ(cx,cy,r,'#ffd84d'); circ(cx-r*0.25,cy-r*0.25,r*0.55,'#ffe680'); };
  const cloud=(cx,cy,s,col='#ffffff')=>{ x.fillStyle=col; x.beginPath(); [[0,0,1],[0.9,0.15,0.75],[-0.9,0.2,0.7],[0.4,-0.45,0.75],[-0.35,-0.35,0.6]].forEach(([dx,dy,r])=>{ x.moveTo(cx+dx*s+r*s,cy+dy*s); x.arc(cx+dx*s,cy+dy*s,r*s,0,6.284); }); x.fill(); };
  const hill=(y,amp,col,ph=0)=>{ x.fillStyle=col; x.beginPath(); x.moveTo(0,H); x.lineTo(0,y); for(let X=0;X<=W+20;X+=20) x.lineTo(X, y-amp*Math.sin(X/W*3.2+ph)-amp*0.4*Math.sin(X/W*7.1+ph*2)); x.lineTo(W,H); x.closePath(); x.fill(); };
  const tree=(tx,ty,s)=>{ x.fillStyle='#8a5a2b'; x.fillRect(tx-s*0.12,ty-s*0.9,s*0.24,s*0.9); ['#3f9b3a','#4fb045','#62c255'].forEach((col,i)=>{ circ(tx+(i-1)*s*0.32,ty-s*(1.05+0.1*(i%2)),s*0.48,col); }); circ(tx,ty-s*1.45,s*0.45,'#58b84d'); };
  const pine=(tx,ty,s,col='#2f7d4a',snow=false)=>{ x.fillStyle='#7a4a24'; x.fillRect(tx-s*0.08,ty-s*0.25,s*0.16,s*0.25); for(let i=0;i<3;i++){ const w=s*(0.55-i*0.13), yy=ty-s*0.2-i*s*0.32; x.fillStyle=col; x.beginPath(); x.moveTo(tx-w,yy); x.lineTo(tx,yy-s*0.5); x.lineTo(tx+w,yy); x.closePath(); x.fill(); if(snow){ x.fillStyle='#ffffff'; x.beginPath(); x.moveTo(tx-w*0.35,yy-s*0.32); x.lineTo(tx,yy-s*0.5); x.lineTo(tx+w*0.35,yy-s*0.32); x.closePath(); x.fill(); } } };
  const flowers=(n,y0,y1)=>{ for(let i=0;i<n;i++){ const fx=R(0,W), fy=R(y0,y1), r=R(4,8)*Math.min(W,H)/700, col=['#ff7aa8','#ffd84d','#ffffff','#b48cff','#ff9a5a'][i%5];
    x.strokeStyle='#3f8f3a'; x.lineWidth=2; x.beginPath(); x.moveTo(fx,fy); x.lineTo(fx,fy+r*3); x.stroke();
    for(let k=0;k<5;k++){ const a=k*1.2566; circ(fx+Math.cos(a)*r,fy+Math.sin(a)*r,r*0.75,col); } circ(fx,fy,r*0.6,'#ffb300'); } };
  const tufts=(n,y0,y1,col)=>{ x.strokeStyle=col; x.lineWidth=2.5; x.lineCap='round'; for(let i=0;i<n;i++){ const gx=R(0,W), gy=R(y0,y1), h=R(8,16); x.beginPath(); x.moveTo(gx-6,gy-h*0.6); x.quadraticCurveTo(gx-3,gy,gx,gy); x.moveTo(gx,gy-h); x.lineTo(gx,gy); x.moveTo(gx+6,gy-h*0.6); x.quadraticCurveTo(gx+3,gy,gx,gy); x.stroke(); } };
  const fence=y=>{ const h=Math.min(W,H)*0.09; x.fillStyle='#ffffff'; x.strokeStyle='#c9c2b8'; x.lineWidth=2; x.fillRect(0,y-h*0.7,W,h*0.14); x.fillRect(0,y-h*0.3,W,h*0.14);
    for(let X=10;X<W;X+=h*0.7){ x.beginPath(); x.moveTo(X,y); x.lineTo(X,y-h); x.lineTo(X+h*0.12,y-h*1.15); x.lineTo(X+h*0.24,y-h); x.lineTo(X+h*0.24,y); x.closePath(); x.fill(); x.stroke(); } };
  const stars=(n,y1,col='#ffffff')=>{ for(let i=0;i<n;i++) circ(R(0,W),R(0,y1),R(0.8,2.4),col); };
  const bubbles=n=>{ x.strokeStyle='#ffffffaa'; x.lineWidth=2; for(let i=0;i<n;i++){ const bx=R(0,W), by=R(0,H*0.85), r=R(4,14); x.beginPath(); x.arc(bx,by,r,0,6.284); x.stroke(); circ(bx-r*0.35,by-r*0.35,r*0.25,'#ffffffaa'); } };
  if(/^pr:/.test(th) && puzPrScene(x, W, H, th.slice(3))) return;
  const G=H*0.62;   // đường chân trời
  if(th==='sea'){
    fillAll(grad(0,H,['#5fc8f5','#2a8fd0','#1b5fa8']));
    x.fillStyle='#ffffff22'; for(let i=0;i<5;i++){ const rx=R(0,W); x.beginPath(); x.moveTo(rx,0); x.lineTo(rx+W*0.08,0); x.lineTo(rx+W*0.2,H); x.lineTo(rx+W*0.05,H); x.closePath(); x.fill(); }
    hill(H*0.88,H*0.03,'#f2d59a',1); hill(H*0.93,H*0.02,'#e6c27e',2);
    for(let i=0;i<7;i++){ const sx=R(0,W), sy=H*R(0.88,0.98), h=H*R(0.12,0.25); x.strokeStyle=['#2fa35a','#3cbf6a','#5a9e3a'][i%3]; x.lineWidth=Math.max(6,W/140); x.lineCap='round'; x.beginPath(); x.moveTo(sx,sy); x.bezierCurveTo(sx-20,sy-h*0.33,sx+20,sy-h*0.66,sx-6,sy-h); x.stroke(); }
    for(let i=0;i<5;i++) circ(R(0,W),H*R(0.9,0.98),R(5,10),['#ff8a80','#ffd180','#ffffff'][i%3]);
    bubbles(18); return; }
  if(th==='space'){
    fillAll(grad(0,H,['#120f3a','#2b1f66','#4a2f8a'])); stars(160,H); stars(20,H,'#ffe680');
    circ(W*0.85,H*0.25,Math.min(W,H)*0.09,'#ff9a5a'); circ(W*0.83,H*0.23,Math.min(W,H)*0.03,'#ffb27f');
    x.strokeStyle='#ffd180'; x.lineWidth=4; x.beginPath(); x.ellipse(W*0.85,H*0.25,Math.min(W,H)*0.15,Math.min(W,H)*0.035,-0.3,0,6.284); x.stroke();
    circ(W*0.12,H*0.8,Math.min(W,H)*0.06,'#7fd3ff'); circ(W*0.1,H*0.79,Math.min(W,H)*0.025,'#bfe9ff'); return; }
  if(th==='night'){
    fillAll(grad(0,H,['#1d1b55','#3d2f86','#6a4fb3'])); stars(90,G);
    circ(W*0.82,H*0.18,Math.min(W,H)*0.07,'#fff3b0'); circ(W*0.845,H*0.165,Math.min(W,H)*0.06,'#2a246c');
    hill(G+H*0.06,H*0.05,'#2e5a46',0.5); hill(G+H*0.16,H*0.04,'#3e6b4a',2); tufts(30,G+H*0.2,H,'#2e5a46'); return; }
  if(th==='snow'){
    fillAll(grad(0,H,['#a9d6ff','#dff0ff','#ffffff'])); cloud(W*0.2,H*0.14,Math.min(W,H)*0.06); cloud(W*0.75,H*0.1,Math.min(W,H)*0.05);
    hill(G,H*0.05,'#eef6ff',0.4); for(let i=0;i<6;i++) pine(R(0,W),G+R(-H*0.02,H*0.05),Math.min(W,H)*R(0.12,0.2),'#2f7d4a',true);
    hill(G+H*0.12,H*0.03,'#ffffff',2.1);
    x.fillStyle='#ffffff'; for(let i=0;i<70;i++) circ(R(0,W),R(0,H),R(1.5,4),'#ffffff'); return; }
  if(th==='room' || th==='table'){
    const wall=th==='room'?['#ffe3ec','#ffd0de']:['#dff4ee','#c6ebe1'];
    fillAll(grad(0,H,wall)); x.fillStyle=th==='room'?'#ffffff55':'#ffffff66';
    for(let X=0;X<W;X+=40) x.fillRect(X,0,14,G);
    const ww=W*0.2, wh=H*0.26, wx=W*0.07, wy=H*0.12; x.fillStyle='#ffffff'; x.fillRect(wx-8,wy-8,ww+16,wh+16); x.fillStyle=grad(wy,wy+wh,['#8fd3ff','#d9f2ff']); x.fillRect(wx,wy,ww,wh);
    cloud(wx+ww*0.4,wy+wh*0.45,wh*0.14); x.fillStyle='#ffffff'; x.fillRect(wx+ww/2-4,wy,8,wh); x.fillRect(wx,wy+wh/2-4,ww,8);
    if(th==='room'){ x.fillStyle='#e7b98f'; x.fillRect(0,G,W,H-G); x.strokeStyle='#d29f72'; x.lineWidth=3; for(let Y=G+30;Y<H;Y+=34){ x.beginPath(); x.moveTo(0,Y); x.lineTo(W,Y); x.stroke(); }
      x.fillStyle='#ffb3c7'; x.beginPath(); x.ellipse(W*0.5,H*0.86,W*0.36,H*0.09,0,0,6.284); x.fill(); x.strokeStyle='#ff8fb0'; x.lineWidth=5; x.beginPath(); x.ellipse(W*0.5,H*0.86,W*0.3,H*0.065,0,0,6.284); x.stroke(); }
    else { x.fillStyle='#f39c4a'; x.fillRect(0,G,W,H-G); x.fillStyle='#d97c2b'; x.fillRect(0,G,W,10);
      const cw=Math.max(26,W/26); for(let r=0;r*cw<H-G;r++) for(let q=0;q*cw<W*0.7;q++) if((r+q)%2===0){ x.fillStyle='#e8493fcc'; x.fillRect(W*0.15+q*cw,G+12+r*cw,cw,cw); } }
    return; }
  // ngoài trời: trời, mặt trời, mây, đồi, cây, hoa
  const pal={sky:['#7fcdff','#d6f1ff','#8bd46a','#6cbf52'], savanna:['#ffc56b','#ffe9bf','#e3c066','#d4a94a'], road:['#8fd3ff','#e6f6ff','#9ad27a','#7cc96b'],
    forest:['#9fdc8f','#e3f7da','#5fa04e','#4d8c3f'], farm:['#7fcdff','#e2f5ff','#9ad27a','#7cc96b'], pond:['#9fe0ff','#e8f8ff','#8bd46a','#6cbf52']}[th] || ['#7fcdff','#d6f1ff','#8bd46a','#6cbf52'];
  fillAll(grad(0,G,[pal[0],pal[1]])); sun(W*0.86,H*0.14,Math.min(W,H)*0.06);
  cloud(W*0.22,H*0.12,Math.min(W,H)*0.05); cloud(W*0.58,H*0.08,Math.min(W,H)*0.04); cloud(W*0.4,H*0.22,Math.min(W,H)*0.035,'#ffffffcc');
  if(th==='savanna'){ hill(G,H*0.03,pal[2],1); for(let i=0;i<3;i++){ const ax=R(0,W), ay=G+R(0,H*0.05), s=Math.min(W,H)*R(0.12,0.18); x.fillStyle='#6b4423'; x.fillRect(ax-s*0.05,ay-s,s*0.1,s); x.fillStyle='#4c8a32'; x.beginPath(); x.ellipse(ax,ay-s,s*0.6,s*0.16,0,0,6.284); x.fill(); }
    hill(G+H*0.12,H*0.02,pal[3],2); tufts(40,G+H*0.1,H,'#b8913a'); return; }
  hill(G-H*0.04,H*0.05,'#a8dd8a',0.3); hill(G,H*0.04,pal[2],1.4);
  if(th==='forest'){ for(let i=0;i<9;i++) (i%2?pine:tree)(R(0,W),G+R(-H*0.02,H*0.06),Math.min(W,H)*R(0.12,0.2)); }
  else { tree(W*0.06,G+H*0.04,Math.min(W,H)*0.17); tree(W*0.95,G+H*0.03,Math.min(W,H)*0.15); }
  if(th==='road'){ x.fillStyle='#8a8f98'; x.fillRect(0,H*0.8,W,H*0.13); x.fillStyle='#ffffff'; for(let X=10;X<W;X+=70) x.fillRect(X,H*0.86,36,6);
    for(let i=0;i<3;i++){ const hx=W*(0.2+i*0.3), hy=G+H*0.02, s=Math.min(W,H)*0.11; x.fillStyle=['#ffcc80','#90caf9','#f8bbd0'][i]; x.fillRect(hx-s/2,hy-s,s,s); x.fillStyle='#d9534f'; x.beginPath(); x.moveTo(hx-s*0.65,hy-s); x.lineTo(hx,hy-s*1.55); x.lineTo(hx+s*0.65,hy-s); x.closePath(); x.fill(); x.fillStyle='#8d6e63'; x.fillRect(hx-s*0.12,hy-s*0.45,s*0.24,s*0.45); }
    return; }
  if(th==='pond'){ x.fillStyle='#4fa3c7'; x.beginPath(); x.ellipse(W*0.5,H*0.86,W*0.42,H*0.1,0,0,6.284); x.fill(); x.fillStyle='#7cc4e0'; x.beginPath(); x.ellipse(W*0.45,H*0.85,W*0.25,H*0.04,0,0,6.284); x.fill();
    for(let i=0;i<5;i++){ const lx=W*R(0.15,0.85), ly=H*R(0.8,0.92), r=Math.min(W,H)*0.03; x.fillStyle='#3f9b3a'; x.beginPath(); x.moveTo(lx,ly); x.arc(lx,ly,r,0.4,6.0); x.closePath(); x.fill(); }
    tufts(30,G+H*0.05,H*0.78,'#3f8f3a'); return; }
  if(th==='farm'){ // chuồng đỏ mái trắng bên đồi
    const s=Math.min(W,H)*0.2, hx=W*0.8, hy=G+H*0.03; x.fillStyle='#c62828'; x.fillRect(hx-s*0.6,hy-s*0.8,s*1.2,s*0.8);
    x.fillStyle='#8e1b1b'; x.beginPath(); x.moveTo(hx-s*0.72,hy-s*0.8); x.lineTo(hx,hy-s*1.3); x.lineTo(hx+s*0.72,hy-s*0.8); x.closePath(); x.fill();
    x.strokeStyle='#ffffff'; x.lineWidth=Math.max(3,s*0.04); x.strokeRect(hx-s*0.22,hy-s*0.5,s*0.44,s*0.5); x.beginPath(); x.moveTo(hx-s*0.22,hy-s*0.5); x.lineTo(hx+s*0.22,hy); x.moveTo(hx+s*0.22,hy-s*0.5); x.lineTo(hx-s*0.22,hy); x.stroke();
    x.fillStyle='#ffffff'; x.beginPath(); x.arc(hx,hy-s*0.95,s*0.1,0,6.284); x.fill();
    for(let i=0;i<3;i++){ const bx=W*(0.08+i*0.07), by=G+H*0.12; x.fillStyle='#f2cf5b'; x.beginPath(); x.ellipse(bx,by,s*0.22,s*0.14,0,0,6.284); x.fill(); x.strokeStyle='#d4a93a'; x.lineWidth=2; for(let k=-2;k<=2;k++){ x.beginPath(); x.moveTo(bx+k*s*0.06,by-s*0.12); x.lineTo(bx+k*s*0.07,by+s*0.12); x.stroke(); } } }
  fence(G+H*0.1); tufts(40,G+H*0.12,H,'#4f9e3f'); flowers(18,G+H*0.14,H*0.97);
}

function startWoodPuzzle(stage){
  const LV=[3,4,6,8,12];
  const chosen=()=>{ const n=store.get('puzWood', null); return LV.includes(n) ? n : (settings.level==='mn' ? 4 : 6); };
  let solved=0, idx=0, z=10, chestDue=false, built=0;
  let keep={k:'', done:new Set(), turn:{}};   // mảnh đã ghép của tranh đang chơi: xoay máy (vẽ lại) vẫn giữ
  const catOf=()=>{ const c=store.get('puzCat','all'); return PUZ_CATS.some(x=>x[0]===c) ? c : 'all'; };
  let order=[]; const reorder=()=>{ const c=catOf(); order=shuffle(PUZ_SCENES.filter(sc=>c==='all' || PUZ_CAT_OF(sc)===c)); if(!order.length) order=shuffle(PUZ_SCENES.slice()); idx=0; };
  reorder(); const seedOf=i=>(i*7919+13)|0, cache={};
  /* bản 113: iPad Safari giới hạn tổng bộ nhớ canvas – dùng lại 1 canvas nền, trả bộ nhớ hình của tranh cũ (đặt cỡ 0),
     nếu không đổi số mảnh vài lần là canvas mới hiện trắng (mất nền) */
  let bgC=null;
  const freeC=c=>{ if(c && c.getContext){ c.width=c.height=0; } };
  const dropOld=e=>{ for(const k of Object.keys(cache)){ if(k.startsWith(e+':')) continue; const v=cache[k];
    freeC(v.fig); freeC(v.board); if(v.cut) v.cut.pieces.forEach(p=>{ freeC(p.c); freeC(p.e); }); if(v.pcs) v.pcs.forEach(freeC); delete cache[k]; } };
  async function build(){
    const my=++built; session++; stopSpeech(); Hand.clear();
    stage.innerHTML=''; stage.classList.add('wpz');
    const sc=order[idx % order.length], name=LANG==='en'?sc.en:sc.vi, n0=chosen();
    const sr=stage.getBoundingClientRect(), W=sr.width, H=sr.height;
    dropOld(sc.e); const bg=bgC||(bgC=document.createElement('canvas')); bg.className='wpzbg'; const dpr=Math.min(2, window.devicePixelRatio||1); bg.width=Math.round(W*dpr); bg.height=Math.round(H*dpr);
    bg.getContext('2d').setTransform(dpr,0,0,dpr,0,0); woodScene(bg, W, H, sc.th, seeded(seedOf(idx))); stage.appendChild(bg);
    const bar=el('div','msize pzsize'); stage.appendChild(bar);
    LV.forEach(n=>{ const b=el('button','msz'+(n===n0?' on':''), `<span class="wpzic">🧩</span><b>${n}</b>`); b.dataset.n=n; b.setAttribute('aria-label', tr(`${n} mảnh`,`${n} pieces`));
      b.onclick=()=>{ if(n===n0) return; sfx.tap(); store.set('puzWood', n); build(); }; bar.appendChild(b); });
    const mode=el('button','msz pzmode', '🔲'); mode.setAttribute('aria-label', tr('Ghép ô vuông','Square pieces'));
    mode.onclick=()=>{ sfx.tap(); store.set('puzMode','grid'); openGame('puzzle'); };
    bar.appendChild(mode);
    const C=PUZ_CATS.find(x=>x[0]===catOf()), cat=el('button','msz pzcat', `<span class="wpzic">${C[1]}</span>`); cat.setAttribute('aria-label', tr('Thể loại: '+C[2],'Theme: '+C[3]));
    cat.onclick=()=>{ sfx.tap(); const i=PUZ_CATS.findIndex(x=>x[0]===catOf()), nx=PUZ_CATS[(i+1)%PUZ_CATS.length]; store.set('puzCat', nx[0]); reorder(); say(tr(nx[2], nx[3])); build(); };
    bar.insertBefore(cat, bar.firstChild);
    const top=bar.getBoundingClientRect().bottom-sr.top+6, AH=H-top;
    let B, bx, by;
    if(W>=H*1.05){ B=Math.min(AH*0.86, W*0.5); bx=(W-B)/2; by=top+(AH-B)/2; }
    else { B=Math.min(W*0.84, AH*0.52); bx=(W-B)/2; by=top+4; }
    // hình phụ trong cảnh (bên ngoài bảng gỗ): ghép xong chạm để nghe tên
    const D=Math.max(56, Math.min(W,H)*0.14);
    const decoPos= W>=H*1.05 ? [[W*0.1, top+AH*0.18],[W*0.9, H-AH*0.16]] : [[W*0.13, H-D*0.75],[W*0.87, H-D*0.75]];
    const decos=sc.deco.map((e,i)=>{ const d=el('div','wpzdeco'); const [cx,cy]=decoPos[i]; Object.assign(d.style,{left:(cx-D/2)+'px', top:(cy-D/2)+'px', width:D+'px', height:D+'px'});
      d.innerHTML=`<img alt="" src="${twSrc(e)}" onerror="this.replaceWith(Object.assign(document.createElement('span'),{textContent:'${e}'}))">`; stage.appendChild(d); return {e, cx, cy, d}; });
    const R=Math.max(240, Math.min(520, Math.round(B*dpr*0.8)));
    const key=sc.e+':'+n0+':'+R;
    if(!cache[key]){ const fig=await woodFigure(sc, R); if(my!==built) return; const rnd=seeded(seedOf(PUZ_SCENES.indexOf(sc))+n0*101); const cut=woodCut(fig, n0, rnd); cache[key]={fig, cut, board:woodBoard(cut, rnd)}; }
    if(my!==built) return;
    /* bản 112: hình và mảnh vẽ nét theo màn hình (iPad Retina) – trước đây vẽ ở ≤520 điểm ảnh rồi phóng to nên trông vỡ hình */
    const HR=Math.min(1024, Math.max(R, Math.round(B*dpr))), hk=sc.e+':hi:'+HR+':'+n0;
    if(!cache[hk]){ const hi=HR>R ? await woodFigure(sc, HR) : cache[key].fig; if(my!==built) return; const k=HR/R;
      cache[hk]={fig:hi, pcs:cache[key].cut.pieces.map(pc=>{ if(HR===R) return pc.c; const c=document.createElement('canvas'), w=Math.ceil(pc.w*k), h=Math.ceil(pc.h*k); c.width=w; c.height=h;
        const x=c.getContext('2d'); x.imageSmoothingEnabled=true; x.drawImage(hi, pc.x*k, pc.y*k, pc.w*k, pc.h*k, 0, 0, pc.w*k, pc.h*k);
        x.globalCompositeOperation='destination-in'; x.drawImage(pc.c, 0, 0, pc.w*k, pc.h*k);
        x.globalCompositeOperation='source-atop'; x.globalAlpha=0.3; x.drawImage(pc.e, 0, 0, pc.w*k, pc.h*k); return c; })}; }
    if(my!==built) return;
    const {cut, board:wood}=cache[key], fig=cache[hk].fig, hiP=cache[hk].pcs, s=B/R;
    const board=el('div','board wboard'); Object.assign(board.style,{left:bx+'px', top:by+'px', width:B+'px', height:B+'px'});
    wood.className='wpzwood'; board.appendChild(wood); stage.appendChild(board);
    // cỡ mảnh ngoài bảng: nhỏ lại khi chỗ trống ít (điện thoại), cầm lên thì về đúng cỡ
    const area=cut.pieces.reduce((a,p)=>a+p.w*p.h*s*s,0), free=Math.max(1, W*AH - B*B*0.95 - decos.length*D*D);
    const kk=idx+'|'+n0, TURN=n0>=8, hint={}; if(keep.k!==kk){ keep={k:kk, done:new Set(), turn:{}}; if(TURN) pzTurns(cut.pieces.length, seedOf(idx)+11).forEach((t,k)=>{ keep.turn[k]=t; }); }
    const occ0=[{x:bx-6, y:by-6, w:B+12, h:B+12, k:6}].concat(decos.map(d=>({x:d.cx-D/2, y:d.cy-D/2, w:D, h:D, k:2})));
    const ov=(a,b)=>Math.max(0,Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x))*Math.max(0,Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y));
    // bản 155: xếp mảnh ngoài bảng không chồng lên nhau (chồng thì có mảnh bị che, bé tưởng thiếu); chật thì thu nhỏ dần rồi xếp lại
    const rots=(()=>{ const r=seeded(seedOf(idx)+3); return cut.pieces.map(()=>(r()*2-1)*7); })();
    const layout=sc=>{ const rnd=seeded(seedOf(idx)+7), occ=occ0.slice(), pos=[]; let bad=0;
      cut.pieces.forEach((pc,k)=>{ if(keep.done.has(k)){ pos.push(null); return; }
        const ra=Math.abs(rots[k])*Math.PI/180, pw=pc.w*s, ph=pc.h*s, vw=(pw*Math.cos(ra)+ph*Math.sin(ra))*sc+6, vh=(pw*Math.sin(ra)+ph*Math.cos(ra))*sc+6;
        let best=null;
        for(let t=0;t<160;t++){ const cx=vw/2+4+rnd()*Math.max(1,W-vw-8), cy=top+vh/2+4+rnd()*Math.max(1,AH-vh-8), r={x:cx-vw/2, y:cy-vh/2, w:vw, h:vh};
          const v=occ.reduce((a,o)=>a+ov(r,o)*(o.k||1),0); if(!best || v<best.v) best={v, cx, cy, r}; if(v===0) break; }
        bad+=occ.slice(occ0.length).reduce((a,o)=>a+ov(best.r,o),0) + ov(best.r, occ0[0]);
        occ.push({...best.r, k:4}); pos.push(best); });
      return {pos, bad}; };
    let sc0=Math.max(0.45, Math.min(1, Math.sqrt(free*0.38/area))), L=layout(sc0);
    for(let i=0;i<8 && L.bad>0 && sc0>0.3;i++){ sc0*=0.9; L=layout(sc0); }
    let placed=0; const n=cut.pieces.length;
    cut.pieces.forEach((pc,k)=>{
      const rot=rots[k], pw=pc.w*s, ph=pc.h*s;
      const p=el('div','piece wpiece'), pcv=hiP[k]; pcv.className='wpzc'; p.appendChild(pcv);
      Object.assign(p.style,{width:pw+'px', height:ph+'px', animationDelay:(k*0.06)+'s'});
      p.style.setProperty('--rot', rot.toFixed(1)+'deg'); p.style.setProperty('--s', sc0);
      p.tx=bx+pc.x*s; p.ty=by+pc.y*s; p.dataset.k=k;
      const best=L.pos[k];
      if(best){ p.x=best.cx-pw/2; p.y=best.cy-ph/2; } else { p.x=p.tx; p.y=p.ty; p.locked=true; p.classList.add('done'); placed++; }
      const place=()=>{ p.style.left=p.x+'px'; p.style.top=p.y+'px'; };
      place(); p.style.zIndex=p.locked ? 5 : ++z; pzTurnSetup(p, k, keep, TURN);
      let ox=0, oy=0, far=0;
      const near=()=>Math.hypot(p.x-p.tx, p.y-p.ty) < Math.max(26, B*0.085);
      draggable(p, {
        onStart(){ if(p.locked) return; ox=p.x; oy=p.y; far=0; p.style.zIndex=++z; p.classList.add('drag'); if(!TURN) sfx.tap(); },
        onMove(dx,dy){ if(p.locked) return; far=Math.max(far, Math.hypot(dx,dy)); p.x=ox+dx; p.y=oy+dy; place(); },
        onDrop(){
          if(p.locked) return; p.classList.remove('drag');
          if(TURN && far<10){ p.x=ox; p.y=oy; place(); pzTurnTap(p, k, keep); if(!(p.turn%360===0 && near())) return; }   // xoay đúng chiều ngay tại chỗ thì khớp luôn
          if(near() && TURN && p.turn%360!==0){ pzWrong(p, hint); return; }
          if(near()){ pzDone(p); p.x=p.tx; p.y=p.ty; place(); p.locked=true; p.classList.add('done','snap'); p.style.zIndex=5; keep.done.add(k);
            tone(520+placed*40,0.12,'triangle'); sfx.pop(); burstAt(p,8);
            if(++placed===n) finish(board, fig, name, sc, decos); }
          else { // thả ra ngoài màn hình thì kéo về trong
            const vw2=pw*sc0, vh2=ph*sc0; p.x=Math.min(Math.max(p.x, -(pw-vw2)/2), W-pw+(pw-vw2)/2); p.y=Math.min(Math.max(p.y, top-(ph-vh2)/2), H-ph+(ph-vh2)/2); place(); }
        }
      });
      stage.appendChild(p);
    });
    later(()=>say(TURN && solved===0 ? tr('Có mảnh bị xoay rồi! Bé chạm vào mảnh để xoay cho đúng chiều, rồi kéo vào tấm gỗ nhé.','Some pieces are turned! Tap a piece to turn it, then drag it into the board.') : solved===0 ? tr('Bé ghép hình vào tấm gỗ nhé!','Put the pieces into the wooden board!') : tr('Ghép tiếp nào!','Next puzzle!')), 300);
  }
  function finish(board, fig, name, sc, decos){
    solved++; chestDue=true; sfx.win(); addStar(); burstAt(board, 30);
    const im=el('img','wpzfig'); im.src=fig.toDataURL('image/png'); im.alt=''; board.appendChild(im);
    later(()=>{ stage.querySelectorAll('.wpiece').forEach(p=>p.classList.add('gone')); board.classList.add('win'); }, 250);
    const tag=el('div','pzname wpzname', LANG==='en' ? name : biName(sc.vi, sc.en)); board.appendChild(tag);
    track(true, null);
    const spots=[{e:sc.e, ic:sc.ic, vi:sc.vi, en:sc.en, h:null}].concat(decos.filter(d=>PUZ_WORDS[d.e]).map(d=>({e:d.e, vi:PUZ_WORDS[d.e][0], en:PUZ_WORDS[d.e][1], d:d.d})));
    const heard=new Set(); let shown=false;
    const chest=()=>{ if(shown) return; shown=true; Hand.clear();
      const info=heard.size ? tr(`Bé đã nghe ${heard.size} từ trong tranh!`, `You heard ${heard.size} word${heard.size>1?'s':''} in the picture!`) : '';
      Reward.showChest(stage, {again(){ chestDue=false; idx++; build(); }, home: goHome, info}); };
    const hots=spots.map((sp,i)=>{
      const h=el('button','pzhot'); h.setAttribute('aria-label', LANG==='en'?sp.en:sp.vi);
      if(sp.d){ const r=sp.d.getBoundingClientRect(), sr=stage.getBoundingClientRect(); Object.assign(h.style,{left:(r.left-sr.left+r.width/2)+'px', top:(r.top-sr.top+r.height/2)+'px', width:r.width+'px', height:r.height+'px'}); stage.appendChild(h); }
      else { Object.assign(h.style,{left:'50%', top:'50%', width:'60%', height:'60%'}); board.appendChild(h); }
      h.onclick=()=>{ if(shown) return; Hand.clear(); sfx.pop(); animateOnce(h,'bump'); burstAt(h,6); if(sp.d) animateOnce(sp.d,'tapjump'); else animateOnce(im,'tapjump');
        tag.innerHTML=biName(sp.vi, sp.en);
        say(biSay(sp.vi, sp.en));
        if(!heard.has(i)){ heard.add(i); h.classList.add('heard'); track(true, 'puz:'+sp.e, sp.vi, sp.ic||sp.e); if(heard.size===spots.length) later(chest, 2200); } };
      return h; });
    const nx=el('button','pznext', tr('Tiếp ➜','Next ➜')); nx.onclick=()=>{ sfx.tap(); stopSpeech(); chest(); }; stage.appendChild(nx);
    stage.__puz={spots, heard:()=>heard.size};
    say(LANG==='en' ? [`${praise()} It's ${name}!`, 'Tap each picture to hear its name!'] : [`${praise()} Bé ghép được ${name} rồi!`, tr('Tiếng Anh là','In English:'), {lang:'en', text:sc.en}, 'Bé chạm vào từng hình để nghe tên nhé!']);
    later(()=>{ if(!shown && !heard.size) Hand.tap(hots[hots.length>1?1:0]); }, 1400);
  }
  let t=null;
  const onResize=()=>{ if(chestDue) return; clearTimeout(t); t=setTimeout(build, 250); };
  window.addEventListener('resize', onResize);
  const cleanup=()=>{ window.removeEventListener('resize', onResize); clearTimeout(t); built++; };
  requestAnimationFrame(build);
  return ()=>{ cleanup(); stage.classList.remove('wpz'); };
}
/* chọn chế độ: mặc định hình gỗ; chế độ ô vuông cũ có nút 🐶 để quay lại */
function startPuzzleAny(stage){
  if(store.get('puzMode', 'wood')==='grid') return startPuzzle(stage);
  return startWoodPuzzle(stage);
}
