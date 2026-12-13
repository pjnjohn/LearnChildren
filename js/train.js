'use strict';
/* =========================================================
   🚂 ĐOÀN TÀU QUY LUẬT (cửa Đóng vai, bản 120) – đoàn tàu chở khách theo quy luật, vài toa còn trống ❓,
   bé chọn khách (hoặc số) đúng quy luật cho từng toa; đủ khách thì tàu kéo còi chạy đi.
   - Mầm non ('pic'): quy luật hình AB, AAB, ABB, ABC – thiếu toa cuối; gấu đọc to "bò, heo, bò, heo…".
   - Lớp 1: tàu hình dài hơn (AABB, ABCC, thiếu 2 toa) xen tàu số đếm thêm 1, 2, 10, đếm lùi.
   - Lớp 2: đếm thêm 2, 3, 5, 10 (tiến, lùi) trong phạm vi 100, toa thiếu ở giữa.
   - Lớp 3: bảng nhân (đếm thêm 3…9), đếm thêm 100; lớp 4: đếm thêm 25, 50, 250, gấp đôi;
     lớp 5: số thập phân (0,5; 0,25…); lớp 6: số nguyên vượt qua 0; lớp 7: cấp số nhân (×2, ×3, ×(−2), giảm một nửa);
     lớp 8+: số chính phương, số tam giác, dãy Fibonacci, lớp 9+ lập phương.
   - Xong tàu thì hiện "+5" / "×2" giữa các toa và đọc quy luật. Sai không phạt: gấu gợi ý, sai 2 lần bàn tay chỉ.
   - Mỗi tuyến 3 đoàn tàu; chơi tự do theo Mini.run, lưu chỗ làm dở.
   ========================================================= */
