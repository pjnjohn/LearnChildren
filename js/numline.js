'use strict';
/* =========================================================
   🌉 CẦU PHAO TRỤC SỐ (cửa Đóng vai, bản 133) – theo báo cáo "Mini game thịnh hành có ích cho bé", ưu tiên 2.
   Một sợi dây căng ngang sông, chỉ ghi số ở hai đầu. Bé chạm vào chỗ mình đoán con số nằm; phao rơi xuống đó rồi
   trôi về đúng chỗ, thành một chiếc phao của cây cầu. Rèn cảm nhận độ lớn của số (trục số tuyến tính, Siegler & Ramani).
   - Mầm non: đếm vịt 1–5 rồi chạm đúng vạch (dây 0–5, vạch nào cũng ghi số).
   - Lớp 1: dây 0–10 (chỉ ghi 0 và 10). Lớp 2: 0–100. Lớp 3: 0–1000.
   - Lớp 4: phân số trên dây 0–1. Lớp 5: số thập phân, phần trăm, phân số (0–1, có khi 0–2).
   - Lớp 6: số nguyên −10…10. Lớp 7: số hữu tỉ −5…5. Lớp 8–9: căn bậc hai, số π trên dây có vạch số nguyên.
   - Không phạt: đặt gần là được (gần lắm / đúng chỗ luôn). Đặt xa thì bạn vịt chỉ thêm một mốc ở giữa dây và bé thử lại;
     lần hai phao tự trôi về đúng chỗ và bạn vịt nói vì sao. Phao nào cũng thành một nhịp cầu.
   - 5 phao mỗi dòng sông. Cầu xong, bé chọn bạn nào đi qua cầu. Lưu chỗ làm dở.
   ========================================================= */
