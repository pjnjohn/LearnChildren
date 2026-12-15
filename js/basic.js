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
  r => { const e=countItem(), others=shuffle(COUNT_ITEMS.filter(x=>x!==e)), k=randInt(1, Math.min(5, countMax(r))), total=Math.min(8, k+randInt(3,4));
    const scene=[...Array(k)].map(()=>({e, ok:true})).concat(others.slice(0,total-k).map(x=>({e:x, ok:false})));
    return {fmt:'find', move:moveOf(e), scene, topic:tr('Tìm và đếm','Find them all'), key:'n:'+k,
      rightSay:tr(`Có ${num(k)} ${cName(e)}.`, `${num(k)} ${cName(e)}!`),
      ask:tr(`Bé chạm vào tất cả ${cName(e)} nhé!`, `Tap all the ${cName(e)}!`)}; }
];
function startCount(stage){
  const area=el('div','area cnt'); stage.appendChild(area); countArea=area;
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
      objs.style.setProperty('--n', Math.min(t.n,5)); objs.style.setProperty('--r', Math.ceil(t.n/5));   // bố cục 2026-12-14: ít đồ thì đồ to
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
   Bé/bố mẹ chọn số mảnh (4 · 6 · 9 · 12 · 16) như trò Lật thẻ, nhớ riêng từng bé.
   Tranh là cảnh có nền (trời – cỏ, biển, vũ trụ, tuyết, bàn ăn, đêm) để mỗi mảnh đều có chi tiết, dễ nhận ra chỗ ghép.
   ========================================================= */
const PUZ_SCENES = [
  ['🐶','con chó','a dog','sky',['🌳','🦴']], ['🐱','con mèo','a cat','room',['🧶','🐟']], ['🦁','sư tử','a lion','savanna',['🌴','☀️']],
  ['🐘','con voi','an elephant','savanna',['🌴','💧']], ['🚗','ô tô','a car','road',['🌳','🏠']], ['🏠','ngôi nhà','a house','sky',['🌳','🌷']],
  ['🌈','cầu vồng','a rainbow','sky',['☁️','🌷']], ['🍉','quả dưa hấu','a watermelon','table',['🍴','🥤']], ['🦋','con bướm','a butterfly','sky',['🌸','🌼']],
  ['🐢','con rùa','a turtle','sea',['🐚','🐠']], ['🚀','tên lửa','a rocket','space',['🌙','⭐']], ['🌻','hoa hướng dương','a sunflower','sky',['🐝','☁️']],
  ['🐼','gấu trúc','a panda','forest',['🎋','🍃']], ['🦄','kỳ lân','a unicorn','night',['🌙','✨']], ['🍓','quả dâu','a strawberry','table',['🍰','🥛']],
  ['🐬','cá heo','a dolphin','sea',['🌊','🐚']], ['🐸','con ếch','a frog','pond',['🌿','🦟']], ['🦒','hươu cao cổ','a giraffe','savanna',['🌴','☁️']],
  ['🐧','chim cánh cụt','a penguin','snow',['❄️','🐟']], ['⛄','người tuyết','a snowman','snow',['❄️','🎄']], ['🚂','tàu hỏa','a train','road',['☁️','🌳']],
  ['✈️','máy bay','a plane','sky',['☁️','🌤️']], ['🚢','con tàu','a ship','sea',['☁️','🐦']], ['🐝','con ong','a bee','sky',['🌻','🍯']],
  ['🐠','con cá','a fish','sea',['🐚','🌿']], ['🦊','con cáo','a fox','forest',['🍄','🍂']], ['🐰','con thỏ','a rabbit','sky',['🥕','🌷']],
  ['🐯','con hổ','a tiger','forest',['🌿','🍃']], ['🐨','gấu túi','a koala','forest',['🌳','🍃']], ['🦖','khủng long','a dinosaur','savanna',['🌋','🌴']],
  ['🎂','bánh sinh nhật','a birthday cake','table',['🎈','🎁']], ['🏰','lâu đài','a castle','night',['⭐','🌙']], ['🐞','bọ rùa','a ladybug','sky',['🍀','🌼']],
  ['🐙','bạch tuộc','an octopus','sea',['🐚','🐠']], ['🚒','xe cứu hỏa','a fire truck','road',['🏠','☁️']], ['🎠','vòng quay ngựa gỗ','a carousel','night',['🎈','⭐']]
].map(([e,vi,en,th,deco])=>({e,vi,en,th,deco}));
/* tên các hình phụ trong tranh ghép: ghép xong bé chạm vào để nghe [tiếng Việt, tiếng Anh] */
const PUZ_WORDS = {
  '🌳':['cái cây','tree'], '🦴':['khúc xương','bone'], '🧶':['cuộn len','yarn'], '🐟':['con cá','fish'], '🌴':['cây dừa','palm tree'], '☀️':['mặt trời','sun'],
  '💧':['giọt nước','water drop'], '🏠':['ngôi nhà','house'], '🌷':['hoa tu-líp','tulip'], '☁️':['đám mây','cloud'], '🍴':['dao nĩa','knife and fork'], '🥤':['cốc nước','drink'],
  '🌸':['hoa đào','blossom'], '🌼':['bông hoa','flower'], '🐚':['vỏ ốc','shell'], '🐠':['cá cảnh','tropical fish'], '🌙':['mặt trăng','moon'], '⭐':['ngôi sao','star'],
  '🐝':['con ong','bee'], '🎋':['cây tre','bamboo'], '🍃':['chiếc lá','leaf'], '✨':['ánh lấp lánh','sparkles'], '🍰':['miếng bánh','cake'], '🥛':['cốc sữa','milk'],
  '🌊':['con sóng','wave'], '🌿':['ngọn cỏ','grass'], '🦟':['con muỗi','mosquito'], '🍄':['cây nấm','mushroom'], '🍂':['lá khô','dry leaves'], '❄️':['bông tuyết','snowflake'],
  '🎄':['cây thông','pine tree'], '🌤️':['nắng nhẹ','sunny sky'], '🐦':['con chim','bird'], '🌻':['hoa hướng dương','sunflower'], '🍯':['hũ mật ong','honey'], '🥕':['củ cà rốt','carrot'],
  '🌋':['núi lửa','volcano'], '🎈':['bóng bay','balloon'], '🎁':['hộp quà','gift'], '🍀':['cỏ bốn lá','clover']
};
/* nền theo cảnh: [trên, dưới, mặt đất (null = không có), màu chi tiết nền] */
const PUZ_THEME = {
  sky:['#8fd3ff','#d9f2ff','#7cc96b','#ffffffcc'], savanna:['#ffd59a','#fff1d6','#d9b45a','#fff7e0cc'], road:['#a8dcff','#e6f6ff','#8a8f98','#ffffffcc'],
  room:['#ffe1ec','#fff4f8','#e7b98f','#ffffff99'], table:['#fff3c4','#fffbe8','#f28b82','#ffffffaa'], sea:['#2f8fd8','#9fd8ff',null,'#ffffff55'],
  space:['#1b1745','#3b2a7a',null,'#ffffffaa'], snow:['#cfe8ff','#f4fbff','#ffffff','#ffffffcc'], forest:['#b7e4a8','#e8f8df','#5fa04e','#ffffffaa'],
  night:['#2c2a6b','#6a4fb3','#3e6b4a','#ffffff99'], pond:['#bfe9ff','#e8f8ff','#4fa3c7','#ffffffaa']};
const EMOJI_FONT='"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
function puzzleImage(sc){
  const photo=Media.photo(sc.e); if(photo) return photo;
  const S=600, P=1024, c=document.createElement('canvas'); c.width=c.height=P; const x=c.getContext('2d'); x.scale(P/S, P/S);   // bản 112: ảnh 1024 điểm ảnh cho nét trên iPad Retina, vẫn vẽ theo khung 600
  const [top,bot,ground,dot]=PUZ_THEME[sc.th]||PUZ_THEME[sc.th==='farm'?'sky':'']||PUZ_THEME.sky;
  // bản 102: tranh công chúa – phông lâu đài/phòng khiêu vũ/vườn/đêm, chân dung vẽ chi tiết
  if(/^pr:/.test(sc.th) && typeof puzPrScene==='function' && puzPrScene(x, S, S, sc.th.slice(3))){
    if(sc.pr){ puzPrincess(x, S, sc.pr); return c.toDataURL('image/png'); }
    x.textAlign='center'; x.textBaseline='middle'; x.font=`110px ${EMOJI_FONT}`; x.fillText(sc.deco[0], 95, 95); x.fillText(sc.deco[1], S-95, S-80);
    x.font=`360px ${EMOJI_FONT}`; x.fillText(sc.e, S/2, S/2+30); return c.toDataURL('image/png'); }
  const g=x.createLinearGradient(0,0,0,S); g.addColorStop(0,top); g.addColorStop(1,bot); x.fillStyle=g; x.fillRect(0,0,S,S);
  x.fillStyle=dot;   // chấm/bong bóng/sao nhỏ trên nền: mảnh nào cũng có chi tiết
  for(let i=0;i<26;i++){ const r=sc.th==='space'||sc.th==='night'?randInt(2,5):randInt(6,16); x.beginPath(); x.arc(randInt(10,S-10), randInt(10,S*0.7), r, 0, 7); x.fill(); }
  if(ground){ x.fillStyle=ground; x.beginPath(); x.moveTo(0,S*0.78); x.quadraticCurveTo(S*0.5,S*0.7,S,S*0.8); x.lineTo(S,S); x.lineTo(0,S); x.fill(); }
  if(sc.th==='sea'){ x.strokeStyle='#ffffff66'; x.lineWidth=8; for(let k=0;k<4;k++){ x.beginPath(); for(let X=0;X<=S;X+=20) x.lineTo(X, 80+k*140+Math.sin(X/40+k)*10); x.stroke(); } }
  x.textAlign='center'; x.textBaseline='middle';
  x.font=`110px ${EMOJI_FONT}`; x.fillText(sc.deco[0], 95, 95); x.fillText(sc.deco[1], S-95, S-80);
  x.font=`360px ${EMOJI_FONT}`; x.fillText(sc.e, S/2, S/2+30);
  return c.toDataURL('image/png');
}
function startPuzzle(stage){
  const LV=[[4,2,2],[6,3,2],[9,3,3],[12,4,3],[16,4,4]];   // [số mảnh, cột, hàng]
  const chosen=()=>{ const n=store.get('puzSize', null); return LV.find(l=>l[0]===n) || LV.find(l=>l[0]===(settings.level==='mn'?4:6)); };
  let solved=0, idx=0, z=10;
  let keep={k:'', done:new Set(), turn:{}};   // bản 155: mảnh đã ghép của tranh đang chơi – xoay máy (vẽ lại) vẫn giữ
  const order=shuffle(PUZ_SCENES.slice());
  let img=null, curIdx=-1;
  function build(){
    stage.innerHTML='';
    const [n0,cols0,rows0]=chosen();
    const bar=el('div','msize pzsize'); stage.appendChild(bar);
    LV.forEach(([n,c,r])=>{
      const b=el('button','msz'+(n===n0?' on':''), `<span class="mini" style="grid-template-columns:repeat(${c},1fr)">${'<i></i>'.repeat(c*r)}</span><b>${n}</b>`);
      b.dataset.n=n; b.setAttribute('aria-label', tr(`${n} mảnh`,`${n} pieces`));
      b.onclick=()=>{ if(n===n0) return; sfx.tap(); store.set('puzSize', n); session++; stopSpeech(); build(); };
      bar.appendChild(b);
    });
    // bản 101: nút quay lại kiểu ghép hình gỗ
    const wm=el('button','msz pzmode','🐶'); wm.setAttribute('aria-label', tr('Ghép hình gỗ','Wooden puzzle')); wm.onclick=()=>{ sfx.tap(); store.set('puzMode','wood'); openGame('puzzle'); }; bar.appendChild(wm);
    const sc=order[idx % order.length], name=LANG==='en'?sc.en:sc.vi;
    if(curIdx!==idx){ img=puzzleImage(sc); curIdx=idx; }
    const sr=stage.getBoundingClientRect(), top=bar.getBoundingClientRect().bottom-sr.top+8, W=sr.width, H=sr.height-top;
    let cols=cols0, rows=rows0;
    let B,bx,by,tray;
    if(W>=H){ B=Math.min(H*0.94, W*0.47); bx=W*0.26-B/2; by=(H-B)/2; tray={x:W*0.52, y:6, w:W*0.48-14, h:H-12}; }
    else    { B=Math.min(W*0.92, (H-30)*0.52); bx=(W-B)/2; by=4; tray={x:8, y:by+B+12, w:W-16, h:H-(by+B+12)-6}; }
    bx=Math.max(6,bx); by=Math.max(4,by)+top; tray.y+=top;
    const pw=B/cols, ph=B/rows;
    const board=el('div','board'); Object.assign(board.style,{left:bx+'px',top:by+'px',width:B+'px',height:B+'px'});
    const ghost=el('div','ghost'); ghost.style.backgroundImage=`url(${img})`; board.appendChild(ghost);
    const slots=[];
    for(let rr=0;rr<rows;rr++) for(let cc=0;cc<cols;cc++){
      const s=el('div','slot'); Object.assign(s.style,{left:cc*pw+'px',top:rr*ph+'px',width:pw+'px',height:ph+'px'}); board.appendChild(s); slots.push(s);
    }
    stage.appendChild(board);
    const n=cols*rows;
    // mảnh trong khay: thu nhỏ nếu khay chật (16 mảnh trên điện thoại), về đúng cỡ khi cầm lên
    const tc=Math.max(1,Math.round(Math.sqrt(n*tray.w/tray.h))), trr=Math.ceil(n/tc), cellW=tray.w/tc, cellH=tray.h/trr;
    const big=Math.max(pw,ph), sc0=n>=12 ? Math.min(1, (cellW-6)/big, (cellH-6)/big) : Math.min(1, (cellW-6)/pw, (cellH-6)/ph);   // mức xoay mảnh: chừa chỗ cho mảnh nằm ngang hay dọc
    const spots=shuffle([...Array(tc*trr).keys()]).slice(0,n);
    let placed=0, k=0; const kk=idx+'|'+n, TURN=n>=12, hint={}; if(keep.k!==kk){ keep={k:kk, done:new Set(), turn:{}}; if(TURN) pzTurns(n, idx*7919+29).forEach((t,i)=>{ keep.turn[i]=t; }); }
    for(let rr=0;rr<rows;rr++) for(let cc=0;cc<cols;cc++){ const pi=rr*cols+cc;
      const p=el('div','piece'), slot=slots[rr*cols+cc];
      Object.assign(p.style,{width:pw+'px',height:ph+'px',backgroundImage:`url(${img})`,
        backgroundSize:`${B}px ${B}px`,backgroundPosition:`${-cc*pw}px ${-rr*ph}px`,animationDelay:(k++*0.06)+'s'});
      p.style.setProperty('--rot', (Math.random()*16-8).toFixed(1)+'deg'); p.style.setProperty('--s', sc0);
      p.tx=bx+cc*pw; p.ty=by+rr*ph;
      const sp=spots.pop(), sx=sp%tc, sy=Math.floor(sp/tc);
      // vị trí trong khay tính theo cỡ đã thu nhỏ (tâm ô), rồi kẹp trong màn hình
      const cx=tray.x+sx*cellW+cellW/2, cy=tray.y+sy*cellH+cellH/2;
      p.x=cx-pw/2; p.y=cy-ph/2;
      const minX=-(pw*(1-sc0))/2, minY=top-(ph*(1-sc0))/2;
      p.x=Math.min(Math.max(minX,p.x), W-pw-minX); p.y=Math.min(Math.max(minY,p.y), sr.height-ph+(ph*(1-sc0))/2);
      if(keep.done.has(pi)){ p.x=p.tx; p.y=p.ty; p.locked=true; p.classList.add('done'); placed++; }
      p.dataset.k=pi;
      const place=()=>{ p.style.left=p.x+'px'; p.style.top=p.y+'px'; };
      place(); p.style.zIndex=p.locked ? 5 : ++z; pzTurnSetup(p, pi, keep, TURN);
      let ox=0, oy=0, far=0;
      const near=()=>Math.hypot(p.x-p.tx, p.y-p.ty) < Math.min(pw,ph)*0.45;
      draggable(p, {
        onStart(){ if(p.locked) return; ox=p.x; oy=p.y; far=0; p.style.zIndex=++z; p.classList.add('drag'); if(!TURN) sfx.tap(); },
        onMove(dx,dy){ if(p.locked) return; far=Math.max(far, Math.hypot(dx,dy)); p.x=ox+dx; p.y=oy+dy; place(); slot.classList.toggle('near', near()); },
        onDrop(){
          if(p.locked) return;
          p.classList.remove('drag'); slot.classList.remove('near');
          if(TURN && far<10){ p.x=ox; p.y=oy; place(); pzTurnTap(p, pi, keep); if(!(p.turn%360===0 && near())) return; }   // xoay đúng chiều ngay tại chỗ thì khớp luôn
          if(near() && TURN && p.turn%360!==0){ pzWrong(p, hint); return; }
          if(near()){ pzDone(p);
            p.x=p.tx; p.y=p.ty; place(); p.locked=true; p.classList.add('done','snap'); p.style.zIndex=5; keep.done.add(pi);
            tone(520+placed*40,0.12,'triangle'); sfx.pop(); burstAt(p,8);
            if(++placed===n) finish(board, ghost, name, sc);
          } else if(p.y+ph*sc0 < by || p.x > W){ /* thả ra ngoài: không sao */ }
        }
      });
      stage.appendChild(p);
    }
    later(()=>say(TURN && solved===0 ? tr('Có mảnh bị xoay rồi! Bé chạm vào mảnh để xoay cho đúng chiều, rồi kéo vào khung nhé.','Some pieces are turned! Tap a piece to turn it, then drag it into the frame.') : solved===0 ? tr('Bé ghép hình nhé!','Let\'s do the puzzle!') : tr('Ghép tiếp nào!','Next puzzle!')), 300);
  }
  function finish(board, ghost, name, sc){
    solved++; ghost.style.opacity=1; board.classList.add('win'); sfx.win(); addStar(); burstAt(board, 30);
    stage.querySelectorAll('.piece').forEach((p,i)=>{ p.style.animationDelay=(i*0.04)+'s'; p.classList.add('wave'); });
    const tag=el('div','pzname', LANG==='en' ? name : biName(sc.vi, sc.en)); board.appendChild(tag);
    track(true, null);
    chestDue=true;
    /* từ ẩn trong tranh: chạm từng hình để nghe tên; nghe đủ hoặc bấm Tiếp thì ra rương (không bắt buộc, không tính giờ) */
    const drawn=!Media.photo(sc.e);   // ảnh thật thì chỉ có vật chính; tranh vẽ có thêm 2 vật phụ ở góc trên trái và dưới phải
    const spots=[{e:sc.e, ic:sc.ic, vi:sc.vi, en:sc.en, x:50, y:55, d:54}].concat(!drawn ? [] :
      [[sc.deco[0],16,16],[sc.deco[1],84,87]].filter(([e])=>PUZ_WORDS[e]).map(([e,x,y])=>({e, vi:PUZ_WORDS[e][0], en:PUZ_WORDS[e][1], x, y, d:24})));
    const heard=new Set(); let shown=false;
    const chest=()=>{ if(shown) return; shown=true; Hand.clear();
      const info=heard.size ? tr(`Bé đã nghe ${heard.size} từ trong tranh!`, `You heard ${heard.size} word${heard.size>1?'s':''} in the picture!`) : '';
      Reward.showChest(stage, {again(){ chestDue=false; idx++; build(); }, home: goHome, info}); };
    const hots=spots.map((sp,i)=>{
      const h=el('button','pzhot'); h.setAttribute('aria-label', LANG==='en'?sp.en:sp.vi);
      Object.assign(h.style,{left:sp.x+'%', top:sp.y+'%', width:sp.d+'%', height:sp.d+'%'});
      h.onclick=()=>{ if(shown) return; Hand.clear(); sfx.pop(); animateOnce(h,'bump'); burstAt(h,6);
        tag.innerHTML=`<span class="emo">${sp.ic||sp.e}</span> ${biName(sp.vi, sp.en)}`;
        say(biSay(sp.vi, sp.en));
        if(!heard.has(i)){ heard.add(i); h.classList.add('heard'); track(true, 'puz:'+sp.e, sp.vi, sp.ic||sp.e); if(heard.size===spots.length) later(chest, 2200); } };
      board.appendChild(h); return h; });
    const nx=el('button','pznext', tr('Tiếp ➜','Next ➜')); nx.onclick=()=>{ sfx.tap(); stopSpeech(); chest(); }; board.appendChild(nx);
    stage.__puz={spots, heard:()=>heard.size};
    say(LANG==='en' ? [`${praise()} It's ${name}!`, 'Tap each picture to hear its name!'] : [`${praise()} Bé ghép được ${name} rồi!`, tr('Tiếng Anh là','In English:'), {lang:'en', text:sc.en}, 'Bé chạm vào từng hình để nghe tên nhé!']);
    later(()=>{ if(!shown && !heard.size) Hand.tap(hots[hots.length>1?1:0]); }, 1400);
  }
  let t=null;
  let chestDue=false;
  const onResize=()=>{ if(chestDue) return; clearTimeout(t); t=setTimeout(build, 250); };
  window.addEventListener('resize', onResize);
  requestAnimationFrame(build);
  return ()=>{ window.removeEventListener('resize', onResize); clearTimeout(t); };
}

Object.assign(GAMES, {
  count:   {ic:'🔢', vi:'Đếm số',    en:'Counting', bg:'#ff8a65', start:startCount, maxLevel:1, packVoice:true},
  letters: {ic:'🔤', vi:'Chữ cái',   en:'ABC',      bg:'#64b5f6', maxLevel:2, packVoice:true, start:s=>tabbed(s,[[tr('👀 Học chữ','👀 Learn'),learnLetters],[tr('🎯 Tìm chữ','🎯 Find'),quizLetters]])},
  animals: {ic:'🦁', vi:'Nhận biết', en:'Words',    bg:'#ffb74d', maxLevel:3, start:s=>tabbed(s, CATS.map(c=>[c.ic+' '+catName(c), area=>categoryView(area,c)]))},
  puzzle:  {ic:'🧩', vi:'Ghép hình', en:'Puzzle',   bg:'#81c784', start:s=>startPuzzleAny(s), mascot:false}
});
