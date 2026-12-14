'use strict';
/* =========================================================
   🤖 RÔ-BỐT GIAO HÀNG (cửa Đóng vai, bản 128) – bé điều khiển rô-bốt đi trên lưới để mang quà tới đúng chỗ.
   Tư duy lập trình (mầm non → lớp 3) và hệ toạ độ (lớp 4 → 9).
   - Mầm non ('step'): chạm mũi tên, rô-bốt đi ngay một bước; tới chỗ món quà là xong (2–4 bước).
   - Lớp 1 ('plan'): xếp chuỗi mũi tên trước rồi bấm ▶️ Chạy; vướng cây thì rô-bốt quay về, bé sửa chuỗi.
   - Lớp 2–3 ('loop'): có khối lặp ×2 ×3 (➡️×3 nghĩa là đi sang phải 3 bước); đường dài, ít khối.
   - Lớp 4–5 ('coord'): lưới có cột A–F, hàng 1–6: chạm ô C4 / món quà ở ô nào?
   - Lớp 6–7 ('plane'): mặt phẳng toạ độ có số âm: tới điểm (−2; 1) / món quà ở điểm nào?
   - Lớp 8+ ('trans'): tịnh tiến theo véc-tơ (lớp 9 thêm đối xứng qua trục Ox, Oy): rô-bốt tới điểm nào?
   - Bạn cú 🦉 đồng hành. Sai không phạt: sai 2 lần thì hiện đường đi gợi ý / bàn tay chỉ.
   - Đúng thì bé tự chọn một món trang trí cho hàng rào (giữ lại). 5 lượt mỗi nơi, lưu chỗ làm dở.
   ========================================================= */
