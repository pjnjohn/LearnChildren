'use strict';
/* =========================================================
   🧪 CHÌM HAY NỔI (cửa Đóng vai, bản 121) – phòng thí nghiệm nhỏ: bé ĐOÁN trước (⚓ chìm / 🎈 nổi), rồi THẢ vật xuống nước
   xem thật; vật nổi ở lại mặt nước, vật chìm nằm dưới đáy, cuối cùng chậu nước kể lại cả buổi thí nghiệm.
   Đoán khác kết quả không bị trừ gì – gấu khen "mình thử mới biết" (đúng tinh thần khoa học: dự đoán → kiểm tra).
   - Mầm non: đoán rồi thả, gấu đọc tên vật hai thứ tiếng và kết quả.
   - Lớp 1–2: như trên, xong chậu thì hỏi "có mấy vật nổi?" (đếm).
   - Lớp 3–5: thả xong hỏi "vì sao?" (kim loại nặng, bên trong có không khí, gỗ/lá nhẹ, đặc và nặng hơn nước).
   - Lớp 6–7: thẻ ghi khối lượng riêng D của vật, so với nước 1 g/cm³ rồi đoán.
   - Lớp 8+: thẻ ghi m và V, bé tính D = m : V trước rồi đoán; chậu biển là nước muối 1,2 g/cm³ (quả trứng nổi!).
   - Mỗi chậu 5 vật; chơi tự do theo Mini.run, lưu chỗ làm dở.
   ========================================================= */
