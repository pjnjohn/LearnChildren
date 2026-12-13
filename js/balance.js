'use strict';
/* =========================================================
   ⚖️ CÂN THĂNG BẰNG (cửa Đóng vai, bản 119) – quầy cân ở chợ: đòn cân nghiêng theo bên nặng hơn, bé làm cho cân thăng bằng.
   - Mầm non – lớp 1 ('units'): món hàng nặng bằng mấy khối? Bé chạm khay để đặt khối lên đĩa phải (chạm khối trên đĩa để bỏ ra),
     cân thăng bằng thì gấu đếm số khối (đo bằng đơn vị tự chọn). Lớp 1 hỏi lại "nặng bằng mấy khối?".
   - Lớp 2 ('kg'): quả cân 1 kg, 2 kg, 5 kg; món hàng 3–15 kg; thăng bằng rồi hỏi "nặng mấy ki-lô-gam?".
   - Lớp 3–5 ('g'): quả cân 100 g, 200 g, 500 g, 1 kg; món hàng 300 g – 2 kg 500 g; hỏi số gam (lớp 4–5 đổi 1 kg 300 g = 1300 g).
   - Lớp 6+ ('eq'): phương trình trên cân: hộp ❓ (nặng x) + vài khối 1 bên trái, khối 1 bên phải. Bé chạm bỏ khối – bỏ một bên
     thì cân nghiêng, phải bỏ bằng bên kia để cân lại thăng bằng; còn lại hộp thì trả lời x (lớp 7+ có 2–3 hộp: chia đều).
   - Mỗi quầy 4 món; sai không phạt, gấu nhắc; sai 2 lần bàn tay chỉ. Chơi tự do theo Mini.run, lưu chỗ làm dở.
   ========================================================= */
