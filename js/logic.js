'use strict';
/* =========================================================
   ⛸️ TRƯỢT VỀ ĐÍCH (cửa Trò chơi, lớp 2 trở lên) – trò suy luận
   Bạn chim cánh cụt đứng trên sân băng: vuốt hoặc bấm mũi tên thì bạn trượt thẳng tới khi chạm tường. Bé đưa bạn dừng đúng ô có con cá.
   Mỗi lượt 4 màn khó dần. Mỗi màn 1–3 sao nhỏ: 3 sao khi đi ít bước nhất, 2 sao khi thừa tối đa 2 bước. Không đồng hồ, 💡 gợi ý không mất gì.
   Sinh màn + tìm gợi ý chạy ở luồng riêng (js/logic-worker.js). Không tạo được luồng riêng thì dùng 12 màn dựng sẵn bên dưới.
   ========================================================= */
const LG_LEVELS = (raw=>{ const o={}; for(const size in raw) o[size]=raw[size].map(([w,start,goal,best])=>({size:+size, walls:w.split(' ').map(Number), start, goal, best})); return o; })({
  5:[['1 10 14 21',6,19,2],['0 6 14 15 22',4,2,3],['2 3 18',9,21,4],['0 17 21 22',15,3,5]],
  6:[['1 6 20 27 29 31 35',7,21,3],['0 19 20 23 26 29 33',1,11,4],['9 12 20 23 24 26',4,15,5],['3 6 9 12 16 32 35',33,10,6]],
  7:[['6 34 35 38 42 45 46 48',10,47,3],['9 17 19 20 39 40',6,27,4],['5 10 11 15 22 30 41 47',28,23,5],['6 10 20 23 30 32 39',16,45,6]]});
const LG_RANGE = {5:[[2,2],[3,3],[4,4],[4,5]], 6:[[3,3],[4,4],[5,5],[5,6]], 7:[[3,3],[4,4],[5,5],[6,7]]};   // số bước ít nhất của từng màn trong lượt
/* luồng riêng: mở khi vào trò, đóng khi thoát; hỏi quá 1,5 giây không trả lời thì coi như không có */
const LG = { live:0, w:null, seq:0, wait:new Map(),
  open(){ if(this.w || window.__noWorker || typeof Worker==='undefined') return;
    try{ const w=new Worker('js/logic-worker.js'); this.w=w; this.live++;
      w.onmessage=e=>{ const m=e.data||{}, r=this.wait.get(m.id); if(r){ this.wait.delete(m.id); r(m); } };
      w.onerror=()=>{ if(this.w===w) this.close(); };
    }catch(e){ this.w=null; } },
  close(){ if(this.w){ this.w.terminate(); this.w=null; this.live--; } for(const r of [...this.wait.values()]) r(null); this.wait.clear(); },
  ask(msg, ms=1500){ return new Promise(res=>{ if(!this.w) return res(null); const id=++this.seq, t=setTimeout(()=>{ this.wait.delete(id); res(null); }, ms);
    this.wait.set(id, m=>{ clearTimeout(t); res(m); }); try{ this.w.postMessage(Object.assign({id}, msg)); }catch(e){ clearTimeout(t); this.wait.delete(id); res(null); } }); }
};