// [emoji, tên vi, tên en, khối lượng riêng g/cm³, lí do]
const FL_OBJ = {
  stone:['🧱','viên gạch','brick',1.9,'dense'], duck:['🦆','vịt đồ chơi','toy duck',0.1,'air'], apple:['🍎','quả táo','apple',0.8,'air'],
  key:['🔑','chìa khóa','key',8.5,'metal'], bolt:['🔩','con ốc','bolt',7.9,'metal'], leaf:['🍃','chiếc lá','leaf',0.6,'light'],
  pencil:['✏️','bút chì gỗ','wooden pencil',0.7,'light'], ball:['⚽','quả bóng','ball',0.1,'air'], egg:['🥚','quả trứng','egg',1.1,'dense'],
  lemon:['🍋','quả chanh','lemon',0.9,'air'], spoon:['🥄','cái thìa','spoon',7.9,'metal'], sponge:['🧽','miếng bọt biển','sponge',0.2,'air'],
  bell:['🔔','cái chuông','bell',8.8,'metal'], grape:['🍇','quả nho','grapes',1.1,'dense'], potato:['🥔','củ khoai tây','potato',1.1,'dense'],
  orange:['🍊','quả cam','orange',0.8,'air'], coconut:['🥥','quả dừa','coconut',0.6,'air'], gem:['💎','viên đá quý','gem',3.5,'dense'],
  carrot:['🥕','củ cà rốt','carrot',1.1,'dense'], balloon:['🎈','bóng bay','balloon',0.1,'air'], shell:['🐚','vỏ ốc','seashell',2.8,'dense'],
  stick:['🥢','đôi đũa','chopsticks',0.7,'light'], banana:['🍌','quả chuối','banana',0.9,'air'], nut:['🌰','hạt dẻ','chestnut',1.2,'dense']
};
const FL_TUBS = [
  {id:'bath', ic:'🛁', vi:'Bồn tắm', en:'Bathtub', water:1, objs:['duck','sponge','spoon','ball','stone','pencil','key','balloon']},
  {id:'kitchen', ic:'🍳', vi:'Chậu rửa trong bếp', en:'Kitchen sink', water:1, objs:['apple','potato','lemon','spoon','grape','orange','egg','carrot','stick']},
  {id:'pond', ic:'🐸', vi:'Ao làng', en:'Village pond', water:1, objs:['leaf','stone','coconut','nut','pencil','bolt','banana','bell']},
  {id:'sea', ic:'🌊', vi:'Bãi biển (nước muối)', en:'Seaside (salt water)', water:1.2, objs:['shell','coconut','egg','ball','stone','grape','orange','key']},
  {id:'lab', ic:'🔬', vi:'Phòng thí nghiệm', en:'Science lab', water:1, objs:['gem','bolt','egg','sponge','apple','bell','carrot','duck','potato']}
];
const FL_N = 5;
const FL_WHY = {
  metal:['Làm bằng kim loại, nặng hơn nước','It is metal, heavier than water'],
  air:['Bên trong có nhiều không khí','It has lots of air inside'],
  light:['Làm bằng gỗ hay lá, nhẹ hơn nước','Wood or leaves are lighter than water'],
  dense:['Đặc chắc, nặng hơn nước cùng kích thước','It is solid and heavier than the same amount of water']
};
const flMode = lv => lv===0 ? 'mn' : lv<=2 ? 'count' : lv<=5 ? 'why' : lv<=7 ? 'dens' : 'mv';
const flWater = (st, lv) => lv>=8 ? st.water : 1;           // nước muối chỉ tính ở lớp 8+
const flFloats = (id, w) => FL_OBJ[id][3] < w;
const flNum = v => { const s=String(Math.round(v*100)/100); return LANG==='en' ? s : s.replace('.', ','); };
// m, V cho lớp 8+: V chọn sao cho m là số nguyên
function flMV(id){ const D=FL_OBJ[id][3]; const Vs=[10,20,50,100].filter(V=>Math.abs(D*V-Math.round(D*V))<1e-9 && D*V>=1); const V=pick(Vs.length?Vs:[100]); return {m:Math.round(D*V), V}; }
function flPlan(st, lv){
  // trong 5 vật luôn có cả vật nổi lẫn vật chìm
  const w=flWater(st, lv);
  for(let t=0;t<50;t++){ const ids=shuffle(st.objs).slice(0,FL_N); const f=ids.filter(id=>flFloats(id,w)).length; if(f>=1 && f<=FL_N-1) return ids.map(id=>({id, mv: lv>=8 ? flMV(id) : null})); }
  return st.objs.slice(0,FL_N).map(id=>({id, mv:null}));
}
function startFloat(stage){
  return Mini.run(stage, 'float', FL_TUBS, ctx=>{
    const st=ctx.sc, lv=Mini.lv(), mode=flMode(lv), W=flWater(st, lv);
    const root=el('div','mg fl'), wrap=el('div','mg-wrap'), board=el('div',`mg-board fl-board fl-${st.id}`);
    root.append(Mini.head(ctx, `${st.ic} ${tr(st.vi, st.en)}`), wrap); wrap.appendChild(board); stage.appendChild(root);
    const fitR=()=>{ const r=wrap.getBoundingClientRect(); if(!r.width || !r.height) return; const tall=r.height>r.width*1.05, ratio=tall?3/4:4/3;
      const w=Math.max(120, Math.min(r.width, r.height*ratio)); board.classList.toggle('tall', tall);
      board.style.width=w+'px'; board.style.height=(w/ratio)+'px'; board.style.setProperty('--u', (w/(tall?75:100))+'px'); };
    fitR(); requestAnimationFrame(fitR); let ro=null; if(typeof ResizeObserver!=='undefined'){ ro=new ResizeObserver(fitR); ro.observe(wrap); }
    window.addEventListener('resize', fitR); ctx.off.push(()=>{ if(ro) ro.disconnect(); window.removeEventListener('resize', fitR); });
    const prog=ctx.prog||{};
    let plan=prog.plan || flPlan(st, lv), k=Math.max(0,(prog.step||1)-1);
    const save=()=>ctx.save({step:k+1, plan});
    const tank=el('div','fl-tank'), water=el('div','fl-water'), hold=el('div','fl-hold'), label=el('div','fl-wlabel');
    label.textContent = W>1 ? tr(`Nước muối · ${flNum(W)} g/cm³`, `Salt water · ${flNum(W)} g/cm³`) : (lv>=6 ? tr('Nước · 1 g/cm³','Water · 1 g/cm³') : '');
    tank.append(water, label); water.appendChild(hold);
    const side=el('div','fl-side'), queue=el('div','fl-queue'), card=el('div','fl-card'), btns=el('div','fl-btns'), msg=el('div','fl-msg');
    side.append(queue, card, btns, msg); board.append(tank, side);
    let P, O, cur=null, phase='guess', miss=0, busy=false, guess=null;
    const name=()=>tr(O[1], O[2]);
    function placeDone(i){ const p=plan[i], o=FL_OBJ[p.id], f=flFloats(p.id, W), d=el('div','fl-obj '+(f?'up':'down'), o[0]);
      d.style.left=(8+i*17)+'%'; d.dataset.id=p.id; hold.appendChild(d); return d; }
    function start(){
      Hand.clear(); msg.textContent=''; miss=0; busy=false; guess=null; btns.innerHTML='';
      queue.innerHTML=''; plan.forEach((p,i)=>queue.appendChild(el('span', i<k?'done':i===k?'cur':'', FL_OBJ[p.id][0])));
      if(k>=FL_N){ finale(); return; }
      P=plan[k]; O=FL_OBJ[P.id]; phase = mode==='mv' ? 'calc' : 'guess';
      cur=el('div','fl-obj hang', O[0]); cur.style.left=(8+k*17)+'%'; cur.dataset.id=P.id; hold.appendChild(cur);
      let info='';
      if(mode==='dens') info=`<div class="fl-data">D = ${flNum(O[3])} g/cm³</div>`;
      if(mode==='mv') info=`<div class="fl-data">m = ${P.mv.m} g · V = ${P.mv.V} cm³</div>`;
      card.innerHTML=`<div class="fl-name">${O[0]} ${typeof biName==='function' ? biName(O[1], O[2]) : name()}</div>${info}`;
      if(phase==='calc') askCalc(); else askGuess();
    }
    function askGuess(){
      phase='guess'; btns.innerHTML='';
      const q=el('div','fl-q', tr('Bé đoán xem: chìm hay nổi?','Guess: sink or float?')); btns.appendChild(q);
      const row=el('div','fl-row');
      [['sink','⚓', tr('Chìm','Sink')],['float','🎈', tr('Nổi','Float')]].forEach(([v,ic,t])=>{ const b=el('button','fl-guess', `<span>${ic}</span>${t}`); b.dataset.v=v; b.onclick=()=>drop(v); row.appendChild(b); });
      btns.appendChild(row);
      const s = mode==='dens' ? (LANG==='en' ? [`The ${O[2]} has density ${flNum(O[3])}. Water is 1. Sink or float?`] : [`${O[1]} có khối lượng riêng ${flNum(O[3])}, nước là 1.`, 'Chìm hay nổi nhỉ?'])
        : (LANG==='en' ? [`${O[2]}! Will it sink or float?`] : [`${O[1]}! Bé đoán xem chìm hay nổi?`]);
      say(typeof biSay==='function' && mode!=='dens' ? biSay(O[1], O[2]).concat([LANG==='en' ? 'Sink or float?' : 'Chìm hay nổi?']) : s);
    }
    function askCalc(){
      const D=O[3], want=Math.round(D*100)/100;
      const cand=[want*10, want/10, Math.round(P.mv.V/P.mv.m*100)/100, want+0.5, want>1 ? want-0.5 : want+1].map(v=>Math.round(v*100)/100);
      const opts=[want]; for(const v of shuffle(cand)) if(opts.length<3 && v>0 && !opts.includes(v)) opts.push(v);
      ask(tr('D = m : V = ?','D = m ÷ V = ?'), want, v=>flNum(v)+' g/cm³', ()=>{ card.querySelector('.fl-data').textContent=`D = ${P.mv.m} : ${P.mv.V} = ${flNum(D)} g/cm³`; askGuess(); },
        ()=>tr(`Bé lấy ${P.mv.m} chia cho ${P.mv.V} nhé!`, `Divide ${P.mv.m} by ${P.mv.V}!`), opts);
      say(LANG==='en' ? [`Mass ${P.mv.m} grams, volume ${P.mv.V} cubic centimetres. Work out the density first!`] : [`Khối lượng ${P.mv.m} gam, thể tích ${P.mv.V} xăng-ti-mét khối.`, 'Bé tính khối lượng riêng trước nhé!']);
    }
    function drop(v){
      if(busy || phase!=='guess') return; busy=true; guess=v; Hand.clear(); btns.innerHTML='';
      const f=flFloats(P.id, W); sfx.pop(); cur.classList.remove('hang'); cur.classList.add(f?'up':'down');
      later(()=>{ sfx.tap && sfx.tap(); const right=(v==='float')===f;
        const res = f ? tr(`${O[1][0].toUpperCase()+O[1].slice(1)} nổi!`, `The ${O[2]} floats!`) : tr(`${O[1][0].toUpperCase()+O[1].slice(1)} chìm!`, `The ${O[2]} sinks!`);
        msg.textContent=res; if(right) burstAt(cur, 6);
        const extra = right ? tr('Bé đoán đúng rồi!','You guessed right!') : tr('Mình thử mới biết đó!','Now we know – that is why we test!');
        say([res, extra]);
        if(mode==='why'){ busy=false; later(askWhy, 1400); return; }
        if(mode==='dens' || mode==='mv'){ const c=el('div','fl-why', f ? tr(`${flNum(O[3])} < ${flNum(W)} nên nổi`, `${flNum(O[3])} < ${flNum(W)}, so it floats`) : tr(`${flNum(O[3])} > ${flNum(W)} nên chìm`, `${flNum(O[3])} > ${flNum(W)}, so it sinks`)); card.appendChild(c);
          if(st.id==='sea' && lv>=8 && P.id==='egg') c.textContent+=tr(' (nước muối nặng hơn nước thường!)',' (salt water is denser!)'); }
        next(); }, 1100);
    }
    function askWhy(){
      const want=O[4], opts=shuffle([want].concat(shuffle(Object.keys(FL_WHY).filter(x=>x!==want)).slice(0,2)));
      phase='why';
      ask(tr('Vì sao vậy?','Why?'), want, v=>tr(FL_WHY[v][0], FL_WHY[v][1]), ()=>{ msg.textContent=tr(FL_WHY[want][0], FL_WHY[want][1]); next(); },
        ()=>tr(`Bé nghĩ xem ${O[1]} làm bằng gì nhé!`, `What is the ${O[2]} made of?`), opts, true);
      say(LANG==='en' ? ['Why did that happen?'] : ['Vì sao vậy nhỉ?']);
    }
    // câu hỏi chọn đáp án dùng chung
    function ask(q, want, fmt, ok, hintSay, given, wide){
      btns.innerHTML=''; miss=0; const row=el('div','fl-opts'+(wide?' wide':'')); btns.append(el('div','fl-q', q), row);
      let opts=given; if(!opts){ opts=[want]; }
      shuffle(opts).forEach(v=>{ const b=el('button','fl-opt', fmt(v)); b.dataset.v=v; row.appendChild(b);
        b.onclick=()=>{ if(busy) return; if(String(v)===String(want)){ b.classList.add('right'); Hand.clear(); sfx.good && sfx.good(); ok(); return; }
          miss++; sfx.bad(); animateOnce(b,'mg-no'); say(hintSay());
          if(miss>=2){ const g=row.querySelector(`.fl-opt[data-v="${want}"]`); g.classList.add('fe-hint'); Hand.tap(g, {ms:2000}); } }; });
      return row;
    }
    function next(){ busy=true; k++; save(); later(()=>{ cur=null; start(); }, mode==='mn' ? 2200 : 2600); }
    function finale(){
      const f=plan.filter(p=>flFloats(p.id, W)).length;
      card.innerHTML=`<div class="fl-name">${tr('Kết quả thí nghiệm','Our results')}</div><div class="fl-sum"><span>🎈 ${tr('Nổi','Float')}: ${plan.filter(p=>flFloats(p.id,W)).map(p=>FL_OBJ[p.id][0]).join(' ')}</span><span>⚓ ${tr('Chìm','Sink')}: ${plan.filter(p=>!flFloats(p.id,W)).map(p=>FL_OBJ[p.id][0]).join(' ')}</span></div>`;
      const end=()=>ctx.done(tr('Thí nghiệm xong rồi! Bé là nhà khoa học nhí!','Experiment done! You are a little scientist!'));
      if(mode==='count'){ busy=false; const opts=[f]; for(const v of shuffle([f-1,f+1,f+2,FL_N-f])) if(opts.length<3 && v>=0 && v<=FL_N && !opts.includes(v)) opts.push(v);
        ask(tr('Có mấy vật nổi?','How many floated?'), f, v=>String(v), ()=>{ busy=true; msg.textContent=tr(`${f} vật nổi, ${FL_N-f} vật chìm`, `${f} float, ${FL_N-f} sink`); later(end, 1600); },
          ()=>tr('Bé đếm các vật trên mặt nước nhé!','Count the things on top of the water!'), opts);
        say(LANG==='en' ? ['How many things are floating?'] : ['Bé đếm xem có mấy vật nổi nhé?']); return; }
      busy=true; say(LANG==='en' ? [`${f} float, ${FL_N-f} sink.`] : [`Có ${f} vật nổi, ${FL_N-f} vật chìm.`]); later(end, 1800);
    }
    for(let i=0;i<Math.min(k,FL_N);i++) placeDone(i);
    start();
    // kiểm thử
    stage.__auto=()=>{ if(busy) return; const p=plan[k]; if(!p && mode!=='count') return;
      if(phase==='calc' || phase==='why' || k>=FL_N){ const r=btns.querySelector('.fl-opt.fe-hint') || [...btns.querySelectorAll('.fl-opt')].find(b=>b.dataset.v===String(k>=FL_N ? plan.filter(q=>flFloats(q.id,W)).length : phase==='why' ? FL_OBJ[p.id][4] : Math.round(FL_OBJ[p.id][3]*100)/100)); r && r.click(); return; }
      const b=btns.querySelector(`.fl-guess[data-v="${flFloats(p.id, W)?'float':'sink'}"]`); b && b.click(); };
    stage.__fl=()=>({k, phase, busy, mode, W, plan:JSON.parse(JSON.stringify(plan)), up:hold.querySelectorAll('.fl-obj.up').length, down:hold.querySelectorAll('.fl-obj.down').length});
  });
}
GAMES.float = {ic:'🧪', vi:'Chìm hay nổi', en:'Sink or float', bg:'#9ccfe0', start:startFloat, mascot:false};
