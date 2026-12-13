'use strict';
/* =========================================================
   🍕 TIỆM PIZZA (cửa Đóng vai, bản 118) – bánh tròn chia miếng, mỗi tiệm 4 khách.
   - Mầm non – lớp 2: CHIA ĐỀU. Có vài bạn ngồi quanh bàn; bé chạm đĩa của bạn nào thì một miếng bánh bay sang đĩa đó
     (chạm miếng trong đĩa để lấy lại). Hết bánh mà các bạn bằng nhau là xong. Lớp 1–2 hỏi thêm "Mỗi bạn được mấy miếng?".
   - Lớp 3: "một phần mấy": khách xin 1/n cái bánh → bé chọn cắt thành n phần bằng nhau rồi chạm 1 miếng.
   - Lớp 4: phân số a/b: chọn cắt b phần, chạm a miếng.
   - Lớp 5: phân số bằng nhau: bánh đã cắt sẵn (vd 8 miếng), khách xin 1/2, 3/4 → chạm 4, 6 miếng.
   - Lớp 6+: phần trăm và phân số của một số: bánh 8 / 10 / 12 miếng, khách xin 25%, 50%, 75%, 2/3 cái bánh…
   - Sai: không phạt, gấu giải thích; sai 2 lần bàn tay chỉ. Chơi tự do theo Mini.run, lưu chỗ làm dở.
   ========================================================= */
