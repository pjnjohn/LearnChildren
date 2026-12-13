'use strict';
/* =========================================================
   📮 BÁC ĐƯA THƯ (cửa Đóng vai, bản 117) – túi có 6 lá thư, bé đọc địa chỉ trên thư rồi chạm đúng nhà để giao.
   Mỗi lớp một kiểu địa chỉ (cùng một trò, lớn dần theo chương trình):
   - Mầm non: 5 ngôi nhà khác màu, thư vẽ màu mái nhà + số chấm (1–5) → ghép màu, đếm.
   - Lớp 1–2: phố hai dãy, dãy trên số lẻ, dãy dưới số chẵn như phố thật (lớp 1 tới 20, lớp 2 tới 100) → số chẵn / lẻ, thứ tự số.
   - Lớp 3: chung cư 4 tầng × 4 phòng, thư "Phòng 302" = tầng 3, phòng 2 → giá trị theo hàng.
   - Lớp 4–7: bản đồ ô vuông cột A–F, hàng 1–5, thư "C4" → đọc ô bản đồ.
   - Lớp 8+: mặt phẳng tọa độ −3…3, thư "(2; −1)" → tọa độ điểm.
   - Nhầm: nhà đó "nói" địa chỉ của mình, không phạt; nhầm 2 lần bàn tay chỉ. Chơi tự do theo Mini.run, lưu chỗ làm dở.
   ========================================================= */