function startLogic(stage){
  const ROUND=4, lvN=levelNum(), size = lvN>=6 ? 7 : lvN>=4 ? 6 : 5, ARROW={U:'⬆️', D:'⬇️', L:'⬅️', R:'➡️'};
  let idx=0, lv=null, pos=0, moves=0, total=0, busy=true, dead=false, viaWorker=false, last=null, first=true;
  stage.innerHTML='';
  const root=el('div','lg'), top=el('div','lg-top'), dots=el('div','lg-dots','<i></i>'.repeat(ROUND)), info=el('div','lg-info',''), main=el('div','lg-main'), board=el('div','lg-board'), ball=el('div','lg-ball','🐧'), pad=el('div','lg-pad');
  const arrows={};
  for(const d of ['U','L','R','D']){ const b=el('button','lg-arrow lg-'+d, ARROW[d]); b.dataset.d=d; b.setAttribute('aria-label', {U:tr('Lên','Up'), D:tr('Xuống','Down'), L:tr('Trái','Left'), R:tr('Phải','Right')}[d]); b.onclick=()=>go(d); arrows[d]=b; pad.appendChild(b); }
  const hintB=el('button','lg-hint','💡'), resetB=el('button','lg-reset','↩️');
  hintB.setAttribute('aria-label', tr('Gợi ý','Hint')); resetB.setAttribute('aria-label', tr('Làm lại màn này','Restart this level'));
  pad.append(hintB, resetB); top.append(dots, info); main.append(board, pad); root.append(top, main); stage.appendChild(root);

  const xy=p=>[p%size, Math.floor(p/size)];
  const putBall=(ms=0)=>{ const [x,y]=xy(pos); ball.style.transitionDuration=ms+'ms'; ball.style.left=(x*100/size)+'%'; ball.style.top=(y*100/size)+'%'; };
  const showInfo=()=>{ info.innerHTML = lv ? `<span>👣 ${moves}</span><span>🎯 ${lv.best}</span>` : ''; info.setAttribute('aria-label', lv ? tr(`Đã đi ${moves} bước, ít nhất ${lv.best} bước`, `${moves} moves, best is ${lv.best}`) : ''); };
  const clearHint=()=>{ Hand.clear(); for(const d in arrows) arrows[d].classList.remove('hint'); };
  function fit(){
    const r=stage.getBoundingClientRect(), W=r.width, H=r.height-top.offsetHeight-10, land=W>H*1.1;
    root.classList.toggle('land', land);
    const B=Math.max(140, Math.floor(land ? Math.min(H-8, W-236) : Math.min(W-16, H-236)));
    board.style.width=board.style.height=B+'px'; board.style.setProperty('--c', (B/size)+'px');
  }
  function draw(){
    board.innerHTML=''; board.style.gridTemplateColumns=board.style.gridTemplateRows=`repeat(${size},1fr)`; const W=new Set(lv.walls);
    for(let i=0;i<size*size;i++){ const c=el('div','lg-cell'+(W.has(i)?' wall':'')+(i===lv.goal?' goal':''), i===lv.goal?'🐟':''); board.appendChild(c); }
    ball.style.width=ball.style.height=(100/size)+'%'; ball.classList.remove('win'); board.appendChild(ball); putBall(0); showInfo();
    [...dots.children].forEach((d,i)=>d.classList.toggle('now', i===idx));
  }
  async function load(){
    lv=null; busy=true; clearHint(); const [a,b]=LG_RANGE[size][idx];
    LG.open(); const m=await LG.ask({op:'gen', size, min:a, max:b}); if(dead) return;
    if(m && m.level && m.level.size===size){ lv=m.level; viaWorker=true; }
    else { const p=LG_LEVELS[size][idx % LG_LEVELS[size].length]; lv={size, walls:p.walls.slice(), start:p.start, goal:p.goal, best:p.best}; viaWorker=false; }
    pos=lv.start; moves=0; draw(); busy=false;
    if(first){ first=false; say(tr('Bạn chim cánh cụt trượt thẳng tới khi chạm tường. Bé đưa bạn ấy dừng đúng chỗ con cá nhé!', 'The penguin slides until it hits a wall. Help it stop on the fish!')); }
  }
  function go(d){
    return new Promise(res=>{
      if(busy || dead || !lv || !LogicCore.DIRS[d]) return res(false);
      clearHint(); const t=LogicCore.slide(lv, pos, d);
      if(t===pos){ animateOnce(ball,'no'); sfx.boing(); return res(false); }
      const [x0,y0]=xy(pos), [x1,y1]=xy(t), ms=90+70*(Math.abs(x1-x0)+Math.abs(y1-y0));
      busy=true; moves++; pos=t; sfx.whoosh(); putBall(ms); showInfo();
      setTimeout(()=>{ if(dead) return res(false); if(pos===lv.goal) win(); else busy=false; res(true); }, ms+30);
    });
  }
  function win(){
    const s = moves===lv.best ? 3 : moves<=lv.best+2 ? 2 : 1; total+=s; last={stars:s, moves, best:lv.best};
    const d=dots.children[idx]; d.classList.remove('now'); d.classList.add('done'); d.textContent='⭐'.repeat(s);
    ball.classList.add('win'); sfx.win(); burstAt(ball, 16); track(true, null);
    say(s===3 ? tr(`${praise()} Ít bước nhất luôn!`, `${praise()} The fewest moves!`) : tr(`${praise()} Bé đi ${moves} bước, ít nhất là ${lv.best} bước.`, `${praise()} You used ${moves} moves. The best is ${lv.best}.`));
    later(()=>{ if(dead) return; idx++; if(idx>=ROUND) end(); else load(); }, 1500);
  }
  function end(){
    lv=null; const old=+store.get('logicBest', 0)||0, isBest=total>old; if(isBest) store.set('logicBest', total);
    addStar();
    const line=tr(`Bé được ${total}/${ROUND*3} sao nhỏ!`, `You got ${total}/${ROUND*3} little stars!`) + (isBest && old ? tr(' Kỷ lục mới!',' New record!') : '');
    Reward.showChest(stage, {again(){ if(dead) return; stage.innerHTML=''; stage.appendChild(root); idx=0; total=0; last=null; [...dots.children].forEach(d=>{ d.className=''; d.textContent=''; }); fit(); load(); }, home: goHome, info: line});
  }
  hintB.onclick=async()=>{
    if(busy || !lv) return; sfx.tap(); const at=pos, cur=lv;
    let h=await LG.ask({op:'hint', level:{size:cur.size, walls:cur.walls, start:cur.start, goal:cur.goal, best:cur.best}, pos:at}, 800);
    if(dead || lv!==cur || pos!==at) return;
    if(!h || !h.dir) h=LogicCore.hint(cur, at);
    if(!h.dir) return;
    clearHint(); arrows[h.dir].classList.add('hint'); Hand.tap(arrows[h.dir], {ms:2600}); say(tr('Bé thử đi hướng này nhé!','Try this way!'));
  };
  resetB.onclick=()=>{ if(busy || !lv) return; sfx.tap(); clearHint(); pos=lv.start; moves=0; putBall(160); showInfo(); };
  // vuốt trên sân
  let sx=0, sy=0, down=false;
  board.addEventListener('pointerdown', e=>{ down=true; sx=e.clientX; sy=e.clientY; });
  board.addEventListener('pointerup', e=>{ if(!down) return; down=false; const dx=e.clientX-sx, dy=e.clientY-sy; if(Math.max(Math.abs(dx),Math.abs(dy))<24) return; go(Math.abs(dx)>Math.abs(dy) ? (dx>0?'R':'L') : (dy>0?'D':'U')); });
  board.addEventListener('pointercancel', ()=>{ down=false; });
  const onKey=e=>{ const d={ArrowUp:'U',ArrowDown:'D',ArrowLeft:'L',ArrowRight:'R'}[e.key]; if(d && root.isConnected){ e.preventDefault(); go(d); } };
  let rt=0; const onResize=()=>{ clearTimeout(rt); rt=setTimeout(()=>{ if(!dead && root.isConnected) fit(); }, 120); };
  window.addEventListener('keydown', onKey); window.addEventListener('resize', onResize);
  stage.__logic={level:()=>lv, pos:()=>pos, moves:()=>moves, index:()=>idx, last:()=>last, go, viaWorker:()=>viaWorker};
  fit(); load();
  return ()=>{ dead=true; clearTimeout(rt); window.removeEventListener('keydown', onKey); window.removeEventListener('resize', onResize); LG.close(); };
}
GAMES.logic = {ic:'⛸️', vi:'Trượt về đích', en:'Slide home', bg:'#6fa8c9', mascot:false, minLevel:2, start:startLogic};
