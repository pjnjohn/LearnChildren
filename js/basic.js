'use strict';
/* =========================================================
   1. ĐẾM SỐ
   ========================================================= */
const COUNT_ITEMS = ['🍎','⭐','🐟','🎈','🚗','🌸','🐥','🍌','🦋','🍓','🐞','🍦'];
const COUNT_NAMES = {
  '🍎':['quả táo','apples'],'⭐':['ngôi sao','stars'],'🐟':['con cá','fish'],'🎈':['quả bóng bay','balloons'],
  '🚗':['chiếc ô tô','cars'],'🌸':['bông hoa','flowers'],'🐥':['chú gà con','chicks'],'🍌':['quả chuối','bananas'],
  '🦋':['con bướm','butterflies'],'🍓':['quả dâu','strawberries'],'🐞':['con bọ rùa','ladybugs'],'🍦':['cây kem','ice creams']
};
const cName = e => COUNT_NAMES[e][LANG==='en'?1:0];
/* kiểu câu mới cho Đếm số: bỏ đủ số đồ vào giỏ, tìm tất cả một loại đồ vật đang chuyển động */
const moveOf = e => ({'🐟':'swim','🦋':'fly','🐞':'walk','🐥':'walk','🚗':'walk','🎈':'fly'})[e] || 'float';
/* mầm non 5–6 tuổi đếm tới 10: mới chơi 1–7, đúng liên tiếp thì 1–10. Mọi dạng bài dùng chung mã 'n:<số>' để trong 1 lượt không lặp số;
   đồ vật đổi liên tục (không lặp liền nhau) */
const countMax = r => r<4 ? 7 : 10;
let countArea=null;   // khung trò đang mở: câu đang hiện là countArea.__target (core.js quiz)
const countItemOf = t => !t ? null : t.fmt ? (t.item || (t.scene||[]).find(x=>x.ok)?.e) : t.e;
const countItem = () => { const cur=countItemOf(countArea && countArea.__target); return pick(COUNT_ITEMS.filter(x=>x!==cur)); };
const COUNT_TASKS = [
  r => { const n=randInt(1, countMax(r)), e=countItem(); return {fmt:'drag', basket:true, item:e, count:n, extra:randInt(1,3), topic:tr('Đếm và bỏ vào giỏ','Count into the basket'),
    key:'n:'+n, rightSay:tr(`Có ${num(n)} ${cName(e)} trong giỏ.`, `${num(n)} in the basket!`),
    ask:tr(`Bé bỏ ${num(n)} ${cName(e)} vào giỏ, rồi bấm nút xanh nhé!`, `Put ${num(n)} ${cName(e)} in the basket, then tap the green button!`)}; },
  r => { const e=countItem(), others=shuffle(COUNT_ITEMS.filter(x=>x!==e)), k=randInt(1, Math.min(6, countMax(r))), total=k+randInt(3,4);
    const scene=[...Array(k)].map(()=>({e, ok:true})).concat(others.slice(0,total-k).map(x=>({e:x, ok:false})));
    return {fmt:'find', move:moveOf(e), scene, topic:tr('Tìm và đếm','Find them all'), key:'n:'+k,
      rightSay:tr(`Có ${num(k)} ${cName(e)}.`, `${num(k)} ${cName(e)}!`),
      ask:tr(`Bé chạm vào tất cả ${cName(e)} nhé!`, `Tap all the ${cName(e)}!`)}; }
];
function startCount(stage){
  const area=el('div','area'); stage.appendChild(area); countArea=area;
  quiz(area, {
    tasks: COUNT_TASKS,
    pickTarget: r => { const max=countMax(r); return {n:randInt(1,max), e:countItem(), max}; },
    key: t => 'n:'+t.n, label: t => tr('Số ','Number ')+t.n,
    options: t => {
      const set=new Set([t.n]);
      while(set.size<3){ set.add(randInt(1, t.max)); }
      return [...set].sort((a,b)=>a-b);
    },
    same: (n,t) => n===t.n,
    renderChoice: n => String(n),
    renderPrompt: (box, t) => {
      const objs=el('div','objs'); let counted=0;
      for(let i=0;i<t.n;i++){
        const b=el('button','obj',`<span class="${animOf(t.e,'a-jelly')}" style="display:inline-block;animation-delay:${-i*0.2}s">${t.e}</span>`);
        b.style.animationDelay=(i*0.12)+'s';
        later(()=>tone(500+i*60,0.08,'sine',0,0.12), i*120);
        b.onclick=()=>{
          if(b.dataset.k){ animateOnce(b,'tapjump'); say(num(+b.dataset.k)); return; }
          counted++; b.dataset.k=counted; animateOnce(b,'counted');
          b.appendChild(el('span','badge',String(counted)));
          tone(500+counted*70,0.12,'triangle'); burstAt(b,5); say(num(counted));
        };
        objs.appendChild(b);
      }
      box.appendChild(objs);
    },
    onRight: box => { const o=box.querySelector('.objs'); if(o) o.classList.add('party'); },
    askText: t => tr(`Có bao nhiêu ${cName(t.e)}?`, `How many ${cName(t.e)}?`),
    rightText: t => tr(`${praise()} Có ${num(t.n)} ${cName(t.e)}.`, `${praise()} ${num(t.n)} ${t.n===1?cName(t.e).replace(/(ies)$/,'y').replace(/s$/,''):cName(t.e)}!`),
    wrongText: () => tr('Chưa đúng rồi. Bé chạm vào từng cái để đếm nhé!', 'Not quite. Tap each one to count!')
  });
}