const NL_SCENES = [
  {id:'village', ic:'🏞️', vi:'Sông quê', en:'Village river'},
  {id:'rice', ic:'🌾', vi:'Kênh đồng lúa', en:'Rice field canal'},
  {id:'sunset', ic:'🌅', vi:'Cửa biển chiều', en:'Sunset estuary'},
  {id:'night', ic:'🌙', vi:'Sông đêm trăng', en:'Moonlit river'},
  {id:'mount', ic:'🏔️', vi:'Suối trên núi', en:'Mountain stream'}
];
const NL_N = 5;
const NL_FRIENDS = ['🐢','🐸','🐰','🦊','🐱','🐼','🐨','🦔'];
const nlMode = lv => lv<=0 ? 'mn' : lv===1 ? 'ten' : lv===2 ? 'hund' : lv===3 ? 'thou' : lv===4 ? 'frac' : lv===5 ? 'dec' : lv===6 ? 'int' : lv===7 ? 'rat' : 'real';
// số hiển thị và đọc
const nlComma = x => String(x).replace('.', ',');
function nlNum(t){
  // trả về {v (giá trị), h (html), vi, en}
  const sg = t.neg ? '−' : '', sv = t.neg ? 'âm ' : '', se = t.neg ? 'minus ' : '';
  if(t.k==='frac') return {v:(t.neg?-1:1)*t.a/t.b, h:`${sg}<span class="nl-fr"><b>${t.a}</b><i>${t.b}</i></span>`, vi:`${sv}${t.a} phần ${t.b}`, en:`${se}${t.a} over ${t.b}`};
  if(t.k==='dec') return {v:(t.neg?-1:1)*t.x, h:sg+nlComma(t.x), vi:sv+nlComma(t.x).replace(',', ' phẩy '), en:se+String(t.x)};
  if(t.k==='pct') return {v:t.p/100, h:t.p+'%', vi:`${t.p} phần trăm`, en:`${t.p} percent`};
  if(t.k==='sqrt') return {v:(t.neg?-1:1)*Math.sqrt(t.n), h:`${sg}√<span class="nl-rt">${t.n}</span>`, vi:`${sv}căn bậc hai của ${t.n}`, en:`${se}square root of ${t.n}`};
  if(t.k==='pi') return {v:Math.PI, h:'π', vi:'số pi', en:'pi'};
  return {v:t.v, h:t.v<0 ? '−'+(-t.v) : String(t.v), vi:t.v<0 ? 'âm '+(-t.v) : String(t.v), en:t.v<0 ? 'minus '+(-t.v) : String(t.v)};
}
// dây: [đầu, cuối], bước vạch, các vạch có ghi số, có bắt về vạch (số nguyên nhỏ) không
function nlTask(lv){
  const m=nlMode(lv), R=(a,b)=>randInt(a,b);
  const line=(a,b,step,labels,snap=false)=>({a,b,step,labels,snap});
  if(m==='mn'){ const n=R(1,5); return {m, t:{k:'int', v:n}, ducks:n, ...line(0,5,1,[0,1,2,3,4,5],true)}; }
  if(m==='ten') return {m, t:{k:'int', v:R(1,9)}, ...line(0,10,1,[0,10],true)};
  if(m==='hund'){ let v=R(3,97); if(v%10===0) v+=3; return {m, t:{k:'int', v}, ...line(0,100,10,[0,100])}; }
  if(m==='thou'){ let v=R(2,98)*10+R(0,9)*(Math.random()<.4?1:0); if(v%100===0) v+=30; return {m, t:{k:'int', v}, ...line(0,1000,100,[0,1000])}; }
  if(m==='frac'){ const b=pick([2,3,4,4,5,6,8,10]), a=R(1,b-1); return {m, t:{k:'frac', a, b}, ...line(0,1,0,[0,1])}; }
  if(m==='dec'){ const kind=pick(['dec','dec','pct','frac','big']);
    if(kind==='pct') return {m, t:{k:'pct', p:pick([10,20,25,30,40,50,60,70,75,80,90])}, ...line(0,1,0.1,[0,1])};
    if(kind==='frac'){ const b=pick([4,5,10]), a=R(1,b-1); return {m, t:{k:'frac', a, b}, ...line(0,1,0.1,[0,1])}; }
    if(kind==='big'){ const x=pick([0.5,1.2,1.5,1.25,0.75,1.8,1.4]); return {m, t:{k:'dec', x}, ...line(0,2,0.5,[0,1,2])}; }
    return {m, t:{k:'dec', x:pick([0.1,0.2,0.3,0.4,0.6,0.7,0.8,0.9,0.25,0.75,0.35,0.65])}, ...line(0,1,0.1,[0,1])}; }
  if(m==='int'){ let v=R(-9,9); if(v===0) v=-4; return {m, t:{k:'int', v}, ...line(-10,10,1,[-10,0,10],true)}; }
  if(m==='rat'){ const o=pick([{k:'frac',a:1,b:2,neg:true},{k:'frac',a:3,b:4,neg:true},{k:'frac',a:1,b:4},{k:'dec',x:2.5},{k:'dec',x:3.5,neg:true},{k:'dec',x:1.5,neg:true},{k:'dec',x:4.5},{k:'frac',a:5,b:2,neg:true},{k:'frac',a:7,b:2}]);
    return {m, t:o, ...line(-5,5,1,[-5,0,5])}; }
  const o=pick([{k:'sqrt',n:2},{k:'sqrt',n:3},{k:'sqrt',n:5},{k:'sqrt',n:8},{k:'sqrt',n:10},{k:'sqrt',n:2,neg:true},{k:'sqrt',n:7,neg:true},{k:'pi'},{k:'sqrt',n:15}]);
  return {m, t:o, ...line(-4,4,1,[-4,-3,-2,-1,0,1,2,3,4])};
}
function startNumline(stage){
  return Mini.run(stage, 'numline', NL_SCENES, ctx=>{
    const sc=ctx.sc, lv=Mini.lv();
    const root=el('div','mg nl'), wrap=el('div','mg-wrap'), board=el('div',`mg-board nl-board nl-s-${sc.id}`);
    root.append(Mini.head(ctx, `${sc.ic} ${tr(sc.vi, sc.en)}`), wrap); wrap.appendChild(board); stage.appendChild(root);
    const fitR=()=>{ const r=wrap.getBoundingClientRect(); if(!r.width || !r.height) return; const tall=r.height>r.width*1.05, ratio=tall?3/4:4/3;
      const w=Math.max(120, Math.min(r.width, r.height*ratio)); board.classList.toggle('tall', tall);
      board.style.width=w+'px'; board.style.height=(w/ratio)+'px'; board.style.setProperty('--u', (w/(tall?75:100))+'px'); };
    fitR(); requestAnimationFrame(fitR); let ro=null; if(typeof ResizeObserver!=='undefined'){ ro=new ResizeObserver(fitR); ro.observe(wrap); }
    window.addEventListener('resize', fitR); ctx.off.push(()=>{ if(ro) ro.disconnect(); window.removeEventListener('resize', fitR); });
    const prog=ctx.prog||{};
    let tasks=prog.tasks || Array.from({length:NL_N}, ()=>nlTask(lv)), k=Math.max(0,(prog.step||1)-1);
    const save=()=>ctx.save({step:k+1, tasks});
    // cảnh: trời, bờ xa, sông có sóng, dây trục số căng giữa hai cọc, phao đã đặt (nhịp cầu)
    const sky=el('div','nl-sky'), sun=el('div','nl-sun'), far=el('div','nl-far'), river=el('div','nl-river'), waves=el('div','nl-waves');
    const rope=el('div','nl-rope'), ticks=el('div','nl-ticks'), labs=el('div','nl-labs'), floats=el('div','nl-floats'), postL=el('div','nl-post l'), postR=el('div','nl-post r');
    rope.append(ticks, floats); river.append(waves, el('span','nl-fish','🐟'), el('span','nl-reed l','🌾'), el('span','nl-reed r','🌾'), postL, postR, rope, labs);
    const top=el('div','nl-top'), card=el('div','nl-card'), pal=el('div','nl-pal','<span class="nl-buddy">🦆</span>'), bubble=el('div','nl-bubble'), queue=el('div','nl-queue'), ducks=el('div','nl-ducks');
    pal.appendChild(bubble); top.append(card, pal);
    const choose=el('div','nl-choose');
    board.append(sky, sun, far, river, top, ducks, queue, choose);
    let T, N, miss=0, busy=false, hinted=false;
    const buddy=(vi,en,speak=true)=>{ bubble.textContent=tr(vi,en); animateOnce(bubble,'mg-pop'); if(speak && !Grown.on()) say(tr(vi,en)); };
    const pos = v => (v-T.a)/(T.b-T.a)*100;   // % theo chiều dài dây
    const lab = v => nlNum({k:'int', v:Math.round(v*1000)/1000}).h.replace('.', ',');
    function drawLine(extra){
      ticks.innerHTML=''; labs.innerHTML='';
      if(T.step) for(let v=T.a; v<=T.b+1e-9; v+=T.step){ const t=el('span','nl-tick'+(T.labels.some(l=>Math.abs(l-v)<1e-9)?' big':'')); t.style.left=pos(v)+'%'; ticks.appendChild(t); }
      [...T.labels, ...(extra||[])].forEach(v=>{ const t=el('span','nl-lab'+((extra||[]).includes(v)?' new':''), lab(v)); t.style.left=pos(v)+'%'; labs.appendChild(t); if(!T.step || !T.labels.includes(v)){ const tk=el('span','nl-tick big'); tk.style.left=pos(v)+'%'; ticks.appendChild(tk); } });
    }
    // phao đã xong của dòng sông này (nhịp cầu, mỗi phao một màu)
    function drawBridge(){ floats.innerHTML=''; tasks.slice(0,k).forEach((t,i)=>{ const v=nlNum(t.t).v; if(v<t.a-1e-9 || v>t.b+1e-9) return; const f=el('span','nl-plank c'+(i%5)); f.style.left=((v-T.a)/(T.b-T.a)*100)+'%'; floats.appendChild(f); }); }
    function start(){
      T=tasks[k]; N=nlNum(T.t); miss=0; busy=false; hinted=false; Hand.clear(); choose.innerHTML=''; choose.classList.remove('on');
      queue.innerHTML=''; tasks.forEach((_,i)=>queue.appendChild(el('span', i<k?'done':i===k?'cur':'', i<k?'🔵':'⚪')));
      drawLine(); drawBridge(); save();
      ducks.innerHTML=''; ducks.classList.toggle('on', !!T.ducks);
      if(T.ducks){ for(let i=0;i<T.ducks;i++){ const d=el('span','nl-duck','🦆'); d.style.animationDelay=(i*0.25)+'s'; ducks.appendChild(d); }
        card.innerHTML=`<div class="nl-q">${tr('Có mấy bạn vịt?','How many ducks?')}</div>`;
        buddy('Bé đếm các bạn vịt, rồi chạm vào số đó trên dây nhé!','Count the ducks, then tap that number on the rope!'); return; }
      card.innerHTML=`<div class="nl-q">${tr('Số này nằm ở đâu?','Where does it go?')}</div><div class="nl-big">${N.h}</div>`;
      const ends=`${lab(T.a)} … ${lab(T.b)}`;
      buddy(k===0 ? `Dây từ ${lab(T.a).replace('−','âm ')} đến ${lab(T.b).replace('−','âm ')}. Bé chạm chỗ của số ${N.vi} nhé!` : `Số ${N.vi} ở đâu nhỉ?`,
            k===0 ? `The rope goes ${ends}. Tap where ${N.en} goes!` : `Where is ${N.en}?`);
    }
    // bé chạm sông: tính giá trị ở chỗ chạm
    river.addEventListener('pointerdown', e=>{
      if(busy || !T) return; const r=rope.getBoundingClientRect(); if(!r.width) return;
      let f=(e.clientX-r.left)/r.width; if(f<-0.04 || f>1.04) return; f=Math.max(0, Math.min(1, f));
      tapAt(T.a + f*(T.b-T.a));
    });
    function tapAt(v){
      busy=true; const span=T.b-T.a;
      let guess=v; if(T.snap) guess=Math.round(v);
      const err=Math.abs(guess-N.v)/span, near = T.snap ? Math.abs(guess-N.v)<0.5 : err<=0.04, ok = T.snap ? (T.m==='mn' ? near : Math.abs(guess-N.v)<=1.01) : err<=0.09;
      const fl=el('span','nl-float', N.h); fl.style.left=pos(guess)+'%'; floats.appendChild(fl); sfx.drop && sfx.drop();
      animateOnce(fl,'nl-splash');
      if(ok || miss>=1){
        // trôi về đúng chỗ
        later(()=>{ fl.classList.add('glide'); fl.style.left=pos(N.v)+'%'; }, 450);
        const vi = near ? pick(['Đúng chỗ luôn!','Chuẩn quá!','Giỏi ghê, ngay chóc!']) : ok ? pick(['Gần lắm rồi!','Sát nút luôn!','Gần xíu nữa thôi!']) : `Số ${N.vi} nằm ở đây nè.`;
        const en = near ? pick(['Right on the spot!','Spot on!']) : ok ? pick(['So close!','Very near!']) : `${N.en} goes here.`;
        later(()=>{ if(near || ok){ sfx.good && sfx.good(); burstAt(fl, 8); } buddy(vi, en, false); say(biSay(N.vi+'. '+vi, N.en+'. '+en)); }, 900);
        later(()=>{ fl.remove(); k++; save(); drawBridge(); const last=floats.lastChild; if(last){ last.classList.add('new'); }
          if(k>=NL_N){ finale(); return; } later(start, 500); }, 2400);
        return;
      }
      // xa: chỉ thêm mốc ở giữa rồi thử lại
      miss++; sfx.boing && sfx.boing();
      later(()=>{ fl.classList.add('sink'); }, 600);
      later(()=>{ fl.remove(); busy=false;
        const mid=(T.a+T.b)/2, more = T.m==='frac'||T.m==='dec' ? [0.5] : T.m==='real' ? [] : [mid];
        if(!hinted && more.length){ hinted=true; drawLine(more.filter(x=>!T.labels.includes(x))); }
        const big = N.v>mid;
        buddy(more.length ? `Giữa dây là ${lab(mid).replace('−','âm ')}. Số ${N.vi} ${Math.abs(N.v-mid)<1e-9 ? 'ở ngay giữa' : big ? 'lớn hơn, nằm bên phải' : 'nhỏ hơn, nằm bên trái'} nhé!` : `Số ${N.vi} gần số ${Math.round(N.v)} đấy, bé thử lại nhé!`,
              more.length ? `The middle is ${lab(mid)}. ${N.en} is ${Math.abs(N.v-mid)<1e-9 ? 'right in the middle' : big ? 'bigger, to the right' : 'smaller, to the left'}.` : `${N.en} is near ${Math.round(N.v)}. Try again!`); }, 1300);
    }
    // cầu xong: bé chọn bạn đi qua cầu
    function finale(){
      busy=true; T=tasks[NL_N-1]; burstAt(river, 12); sfx.win && sfx.win();
      choose.innerHTML=`<div class="nl-cq">${tr('Cầu xong rồi! Bạn nào đi qua cầu?','The bridge is ready! Who crosses?')}</div>`;
      const row=el('div','nl-crow'); shuffle(NL_FRIENDS.slice()).slice(0,3).forEach(f=>{ const b=el('button','nl-fr-btn', f); b.dataset.f=f; b.onclick=()=>cross(f); row.appendChild(b); });
      choose.appendChild(row); choose.classList.add('on'); busy=false;
      buddy('Bé chọn một bạn đi qua cầu nhé!','Pick a friend to cross the bridge!');
    }
    let crossing=false;
    function cross(f){
      if(crossing) return; crossing=true; choose.classList.remove('on'); sfx.boing && sfx.boing();
      const w=el('span','nl-walker', f); rope.appendChild(w); later(()=>w.classList.add('go'), 60);
      later(()=>{ sfx.sparkle && sfx.sparkle(); ctx.done(tr('Cầu phao vững lắm! Bạn đã qua sông rồi!','What a sturdy bridge! Your friend made it across!')); }, 2600);
    }
    start();
    // kiểm thử
    stage.__auto=()=>{ if(choose.classList.contains('on')){ const b=choose.querySelector('.nl-fr-btn'); b && b.click(); return; } if(busy || !T) return; tapAt(N.v); };
    stage.__nl={k:()=>k, busy:()=>busy, miss:()=>miss, task:()=>JSON.parse(JSON.stringify(T)), val:()=>N.v, tap:v=>tapAt(v),
      xOf:v=>{ const r=rope.getBoundingClientRect(); return {x:r.left+(v-T.a)/(T.b-T.a)*r.width, y:r.top+r.height/2}; }};
  });
}
GAMES.numline = {ic:'🌉', vi:'Cầu phao trục số', en:'Number line bridge', bg:'#9cc5d8', start:startNumline, mascot:false};