const PI_SHOPS = [
  {id:'cheese', ic:'🧀', vi:'Pizza phô mai', en:'Cheese pizza', top:['🧀'], crust:'#f2c46d', sauce:'#ffe08a'},
  {id:'tomato', ic:'🍅', vi:'Pizza cà chua', en:'Tomato pizza', top:['🍅','🌿'], crust:'#eab866', sauce:'#ef6c4c'},
  {id:'mushroom', ic:'🍄', vi:'Pizza nấm', en:'Mushroom pizza', top:['🍄','🧀'], crust:'#e9b765', sauce:'#f4a261'},
  {id:'veggie', ic:'🥦', vi:'Pizza rau củ', en:'Veggie pizza', top:['🥦','🌽'], crust:'#efc06a', sauce:'#f08a5d'},
  {id:'fruit', ic:'🍍', vi:'Pizza trái cây', en:'Fruit pizza', top:['🍍','🍓'], crust:'#f3cf86', sauce:'#ffd6e0'}
];
const PI_GUESTS = ['🐶','🐱','🐰','🐻','🐼','🦊','🐯','🐨','🐷','🐵','🐸','🐧'];
const PI_N = 4;
const piMode = lv => lv<=2 ? 'share' : lv===3 ? 'unit' : lv===4 ? 'frac' : lv===5 ? 'equiv' : 'pct';
/* đơn của khách */
function piOrder(lv){
  const m=piMode(lv);
  if(m==='share'){ const f = lv===0 ? randInt(2,3) : randInt(2,4), each = lv===0 ? randInt(1,2) : randInt(1, Math.floor(12/f)); return {m, friends:f, slices:f*each, each}; }
  if(m==='unit'){ const n=pick([2,3,4,6,8]); return {m, a:1, b:n, cut:null, want:1}; }
  if(m==='frac'){ const b=pick([3,4,5,6,8]), a=randInt(1,b-1); return {m, a, b, cut:null, want:a}; }
  if(m==='equiv'){ const [a,b,c]=pick([[1,2,4],[1,2,6],[1,2,8],[1,3,6],[2,3,6],[1,4,8],[3,4,8],[1,2,10],[2,5,10],[1,3,12],[3,4,12],[5,6,12]]); return {m, a, b, cut:c, want:a*c/b}; }
  const [txt,num,den,cut]=pick([['25%',1,4,8],['50%',1,2,8],['75%',3,4,8],['50%',1,2,10],['20%',1,5,10],['40%',2,5,10],['60%',3,5,10],['25%',1,4,12],['2/3',2,3,12],['5/6',5,6,12],['3/4',3,4,12],['30%',3,10,10]]);
  return {m, txt, a:num, b:den, cut, want:num*cut/den};
}
function piSVG(n, shop, sel, gone){
  // bánh tròn n miếng; sel: tập miếng đang chọn; gone: miếng đã lấy đi
  const R=100, parts=[];
  for(let i=0;i<n;i++){ const a0=-Math.PI/2+i*2*Math.PI/n, a1=a0+2*Math.PI/n, big=n===1?1:0;
    const p = n===1 ? `M${R} ${R-92}A92 92 0 1 1 ${R-0.01} ${R-92}Z` : `M${R} ${R}L${R+92*Math.cos(a0)} ${R+92*Math.sin(a0)}A92 92 0 ${big} 1 ${R+92*Math.cos(a1)} ${R+92*Math.sin(a1)}Z`;
    const mid=(a0+a1)/2, cx=R+55*Math.cos(mid), cy=R+55*Math.sin(mid);
    parts.push(`<g class="pi-sl${sel&&sel.has(i)?' on':''}${gone&&gone.has(i)?' gone':''}" data-i="${i}"><path d="${p}" fill="${shop.crust}" stroke="#b07a2e" stroke-width="3"/>`+
      `<path d="${p}" fill="${shop.sauce}" transform="translate(${R} ${R}) scale(.84) translate(${-R} ${-R})"/>`+
      `<text x="${cx}" y="${cy}" font-size="${n>8?18:24}" text-anchor="middle" dominant-baseline="central">${shop.top[i%shop.top.length]}</text></g>`); }
  return `<svg viewBox="0 0 200 200" class="pi-svg">${parts.join('')}</svg>`;
}
const fracHTML = (a,b) => `<span class="pi-fr"><b>${a}</b><i></i><b>${b}</b></span>`;
function startPizza(stage){
  return Mini.run(stage, 'pizza', PI_SHOPS, ctx=>{
    const shop=ctx.sc, lv=Mini.lv(), mode=piMode(lv);
    const root=el('div','mg pi'), wrap=el('div','mg-wrap'), board=el('div','mg-board pi-board');
    root.append(Mini.head(ctx, `${shop.ic} ${tr(shop.vi, shop.en)}`), wrap); wrap.appendChild(board); stage.appendChild(root);
    const fitR=()=>{ const r=wrap.getBoundingClientRect(); if(!r.width || !r.height) return; const tall=r.height>r.width*1.05, ratio=tall?3/4:4/3;
      const w=Math.max(120, Math.min(r.width, r.height*ratio)); board.classList.toggle('tall', tall);
      board.style.width=w+'px'; board.style.height=(w/ratio)+'px'; board.style.setProperty('--u', (w/(tall?75:100))+'px'); };
    fitR(); requestAnimationFrame(fitR); let ro=null; if(typeof ResizeObserver!=='undefined'){ ro=new ResizeObserver(fitR); ro.observe(wrap); }
    window.addEventListener('resize', fitR); ctx.off.push(()=>{ if(ro) ro.disconnect(); window.removeEventListener('resize', fitR); });
    const prog=ctx.prog||{};
    let orders=prog.orders || Array.from({length:PI_N}, ()=>piOrder(lv)), k=Math.max(0,(prog.step||1)-1), guests=prog.guests || shuffle(PI_GUESTS.slice());
    const save=()=>ctx.save({step:k+1, orders, guests});
    const pie=el('div','pi-pie'), side=el('div','pi-side'), card=el('div','pi-card'), tools=el('div','pi-tools'), table=el('div','pi-table'), msg=el('div','pi-msg'), queue=el('div','pi-queue');
    side.append(queue, card, tools, msg); board.append(pie, table, side);
    let O, cut, sel, gone, plates, miss=0, busy=false;
    const ord=()=>orders[k];
    function drawPie(){ pie.innerHTML = cut ? piSVG(cut, shop, sel, gone) : piSVG(1, shop); }
    function start(){
      O=ord(); miss=0; busy=false; Hand.clear(); msg.textContent=''; tools.innerHTML=''; table.innerHTML=''; sel=new Set(); gone=new Set(); plates=[];
      queue.innerHTML=''; orders.forEach((_,i)=>queue.appendChild(el('span', i<k?'done':i===k?'cur':'', i<k?'😋':guests[i % guests.length])));
      board.classList.toggle('share', O.m==='share');
      if(O.m==='share'){
        cut=O.slices; drawPie();
        const who=guests.slice(k, k+O.friends).concat(guests).slice(0, O.friends);
        card.innerHTML=`<div class="pi-ask">${tr(`Chia đều cho ${O.friends} bạn`, `Share fairly with ${O.friends} friends`)}</div>`;
        who.forEach((g,i)=>{ const p=el('button','pi-plate', `<span class="pi-g">${g}</span><span class="pi-on"></span>`); p.dataset.i=i; p.onclick=e=>{ if(e.target.closest('.pi-bit')) return; give(i); }; table.appendChild(p); plates.push({el:p, n:0}); });
        say(LANG==='en' ? [`Share the pizza fairly with ${O.friends} friends! Tap a plate to give a slice.`] : [`Có ${O.friends} bạn. Bé chia đều bánh cho các bạn nhé! Chạm vào đĩa để đưa bánh.`]);
        return; }
      cut = O.cut || null; drawPie();
      const ask = O.m==='pct' ? `<b class="pi-big">${O.txt}</b>` : fracHTML(O.a, O.b);
      card.innerHTML=`<div class="pi-ask">${tr('Cho mình','I want')} ${ask} ${tr('cái bánh','of the pizza')}</div>`;
      if(cut) card.insertAdjacentHTML('beforeend', `<div class="pi-note">${tr(`Bánh có ${cut} miếng bằng nhau`, `The pizza has ${cut} equal slices`)}</div>`);
      if(!cut){ // lớp 3–4: tự chọn cắt
        const opts=shuffle([O.b].concat(shuffle([2,3,4,5,6,8].filter(n=>n!==O.b)).slice(0,3)));
        opts.forEach(n=>{ const b=el('button','pi-cut', `🔪 ${n}`); b.dataset.n=n; b.setAttribute('aria-label', tr(`cắt ${n} phần`, `cut ${n}`)); b.onclick=()=>chooseCut(n, b); tools.appendChild(b); });
        say(LANG==='en' ? [`I'd like ${O.a} ${O.a>1?'pieces':'piece'} out of ${O.b} equal pieces. How many pieces should we cut?`] : [`Cho mình ${O.a} phần ${O.b} cái bánh.`, `Bé cắt bánh thành mấy phần bằng nhau nhỉ?`]);
      } else { addServe(); say(O.m==='pct' ? (LANG==='en' ? [`${O.txt} of the pizza, please!`] : [`Cho mình ${O.txt.includes('%') ? O.txt.replace('%',' phần trăm') : O.txt.replace('/',' phần ')} cái bánh.`, 'Bé chạm chọn số miếng nhé!'])
        : (LANG==='en' ? [`${O.a} out of ${O.b}, please! The pizza has ${cut} pieces.`] : [`Cho mình ${O.a} phần ${O.b} cái bánh.`, `Bánh có ${cut} miếng, bé chọn mấy miếng nhỉ?`])); }
    }
    function addServe(){ tools.innerHTML=''; const s=el('button','pi-serve', `✅ ${tr('Giao bánh','Serve')}`); s.onclick=serve; tools.appendChild(s); }
    function chooseCut(n, b){
      if(busy) return; Hand.clear();
      if(n!==O.b){ miss++; sfx.bad(); animateOnce(b,'mg-no'); say(LANG==='en' ? [`${O.a} out of ${O.b} means cut into ${O.b} equal pieces.`] : [`${O.a} phần ${O.b} là cắt bánh thành ${O.b} phần bằng nhau.`]);
        if(miss>=2){ const ok=tools.querySelector(`.pi-cut[data-n="${O.b}"]`); ok.classList.add('fe-hint'); Hand.tap(ok, {ms:2200}); } return; }
      miss=0; sfx.pop(); cut=n; drawPie(); animateOnce(pie,'mg-pop'); addServe();
      say(LANG==='en' ? [`${n} equal pieces! Now pick ${O.a}.`] : [`Bánh có ${n} phần bằng nhau rồi! Bé chạm chọn ${O.a} miếng nhé.`]);
    }
    pie.addEventListener('click', e=>{ const g=e.target.closest('.pi-sl'); if(!g || busy || O.m==='share' || !cut) return; const i=+g.dataset.i;
      if(sel.has(i)) sel.delete(i); else sel.add(i); sfx.tap(); drawPie(); msg.innerHTML = cut ? `${fracHTML(sel.size, cut)}` : ''; });
    function serve(){
      if(busy) return; Hand.clear(); const n=sel.size;
      if(n!==O.want){ miss++; sfx.bad(); animateOnce(pie,'mg-no');
        const why = O.m==='equiv' ? tr(`${O.a}/${O.b} cái bánh bằng ${O.want}/${cut}: bé chọn ${O.want} miếng.`, `${O.a}/${O.b} equals ${O.want}/${cut}.`)
          : O.m==='pct' ? tr(`${O.txt} của ${cut} miếng là ${O.want} miếng.`, `${O.txt} of ${cut} is ${O.want}.`) : tr(`Khách cần ${O.a} miếng.`, `${O.a} pieces, please.`);
        say(miss>=2 ? why : tr(n>O.want ? 'Nhiều quá rồi! Bé đếm lại nhé.' : 'Chưa đủ đâu! Bé đếm lại nhé.', n>O.want ? 'Too much!' : 'Not enough!'));
        if(miss>=2){ msg.textContent=why; const s=tools.querySelector('.pi-serve'); s && s.classList.add('fe-hint'); } return; }
      done();
    }
    function give(i){
      if(busy) return; Hand.clear();
      const left=[...Array(cut).keys()].filter(j=>!gone.has(j)); if(!left.length) return;
      const j=left[left.length-1]; gone.add(j); drawPie(); const p=plates[i]; p.n++; sfx.pop();
      const bit=el('span','pi-bit','🍕'); bit.onclick=e=>{ e.stopPropagation(); if(busy) return; bit.remove(); p.n--; gone.delete([...gone].pop()); drawPie(); sfx.tap(); };
      p.el.querySelector('.pi-on').appendChild(bit); say(rcNumPi(p.n));
      if(gone.size===cut){ const ns=plates.map(p=>p.n);
        if(ns.every(v=>v===ns[0])){ if(lv===0) done(); else askEach(); }
        else { miss++; sfx.bad(); const lo=plates.reduce((a,b)=>b.n<a.n?b:a), hi=plates.reduce((a,b)=>b.n>a.n?b:a); animateOnce(lo.el,'mg-no');
          say(LANG==='en' ? ['Not fair! Some friends have more. Tap a slice on a plate to take it back.'] : ['Chưa đều rồi! Có bạn nhiều, có bạn ít.', 'Bé chạm miếng bánh trong đĩa để lấy lại nhé.']);
          if(miss>=2){ const b=hi.el.querySelector('.pi-bit'); if(b){ b.classList.add('fe-hint'); Hand.tap(b, {ms:2200}); } } } }
    }
    const rcNumPi = n => (num(n) || String(n));
    function askEach(){
      busy=true; const ask=el('div','pi-q'), row=el('div','pi-opts');
      ask.append(el('div','', tr(`${cut} miếng chia đều cho ${O.friends} bạn. Mỗi bạn được mấy miếng?`, `${cut} slices shared by ${O.friends}. How many each?`)), row); card.appendChild(ask);
      say(LANG==='en' ? [`How many slices does each friend get?`] : [`Mỗi bạn được mấy miếng nhỉ?`]);
      const opts=[O.each]; for(const v of shuffle([O.each+1, O.each-1, O.each+2])) if(v>=1 && opts.length<3 && !opts.includes(v)) opts.push(v);
      shuffle(opts).forEach(v=>{ const b=el('button','pi-opt', String(v)); b.dataset.v=v; row.appendChild(b);
        b.onclick=()=>{ if(v===O.each){ b.classList.add('right'); msg.textContent=`${cut} : ${O.friends} = ${O.each}`; busy=false; done(); }
          else { sfx.bad(); animateOnce(b,'mg-no'); say(tr('Bé đếm số miếng trong một đĩa nhé!','Count the slices on one plate!')); } }; });
    }
    function done(){
      busy=true; sfx.win && sfx.win(); burstAt(pie, 14);
      if(O.m!=='share'){ sel.forEach(i=>gone.add(i)); sel=new Set(); drawPie(); }
      say(LANG==='en' ? ['Yummy! Thank you!'] : ['Đúng rồi! Ngon quá, cảm ơn bé!']);
      k++; save();
      later(()=>{ if(k>=PI_N){ ctx.done(tr('Tiệm pizza phục vụ xong hết khách rồi!','Every customer is happy!')); return; } start(); }, 2200);
    }
    start();
    // kiểm thử
    stage.__auto=async()=>{ if(busy) return;
      if(O.m==='share'){ while(gone.size<cut){ give(gone.size % O.friends); await mwait(30); } const b=card.querySelector(`.pi-opt[data-v="${O.each}"]`); b && b.click(); return; }
      if(!cut){ tools.querySelector(`.pi-cut[data-n="${O.b}"]`).click(); await mwait(50); }
      sel=new Set([...Array(O.want).keys()]); drawPie(); tools.querySelector('.pi-serve').click(); };
    stage.__pizza=()=>({k, mode, order:Object.assign({}, ord()), cut, sel:sel?sel.size:0, gone:gone?gone.size:0});
  });
}
GAMES.pizza = {ic:'🍕', vi:'Tiệm pizza', en:'Pizza shop', bg:'#e9a66b', start:startPizza, mascot:false};