const TN_LINES = [
  {id:'farm', ic:'🐮', vi:'Tàu nông trại', en:'Farm train', deco:'🌾🌻🏡🌾', pax:[['🐮','bò','cow'],['🐷','heo','pig'],['🐔','gà','hen'],['🐑','cừu','sheep'],['🐴','ngựa','horse']]},
  {id:'sea', ic:'🐬', vi:'Tàu ven biển', en:'Seaside train', deco:'🌊⛵🌊🐚', pax:[['🐟','cá','fish'],['🐬','cá heo','dolphin'],['🐙','bạch tuộc','octopus'],['🦀','cua','crab'],['🐢','rùa','turtle']]},
  {id:'jungle', ic:'🐵', vi:'Tàu rừng xanh', en:'Jungle train', deco:'🌴🌿🌺🌴', pax:[['🐵','khỉ','monkey'],['🦁','sư tử','lion'],['🐯','hổ','tiger'],['🐘','voi','elephant'],['🦒','hươu cao cổ','giraffe']]},
  {id:'snow', ic:'🐧', vi:'Tàu xứ tuyết', en:'Snow train', deco:'❄️⛄🌲❄️', pax:[['🐧','chim cánh cụt','penguin'],['🐻','gấu','bear'],['🦊','cáo','fox'],['🦌','hươu','deer'],['🐰','thỏ','rabbit']]},
  {id:'fruit', ic:'🍓', vi:'Tàu trái cây', en:'Fruit train', deco:'🌳☀️🍃🌳', pax:[['🍎','táo','apple'],['🍌','chuối','banana'],['🍇','nho','grapes'],['🍓','dâu','strawberry'],['🍊','cam','orange']]}
];
const TN_N = 3;
const TN_PIC = {AB:[0,1], AAB:[0,0,1], ABB:[0,1,1], ABC:[0,1,2], AABB:[0,0,1,1], ABCC:[0,1,2,2], ABAC:[0,1,0,2]};
const tnRound = v => Math.round(v*100)/100;
const tnFmt = v => { const s=String(tnRound(v)).replace('-', '−'); return LANG==='en' ? s : s.replace('.', ','); };
// một đề: {m:'pic'|'num', seq:[…], blanks:[chỉ số toa trống], kind, d}
function tnTask(lv, k){
  const pickBlanks=(len, from, n)=> shuffle(Array.from({length:len-from}, (_,i)=>i+from)).slice(0,n).sort((a,b)=>a-b);
  if(lv===0 || (lv===1 && k===0)){
    const name = lv===0 ? pick(['AB','AAB','ABB','ABC']) : pick(['AABB','ABCC','ABAC','ABC']);
    const per=TN_PIC[name], map=shuffle([0,1,2,3,4]), len = lv===0 ? 6 : 8;
    const seq=Array.from({length:len}, (_,i)=>map[per[i % per.length]]);
    return {m:'pic', kind:name, per:per.length, seq, blanks: lv===0 ? [len-1] : [len-2, len-1]};
  }
  const L=6; let seq, kind='add', d=0, r=0;
  const arith=(a,s)=>{ d=s; return Array.from({length:L}, (_,i)=>tnRound(a+s*i)); };
  if(lv===1){ const s=pick([1,2,10,-1]); seq = s===1 ? arith(randInt(1,13),1) : s===2 ? arith(2*randInt(0,4),2) : s===10 ? arith(pick([0,10,3,5]),10) : arith(randInt(10,19),-1); }
  else if(lv===2){ const s=pick([2,3,5,10,-2,-5,-10]); const a = s>0 ? randInt(1, 100-5*s) : randInt(-5*s, 100); seq=arith(s===10||s===-10 ? a : a, s); }
  else if(lv===3){ if(Math.random()<.75){ const n=randInt(3,9); seq=arith(n,n); kind='table'; } else seq=arith(100*randInt(1,4),100); }
  else if(lv===4){ if(Math.random()<.3){ kind='geo'; r=2; const a=randInt(2,6); seq=Array.from({length:L},(_,i)=>a*2**i); }
    else { const s=pick([25,50,250,-25,-50]); const a = s>0 ? s*randInt(1,8) : -s*randInt(6,12); seq=arith(a,s); } }
  else if(lv===5){ const s=pick([0.5,0.25,0.2,0.1,1.5]); seq=arith(tnRound(s*randInt(0,6)), s); }
  else if(lv===6){ seq = Math.random()<.6 ? arith(randInt(4,12), -randInt(2,5)) : arith(-randInt(8,15), randInt(2,4)); }
  else if(lv===7){ kind='geo'; const c=pick(['x2','x3','xm2','half']);
    if(c==='half'){ r=0.5; const a=pick([96,64,160,192,80]); seq=Array.from({length:L},(_,i)=>a/2**i); }
    else { r = c==='x2' ? 2 : c==='x3' ? 3 : -2; const a = c==='x3' ? randInt(1,3) : randInt(1,4); seq=Array.from({length:L},(_,i)=>a*r**i); } }
  else { kind=pick(lv>=9 ? ['sq','tri','fib','cube'] : ['sq','tri','fib']);
    if(kind==='sq'){ const a=randInt(1,5); seq=Array.from({length:L},(_,i)=>(a+i)**2); }
    else if(kind==='cube') seq=Array.from({length:L},(_,i)=>(i+1)**3);
    else if(kind==='tri') seq=Array.from({length:L},(_,i)=>(i+1)*(i+2)/2);
    else { seq=[1,2]; while(seq.length<L) seq.push(seq[seq.length-1]+seq[seq.length-2]); } }
  const blanks = lv<=1 ? [L-1] : lv===2 ? pickBlanks(L,2,1) : lv>=8 ? pickBlanks(L,3,2) : pickBlanks(L,2,2);
  return {m:'num', kind, d, r, seq, blanks};
}
function tnRule(T, st){
  const P=st.pax;
  if(T.m==='pic'){ const per=T.seq.slice(0,T.per); return {vi:'Lặp lại: '+per.map(i=>P[i][1]).join(', '), en:'Repeat: '+per.map(i=>P[i][2]).join(', ')}; }
  if(T.kind==='geo') return T.r===0.5 ? {vi:'Mỗi toa giảm một nửa', en:'Each car is half the one before'}
    : {vi:`Mỗi toa nhân với ${tnFmt(T.r)}`, en:`Each car is times ${tnFmt(T.r)}`};
  if(T.kind==='sq') return {vi:'Số chính phương: bình phương của các số liên tiếp', en:'Square numbers'};
  if(T.kind==='cube') return {vi:'Lập phương: 1³, 2³, 3³…', en:'Cube numbers: 1³, 2³, 3³…'};
  if(T.kind==='tri') return {vi:'Cộng thêm 2, 3, 4, 5…', en:'Add 2, 3, 4, 5…'};
  if(T.kind==='fib') return {vi:'Mỗi số bằng tổng hai số liền trước', en:'Each number is the sum of the two before it'};
  const a=Math.abs(T.d); return T.d>0 ? {vi:`Mỗi toa thêm ${tnFmt(a)}`, en:`Each car adds ${tnFmt(a)}`} : {vi:`Mỗi toa bớt ${tnFmt(a)}`, en:`Each car takes away ${tnFmt(a)}`};
}
function tnOptions(T, i){
  const want=T.seq[i];
  if(T.m==='pic'){ const used=[...new Set(T.seq)]; const extra=[0,1,2,3,4].filter(v=>!used.includes(v)); const pool=shuffle(used.filter(v=>v!==want)).concat(shuffle(extra));
    return shuffle([want].concat(pool.slice(0, T.blanks.length>1 ? 3 : 2))); }
  const prev=T.seq[i-1], gap = T.kind==='geo' ? Math.abs(want-prev) || 1 : Math.abs(T.seq[1]-T.seq[0]) || 1;
  const small = T.kind==='add' && Math.abs(T.d)<1 ? Math.abs(T.d) : 1;
  const cand=[want+gap, want-gap, want+small, want-small, prev+(prev-(T.seq[i-2] ?? prev)) * 2, want*2, prev].map(tnRound);
  const opts=[want]; for(const v of shuffle(cand)) if(opts.length<4 && !opts.includes(v) && Number.isFinite(v) && (v>=0 || T.seq.some(s=>s<0) || T.kind==='geo' && T.r<0)) opts.push(v);
  let e=2; while(opts.length<4){ const v=tnRound(want+gap*e); if(!opts.includes(v)) opts.push(v); e++; }
  return shuffle(opts);
}
function startTrain(stage){
  return Mini.run(stage, 'train', TN_LINES, ctx=>{
    const st=ctx.sc, lv=Mini.lv();
    const root=el('div','mg tn'), wrap=el('div','mg-wrap'), board=el('div',`mg-board tn-board tn-${st.id}`);
    root.append(Mini.head(ctx, `${st.ic} ${tr(st.vi, st.en)}`), wrap); wrap.appendChild(board); stage.appendChild(root);
    const fitR=()=>{ const r=wrap.getBoundingClientRect(); if(!r.width || !r.height) return; const tall=r.height>r.width*1.05, ratio=tall?3/4:4/3;
      const w=Math.max(120, Math.min(r.width, r.height*ratio)); board.classList.toggle('tall', tall);
      board.style.width=w+'px'; board.style.height=(w/ratio)+'px'; board.style.setProperty('--u', (w/(tall?75:100))+'px'); };
    fitR(); requestAnimationFrame(fitR); let ro=null; if(typeof ResizeObserver!=='undefined'){ ro=new ResizeObserver(fitR); ro.observe(wrap); }
    window.addEventListener('resize', fitR); ctx.off.push(()=>{ if(ro) ro.disconnect(); window.removeEventListener('resize', fitR); });
    const prog=ctx.prog||{};
    let tasks=prog.tasks || Array.from({length:TN_N}, (_,i)=>tnTask(lv, i)), k=Math.max(0,(prog.step||1)-1);
    const save=()=>ctx.save({step:k+1, tasks});
    const deco=el('div','tn-deco', st.deco), queue=el('div','tn-queue'), rail=el('div','tn-rail'), train=el('div','tn-train');
    const card=el('div','tn-card'), tray=el('div','tn-tray'), msg=el('div','tn-msg');
    board.append(deco, queue, rail, train, card, tray, msg);
    let T, cars=[], bi=0, miss=0, busy=false;
    const P=st.pax;
    const show=v=> T.m==='pic' ? P[v][0] : tnFmt(v);
    const nameOf=v=> T.m==='pic' ? tr(P[v][1], P[v][2]) : tnFmt(v);
    function start(){
      T=tasks[k]; bi=0; miss=0; busy=false; Hand.clear(); msg.textContent=''; train.classList.remove('go');
      queue.innerHTML=''; tasks.forEach((_,i)=>queue.appendChild(el('span', i<k?'done':i===k?'cur':'', i<k?'✅':'🚂')));
      train.innerHTML=''; train.classList.toggle('num', T.m==='num'); train.style.setProperty('--n', T.seq.length);
      cars=T.seq.map((v,i)=>{ const c=el('div','tn-car'), load=el('div','tn-load'), blank=T.blanks.includes(i);
        if(blank){ c.classList.add('empty'); load.textContent='❓'; } else { load.textContent=show(v); if(T.m==='num' && show(v).length>3) load.classList.add('long'); }
        c.dataset.i=i; c.append(load, el('div','tn-wheels','<i></i><i></i>')); c.onclick=()=>tapCar(i, c); train.appendChild(c); return c; });
      train.appendChild(el('div','tn-eng','🚂'));
      card.innerHTML=`<div class="tn-ask">${T.m==='pic' ? tr('Toa trống chở bạn nào?','Who rides in the empty car?') : tr('Toa trống ghi số mấy?','Which number goes in the empty car?')}</div>`;
      focus();
      const lead=T.seq.slice(0, T.blanks[0]).slice(-6).map(nameOf);
      if(T.m==='pic') say(LANG==='en' ? [lead.join(', ')+'…', 'Who comes next?'] : [lead.join(', ')+'…', 'Toa trống là bạn nào nhỉ?']);
      else say(LANG==='en' ? [lead.join(', ')+'…', 'Find the rule! What number goes in the empty car?'] : [lead.join(', ')+'…', 'Bé tìm quy luật, toa trống ghi số mấy nhé?']);
    }
    function focus(){
      cars.forEach(c=>c.classList.remove('cur')); const i=T.blanks[bi]; cars[i].classList.add('cur');
      tray.innerHTML=''; tnOptions(T, i).forEach(v=>{ const b=el('button', 'tn-opt'+(T.m==='pic'?' pic':''), show(v)); b.dataset.v=v; b.setAttribute('aria-label', nameOf(v)); b.onclick=()=>choose(v, b); tray.appendChild(b); });
    }
    function tapCar(i, c){ if(busy) return; if(c.classList.contains('empty')){ animateOnce(c,'mg-no'); Hand.clear(); say(T.m==='pic' ? tr('Bé chọn bạn ở dưới cho toa này nhé!','Pick a passenger below!') : tr('Bé chọn số ở dưới nhé!','Pick a number below!')); return; }
      say(nameOf(T.seq[i])); animateOnce(c,'mg-pop'); }
    function choose(v, b){
      if(busy) return; const i=T.blanks[bi], want=T.seq[i];
      if(tnRound(v)!==tnRound(want)){ miss++; sfx.bad(); animateOnce(b,'mg-no'); animateOnce(cars[i],'mg-no'); hint(i);
        if(miss>=2){ const ok=[...tray.querySelectorAll('.tn-opt')].find(x=>tnRound(+x.dataset.v)===tnRound(want)); if(ok){ ok.classList.add('fe-hint'); Hand.tap(ok, {ms:2000}); } } return; }
      Hand.clear(); miss=0; sfx.pop(); const c=cars[i]; c.classList.remove('empty','cur'); c.classList.add('filled');
      const load=c.querySelector('.tn-load'); load.textContent=show(want); if(T.m==='num' && show(want).length>3) load.classList.add('long'); animateOnce(c,'mg-pop');
      bi++; if(bi<T.blanks.length){ say(nameOf(want)); focus(); return; }
      done();
    }
    function hint(i){
      if(T.m==='pic'){ const per=T.seq.slice(0,T.per).map(nameOf); say(LANG==='en' ? ['Say it out loud: '+per.concat(per).join(', ')+'…'] : ['Bé đọc to nhé: '+per.concat(per).join(', ')+'…']); return; }
      const say1 = T.kind==='geo' ? tr('Bé xem toa sau gấp toa trước mấy lần nhé!','How many times bigger is each car?')
        : T.kind==='fib' ? tr('Bé cộng hai toa liền trước nhé!','Add the two cars before it!')
        : T.kind==='sq' || T.kind==='cube' || T.kind==='tri' ? tr('Bé xem các toa hơn kém nhau bao nhiêu, khoảng cách có tăng dần không?','Look at the gaps between cars – do they grow?')
        : tr('Bé xem hai toa cạnh nhau hơn kém nhau bao nhiêu nhé!','How much does each car go up or down?');
      say(say1);
    }
    function done(){
      busy=true; tray.innerHTML=''; cars.forEach(c=>c.classList.remove('cur')); const rule=tnRule(T, st);
      if(T.m==='num') cars.forEach((c,i)=>{ if(!i) return; const a=T.seq[i-1], b=T.seq[i];
        const lab = T.kind==='geo' ? '×'+tnFmt(T.r) : (b-a>=0 ? '+' : '−')+tnFmt(Math.abs(tnRound(b-a))); c.appendChild(el('span','tn-step', lab)); });
      msg.textContent=tr(rule.vi, rule.en); sfx.win && sfx.win(); burstAt(train, 10);
      say(LANG==='en' ? ['Choo choo! '+rule.en+'.'] : ['Tu tu! '+rule.vi+'.']);
      k++; save();
      later(()=>{ train.classList.add('go'); }, 1900);
      later(()=>{ if(k>=TN_N){ ctx.done(tr('Các đoàn tàu đã chở đủ khách! Giỏi quá!','All the trains are full! Well done!')); return; } start(); }, 3200);
    }
    start();
    // kiểm thử
    stage.__auto=()=>{ if(busy) return; const want=T.seq[T.blanks[bi]]; const b=[...tray.querySelectorAll('.tn-opt')].find(x=>tnRound(+x.dataset.v)===tnRound(want)); b && b.click(); };
    stage.__tn=()=>({k, bi, busy, task:JSON.parse(JSON.stringify(T)), filled:cars.filter(c=>c.classList.contains('filled')).length});
  });
}
GAMES.train = {ic:'🚂', vi:'Đoàn tàu quy luật', en:'Pattern train', bg:'#9fc3d8', start:startTrain, mascot:false};
