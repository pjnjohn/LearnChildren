'use strict';
/* =========================================================
   🍂 GIAO DIỆN THEO MÙA (bản 215, GD1) – kế hoạch docs/superpowers/plans/2026-12-18-giao-dien-theo-mua.md
   - 6 dịp: Tết (14 ngày trước → 7 ngày sau mùng 1), Trung thu (10 ngày trước → 2 ngày sau rằm tháng 8), xuân (2–4), hè (5–8), thu (9–11), đông / Giáng sinh (12 → trước Tết).
   - Ngày Tết và Trung thu: bảng dương lịch 2026–2035 (không cần thư viện âm lịch).
   - CHỈ đổi màu nền (--bg1/2/3, có cặp tối) và đồ trang trí ở mép màn chính. Không bao giờ đổi vị trí ô trò.
   - Trang trí: dải nhỏ ở mép dưới (không nhận chạm) + 1 món ở góc dưới phải, chạm thì đọc tên Việt + Anh.
   - Tối đa 1 vật động chậm (tuyết thưa, lá rơi, đèn lồng đung đưa); tắt khi máy bật giảm chuyển động. Không popup báo mùa mới.
   - Bố mẹ tắt: settings.seasonDeco=false (màu nền vẫn theo mùa nhẹ). Giả ngày khi thử: Season.at=new Date(…).
   ========================================================= */