/* =========================================================
   2. CHỮ CÁI
   ========================================================= */
const baseOf = L => L[0]==='Đ' ? 'D' : L[0].normalize('NFD')[0];
const letterHTML = L => `${L[0]}<small>${L[0].toLowerCase()}</small>`;
const letterTalk = L => LANG==='en' ? `${L[1]}. ${L[1]} is for ${L[4]}` : `${L[1]}. ${L[4]}`;
function showLetter(L){
  popup(`<div class="big a-jelly">${L[0]} <small>${L[0].toLowerCase()}</small></div><br><div class="em ${animOf(L[3])}">${pic(L[3])}</div><div class="word">${L[2]}</div>`,
        letterTalk(L));
}
function learnLetters(area){
  area.classList.add('scroll');
  const g=el('div','grid');
  LETTERS().forEach((L,i)=>{ const b=el('button','cell',L[0]); b.style.animationDelay=(i*0.02)+'s'; b.onclick=()=>{ animateOnce(b,'tapjump'); showLetter(L); }; g.appendChild(b); });
  area.appendChild(g);
}
/* kiểu câu mới cho Chữ cái: ghép chữ hoa – chữ thường, tìm bóng có chữ */
const LETTER_TASKS = [
  () => { const used=new Set(), Ls=shuffle(LETTERS().slice()).filter(L=>{ const b=baseOf(L); if(used.has(b)) return false; used.add(b); return true; }).slice(0,4);
    const names={}; Ls.forEach(L=>{ names[L[0]]=L[1]; names[L[0].toLowerCase()]=L[1]; });
    return {fmt:'match', topic:tr('Chữ hoa, chữ thường','Big and small letters'), key:'match:'+Ls.map(L=>L[0]).sort().join(''), names,
      pairs:Ls.map(L=>[L[0], L[0].toLowerCase()]),
      ask:tr('Bé nối mỗi chữ hoa với chữ thường của nó nhé!','Match each big letter with its small letter!')}; },
  () => { const L=pick(LETTERS()), k=randInt(2,3), others=shuffle(LETTERS().filter(x=>baseOf(x)!==baseOf(L))).slice(0,6-k);
    const ball=x=>`<span class="fball">${x[0]}</span>`;
    return {fmt:'find', move:'float', topic:tr('Tìm chữ','Find the letter'), key:'find:'+L[0],
      scene:[...Array(k)].map(()=>({e:ball(L), ok:true, say:L[1]})).concat(others.map(x=>({e:ball(x), ok:false}))),
      rightSay:LANG==='en' ? `${L[1]} is for ${L[4]}.` : `Chữ ${L[1]}. ${L[4]}.`,
      ask:tr(`Bé chạm vào tất cả quả bóng có chữ ${L[1]} nhé!`, `Tap every balloon with the letter ${L[1]}!`)}; }
];
function quizLetters(area){
  quiz(area, {
    tasks: LETTER_TASKS,
    pickTarget: () => pick(LETTERS()),
    key: L => L[0], label: L => tr('Chữ ','Letter ')+L[0],
    options: (L, r) => pickOptions(LETTERS(), L, r<6?3:4, x=>baseOf(x)!==baseOf(L)),
    same: (a,b) => a===b,
    renderChoice: letterHTML,
    renderPrompt: box => { box.append(el('div','hint','👂'), el('div','ask',tr('Bé nghe và tìm chữ nhé!','Listen and find the letter!'))); },
    onRight: (box, L) => { box.innerHTML=''; box.append(el('div','hint '+animOf(L[3]),pic(L[3])), el('div','ask',L[2])); },
    askText: L => tr(`Bé tìm chữ ${L[1]}`, `Find the letter ${L[1]}`),
    rightText: L => [praise(), LANG==='en' ? `${L[1]} is for ${L[4]}.` : `Chữ ${L[1]}. ${L[4]}.`],
    wrongText: x => tr(`Đây là chữ ${x[1]}. Bé thử lại nhé!`, `That is ${x[1]}. Try again!`)
  });
}