const BL_STALLS = [
  {id:'fruit', ic:'🍉', vi:'Quầy trái cây', en:'Fruit stall', items:[['🍉','quả dưa hấu','watermelon'],['🍍','quả dứa','pineapple'],['🎃','quả bí ngô','pumpkin'],['🥥','quả dừa','coconut'],['🍈','quả dưa lưới','melon']]},
  {id:'veg', ic:'🥕', vi:'Quầy rau củ', en:'Veggie stall', items:[['🥬','bắp cải','cabbage'],['🥔','khoai tây','potatoes'],['🌽','bắp ngô','corn'],['🥕','cà rốt','carrots'],['🥒','dưa chuột','cucumbers']]},
  {id:'toys', ic:'🧸', vi:'Quầy đồ chơi', en:'Toy stall', items:[['🧸','gấu bông','teddy bear'],['🚂','tàu hỏa','toy train'],['⚽','quả bóng','ball'],['📚','chồng sách','books'],['🎁','hộp quà','gift box']]},
  {id:'pets', ic:'🐶', vi:'Cân thú cưng', en:'Pet scale', items:[['🐶','cún con','puppy'],['🐱','mèo con','kitten'],['🐰','thỏ con','bunny'],['🐢','rùa','turtle'],['🐹','chuột hamster','hamster']]},
  {id:'bakery', ic:'🍞', vi:'Tiệm bánh', en:'Bakery', items:[['🍞','ổ bánh mì','bread'],['🎂','bánh kem','cake'],['🥐','bánh sừng bò','croissants'],['🧁','bánh cupcake','cupcakes'],['🍰','bánh ngọt','pastry']]}
];
const BL_N = 4;
const blMode = lv => lv<=1 ? 'units' : lv===2 ? 'kg' : lv<=5 ? 'g' : 'eq';
const BL_W = {units:[1], kg:[1,2,5], g:[100,200,500,1000]};
const blFmt = (m, v) => m==='kg' ? `${v} kg` : m==='g' ? (v>=1000 ? (v%1000 ? `${Math.floor(v/1000)} kg ${v%1000} g` : `${v/1000} kg`) : `${v} g`) : String(v);
function blTask(lv){
  const m=blMode(lv);
  if(m==='units') return {m, w: lv===0 ? randInt(2,5) : randInt(3,9)};
  if(m==='kg') return {m, w: randInt(3,15)};
  if(m==='g') return {m, w: 100*randInt(3, lv===3 ? 15 : 25)};
  const a = lv===6 ? 1 : randInt(1,3), x=randInt(2, lv===6 ? 7 : a===3 ? 4 : 5), b=randInt(1,4), c=a*x+b;
  return {m, a, x, b, c};
}
function startBalance(stage){
  return Mini.run(stage, 'balance', BL_STALLS, ctx=>{
    const st=ctx.sc, lv=Mini.lv(), mode=blMode(lv);
    const root=el('div','mg bal'), wrap=el('div','mg-wrap'), board=el('div','mg-board bal-board');
    root.append(Mini.head(ctx, `${st.ic} ${tr(st.vi, st.en)}`), wrap); wrap.appendChild(board); stage.appendChild(root);
    const fitR=()=>{ const r=wrap.getBoundingClientRect(); if(!r.width || !r.height) return; const tall=r.height>r.width*1.05, ratio=tall?3/4:4/3;
      const w=Math.max(120, Math.min(r.width, r.height*ratio)); board.classList.toggle('tall', tall);
      board.style.width=w+'px'; board.style.height=(w/ratio)+'px'; board.style.setProperty('--u', (w/(tall?75:100))+'px'); };
    fitR(); requestAnimationFrame(fitR); let ro=null; if(typeof ResizeObserver!=='undefined'){ ro=new ResizeObserver(fitR); ro.observe(wrap); }
    window.addEventListener('resize', fitR); ctx.off.push(()=>{ if(ro) ro.disconnect(); window.removeEventListener('resize', fitR); });
    const prog=ctx.prog||{};
    let tasks=prog.tasks || Array.from({length:BL_N}, ()=>blTask(lv)), k=Math.max(0,(prog.step||1)-1), items=prog.items || shuffle(st.items.map((_,i)=>i));
    const save=()=>ctx.save({step:k+1, tasks, items});
    const scale=el('div','bal-scale'), beam=el('div','bal-beam'), post=el('div','bal-post'), panL=el('div','bal-pan bal-l'), panR=el('div','bal-pan bal-r');
    beam.append(panL, panR); scale.append(post, beam);
    const side=el('div','bal-side'), queue=el('div','bal-queue'), card=el('div','bal-card'), tray=el('div','bal-tray'), msg=el('div','bal-msg');
    side.append(queue, card, tray, msg); board.append(scale, side);
    let T, L, R, miss=0, busy=false, asked=false;   // L, R: danh sách vật trên đĩa trái / phải {kind, v}
    const item=()=>st.items[items[k % items.length]];
    const sum=a=>a.reduce((s,o)=>s+(o.kind==='x' ? T.x : o.kind==='item' ? T.w : o.v),0);
    function tilt(){ const d=sum(L)-sum(R), unit = mode==='g' ? 100 : 1, ang=Math.max(-14, Math.min(14, -d/unit*3.5));
      beam.style.setProperty('--a', ang+'deg'); scale.classList.toggle('level', d===0); return d; }
    const blockHTML=o=> o.kind==='item' ? `<span class="bal-item">${item()[0]}</span>` : o.kind==='x' ? `<span class="bal-x">x</span>`
      : mode==='units' || mode==='eq' ? `<span class="bal-cube">${mode==='eq'?'1':''}</span>` : `<span class="bal-wt w${o.v}">${blFmt(mode,o.v)}</span>`;
    function draw(){
      panL.innerHTML=''; panR.innerHTML='';
      [[L,panL,'L'],[R,panR,'R']].forEach(([arr,pan,s])=>arr.forEach((o,i)=>{ const b=el('button','bal-o', blockHTML(o)); b.dataset.s=s; b.dataset.i=i; b.dataset.kind=o.kind; b.dataset.v=o.v||0;
        b.onclick=()=>tapPan(s, i, b); pan.appendChild(b); }));
      tilt();
    }
    function start(){
      T=tasks[k]; miss=0; busy=false; asked=false; Hand.clear(); msg.textContent=''; tray.innerHTML='';
      queue.innerHTML=''; tasks.forEach((_,i)=>queue.appendChild(el('span', i<k?'done':i===k?'cur':'', i<k?'✅':st.items[items[i % items.length]][0])));
      const it=item();
      if(T.m==='eq'){ L=Array(T.a).fill(0).map(()=>({kind:'x'})).concat(Array(T.b).fill(0).map(()=>({kind:'u', v:1}))); R=Array(T.c).fill(0).map(()=>({kind:'u', v:1}));
        card.innerHTML=`<div class="bal-eq">${T.a>1?T.a:''}x + ${T.b} = ${T.c}</div><div class="bal-hint">${tr('Bỏ khối ở cả hai bên cho cân vẫn thăng bằng, đến khi bên trái chỉ còn hộp x.','Remove blocks from both sides to keep it level until only x is left.')}</div>`;
        draw(); say(LANG==='en' ? [`Each box weighs x. The scale is level. Take away the same blocks from both sides to find x!`] : [`Mỗi hộp nặng x. Cân đang thăng bằng.`, `Bé bỏ khối ở hai bên bằng nhau, để tìm x nhé!`]); return; }
      L=[{kind:'item'}]; R=[];
      card.innerHTML=`<div class="bal-ask">${it[0]} ${tr(`${it[1][0].toUpperCase()+it[1].slice(1)} nặng bao nhiêu?`, `How heavy is the ${it[2]}?`)}</div>`;
      BL_W[T.m].forEach(v=>{ const b=el('button','bal-pick', blockHTML({kind:'w', v})); b.dataset.v=v; b.setAttribute('aria-label', blFmt(T.m, v)); b.onclick=()=>add(v); tray.appendChild(b); });
      draw();
      say(T.m==='units' ? (LANG==='en' ? [`How many blocks does the ${it[2]} weigh? Tap the blocks to put them on the scale.`] : [`${it[1]} nặng bằng mấy khối nhỉ? Bé chạm khối để đặt lên cân nhé!`])
        : (LANG==='en' ? [`Put weights on the scale until it is level.`] : [`Bé đặt quả cân lên đĩa bên phải cho đến khi cân thăng bằng nhé!`]));
    }
    function add(v){ if(busy || asked) return; Hand.clear(); R.push({kind:'w', v}); sfx.pop(); draw(); check(); }
    function check(){
      const d=tilt();
      if(d<0){ miss++; say(tr('Bên phải nặng hơn rồi! Bé bỏ bớt quả cân ra nhé.','Too heavy! Take some off.'));
        if(miss>=2){ const b=panR.querySelector('.bal-o'); if(b){ b.classList.add('fe-hint'); Hand.tap(b, {ms:2000}); } } return; }
      if(d>0){ if(T.m==='units') say(num(R.length) || String(R.length)); return; }
      level();
    }
    function tapPan(s, i, b){
      if(busy || asked) return; Hand.clear(); const arr = s==='L' ? L : R, o=arr[i];
      if(T.m!=='eq'){ if(s==='L') { say(tr(`Đây là ${item()[1]}.`, `That's the ${item()[2]}.`)); return; } arr.splice(i,1); sfx.tap(); draw(); if(tilt()===0 && R.length) level(); return; }
      // phương trình: bỏ khối (hộp x không bỏ được)
      if(o.kind==='x'){ animateOnce(b,'mg-no'); say(tr('Hộp x giữ lại để tìm x nhé!','Keep the x box!')); return; }
      arr.splice(i,1); sfx.tap(); draw();
      const d=tilt();
      if(d!==0){ say(tr(s==='L' ? 'Cân nghiêng rồi! Bé bỏ một khối bên phải nữa nhé.' : 'Cân nghiêng rồi! Bé bỏ một khối bên trái nữa nhé.', 'Now remove one from the other side!'));
        if(++miss>=3){ const other = s==='L' ? panR : panL; const t=[...other.querySelectorAll('.bal-o[data-kind="u"]')].pop(); if(t){ t.classList.add('fe-hint'); Hand.tap(t, {ms:2000}); } } return; }
      miss=0;
      if(L.every(o=>o.kind==='x')) askX(); else say(tr('Vẫn thăng bằng! Bỏ tiếp nhé.','Still level! Keep going.'));
    }
    function level(){
      asked=true; sfx.win && sfx.win(); burstAt(scale, 10);
      const w=sum(R), it=item();
      if(T.m==='units' && lv===0){ msg.textContent=tr(`${it[1]} nặng bằng ${w} khối`, `The ${it[2]} weighs ${w} blocks`); say(LANG==='en' ? [`Level! ${w} blocks!`] : [`Thăng bằng rồi! ${it[1]} nặng bằng ${num(w)||w} khối.`]); next(); return; }
      say(tr('Thăng bằng rồi!','It\'s level!'));
      ask(tr(T.m==='units' ? `${it[1]} nặng bằng mấy khối?` : `${it[1]} nặng bao nhiêu?`, T.m==='units' ? `How many blocks?` : `How heavy is it?`), T.w,
        v=> T.m==='units' ? String(v) : T.m==='g' && lv>=4 ? `${v} g` : blFmt(T.m, v), T.m==='g' ? 100 : 1);
    }
    function askX(){
      asked=true; sfx.good && sfx.good();
      const r=sum(R);
      card.querySelector('.bal-eq').textContent = `${T.a>1?T.a:''}x = ${r}`;
      say(T.a>1 ? (LANG==='en' ? [`${T.a} boxes weigh ${r}. How much is one box?`] : [`${T.a} hộp nặng ${r}. Một hộp nặng bao nhiêu?`]) : (LANG==='en' ? [`x equals ${r}!`, 'So x is…?'] : [`Còn lại hộp x bằng ${r} khối.`, 'Vậy x bằng mấy?']));
      ask(tr('x = ?','x = ?'), T.x, v=>String(v), 1);
    }
    function ask(q, want, fmt, step){
      const box=el('div','bal-q'), row=el('div','bal-opts'); box.append(el('div','', q), row); card.appendChild(box);
      const opts=[want]; for(const v of shuffle([want+step, want-step, want+2*step, want*2])) if(v>0 && opts.length<3 && !opts.includes(v)) opts.push(v);
      shuffle(opts).forEach(v=>{ const b=el('button','bal-opt', fmt(v)); b.dataset.v=v; row.appendChild(b);
        b.onclick=()=>{ if(busy) return; if(v===want){ b.classList.add('right'); msg.textContent = T.m==='eq' ? `x = ${T.x}` : `${item()[1]} = ${fmt(want)}`; next(); return; }
          miss++; sfx.bad(); animateOnce(b,'mg-no'); say(T.m==='eq' && T.a>1 ? tr(`Chia đều ${sum(R)} cho ${T.a} hộp nhé!`, `Share ${sum(R)} among ${T.a} boxes!`) : tr('Bé cộng các quả cân trên đĩa phải nhé!','Add up the weights on the right!'));
          if(miss>=2){ const ok=row.querySelector(`.bal-opt[data-v="${want}"]`); ok.classList.add('fe-hint'); Hand.tap(ok, {ms:2000}); } }; });
    }
    function next(){
      busy=true; k++; save();
      later(()=>{ if(k>=BL_N){ ctx.done(tr('Bé cân xong hết rồi! Giỏi quá!','All weighed! Well done!')); return; } start(); }, 2200);
    }
    start();
    // kiểm thử
    stage.__auto=async()=>{ if(busy) return;
      if(T.m==='eq'){ if(!asked){ while(L.some(o=>o.kind==='u')){ const i=L.findIndex(o=>o.kind==='u'); tapPanRaw('L', i); tapPanRaw('R', R.length-1); await mwait(20); } draw(); if(!asked) askX(); } }
      else if(!asked){ R=[]; let w=T.w; for(const v of BL_W[T.m].slice().reverse()) while(w>=v){ R.push({kind:'w', v}); w-=v; } draw(); level(); }
      const want = T.m==='eq' ? T.x : T.w; const b=card.querySelector(`.bal-opt[data-v="${want}"]`); b && b.click(); };
    const tapPanRaw=(s,i)=>{ (s==='L'?L:R).splice(i,1); };
    stage.__bal=()=>({k, mode, task:Object.assign({}, T), L:sum(L), R:sum(R), asked, nL:L.length, nR:R.length});
  });
}
GAMES.balance = {ic:'⚖️', vi:'Cân thăng bằng', en:'Balance scale', bg:'#a9c3a0', start:startBalance, mascot:false};