const Season = {
  at:null,   // test: ngày giả
  TET:{2026:'02-17',2027:'02-06',2028:'01-26',2029:'02-13',2030:'02-03',2031:'01-23',2032:'02-11',2033:'01-31',2034:'02-19',2035:'02-08'},
  MID:{2026:'09-25',2027:'09-15',2028:'10-03',2029:'09-22',2030:'09-12',2031:'10-01',2032:'09-19',2033:'09-08',2034:'09-27',2035:'09-16'},
  day(y, md){ const [m,d]=md.split('-').map(Number); return new Date(y, m-1, d, 12); },
  of(d=this.at||new Date()){
    const y=d.getFullYear(), t=new Date(y, d.getMonth(), d.getDate(), 12), D=864e5, near=(tab, a, b)=>{ for(const yy of [y, y+1]){ const k=tab[yy]; if(!k) continue; const x=this.day(yy, k); if(t>=x-a*D && t<=+x+b*D) return true; } return false; };
    if(near(this.TET, 14, 7)) return 'tet';
    if(near(this.MID, 10, 2)) return 'mid';
    const m=d.getMonth()+1;
    if(m===12 || m===1) return 'winter';
    if(m===2){ const k=this.TET[y]; return k && t<this.day(y, k) ? 'winter' : 'spring'; }   // tháng 2 trước Tết vẫn là đông
    return m<=4 ? 'spring' : m<=8 ? 'summer' : 'autumn';
  },
  /* món chạm được ở góc: [tiếng Việt, tiếng Anh, svg] ; dải mép: svg nhỏ lặp lại ; mover: lớp động (≤ 1) */
  ITEM:{
    tet:['Hoa mai','apricot blossom', `<svg viewBox="0 0 64 64"><g transform="translate(32 32) scale(.74) translate(-32 -32)"><path d="M8 58 C20 44 30 36 54 10" stroke="#8a5a3c" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M28 40 L40 44" stroke="#8a5a3c" stroke-width="3" stroke-linecap="round"/>${[[20,46],[34,30],[48,16],[42,44]].map(([x,y])=>`<g transform="translate(${x} ${y})">${[0,72,144,216,288].map(a=>`<ellipse rx="4.2" ry="6" cy="-5.5" fill="#ffd34d" transform="rotate(${a})"/>`).join('')}<circle r="2.6" fill="#e8892c"/></g>`).join('')}</g></svg>`],
    spring:['Con bướm','butterfly', `<svg viewBox="0 0 64 64"><ellipse cx="22" cy="26" rx="13" ry="11" fill="#f6a6c8"/><ellipse cx="42" cy="26" rx="13" ry="11" fill="#f6a6c8"/><ellipse cx="24" cy="42" rx="9" ry="8" fill="#b7a6f2"/><ellipse cx="40" cy="42" rx="9" ry="8" fill="#b7a6f2"/><rect x="30" y="20" width="4" height="30" rx="2" fill="#6b4b3a"/><path d="M31 20 Q26 10 22 9 M33 20 Q38 10 42 9" stroke="#6b4b3a" stroke-width="2" fill="none"/></svg>`],
    summer:['Vỏ sò','seashell', `<svg viewBox="0 0 64 64"><path d="M32 54 L10 26 Q32 2 54 26 Z" fill="#ffc9a8" stroke="#d98a6a" stroke-width="3" stroke-linejoin="round"/>${[18,25,32,39,46].map(x=>`<path d="M32 54 L${x} ${x===32?10:x<32?20:20}" stroke="#d98a6a" stroke-width="2"/>`).join('')}<rect x="26" y="52" width="12" height="6" rx="3" fill="#d98a6a"/></svg>`],
    mid:['Đèn ông sao','star lantern', `<svg viewBox="0 0 64 64"><line x1="32" y1="2" x2="32" y2="12" stroke="#8a5a3c" stroke-width="2"/><path d="M32 12 L38 26 L54 27 L42 37 L46 53 L32 44 L18 53 L22 37 L10 27 L26 26 Z" fill="#ff8a65" stroke="#d84315" stroke-width="2.5" stroke-linejoin="round"/><circle cx="32" cy="33" r="5" fill="#ffe082"/></svg>`],
    autumn:['Chiếc lá','leaf', `<svg viewBox="0 0 64 64"><path d="M32 6 C50 16 54 38 32 58 C10 38 14 16 32 6 Z" fill="#f2a65a" stroke="#c46a2b" stroke-width="3"/><path d="M32 12 L32 60 M32 26 L22 20 M32 34 L42 26 M32 42 L22 36" stroke="#c46a2b" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>`],
    winter:['Cây thông','Christmas tree', `<svg viewBox="0 0 64 64"><path d="M32 4 L48 26 L40 26 L54 44 L10 44 L24 26 L16 26 Z" fill="#6fbf8e" stroke="#3f8f62" stroke-width="2.5" stroke-linejoin="round"/><rect x="28" y="44" width="8" height="12" rx="2" fill="#a0694a"/><circle cx="28" cy="22" r="2.6" fill="#ff8a80"/><circle cx="38" cy="34" r="2.6" fill="#ffd54f"/><circle cx="24" cy="38" r="2.6" fill="#80d8ff"/><path d="M32 0 l2 4 4 .5 -3 3 .8 4 -3.8 -2 -3.8 2 .8 -4 -3 -3 4 -.5z" fill="#ffd54f"/></svg>`]
  },
  EDGE:{
    tet:'<circle cx="10" cy="14" r="5" fill="#ffd34d"/><rect x="24" y="6" width="10" height="14" rx="2" fill="#ef6f6c"/><circle cx="44" cy="12" r="4" fill="#f7b3c2"/>',
    spring:'<circle cx="8" cy="14" r="4" fill="#f6a6c8"/><circle cx="26" cy="10" r="3.5" fill="#fff2a8"/><path d="M40 18 q4 -10 8 0" stroke="#7cc58a" stroke-width="3" fill="none"/>',
    summer:'<path d="M0 16 q6 -8 12 0 t12 0 t12 0 t12 0" stroke="#7fc8f8" stroke-width="3.5" fill="none"/>',
    mid:'<circle cx="12" cy="12" r="5" fill="#ffcc80"/><path d="M34 6 l3 6 6 .6 -4.6 4 1.4 6 -5.8 -3.2 -5.8 3.2 1.4 -6 -4.6 -4 6 -.6z" fill="#ff8a65"/>',
    autumn:'<ellipse cx="10" cy="13" rx="5" ry="3.5" fill="#f2a65a" transform="rotate(-25 10 13)"/><ellipse cx="32" cy="11" rx="5" ry="3.5" fill="#d9844a" transform="rotate(30 32 11)"/>',
    winter:'<g stroke="#9cc9ee" stroke-width="2" stroke-linecap="round"><path d="M12 6 v14 M5 13 h14 M7 8 l10 10 M17 8 l-10 10"/></g><circle cx="36" cy="14" r="3" fill="#e3f1ff"/>'
  },
  MOVER:{ winter:'snow', autumn:'leaf', mid:'sway' },
  /* bản 216 (GD1b): dây trang trí ôm thanh trên, vẽ SVG theo đúng bề ngang (vẽ lại khi đổi cỡ), cao 56 px, không nhận chạm */
  garland(s, W, skip){
    const H=64, out=[], ok=x=>!(skip||[]).some(([a,b])=>x>a && x<b), okT=x=>!(skip||[]).some(z=>z.title && x>z[0] && x<z[1]); /* bản 217: không treo gì trước tên app (hộp chữ + 16 px mỗi bên) */ const n=Math.max(3, Math.round(W/170)), step=W/n;
    const rope=(col, sag=16, wid=3)=>{ let d=`M0 10`; for(let i=0;i<n;i++){ const a=i*step, b=a+step; d+=` Q${a+step/2} ${10+sag} ${b} 10`; } return `<path d="${d}" stroke="${col}" stroke-width="${wid}" fill="none" stroke-linecap="round"/>`; };
    const mids=[]; for(let i=0;i<n;i++) mids.push(i*step+step/2);
    /* chỗ treo: các khoảng trống thật giữa nút / tên app (không nấp sau nút, không đè chữ), cách nhau ≥ 84 px */
    const free=[]; for(let x=24;x<W-20;x+=12){ if(ok(x) && ok(x-18) && ok(x+18) && (!free.length || x-free[free.length-1]>=84)) free.push(x); }
    const hang=(x, len, body)=>!ok(x) ? '' : `<line x1="${x}" y1="${20}" x2="${x}" y2="${20+len}" stroke="#b9a58f" stroke-width="1.5"/><g transform="translate(${x} ${20+len}) scale(1.45)">${body}</g>`;
    const flower=(x,y,r,c, all)=>!(all ? ok(x) : okT(x)) ? '' : `<g transform="translate(${x} ${y})">${[0,72,144,216,288].map(a=>`<ellipse rx="${r*.55}" ry="${r}" cy="${-r*.85}" fill="${c}" transform="rotate(${a})"/>`).join('')}<circle r="${r*.45}" fill="#e8892c"/></g>`;
    if(s==='winter'){
      out.push(rope('#5fae7c', 20, 12), rope('#8fd0a4', 20, 4));
      free.forEach((x, i)=>{ const c=['#ff9e9e','#9fd3ff','#ffd66b','#c9b3ff'][i%4];
        out.push(i%3===2 ? hang(x, 10, `<g stroke="#a9cdef" stroke-width="2.4" stroke-linecap="round"><path d="M0 -9 v18 M-9 0 h18 M-6 -6 l12 12 M6 -6 l-12 12"/></g>`)
          : hang(x, 8, `<rect x="-3" y="-2" width="6" height="5" rx="1" fill="#d8c08a"/><circle cy="9" r="9" fill="${c}"/><circle cx="-3" cy="6" r="2.6" fill="#fff" opacity=".7"/>`)); }); }
    else if(s==='tet'){
      const bw=Math.min(W*.34, 360); let br=`<path d="M0 4 C${bw*.3} 10 ${bw*.6} 30 ${bw} 22" stroke="#8a5a3c" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M${bw*.45} 18 C${bw*.5} 32 ${bw*.58} 40 ${bw*.66} 44" stroke="#8a5a3c" stroke-width="3" fill="none" stroke-linecap="round"/>`;
      for(let i=0;i<9;i++){ const t=(i+.5)/9, x=bw*t, y=4+28*t*t*(1.2-t)+(i%2?-6:6); br+=flower(x, y+6, 6.5, '#ffd34d'); }
      out.push(br);
      const lan=(x, len)=>hang(x, len, `<rect x="-6" y="-2" width="12" height="4" rx="1.5" fill="#e0b84f"/><ellipse cy="14" rx="15" ry="13" fill="#f47f7f"/><path d="M-15 14 h30" stroke="#e86464" stroke-width="1.5"/><rect x="-6" y="25" width="12" height="4" rx="1.5" fill="#e0b84f"/><path d="M0 29 v9 M-3 29 v7 M3 29 v7" stroke="#e0b84f" stroke-width="1.6"/>`);
      const LX=free.filter(x=>x>W*.5).slice(-2); out.push(`<line x1="${W*.55}" y1="6" x2="${W}" y2="6" stroke="#e0b84f" stroke-width="2"/>`, ...LX.map((x,i)=>lan(x, i ? 10 : 2).replace('y1="20"','y1="6"'))); }
    else if(s==='mid'){
      out.push(rope('#c9a46b', 14, 2.5));
      free.forEach((x, i)=>{ const c=['#ffab76','#ffd66b','#f79ec2'][i%3]; out.push(hang(x, 6, `<path d="M0 0 L5 10 L16 11 L8 18 L10 29 L0 23 L-10 29 L-8 18 L-16 11 L-5 10 Z" fill="${c}" stroke="#e08a52" stroke-width="1.6" stroke-linejoin="round"/><circle cy="16" r="3.5" fill="#fff6c8"/>`)); }); }
    else if(s==='spring'){
      out.push(rope('#8cc79a', 14, 3));
      for(let i=0;i<n*2;i++){ const x=(i+.5)*step/2, y=6+14*Math.sin(Math.PI*(((i+.5)%2)/2))*0+((i%2)?13:9); out.push(flower(x, y, 6, ['#f6a6c8','#fff0a0','#c9b3ff'][i%3])); } }
    else if(s==='summer'){
      out.push(rope('#7fb6d8', 10, 2.5));
      for(let i=0;i<n*3;i++){ const x=(i+.5)*step/3, c=['#7fc8f8','#ffd66b','#8fe0c8','#ff9e9e'][i%4], y0=6+10*Math.sin(Math.PI*((x%step)/step))*0.9;
        if(ok(x)) out.push(`<path d="M${x-11} ${y0} L${x+11} ${y0} L${x} ${y0+24} Z" fill="${c}" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/>`); } }
    else if(s==='autumn'){
      const T0=(skip||[]).find(z=>z.title), bx=Math.max(W*.62, T0 ? T0[1]+10 : 0); out.push(`<path d="M${W} 4 C${W-(W-bx)*.4} 12 ${W-(W-bx)*.7} 26 ${bx} 20" stroke="#8a5a3c" stroke-width="4" fill="none" stroke-linecap="round"/>`);
      for(let i=0;i<10;i++){ const t=(i+.5)/10, x=W-(W-bx)*t, y=4+20*t+(i%2?-7:7), c=['#f2a65a','#f7c86a','#e88a5a'][i%3];
        out.push(`<g transform="translate(${x} ${y+8}) rotate(${i%2?35:-35})"><path d="M0 -11 C8 -6 8 6 0 11 C-8 6 -8 -6 0 -11Z" fill="${c}"/><path d="M0 -11 V11" stroke="#c46a2b" stroke-width="1.3"/></g>`); } }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${out.join('')}</svg>`;
  },
  fit(){ const it=document.querySelector('#seasonDeco .sditem'), home=document.getElementById('home'); if(!it || !home || home.hidden) return;
    it.hidden=false; const R=it.getBoundingClientRect();
    it.hidden=[...home.querySelectorAll('button, .map-hit')].some(b=>{ if(b===it || b.closest('.bar')) return false; const q=b.getBoundingClientRect(); return q.width && q.left<R.right-2 && q.right>R.left+2 && q.top<R.bottom-2 && q.bottom>R.top+2; }); },
  top(){ const bar=document.querySelector('#home > .bar'); if(!bar) return; let g=bar.querySelector('.sdtop'); if(g) g.remove();
    if(settings.seasonDeco===false) return;
    const W=Math.round(bar.clientWidth||innerWidth); if(!W) return;
    /* vùng không treo: mọi nút / tên app trên thanh (+16 px mỗi bên) và món góc nếu nằm trên thanh */
    const br=bar.getBoundingClientRect(), skip=[];
    for(const c of [...bar.children, document.querySelector('#seasonDeco .sditem')]){ if(!c || c.classList.contains('sdtop') || c.hidden) continue; let q=c.getBoundingClientRect();
      if(c.id==='homeTitle'){ const r=document.createRange(); r.selectNodeContents(c); q=r.getBoundingClientRect(); }   // h1 giãn hết thanh: đo phần chữ thật if(!q.width || q.top>br.top+70) continue;
      const z=[q.left-br.left-16, q.right-br.left+16]; if(c.id==='homeTitle') z.title=1; skip.push(z); }
    g=el('div','sdtop', this.garland(this.cur||this.of(), W, skip)); g.dataset.w=W; bar.prepend(g);
    if((this.cur||this.of())==='mid'){ const m=el('div','sdmoon'); g.appendChild(m); } },
  cur:null,
  apply(){ const R=document.documentElement, s=this.of(); R.dataset.season=s; this.cur=s; this.deco(); return s; },
  deco(){
    const home=document.getElementById('home'); if(!home) return;
    let box=document.getElementById('seasonDeco'); if(box) box.remove();
    document.documentElement.toggleAttribute('data-sdoff', settings.seasonDeco===false);   // tắt cả lớp phủ trên bản đồ / đảo
    if(settings.seasonDeco===false){ const g=document.querySelector('#home .sdtop'); if(g) g.remove(); return; }
    const s=this.cur||this.of(), I=this.ITEM[s];
    box=el('div','sdeco'); box.id='seasonDeco'; box.dataset.s=s;
    const edge=el('div','sdedge'); edge.style.backgroundImage=`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 56 24' width='56' height='24'>${this.EDGE[s].replace(/"/g,"'")}</svg>`)}")`; box.appendChild(edge);
    const mv=this.MOVER[s]; if(mv) box.appendChild(el('div','sdmove sd-'+mv, mv==='snow' ? '<i></i><i></i><i></i><i></i><i></i><i></i>' : mv==='leaf' ? '<i></i>' : ''));
    const it=el('button','sditem', I[2]); it.setAttribute('aria-label', I[0]+' – '+I[1]); it.dataset.vi=I[0]; it.dataset.en=I[1];
    it.onclick=()=>{ sfx.tap && sfx.tap(); animateOnce(it, 'sdhop'); say([I[0]+'.', {lang:'en', text:I[1]}]); };
    box.appendChild(it); home.appendChild(box);
    this.top();
    /* món góc đè lên nút nào (điện thoại dọc: cửa kín tới đáy) thì ẩn – dây trang trí trên vẫn còn */
    setTimeout(()=>this.fit(), 800);
    if(!this.mo){ const T=document.getElementById('tiles'); if(T && window.MutationObserver){ this.mo=new MutationObserver(()=>{ clearTimeout(this.fr); this.fr=setTimeout(()=>this.fit(), 800); }); /* chờ hiệu ứng hiện cửa xong mới đo */ this.mo.observe(T, {childList:true}); } }
  }
};
document.addEventListener('DOMContentLoaded', ()=>Season.apply());
// đổi cỡ màn: vẽ lại dây trang trí cho đúng bề ngang
let __sdT=0; window.addEventListener('resize', ()=>{ clearTimeout(__sdT); __sdT=setTimeout(()=>{ const g=document.querySelector('#home .sdtop'), b=document.querySelector('#home > .bar'); if(g && b && Math.abs(+g.dataset.w-b.clientWidth)>4) Season.top(); }, 250); });
// app mở qua đêm sang mùa mới: kiểm lại mỗi giờ (nhẹ, lặng lẽ)
setInterval(()=>{ if(Season.of()!==Season.cur) Season.apply(); }, 3600e3);