const PM_TOWNS = [
  {id:'town', ic:'🏘️', vi:'Phố nhỏ', en:'Little town', bg:'pm-town'},
  {id:'village', ic:'🌾', vi:'Làng quê', en:'Village', bg:'pm-village'},
  {id:'beach', ic:'🏖️', vi:'Phố biển', en:'Seaside', bg:'pm-beach'},
  {id:'snow', ic:'⛄', vi:'Làng tuyết', en:'Snow village', bg:'pm-snow'},
  {id:'forest', ic:'🌲', vi:'Làng trong rừng', en:'Forest village', bg:'pm-forest'}
];
const PM_LETTERS = 6;
const PM_COLORS = [['#ef5350','đỏ','red'],['#42a5f5','xanh dương','blue'],['#66bb6a','xanh lá','green'],['#ffca28','vàng','yellow'],['#ab47bc','tím','purple']];
const PM_RES = ['🐶','🐱','🐰','🐻','🐼','🦊','🐯','🐨','🐷','🐮','🐵','🐸','🐔','🐧','🦉','🐹'];
const PM_COLS = 'ABCDEF';
const pmMode = lv => lv===0 ? 'color' : lv<=2 ? 'street' : lv===3 ? 'flat' : lv<=7 ? 'grid' : 'coord';
/* tạo khu phố: danh sách nhà {id, label (địa chỉ), x, y (ô lưới), ...} */
function pmTown(lv){
  const mode=pmMode(lv), H=[];
  if(mode==='color'){ shuffle(PM_COLORS.map((c,i)=>i)).forEach((ci,k)=>H.push({id:'c'+ci, ci, n:k+1, col:k, row:0})); return {mode, cols:5, rows:1, H}; }
  if(mode==='street'){ const max = lv===1 ? 20 : 100, per=6, start = lv===1 ? 1 : 2*randInt(0, Math.floor((max-2*per)/2))+1;
    for(let k=0;k<per;k++){ H.push({id:'h'+(start+2*k), n:start+2*k, col:k, row:0}); H.push({id:'h'+(start+1+2*k), n:start+1+2*k, col:k, row:1}); }
    return {mode, cols:per, rows:2, H}; }
  if(mode==='flat'){ for(let f=4;f>=1;f--) for(let r=1;r<=4;r++) H.push({id:'f'+f+'0'+r, n:f*100+r, col:r-1, row:4-f}); return {mode, cols:4, rows:4, H}; }
  if(mode==='grid'){ for(let r=1;r<=5;r++) for(let c=0;c<6;c++) H.push({id:PM_COLS[c]+r, col:c, row:r-1}); return {mode, cols:6, rows:5, H}; }
  for(let y=3;y>=-3;y--) for(let x=-3;x<=3;x++) H.push({id:`${x};${y}`, x, y, col:x+3, row:3-y}); return {mode, cols:7, rows:7, H};
}
/* chọn 6 nhà nhận thư (lưới / tọa độ: chỉ một số ô có nhà) */
function pmPick(town){
  const {mode, H}=town;
  if(mode==='color') return shuffle(H.map(h=>h.id)).concat(shuffle(H.map(h=>h.id))).slice(0, PM_LETTERS);
  if(mode==='coord'){ const pts=shuffle(H.filter(h=>h.x!==0 && h.y!==0 || Math.random()<0.15).map(h=>h.id)); return pts.slice(0, PM_LETTERS); }
  return shuffle(H.map(h=>h.id)).slice(0, PM_LETTERS);
}
const pmNumEn = n => n<=10 ? NUM.en[n] : String(n);
function startPost(stage){
  return Mini.run(stage, 'post', PM_TOWNS, ctx=>{
    const tw=ctx.sc, lv=Mini.lv();
    const root=el('div','mg pm'), wrap=el('div','mg-wrap'), board=el('div','mg-board pm-board '+tw.bg);
    root.append(Mini.head(ctx, `${tw.ic} ${tr(tw.vi, tw.en)}`), wrap); wrap.appendChild(board); stage.appendChild(root);
    const fitR=()=>{ const r=wrap.getBoundingClientRect(); if(!r.width || !r.height) return; const tall=r.height>r.width*1.05, ratio=tall?3/4:4/3;
      const w=Math.max(120, Math.min(r.width, r.height*ratio)); board.classList.toggle('tall', tall);
      board.style.width=w+'px'; board.style.height=(w/ratio)+'px'; board.style.setProperty('--u', (w/(tall?75:100))+'px'); };
    fitR(); requestAnimationFrame(fitR); let ro=null; if(typeof ResizeObserver!=='undefined'){ ro=new ResizeObserver(fitR); ro.observe(wrap); }
    window.addEventListener('resize', fitR); ctx.off.push(()=>{ if(ro) ro.disconnect(); window.removeEventListener('resize', fitR); });
    const prog=ctx.prog||{};
    const town=prog.town||pmTown(lv), mode=town.mode;
    let todo=prog.todo||pmPick(town), k=Math.max(0,(prog.step||1)-1), miss=0, busy=false;
    // cư dân: ai ở nhà nào (cố định theo khu phố)
    if(!town.res) town.res=Object.fromEntries(town.H.map((h,i)=>[h.id, PM_RES[i % PM_RES.length]]));
    const save=()=>ctx.save({step:k+1, town, todo});
    const map=el('div','pm-map pm-'+mode), side=el('div','pm-side'), bag=el('div','pm-bag'), letter=el('div','pm-letter'), say1=el('div','pm-say');
    side.append(bag, letter, say1); board.append(map, side);
    map.style.setProperty('--c', town.cols); map.style.setProperty('--r', town.rows);
    const addr=h=>mode==='color' ? tr(`nhà màu ${PM_COLORS[h.ci][1]}`, `the ${PM_COLORS[h.ci][2]} house`) : mode==='street' ? tr(`nhà số ${h.n}`, `house number ${h.n}`)
      : mode==='flat' ? tr(`phòng ${h.n}`, `room ${h.n}`) : mode==='grid' ? tr(`ô ${h.id}`, `square ${h.id}`) : `(${h.x}; ${h.y})`;
    const nodes={};
    // trục / nhãn cho lưới và tọa độ
    if(mode==='grid'){ for(let c=0;c<town.cols;c++){ const t=el('div','pm-ax pm-axc', PM_COLS[c]); t.style.left=((c+0.5)/town.cols*100)+'%'; map.appendChild(t); }
      for(let r=0;r<town.rows;r++){ const t=el('div','pm-ax pm-axr', String(r+1)); t.style.top=((r+0.5)/town.rows*100)+'%'; map.appendChild(t); } }
    if(mode==='coord'){ map.appendChild(el('div','pm-axis pm-axisx')); map.appendChild(el('div','pm-axis pm-axisy'));
      for(let v=-3;v<=3;v++){ if(!v) continue; const a=el('div','pm-tick pm-tx', String(v)); a.style.left=((v+3.5)/7*100)+'%'; map.appendChild(a);
        const b=el('div','pm-tick pm-ty', String(v)); b.style.top=((3-v+0.5)/7*100)+'%'; map.appendChild(b); }
      const o=el('div','pm-tick pm-o','O'); map.appendChild(o); }
    if(mode==='flat'){ for(let f=1;f<=4;f++){ const t=el('div','pm-ax pm-floor', tr(`Tầng ${f}`, `Floor ${f}`)); t.style.top=((4-f+0.5)/4*100)+'%'; map.appendChild(t); } }
    town.H.forEach(h=>{
      const showHouse = mode!=='coord' && mode!=='grid' || todo.includes(h.id) || (h.col*7+h.row*3)%4===0;
      if(!showHouse) return;
      const b=el('button','pm-house'); b.dataset.id=h.id;
      b.style.left=(h.col/town.cols*100)+'%'; b.style.top=(h.row/town.rows*100)+'%'; b.style.width=(100/town.cols)+'%'; b.style.height=(100/town.rows)+'%';
      if(mode==='color'){ b.style.setProperty('--roof', PM_COLORS[h.ci][0]); b.innerHTML=`<i class="pm-roof"></i><span class="pm-who">${town.res[h.id]}</span><b class="pm-num">${'•'.repeat(h.n)}</b>`; }
      else if(mode==='street') b.innerHTML=`<i class="pm-roof"></i><span class="pm-who">${town.res[h.id]}</span><b class="pm-num">${h.n}</b>`;
      else if(mode==='flat') b.innerHTML=`<span class="pm-who">${town.res[h.id]}</span><b class="pm-num">${h.n}</b>`;
      else b.innerHTML=`<span class="pm-who">${mode==='coord'?'🏠':town.res[h.id]}</span>`;
      b.setAttribute('aria-label', addr(h)); b.onclick=()=>tap(h, b); map.appendChild(b); nodes[h.id]=b; });
    if(mode==='street'){ map.appendChild(el('div','pm-road')); }
    const H=id=>town.H.find(h=>h.id===id);
    function showLetter(){
      Hand.clear(); miss=0; busy=false;
      bag.innerHTML=`✉️ ${k+1} / ${PM_LETTERS}`;
      if(k>=PM_LETTERS) return;
      const h=H(todo[k]);
      letter.innerHTML = mode==='color' ? `<div class="pm-env"><i class="pm-roof" style="--roof:${PM_COLORS[h.ci][0]}"></i><b>${'•'.repeat(h.n)}</b></div>`
        : `<div class="pm-env"><small>${tr('Gửi','To')}:</small><b>${mode==='street' ? tr('Số nhà ','No. ')+h.n : mode==='flat' ? tr('Phòng ','Room ')+h.n : mode==='grid' ? tr('Ô ','Square ')+h.id : `(${h.x}; ${h.y})`}</b></div>`;
      animateOnce(letter,'mg-pop');
      say1.textContent='';
      const ask = mode==='color' ? (LANG==='en' ? [`This letter goes to the ${PM_COLORS[h.ci][2]} house with ${pmNumEn(h.n)} ${h.n>1?'dots':'dot'}.`] : [`Thư này gửi nhà mái màu ${PM_COLORS[h.ci][1]}, có ${num(h.n)} chấm.`, {lang:'en', text:PM_COLORS[h.ci][2]}])
        : mode==='street' ? (LANG==='en' ? [`House number ${h.n}.`] : [`Thư gửi nhà số ${h.n}.`, {lang:'en', text:`number ${h.n}`}, h.n%2 ? 'Số lẻ ở dãy trên nhé.' : 'Số chẵn ở dãy dưới nhé.'].slice(0, lv===1 ? 3 : 2))
        : mode==='flat' ? (LANG==='en' ? [`Room ${h.n}: floor ${Math.floor(h.n/100)}, door ${h.n%100}.`] : [`Thư gửi phòng ${h.n}.`].concat(lv===3 && k<2 ? [`Tầng ${Math.floor(h.n/100)}, phòng số ${h.n%100}.`] : []))
        : mode==='grid' ? (LANG==='en' ? [`Square ${h.id}: column ${h.id[0]}, row ${h.id.slice(1)}.`] : [`Thư gửi ô ${h.id[0]} ${h.id.slice(1)}.`, `Cột ${h.id[0]}, hàng ${h.id.slice(1)}.`])
        : (LANG==='en' ? [`Point ${h.x}, ${h.y}.`] : [`Thư gửi điểm có hoành độ ${h.x}, tung độ ${h.y}.`]);
      say(ask);
    }
    function tap(h, b){
      if(busy) return; if(k>=PM_LETTERS) return; Hand.clear();
      const want=todo[k];
      if(h.id!==want){ miss++; sfx.bad(); animateOnce(b,'mg-no'); const who=town.res[h.id];
        say1.textContent=`${mode==='coord'?'🏠':who} ${addr(h)}`;
        say(LANG==='en' ? [`This is ${addr(h)}.`] : [`Đây là ${addr(h)}.`, 'Bé xem lại thư nhé!']);
        if(miss>=2){ nodes[want].classList.add('fe-hint'); Hand.tap(nodes[want], {ms:2200}); } return; }
      busy=true; b.classList.add('got'); b.classList.remove('fe-hint'); sfx.pop(); const fly=el('div','pm-fly','✉️'); b.appendChild(fly);
      say1.textContent=tr('Cảm ơn bác đưa thư!','Thank you, mail carrier!');
      say(LANG==='en' ? ['Thank you!'] : ['Đúng rồi! Cảm ơn bác đưa thư!']);
      k++; save();
      later(()=>{ fly.remove(); if(k>=PM_LETTERS){ ctx.done(tr('Bé giao hết thư rồi! Bác đưa thư giỏi quá!','All letters delivered! Great job!')); return; } showLetter(); }, 1500);
    }
    town.H.forEach(h=>{ const i=todo.indexOf(h.id); if(i>=0 && i<k && nodes[h.id]) nodes[h.id].classList.add('got'); });
    showLetter();
    // kiểm thử
    stage.__auto=async()=>{ if(busy || k>=PM_LETTERS) return; nodes[todo[k]].click(); };
    stage.__post=()=>({mode, k, want:todo[k], todo:todo.slice(), n:Object.keys(nodes).length});
  });
}
GAMES.post = {ic:'📮', vi:'Bác đưa thư', en:'Mail carrier', bg:'#e0a96d', start:startPost, mascot:false};