const RB_PLACES = [
  {id:'garden', ic:'🥕', vi:'Vườn rau', en:'Veggie garden', goal:'🥕', block:['🌳','🌻']},
  {id:'farm', ic:'🐄', vi:'Nông trại', en:'Farm', goal:'🥚', block:['🐄','🌾']},
  {id:'beach', ic:'🐚', vi:'Bãi biển', en:'Beach', goal:'🐚', block:['🌴','🦀']},
  {id:'snow', ic:'⛄', vi:'Xứ tuyết', en:'Snow land', goal:'🎁', block:['⛄','🌲']},
  {id:'space', ic:'🚀', vi:'Trạm vũ trụ', en:'Space station', goal:'⭐', block:['🌑','🛸']}
];
const RB_DECOR = ['🌷','🌼','🍄','🎈','🦋','🐞','🏮','🎀','🌸','🐌','⭐','🍀'];
const RB_N = 5;
const RB_DIR = {U:[0,-1,'⬆️'], D:[0,1,'⬇️'], L:[-1,0,'⬅️'], R:[1,0,'➡️']};
const rbMode = lv => lv===0 ? 'step' : lv===1 ? 'plan' : lv<=3 ? 'loop' : lv<=5 ? 'coord' : lv<=7 ? 'plane' : 'trans';
const rbKey = (c,r) => c+','+r;
// đường ngắn nhất tránh vật cản (BFS), trả về danh sách hướng
function rbPath(N, from, to, blocks){
  const bl=new Set(blocks.map(([c,r])=>rbKey(c,r))), prev={}, q=[from], seen=new Set([rbKey(...from)]);
  while(q.length){ const [c,r]=q.shift(); if(c===to[0] && r===to[1]) break;
    for(const d of ['R','L','D','U']){ const [dc,dr]=RB_DIR[d], nc=c+dc, nr=r+dr, k=rbKey(nc,nr);
      if(nc<0||nr<0||nc>=N||nr>=N||bl.has(k)||seen.has(k)) continue; seen.add(k); prev[k]=[c,r,d]; q.push([nc,nr]); } }
  if(!seen.has(rbKey(...to))) return null;
  const out=[]; let cur=to; while(cur[0]!==from[0] || cur[1]!==from[1]){ const p=prev[rbKey(...cur)]; out.unshift(p[2]); cur=[p[0],p[1]]; } return out;
}
const rbBlocks = path => { const b=[]; path.forEach(d=>{ const l=b[b.length-1]; if(l && l.d===d && l.n<3) l.n++; else b.push({d, n:1}); }); return b; };
const rbPt = (x,y) => `(${x<0?'−'+(-x):x}; ${y<0?'−'+(-y):y})`;
function rbTask(lv){
  const m=rbMode(lv);
  if(m==='step' || m==='plan' || m==='loop'){
    const N = m==='step' ? 4 : m==='plan' ? 5 : 6;
    for(let g=0; g<400; g++){
      const s=[randInt(0,N-1), randInt(0,N-1)], t=[randInt(0,N-1), randInt(0,N-1)], dist=Math.abs(s[0]-t[0])+Math.abs(s[1]-t[1]);
      if(m==='step' && (dist<2 || dist>4)) continue;
      if(m==='plan' && (dist<3 || dist>6)) continue;
      if(m==='loop' && (dist<6 || s[0]===t[0] || s[1]===t[1])) continue;
      const nb = m==='step' ? randInt(0,1) : m==='plan' ? randInt(1,3) : randInt(2,4), blocks=[];
      for(let i=0;i<nb*6 && blocks.length<nb;i++){ const b=[randInt(0,N-1), randInt(0,N-1)]; if(rbKey(...b)===rbKey(...s) || rbKey(...b)===rbKey(...t) || blocks.some(x=>rbKey(...x)===rbKey(...b))) continue; blocks.push(b); }
      const p=rbPath(N, s, t, blocks); if(!p) continue;
      if(m==='plan' && p.length>7) continue;
      if(m==='loop' && (p.length>dist || rbBlocks(p).length>5)) continue;
      return {m, N, s, t, blocks:blocks.map(b=>[...b, randInt(0,1)]), best:p.length};
    }
    return {m, N, s:[0,N-1], t:[N-1,0], blocks:[], best:2*(N-1)};
  }
  if(m==='coord'){ const N=6, t=[randInt(0,N-1), randInt(0,N-1)]; let s; do { s=[randInt(0,N-1), randInt(0,N-1)]; } while(rbKey(...s)===rbKey(...t));
    return {m, N, s, t, ask: Math.random()<.5 ? 'go' : 'name', blocks:[]}; }
  const N=7, O=3, P=()=>[randInt(-3,3), randInt(-3,3)];
  if(m==='plane'){ let t; do { t=P(); } while(t[0]===0 || t[1]===0 || (lv===6 && Math.random()<.3 && t[0]>0 && t[1]>0));
    let s; do { s=P(); } while(s[0]===t[0] && s[1]===t[1]);
    return {m, N, O, sp:s, tp:t, ask: Math.random()<.5 ? 'go' : 'name', blocks:[]}; }
  for(let g=0; g<200; g++){
    const s=P(), kind = lv>=9 && Math.random()<.5 ? pick(['ox','oy']) : 'vec';
    if(kind==='vec'){ const v=[randInt(-3,3), randInt(-3,3)]; if(!v[0] && !v[1]) continue; const t=[s[0]+v[0], s[1]+v[1]]; if(Math.abs(t[0])>3 || Math.abs(t[1])>3) continue; return {m, N, O, sp:s, tp:t, kind, v, blocks:[]}; }
    if((kind==='ox' && !s[1]) || (kind==='oy' && !s[0])) continue;
    return {m, N, O, sp:s, tp: kind==='ox' ? [s[0], -s[1]] : [-s[0], s[1]], kind, blocks:[]};
  }
  return {m, N, O, sp:[1,1], tp:[2,-1], kind:'vec', v:[1,-2], blocks:[]};
}
function startRobot(stage){
  return Mini.run(stage, 'robot', RB_PLACES, ctx=>{
    const st=ctx.sc, lv=Mini.lv();
    const root=el('div','mg rb'), wrap=el('div','mg-wrap'), board=el('div',`mg-board rb-board rb-s-${st.id}`);
    root.append(Mini.head(ctx, `${st.ic} ${tr(st.vi, st.en)}`), wrap); wrap.appendChild(board); stage.appendChild(root);
    const scene=el('div','rb-scene'), field=el('div','rb-field'), grid=el('div','rb-grid'), fence=el('div','rb-fence');
    field.appendChild(grid); scene.append(field, fence);
    const side=el('div','rb-side'), pal=el('div','rb-pal','<span class="rb-buddy">🦉</span>'), bubble=el('div','rb-bubble'), queue=el('div','rb-queue'), card=el('div','rb-card'), prog=el('div','rb-prog'), pad=el('div','rb-pad'), area=el('div','rb-area'), msg=el('div','rb-msg');
    pal.appendChild(bubble); side.append(queue, pal, card, prog, pad, area, msg); board.append(scene, side);
    const fitR=()=>{ const r=wrap.getBoundingClientRect(); if(!r.width || !r.height) return; const tall=r.height>r.width*1.05, ratio=tall?3/4:4/3;
      const w=Math.max(120, Math.min(r.width, r.height*ratio)); board.classList.toggle('tall', tall);
      board.style.width=w+'px'; board.style.height=(w/ratio)+'px'; board.style.setProperty('--u', (w/(tall?75:100))+'px');
      const sw = tall ? w*.92 : w*.59, sh = tall ? (w/ratio)*.5 : (w/ratio)*.92, g=Math.min(sw*.86, sh*.8);
      field.style.width=g+'px'; field.style.height=g+'px'; field.style.setProperty('--g', g+'px'); };
    fitR(); requestAnimationFrame(fitR); let ro=null; if(typeof ResizeObserver!=='undefined'){ ro=new ResizeObserver(fitR); ro.observe(wrap); }
    window.addEventListener('resize', fitR); ctx.off.push(()=>{ if(ro) ro.disconnect(); window.removeEventListener('resize', fitR); });
    const pr=ctx.prog||{};
    let tasks=pr.tasks || Array.from({length:RB_N}, ()=>rbTask(lv)), k=Math.max(0,(pr.step||1)-1);
    let decor=Mini.get('rb_'+st.id, []) || [];
    const save=()=>ctx.save({step:k+1, tasks});
    let T, miss=0, busy=false, phase='play', pos=[0,0], code=[], robot=null, goal=null, gen=0;
    const buddy=(vi,en,speak=true)=>{ bubble.textContent=tr(vi,en); animateOnce(bubble,'mg-pop'); if(speak && !Grown.on()) say(tr(vi,en)); };
    // toạ độ ô ↔ điểm (mặt phẳng toạ độ: gốc ở ô giữa)
    const toCell = p => T.O!=null ? [p[0]+T.O, T.O-p[1]] : p;
    const colName = c => 'ABCDEFGH'[c], rowName = r => T.N-r, cellName = ([c,r]) => colName(c)+rowName(r);
    function drawFence(){ fence.innerHTML=''; decor.slice(-10).forEach((d,i)=>{ const e=el('span','rb-dec', d.e); e.style.left=d.x+'%'; e.style.animationDelay=(-i*0.5)+'s'; fence.appendChild(e); }); }
    function place(e, [c,r]){ e.style.left=((c+.5)/T.N*100)+'%'; e.style.top=((r+.5)/T.N*100)+'%'; }
    function build(){
      grid.innerHTML=''; field.className='rb-field rb-'+T.m; grid.style.setProperty('--n', T.N); field.style.setProperty('--n', T.N);
      for(let r=0;r<T.N;r++) for(let c=0;c<T.N;c++){ const b=el('button','rb-cell'); b.dataset.c=c; b.dataset.r=r; b.style.left=(c/T.N*100)+'%'; b.style.top=(r/T.N*100)+'%'; b.onclick=()=>tapCell(c,r,b); grid.appendChild(b); }
      if(T.m==='coord'){ for(let i=0;i<T.N;i++){ const a=el('span','rb-lab col', colName(i)); a.style.left=((i+.5)/T.N*100)+'%'; grid.appendChild(a); const b=el('span','rb-lab row', String(T.N-i)); b.style.top=((i+.5)/T.N*100)+'%'; grid.appendChild(b); } }
      if(T.O!=null){ const ax=el('div','rb-axis x'), ay=el('div','rb-axis y'); ax.style.top=((T.O+.5)/T.N*100)+'%'; ay.style.left=((T.O+.5)/T.N*100)+'%'; grid.append(ax, ay);
        for(let i=-T.O;i<=T.O;i++){ if(!i) continue; const a=el('span','rb-tick', i<0?'−'+(-i):String(i)); place(a, toCell([i,0])); a.classList.add('tx'); grid.appendChild(a); const b=el('span','rb-tick', i<0?'−'+(-i):String(i)); place(b, toCell([0,i])); b.classList.add('ty'); grid.appendChild(b); }
        const o=el('span','rb-tick', 'O'); place(o, toCell([0,0])); o.classList.add('to'); grid.appendChild(o);
        grid.appendChild(Object.assign(el('span','rb-axlab ax','x'))); grid.appendChild(el('span','rb-axlab ay','y')); }
      T.blocks.forEach(([c,r,i])=>{ const e=el('span','rb-block', st.block[i||0]); place(e,[c,r]); grid.appendChild(e); });
      const tc = T.t || toCell(T.tp), sc = T.s || toCell(T.sp);
      goal=el('span','rb-goal', st.goal); place(goal, tc); grid.appendChild(goal);
      if(T.m==='coord' && T.ask==='go' || T.m==='plane' && T.ask==='go' || T.m==='trans') goal.classList.add('hidden');
      robot=el('span','rb-bot','🤖'); grid.appendChild(robot); pos=sc.slice(); place(robot, pos);
    }
    function start(){
      T=tasks[k]; miss=0; busy=false; phase='play'; code=[]; gen++; Hand.clear(); msg.textContent=''; area.innerHTML=''; pad.innerHTML=''; prog.innerHTML=''; prog.style.display='none';
      queue.innerHTML=''; tasks.forEach((_,i)=>queue.appendChild(el('span', i<k?'done':i===k?'cur':'', i<k?'✅':'📦')));
      drawFence(); build(); save();
      const m=T.m, G=st.goal;
      if(m==='step'){ card.innerHTML=`<div class="rb-q">${tr(`Đưa rô-bốt tới ${G}`, `Take the robot to ${G}`)}</div>`; buddy('Bé chạm mũi tên để rô-bốt đi nhé!','Tap the arrows to move the robot!'); arrows(false); return; }
      if(m==='plan' || m==='loop'){ prog.style.display='';
        card.innerHTML=`<div class="rb-q">${tr(`Xếp mũi tên rồi bấm ▶️ để rô-bốt tới ${G}`, `Line up arrows, then press ▶️ to reach ${G}`)}</div>`;
        buddy(m==='loop' ? 'Dùng ×2, ×3 để đi nhiều bước bằng một khối nhé!' : 'Bé xếp đường đi trước, rồi cho rô-bốt chạy!', m==='loop' ? 'Use ×2, ×3 to repeat a step!' : 'Plan the path, then run it!'); arrows(true); drawProg(); return; }
      if(m==='coord'){
        if(T.ask==='go'){ card.innerHTML=`<div class="rb-q">${tr('Giao quà tới ô','Deliver to square')}</div><div class="rb-eq">${cellName(T.t)}</div>`; buddy('Tìm cột trước (chữ), rồi tới hàng (số). Bé chạm vào ô đó nhé!','Find the column letter, then the row number. Tap it!'); return; }
        card.innerHTML=`<div class="rb-q">${tr(`${G} ở ô nào?`, `Which square is ${G} on?`)}</div>`; buddy('Nhìn chữ ở dưới và số bên trái nhé!','Look at the letter below and the number on the left!');
        const w=cellName(T.t), [c,r]=T.t; options(w, [colName(T.N-1-r)+String(c+1), colName((c+1)%T.N)+rowName(r), colName(c)+rowName((r+1)%T.N), colName((c+T.N-1)%T.N)+rowName(r)]); return; }
      if(m==='plane'){
        if(T.ask==='go'){ card.innerHTML=`<div class="rb-q">${tr('Đưa rô-bốt tới điểm','Move the robot to point')}</div><div class="rb-eq">${rbPt(...T.tp)}</div>`; buddy('Số đầu là x (sang trái, phải), số sau là y (lên, xuống).','First number is x (left/right), second is y (up/down).'); return; }
        card.innerHTML=`<div class="rb-q">${tr(`${G} ở điểm nào?`, `Which point is ${G} at?`)}</div>`; buddy('Đọc x trước, y sau nhé!','Read x first, then y!');
        const [x,y]=T.tp; options(rbPt(x,y), [rbPt(y,x), rbPt(-x,y), rbPt(x,-y), rbPt(-x,-y)]); return; }
      const v=T.v;
      card.innerHTML = T.kind==='vec' ? `<div class="rb-q">${tr(`Rô-bốt ở ${rbPt(...T.sp)}, đi theo véc-tơ`, `Robot at ${rbPt(...T.sp)} moves by vector`)}</div><div class="rb-eq">(${v[0]<0?'−'+(-v[0]):v[0]}; ${v[1]<0?'−'+(-v[1]):v[1]})</div>`
        : `<div class="rb-q">${tr(`Rô-bốt ở ${rbPt(...T.sp)}. Điểm đối xứng qua trục`, `Robot at ${rbPt(...T.sp)}. Reflect over axis`)}</div><div class="rb-eq">${T.kind==='ox'?'Ox':'Oy'}</div>`;
      buddy(T.kind==='vec' ? 'Cộng x với x, y với y. Bé chạm điểm rô-bốt tới nhé!' : T.kind==='ox' ? 'Qua trục Ox: giữ x, đổi dấu y.' : 'Qua trục Oy: đổi dấu x, giữ y.', T.kind==='vec' ? 'Add x to x and y to y. Tap where it lands!' : T.kind==='ox' ? 'Over Ox: keep x, flip y.' : 'Over Oy: flip x, keep y.');
    }
    // nút mũi tên (mầm non đi ngay; lớp 1–3 xếp vào chuỗi)
    function arrows(plan){
      const row=el('div','rb-arrows'); ['U','L','D','R'].forEach(d=>{ const b=el('button','rb-key k'+d, RB_DIR[d][2]); b.dataset.d=d; b.onclick=()=>plan ? addCode(d) : stepGo(d); row.appendChild(b); }); pad.appendChild(row);
      if(!plan) return;
      const row2=el('div','rb-arrows ctl');
      if(T.m==='loop') [2,3].forEach(n=>{ const b=el('button','rb-key rep', '×'+n); b.dataset.rep=n; b.onclick=()=>{ if(busy || !code.length) return; code[code.length-1].n=n; sfx.tap(); drawProg(); }; row2.appendChild(b); });
      const del=el('button','rb-key del','⌫'); del.onclick=()=>{ if(busy) return; code.pop(); sfx.tap(); drawProg(); };
      const run=el('button','rb-key run','▶️'); run.onclick=runCode;
      row2.append(del, run); pad.appendChild(row2);
    }
    function addCode(d){ if(busy || code.length>=8) return; sfx.tap(); code.push({d, n:1}); drawProg(); }
    function drawProg(){ prog.innerHTML=''; if(!code.length){ prog.appendChild(el('span','rb-empty', tr('Chuỗi lệnh trống','No steps yet'))); return; }
      code.forEach(b=>prog.appendChild(el('span','rb-blk', RB_DIR[b.d][2]+(b.n>1?`<b>×${b.n}</b>`:'')))); }
    const blocked = ([c,r]) => c<0||r<0||c>=T.N||r>=T.N || T.blocks.some(b=>b[0]===c && b[1]===r);
    const atGoal = () => pos[0]===T.t[0] && pos[1]===T.t[1];
    function stepGo(d){
      if(busy) return; const [dc,dr]=RB_DIR[d], nx=[pos[0]+dc, pos[1]+dr];
      if(blocked(nx)){ sfx.bad(); animateOnce(robot,'mg-no'); miss++; buddy('Ối, đường này không đi được. Thử hướng khác nhé!','Oops, can\'t go that way. Try another!'); if(miss>=2) showHint(); return; }
      pos=nx; place(robot,pos); sfx.tap(); Hand.clear(); clearHint();
      if(atGoal()){ msg.textContent=`🤖 → ${st.goal}`; won(); }
      else if(miss>=2) showHint();
    }
    function runCode(){
      if(busy || !code.length) return; busy=true; Hand.clear(); clearHint(); const my=gen;
      const steps=[]; code.forEach(b=>{ for(let i=0;i<b.n;i++) steps.push(b.d); });
      let i=0;
      const tick=()=>{ if(my!==gen) return;
        if(atGoal()){ busy=false; msg.textContent=`${code.length} ${tr('khối lệnh','blocks')} · ${steps.length} ${tr('bước','steps')}`; won(); return; }
        if(i>=steps.length){ fail(tr('Chưa tới nơi, bé thêm bước nữa nhé!','Not there yet, add more steps!'), 'Not there yet, add more steps!'); return; }
        const d=steps[i++], [dc,dr]=RB_DIR[d], nx=[pos[0]+dc, pos[1]+dr];
        if(blocked(nx)){ animateOnce(robot,'mg-no'); fail('Ối, vướng rồi! Bé sửa chuỗi lệnh nhé.','Oops, bumped! Fix the steps.'); return; }
        pos=nx; place(robot,pos); sfx.tap(); later(tick, 360); };
      later(tick, 200);
    }
    function fail(vi,en){
      sfx.bad(); miss++; buddy(vi,en); const my=gen;
      later(()=>{ if(my!==gen) return; pos=T.s.slice(); place(robot,pos); busy=false; if(miss>=2) showHint(); }, 900);
    }
    function showHint(){
      clearHint(); const p=rbPath(T.N, pos, T.t, T.blocks); if(!p) return; let c=pos.slice();
      p.forEach(d=>{ c=[c[0]+RB_DIR[d][0], c[1]+RB_DIR[d][1]]; const e=el('span','rb-dot'); place(e,c); grid.appendChild(e); });
      if(T.m==='step'){ const b=pad.querySelector(`.rb-key[data-d="${p[0]}"]`); if(b) Hand.tap(b, {ms:2000}); }
      else { code=[]; drawProg(); const b=pad.querySelector(`.rb-key[data-d="${p[0]}"]`); if(b) Hand.tap(b, {ms:2000}); }
    }
    function clearHint(){ grid.querySelectorAll('.rb-dot').forEach(e=>e.remove()); }
    // lớp 4+: chạm ô
    function tapCell(c,r,b){
      if(busy || phase!=='play') return;
      if(!(T.m==='coord' && T.ask==='go' || T.m==='plane' && T.ask==='go' || T.m==='trans')) return;
      const tc = T.t || toCell(T.tp);
      if(c===tc[0] && r===tc[1]){ b.classList.add('right'); Hand.clear(); walkTo(tc, ()=>{ goal.classList.remove('hidden'); msg.textContent = T.m==='coord' ? cellName(tc) : rbPt(...T.tp); won(); }); return; }
      miss++; sfx.bad(); animateOnce(b,'mg-no'); buddy(...hintText(c,r));
      if(miss>=2){ const ok=grid.querySelector(`.rb-cell[data-c="${tc[0]}"][data-r="${tc[1]}"]`); ok.classList.add('fe-hint'); Hand.tap(ok, {ms:2000}); }
    }
    function hintText(c,r){
      if(T.m==='coord') return [`Ô bé chạm là ${cellName([c,r])}. Mình cần ô ${cellName(T.t)}.`, `You tapped ${cellName([c,r])}. We need ${cellName(T.t)}.`];
      const x=c-T.O, y=T.O-r;
      if(T.m==='plane') return [`Điểm bé chạm là ${rbPt(x,y)}. Mình cần ${rbPt(...T.tp)}: x trước, y sau.`, `You tapped ${rbPt(x,y)}. We need ${rbPt(...T.tp)}: x first.`];
      if(T.kind==='vec') return [`x: ${T.sp[0]} + (${T.v[0]}) = ${T.tp[0]}, y: ${T.sp[1]} + (${T.v[1]}) = ${T.tp[1]}.`, `x: ${T.sp[0]} + (${T.v[0]}), y: ${T.sp[1]} + (${T.v[1]}).`];
      return T.kind==='ox' ? ['Giữ nguyên x, đổi dấu y nhé.','Keep x, change the sign of y.'] : ['Đổi dấu x, giữ nguyên y nhé.','Change the sign of x, keep y.'];
    }
    function walkTo(tc, done){
      busy=true; const p=rbPath(T.N, pos, tc, T.blocks) || []; let i=0; const my=gen;
      const tick=()=>{ if(my!==gen) return; if(i>=p.length){ busy=false; done(); return; } const [dc,dr]=RB_DIR[p[i++]]; pos=[pos[0]+dc, pos[1]+dr]; place(robot,pos); later(tick, 220); };
      tick();
    }
    function options(want, cands){
      const row=el('div','rb-opts'); area.appendChild(row); miss=0;
      const opts=[want]; cands.forEach(v=>{ if(opts.length<3 && v!==want && !opts.includes(v)) opts.push(v); });
      shuffle(opts).forEach(v=>{ const b=el('button','rb-opt', v); b.dataset.v=v; row.appendChild(b);
        b.onclick=()=>{ if(busy) return; if(v===want){ b.classList.add('right'); Hand.clear(); const tc=T.t || toCell(T.tp); walkTo(tc, ()=>{ msg.textContent=v; won(); }); return; }
          miss++; sfx.bad(); animateOnce(b,'mg-no'); buddy(...(T.m==='coord' ? ['Chữ là cột ở dưới, số là hàng bên trái.','Letter = column below, number = row on the left.'] : ['Đi theo trục x trước, rồi theo trục y.','Go along x first, then y.']));
          if(miss>=2){ const ok=row.querySelector(`.rb-opt[data-v="${want}"]`); ok.classList.add('fe-hint'); Hand.tap(ok, {ms:2000}); } }; });
    }
    function won(){
      busy=true; phase='won'; clearHint(); goal.classList.remove('hidden'); goal.classList.add('got'); robot.classList.add('happy'); burstAt(robot, 10);
      say(LANG==='en' ? ['Delivered! Pick a decoration for the fence!'] : ['Giao hàng xong! Bé chọn một món trang trí cho hàng rào nhé!']);
      later(()=>{ busy=false; phase='decor'; pad.innerHTML=''; area.innerHTML=''; prog.style.display='none'; const row=el('div','rb-opts rb-decs'); area.appendChild(row);
        shuffle(RB_DECOR.slice()).slice(0,3).forEach(d=>{ const b=el('button','rb-opt rb-decopt', d); b.dataset.d=d; b.onclick=()=>placeDecor(d); row.appendChild(b); });
        buddy('Bé thích món nào?','Which one do you like?', false); }, 1000);
    }
    function placeDecor(d){
      if(busy || phase!=='decor') return; busy=true; Hand.clear();
      decor.push({e:d, x:Math.round(3+Math.random()*88)}); decor=decor.slice(-10); Mini.set('rb_'+st.id, decor); drawFence();
      const last=fence.lastChild; if(last){ last.classList.add('new'); burstAt(last, 6); } sfx.win && sfx.win();
      k++; save();
      later(()=>{ if(k>=RB_N){ ctx.done(tr('Rô-bốt giao hết quà rồi! Cảm ơn bé!','All delivered! Thank you!')); return; } start(); }, 1300);
    }
    ctx.off.push(()=>{ gen++; });
    start();
    // kiểm thử: đi theo đường ngắn nhất
    stage.__auto=()=>{ if(busy) return;
      if(phase==='decor'){ const b=area.querySelector('.rb-decopt'); b && b.click(); return; }
      if(phase!=='play') return;
      if(T.m==='step'){ const p=rbPath(T.N, pos, T.t, T.blocks); if(p && p.length) stepGo(p[0]); return; }
      if(T.m==='plan' || T.m==='loop'){ code=rbBlocks(rbPath(T.N, T.s, T.t, T.blocks)); pos=T.s.slice(); drawProg(); runCode(); return; }
      const o=area.querySelector('.rb-opt'); if(o){ const want=T.m==='coord' ? cellName(T.t) : rbPt(...T.tp); const b=area.querySelector(`.rb-opt[data-v="${want}"]`); b && b.click(); return; }
      const tc=T.t || toCell(T.tp); tapCell(tc[0], tc[1], grid.querySelector(`.rb-cell[data-c="${tc[0]}"][data-r="${tc[1]}"]`)); };
    stage.__rb=()=>({k, phase, busy, pos:pos.slice(), code:code.length, miss, decor:decor.length, dots:grid.querySelectorAll('.rb-dot').length, task:JSON.parse(JSON.stringify(T))});
  });
}
GAMES.robot = {ic:'🤖', vi:'Rô-bốt giao hàng', en:'Delivery robot', bg:'#b8cfe0', start:startRobot, mascot:false};