/* =========================================================
   3. NHẬN BIẾT (con vật, trái cây, rau củ, đồ ăn, đồ vật, xe cộ)
   ========================================================= */
function showItem(a, cat){
  popup(`<div class="em ${animOf(a[0], cat.anim)}">${pic(a[0])}</div><div class="word">${nm(a)}</div>`, talk(a, cat));
}
function learnItems(area, cat){
  area.classList.add('scroll');
  const g=el('div','grid pics');
  cat.items.forEach((a,i)=>{
    const b=el('button','cell',`<span class="pe">${pic(a[0])}</span><span class="pn">${nm(a)}</span>`);
    b.style.animationDelay=(i*0.025)+'s';
    b.onclick=()=>{ animateOnce(b.firstChild,'tapjump'); showItem(a, cat); };
    g.appendChild(b);
  });
  area.appendChild(g);
}
function quizItems(area, cat){
  quiz(area, {
    pickTarget: () => pick(cat.items),
    key: a => a[0], label: a => nm(a), emo: a => a[0],
    options: (a, r) => pickOptions(cat.items, a, r<6?3:4),
    same: (a,b) => a===b,
    renderChoice: a => `<span class="${animOf(a[0], cat.anim)}" style="display:inline-block">${pic(a[0])}</span>`,
    renderPrompt: box => { box.append(el('div','hint','🔍'), el('div','ask',tr('Cái nào nhỉ?','Which one?'))); },
    onRight: (box, a) => { box.innerHTML=''; box.append(el('div','ask',nm(a))); },
    askText: a => LANG==='en' ? ['Where is the', rec(a), '?'] : [rec(a), 'đâu nhỉ?'],
    rightText: a => [praise(), ...talk(a, cat)],
    wrongText: x => LANG==='en' ? ['That is the', rec(x), '. Try again!'] : ['Đây là', rec(x), '. Bé thử lại nhé!']
  });
}
function categoryView(area, cat){
  const sub=el('div','tabs sub'), inner=el('div','area');
  area.append(sub, inner);
  const modes=[[tr('👀 Xem hình','👀 Look'),learnItems],[tr('🎯 Đố bé','🎯 Quiz'),quizItems]];
  const btns=modes.map(([label,fn])=>{
    const b=el('button','tab',label);
    b.onclick=()=>{
      session++; stopSpeech(); sfx.tap();
      btns.forEach(x=>x.classList.toggle('on',x===b));
      inner.innerHTML=''; inner.className='area'; fn(inner, cat);
    };
    sub.appendChild(b); return b;
  });
  btns[0].click();
}

