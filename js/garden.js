'use strict';
/* =========================================================
   🌱 VƯỜN CỦA BÉ (cửa Đóng vai, bản 112) – trồng cây từ hạt đến lúc thu hoạch:
   ⛏️ đào hố → 🌰 gieo hạt → 💧 tưới nước (hạt nảy mầm) → ☀️ chạm ông mặt trời (cây lớn, ra quả) → 🧺 hái quả vào giỏ, gấu đếm từng quả.
   Tập: cây cần nước và ánh nắng (Khám phá khoa học mầm non), trình tự lớn lên của cây, đếm.
   - Mầm non: 3 luống, mỗi cây 1 quả. Lớp 1–2: 4 luống, 1–2 quả. Lớp 3+: 5 luống, 1–3 quả. Hái xong, lớp 1+ trả lời "Bé hái được mấy quả?".
   - Chạm nhầm bước (vd. tưới khi chưa gieo hạt) thì gấu nhắc bước đang làm; không trừ gì.
   - Chơi tự do theo Mini.run: không lượt / sao / rương, lưu chỗ đang làm dở.
   ========================================================= */
const GD_CROPS = [
  {id:'carrot', ic:'🥕', vi:'Cà rốt', en:'Carrots', f:'🥕', n:['củ cà rốt','carrot','carrots'], root:true},
  {id:'tomato', ic:'🍅', vi:'Cà chua', en:'Tomatoes', f:'🍅', n:['quả cà chua','tomato','tomatoes']},
  {id:'straw', ic:'🍓', vi:'Dâu tây', en:'Strawberries', f:'🍓', n:['quả dâu','strawberry','strawberries']},
  {id:'corn', ic:'🌽', vi:'Ngô', en:'Corn', f:'🌽', n:['bắp ngô','ear of corn','ears of corn']},
  {id:'pumpkin', ic:'🎃', vi:'Bí ngô', en:'Pumpkins', f:'🎃', n:['quả bí ngô','pumpkin','pumpkins']},
  {id:'sunflower', ic:'🌻', vi:'Hoa hướng dương', en:'Sunflowers', f:'🌻', n:['bông hoa hướng dương','sunflower','sunflowers']},
  {id:'melon', ic:'🍉', vi:'Dưa hấu', en:'Watermelons', f:'🍉', n:['quả dưa hấu','watermelon','watermelons']},
  {id:'eggplant', ic:'🍆', vi:'Cà tím', en:'Eggplants', f:'🍆', n:['quả cà tím','eggplant','eggplants']},
  {id:'potato', ic:'🥔', vi:'Khoai tây', en:'Potatoes', f:'🥔', n:['củ khoai tây','potato','potatoes'], root:true},
  {id:'pepper', ic:'🌶️', vi:'Ớt', en:'Chillies', f:'🌶️', n:['quả ớt','chilli','chillies']}
];
/* các bước: dig, seed, water: chạm từng luống · sun: chạm ông mặt trời · pick: chạm từng quả · count: lớp 1+ chọn số quả đã hái */
const GD_STEPS = [
  {k:'dig', ic:'⛏️', vi:'Đào hố', en:'Dig', ask:['Bé chạm vào từng luống đất để đào hố nhé!','Tap each patch of soil to dig a hole!']},
  {k:'seed', ic:'🌰', vi:'Gieo hạt', en:'Plant', ask:['Giờ bé gieo hạt vào từng hố nhé!','Now drop a seed in each hole!']},
  {k:'water', ic:'💧', vi:'Tưới nước', en:'Water', ask:['Cây cần nước để lớn. Bé tưới nước cho từng hạt nhé!','Plants need water to grow. Water each seed!']},
  {k:'sun', ic:'☀️', vi:'Nắng', en:'Sunshine', ask:['Hạt nảy mầm rồi! Cây cần ánh nắng nữa. Bé chạm vào ông mặt trời nhé!','The seeds sprouted! Plants need sunlight too. Tap the sun!']},
  {k:'pick', ic:'🧺', vi:'Thu hoạch', en:'Harvest', ask:['Cây ra quả rồi! Bé hái vào giỏ nhé!','Time to harvest! Pick them into the basket!']}
];
function startGarden(stage){
  return Mini.run(stage, 'garden', GD_CROPS, ctx=>{
    const cr=ctx.sc, lv=Mini.lv(), nPlot = lv===0 ? 3 : lv<=2 ? 4 : 5;
    const cname = k => tr(cr.n[0], k===1 ? cr.n[1] : cr.n[2]);   // "3 củ cà rốt" / "3 carrots"
    const root=el('div','mg gd'), wrap=el('div','mg-wrap'), board=el('div','mg-board gd-board'), bar=el('div','mg-tray gd-bar');
    root.append(Mini.head(ctx, `${cr.ic} ${tr(cr.vi, cr.en)}`), wrap, bar); wrap.appendChild(board); stage.appendChild(root);
    ctx.off.push(Mini.fit(wrap, board));
    const sun=el('button','gd-sun','☀️'), basket=el('div','gd-basket','<span class="gd-bk">🧺</span><b class="gd-n">0</b>'), soil=el('div','gd-soil');
    board.append(el('div','gd-cloud c1','☁️'), el('div','gd-cloud c2','☁️'), sun, soil, basket);
    const prog=ctx.prog||{};
    const fruits = prog.fruits || Array.from({length:nPlot}, ()=> lv===0 ? 1 : lv<=2 ? randInt(1,2) : randInt(1,3));
    let step = Math.min(prog.step||0, GD_STEPS.length), st = prog.st || Array(nPlot).fill(0), picked = prog.picked || 0, busy=false, miss=0;
    const total = fruits.reduce((a,b)=>a+b, 0);
    const save=()=>ctx.save({step, st, fruits, picked});
    // thanh các bước
    const chips=GD_STEPS.map((s,i)=>{ const c=el('div','gd-step', `<span>${s.ic}</span><small>${tr(s.vi, s.en)}</small>`); bar.appendChild(c); return c; });
    const markSteps=()=>chips.forEach((c,i)=>{ c.classList.toggle('cur', i===step); c.classList.toggle('ok', i<step); });
    // luống đất: trạng thái 0 đất · 1 hố · 2 có hạt · 3 mầm · 4 cây có quả · 5 đã hái hết
    const plots=st.map((v,i)=>{ const p=el('button','gd-plot'); p.i=i; p.style.left=(8+i*(84/nPlot))+'%'; p.style.width=(84/nPlot-2)+'%'; soil.appendChild(p); return p; });
    const left=Array(nPlot).fill(0); if(prog.left) prog.left.forEach((v,i)=>left[i]=v);
    function draw(p){
      const v=st[p.i]; p.className='gd-plot s'+v; p.innerHTML='<span class="gd-dirt"></span>';
      if(v===2) p.insertAdjacentHTML('beforeend','<span class="gd-seed">🌰</span>');
      if(v===3) p.insertAdjacentHTML('beforeend','<span class="gd-sprout">🌱</span>');
      if(v>=4){ p.insertAdjacentHTML('beforeend', `<span class="gd-plant">${cr.id==='sunflower' ? '' : '🌿'}</span>`);
        const n = v===4 ? fruits[p.i]-(left[p.i]||0) : 0;
        for(let k=0;k<n;k++){ const f=el('span','gd-fruit'+(cr.root?' root':''), cr.f); f.style.setProperty('--k', k); f.style.setProperty('--n', fruits[p.i]); f.onclick=e=>{ e.stopPropagation(); pick(p, f); }; p.appendChild(f); } }
    }
    plots.forEach(draw);
    const nBk=basket.querySelector('.gd-n'); nBk.textContent=picked;
    const sayStep=()=>{ if(step<GD_STEPS.length){ const a=GD_STEPS[step].ask; say(tr(a[0], a[1])); } };
    const nextStep=()=>{ step++; miss=0; Hand.clear(); markSteps(); save(); if(step<GD_STEPS.length) later(sayStep, 900); else finish(); };
    const plotStep={dig:[0,1], seed:[1,2], water:[2,3]};
    plots.forEach(p=>p.onclick=()=>{
      if(busy || step>=GD_STEPS.length) return; const k=GD_STEPS[step].k, m=plotStep[k];
      if(m && st[p.i]===m[0]){
        st[p.i]=m[1]; draw(p); animateOnce(p, 'mg-pop');
        if(k==='dig') sfx.drop && sfx.drop(); else if(k==='seed') sfx.pop(); else { sfx.whoosh && sfx.whoosh(); p.appendChild(el('span','gd-drops','💧💧')); }
        save(); if(st.every(v=>v===m[1])) nextStep(); return;
      }
      if(m && st[p.i]===m[1]) return;   // luống này làm rồi
      hintStep();
    });
    sun.onclick=()=>{
      if(busy || step>=GD_STEPS.length) return;
      if(GD_STEPS[step].k!=='sun'){ animateOnce(sun, 'mg-pop'); hintStep(); return; }
      busy=true; sun.classList.add('shine'); sfx.sparkle && sfx.sparkle();
      later(()=>{ st=st.map(()=>4); plots.forEach(p=>{ draw(p); animateOnce(p, 'gd-grow'); }); sfx.good(); }, 700);
      later(()=>{ sun.classList.remove('shine'); busy=false; nextStep(); }, 1700);
    };
    function pick(p, f){
      if(busy || GD_STEPS[step]?.k!=='pick' || f.classList.contains('gone')) return;
      f.classList.add('gone'); left[p.i]=(left[p.i]||0)+1; picked++; nBk.textContent=picked; animateOnce(basket, 'mg-pop'); sfx.pop();
      say(num(picked) || String(picked));
      if(left[p.i]>=fruits[p.i]){ st[p.i]=5; later(()=>draw(p), 400); }
      ctx.save({step, st, fruits, picked, left});
      if(picked>=total){ busy=true; later(()=>{ busy=false; nextStep(); }, 900); }
    }
    function hintStep(){
      miss++; sfx.bad(); const s=GD_STEPS[step];
      say(tr(`Mình đang ${s.vi.toLowerCase()} mà. `, `We're on: ${s.en.toLowerCase()}. `) + tr(s.ask[0], s.ask[1]));
      if(miss>=2){ const t = s.k==='sun' ? sun : s.k==='pick' ? board.querySelector('.gd-fruit:not(.gone)') : plots.find(p=>st[p.i]===plotStep[s.k][0]); if(t) Hand.tap(t, {ms:2500}); }
    }
    function finish(){
      const line=tr(`Bé thu hoạch được ${total} ${cname(total)}!`, `You harvested ${total} ${cname(total)}!`);
      if(lv===0){ ctx.done(line); return; }
      // lớp 1+: hỏi lại số quả trong giỏ (che số đếm)
      basket.classList.add('hidecount');
      const q=el('div','gd-ask'), row=el('div','gd-opts');
      q.append(el('div','gd-q', tr(`Bé hái được mấy ${cname(2)}?`, `How many ${cname(2)} did you pick?`)), row); board.appendChild(q);
      say(tr(`Bé hái được mấy ${cname(2)} nhỉ?`, `How many ${cname(2)} did you pick?`));
      const opts=[total]; for(const v of shuffle([total+1, total-1, total+2])) if(v>=1 && opts.length<3 && !opts.includes(v)) opts.push(v);
      shuffle(opts).forEach(v=>{
        const b=el('button','gd-opt', String(v)); row.appendChild(b);
        b.onclick=()=>{ if(v===total){ b.classList.add('right'); q.classList.add('ok'); basket.classList.remove('hidecount'); ctx.done(line); }
          else { animateOnce(b, 'mg-no'); sfx.bad(); say(tr('Bé đếm lại số quả trong giỏ nhé!','Count again!')); basket.classList.remove('hidecount'); } }; });
    }
    markSteps();
    if(step>=GD_STEPS.length) finish(); else later(()=>say(ctx.prog ? tr('Mình làm tiếp nhé!','Let\'s keep going!') : tr(`Mình cùng trồng ${cr.vi.toLowerCase()} nhé! `, `Let's grow ${cr.en.toLowerCase()}! `)+tr(GD_STEPS[step].ask[0], GD_STEPS[step].ask[1])), 400);
    // kiểm thử: làm hết bước hiện tại
    stage.__auto=async()=>{ if(step>=GD_STEPS.length){ const o=[...board.querySelectorAll('.gd-opt')].find(b=>+b.textContent===total); o && o.click(); return; }
      const k=GD_STEPS[step].k; if(k==='sun'){ sun.click(); await mwait(1900); return; }
      if(k==='pick'){ for(const f of [...board.querySelectorAll('.gd-fruit:not(.gone)')]){ f.click(); await mwait(60); } await mwait(1000); return; }
      for(const p of plots){ p.click(); await mwait(60); } await mwait(200); };
    stage.__garden=()=>({step, st:st.slice(), fruits:fruits.slice(), picked, total});
  });
}
GAMES.garden = {ic:'🌱', vi:'Vườn của bé', en:'My garden', bg:'#9cc98a', start:startGarden, mascot:false};