/* =========================================================
   4. GHÉP HÌNH
   ========================================================= */
const PUZ = ['🐶','🐱','🦁','🐘','🚗','🏠','🌈','🍉','🦋','🐢','🚀','🌻','🐼','🦄','🍓'];
const PUZ_NAMES = {'🐶':['con chó','a dog'],'🐱':['con mèo','a cat'],'🦁':['sư tử','a lion'],'🐘':['con voi','an elephant'],
  '🚗':['ô tô','a car'],'🏠':['ngôi nhà','a house'],'🌈':['cầu vồng','a rainbow'],'🍉':['quả dưa hấu','a watermelon'],
  '🦋':['con bướm','a butterfly'],'🐢':['con rùa','a turtle'],'🚀':['tên lửa','a rocket'],'🌻':['bông hoa hướng dương','a sunflower'],
  '🐼':['gấu trúc','a panda'],'🦄':['kỳ lân','a unicorn'],'🍓':['quả dâu','a strawberry']};
const BG = ['#fff3b0','#ffd6e7','#d4f4ff','#dcfce7','#ede4ff','#ffe4cc'];
function emojiImage(emo){
  const photo=Media.photo(emo); if(photo) return photo;
  const S=600, c=document.createElement('canvas'); c.width=c.height=S;
  const x=c.getContext('2d');
  x.fillStyle=pick(BG); x.fillRect(0,0,S,S);
  x.font='430px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
  x.textAlign='center'; x.textBaseline='middle';
  x.fillText(emo, S/2, S/2+25);
  return c.toDataURL('image/png');
}
function startPuzzle(stage){
  let solved=0, idx=0, z=10;
  const order=shuffle(PUZ.slice());
  let img=null, curIdx=-1;
  function build(){
    stage.innerHTML='';
    const emo=order[idx % order.length], name=PUZ_NAMES[emo][LANG==='en'?1:0];
    if(curIdx!==idx){ img=emojiImage(emo); curIdx=idx; }
    const [cols,rows] = solved<3 ? [2,2] : solved<7 ? [3,2] : [3,3];
    const r=stage.getBoundingClientRect(), W=r.width, H=r.height;
    let B,bx,by,tray;
    if(W>=H){ B=Math.min(H*0.9, W*0.47); bx=W*0.26-B/2; by=(H-B)/2; tray={x:W*0.52, y:10, w:W*0.48-20, h:H-20}; }
    else    { B=Math.min(W*0.9, (H-34)*0.5); bx=(W-B)/2; by=8; tray={x:10, y:by+B+14, w:W-20, h:H-(by+B+14)-8}; }   // điện thoại dọc: khay ngay dưới bảng, không tràn
    bx=Math.max(8,bx); by=Math.max(8,by);
    const pw=B/cols, ph=B/rows;
    const board=el('div','board'); Object.assign(board.style,{left:bx+'px',top:by+'px',width:B+'px',height:B+'px'});
    const ghost=el('div','ghost'); ghost.style.backgroundImage=`url(${img})`; board.appendChild(ghost);
    for(let rr=0;rr<rows;rr++) for(let cc=0;cc<cols;cc++){
      const s=el('div','slot'); Object.assign(s.style,{left:cc*pw+'px',top:rr*ph+'px',width:pw+'px',height:ph+'px'}); board.appendChild(s);
    }
    stage.appendChild(board);
    const n=cols*rows; const tc=Math.max(1,Math.round(Math.sqrt(n*tray.w/tray.h))); const trr=Math.ceil(n/tc);
    const cellW=tray.w/tc, cellH=tray.h/trr;
    const spots=shuffle([...Array(tc*trr).keys()]).slice(0,n);
    let placed=0, k=0;
    for(let rr=0;rr<rows;rr++) for(let cc=0;cc<cols;cc++){
      const p=el('div','piece');
      Object.assign(p.style,{width:pw+'px',height:ph+'px',backgroundImage:`url(${img})`,
        backgroundSize:`${B}px ${B}px`,backgroundPosition:`${-cc*pw}px ${-rr*ph}px`,animationDelay:(k++*0.1)+'s'});
      p.tx=bx+cc*pw; p.ty=by+rr*ph;
      const sp=spots.pop(), sx=sp%tc, sy=Math.floor(sp/tc);
      p.x=tray.x+sx*cellW+Math.max(0,(cellW-pw))*Math.random();
      p.y=tray.y+sy*cellH+Math.max(0,(cellH-ph))*Math.random();
      p.x=Math.min(Math.max(0,p.x),W-pw); p.y=Math.min(Math.max(0,p.y),H-ph);
      const place=()=>{ p.style.left=p.x+'px'; p.style.top=p.y+'px'; };
      place(); p.style.zIndex=++z;
      let ox=0, oy=0;
      draggable(p, {
        onStart(){ ox=p.x; oy=p.y; p.style.zIndex=++z; p.classList.add('drag'); sfx.tap(); },
        onMove(dx,dy){ p.x=ox+dx; p.y=oy+dy; place(); },
        onDrop(){
          p.classList.remove('drag');
          if(Math.hypot(p.x-p.tx, p.y-p.ty) < Math.min(pw,ph)*0.4){
            p.x=p.tx; p.y=p.ty; place(); p.locked=true; p.classList.add('done'); p.style.zIndex=5;
            sfx.pop(); burstAt(p,6);
            if(++placed===n) finish(board, ghost, name, W, H);
          }
        }
      });
      stage.appendChild(p);
    }
    later(()=>say(solved===0 ? tr('Bé ghép hình nhé!','Let\'s do the puzzle!') : tr('Ghép tiếp nào!','Next puzzle!')), 300);
  }
  function finish(board, ghost, name, W, H){
    solved++; ghost.style.opacity=1; board.classList.add('win'); sfx.win(); addStar(); burstAt(board, 20);
    track(true, null);
    say(tr(`${praise()} Bé ghép được ${name} rồi!`, `${praise()} It's ${name}!`));
    chestDue=true;
    later(()=>Reward.showChest(stage, {again(){ chestDue=false; idx++; build(); }, home: goHome}), 1200);
  }
  let t=null;
  let chestDue=false;   // ghép xong, đang chờ / đang mở rương: xoay máy không dựng lại bàn (không mất rương)
  const onResize=()=>{ if(chestDue) return; clearTimeout(t); t=setTimeout(build, 250); };
  window.addEventListener('resize', onResize);
  requestAnimationFrame(build);
  return ()=>{ window.removeEventListener('resize', onResize); clearTimeout(t); };
}

Object.assign(GAMES, {
  count:   {ic:'🔢', vi:'Đếm số',    en:'Counting', bg:'#ff8a65', start:startCount, maxLevel:1},
  letters: {ic:'🔤', vi:'Chữ cái',   en:'ABC',      bg:'#64b5f6', maxLevel:2, start:s=>tabbed(s,[[tr('👀 Học chữ','👀 Learn'),learnLetters],[tr('🎯 Tìm chữ','🎯 Find'),quizLetters]])},
  animals: {ic:'🦁', vi:'Nhận biết', en:'Words',    bg:'#ffb74d', maxLevel:3, start:s=>tabbed(s, CATS.map(c=>[c.ic+' '+catName(c), area=>categoryView(area,c)]))},
  puzzle:  {ic:'🧩', vi:'Ghép hình', en:'Puzzle',   bg:'#81c784', start:startPuzzle, mascot:false}
});
