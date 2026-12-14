'use strict';
/* =========================================================
   🏎️ ĐUA XE ĐẾM SỐ (cửa Đóng vai, bản 114) – tung xúc xắc, đếm chấm, cho xe chạy đúng số ô trên đường đua uốn khúc có số.
   Học từ trạm "cờ đua + gấu" của app bản đồ đảo (chỉ lấy cách chơi). Tập: đếm chấm (nhìn nhanh số lượng), đếm tiếp trên
   trục số, cộng nhẩm.
   - Bản 142 (báo cáo "Mini game thịnh hành", Siegler & Ramani 2009): đường THẲNG, ô cách đều, đánh số rõ, mỗi bước đọc to
     số của ô xe vừa tới. Không còn đường uốn khúc (đi ngược chiều ở hàng lẻ): mỗi hàng 10 ô đi từ trái sang phải như thước,
     hết hàng xuống đầu hàng dưới (1–10, 11–20, 21–30 thẳng cột theo hàng chục). Máy dọc: hàng 5 ô, vẫn trái → phải.
   - Mầm non: đường 10 ô thẳng một hàng, xúc xắc 1–3 chấm; bé chạm xe, mỗi lần đi 1 ô, gấu đọc số ô "bốn, năm, sáu".
   - Lớp 1–2: đường 20 ô, xúc xắc 1–6; trước khi chạy hỏi "Xe sẽ tới ô số mấy?" (đếm tiếp: đang ở 7, đi 4 → 11).
   - Lớp 3+: đường 30 ô, 2 xúc xắc; hỏi ô tới (cộng 2 số rồi đếm tiếp).
   - Chạm thừa / chọn sai: không phạt, gấu nhắc; sai 2 lần bàn tay chỉ.  Mỗi đường đua 3 chặng (về đích 3 lần) là xong.
   - Chơi tự do theo Mini.run: không lượt / sao / rương; lưu chỗ làm dở.
   ========================================================= */
const RC_TRACKS = [
  {id:'city', ic:'🏙️', vi:'Đường phố', en:'City street', bg:'rc-city', car:'🚗', deco:['🏢','🌳','🚦','🏪']},
  {id:'farm', ic:'🚜', vi:'Đồng quê', en:'Countryside', bg:'rc-farm', car:'🚜', deco:['🌾','🐄','🌻','🏡']},
  {id:'beach', ic:'🏖️', vi:'Bờ biển', en:'Seaside', bg:'rc-beach', car:'🚙', deco:['🌴','🐚','⛱️','🦀']},
  {id:'snow', ic:'⛄', vi:'Núi tuyết', en:'Snowy hills', bg:'rc-snow', car:'🚌', deco:['⛄','🌲','❄️','🏔️']},
  {id:'desert', ic:'🌵', vi:'Sa mạc', en:'Desert', bg:'rc-desert', car:'🏎️', deco:['🌵','🐪','🏜️','☀️']},
  {id:'space', ic:'🚀', vi:'Vũ trụ', en:'Space', bg:'rc-space', car:'🚀', deco:['🌍','⭐','🌙','☄️']}
];
const RC_PIPS = {1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
const rcNum = n => n<=10 ? (num(n) || String(n)) : String(n);
function rcDie(v){ const d=el('div','rc-die'); for(let i=0;i<9;i++) d.appendChild(el('i', RC_PIPS[v] && RC_PIPS[v].includes(i) ? 'on' : '')); d.dataset.v=v; return d; }
function startRace(stage){
  return Mini.run(stage, 'race', RC_TRACKS, ctx=>{
    const tk=ctx.sc, lv=Mini.lv(), L = lv===0 ? 10 : lv<=2 ? 20 : 30; let COLS=10, ROWS=L/COLS, layout=null; const
          DMAX = lv===0 ? 3 : 6, ND = lv>=3 ? 2 : 1, ASK = lv>=1, LAPS=3;
    const root=el('div','mg rc'), wrap=el('div','mg-wrap'), board=el('div','mg-board rc-board '+tk.bg);
    root.append(Mini.head(ctx, `${tk.ic} ${tr(tk.vi, tk.en)}`), wrap); wrap.appendChild(board); stage.appendChild(root);
    // máy dọc: đường đua trên, xúc xắc dưới; máy ngang: đường đua trái, xúc xắc phải
    const fitR=()=>{ const r=wrap.getBoundingClientRect(); if(!r.width || !r.height) return; const tall=r.height>r.width*1.05, ratio=tall?3/4:4/3;
      const w=Math.max(120, Math.min(r.width, r.height*ratio)); board.classList.toggle('tall', tall); const nc=(tall || w<600) ? 5 : 10; board.classList.toggle('narrow', nc===5 && !tall); if(nc!==COLS){ COLS=nc; ROWS=L/COLS; if(layout) layout(); }
      board.style.width=w+'px'; board.style.height=(w/ratio)+'px'; board.style.setProperty('--u', (w/(tall?75:100))+'px'); };
    fitR(); requestAnimationFrame(fitR); let ro=null; if(typeof ResizeObserver!=='undefined'){ ro=new ResizeObserver(fitR); ro.observe(wrap); }
    window.addEventListener('resize', fitR); ctx.off.push(()=>{ if(ro) ro.disconnect(); window.removeEventListener('resize', fitR); });
    const track=el('div','rc-track'), side=el('div','rc-side'), lapEl=el('div','rc-lap'), dice=el('div','rc-dice'), roll=el('button','rc-roll', `🎲 ${tr('Tung','Roll')}`), ask=el('div','rc-ask');
    side.append(lapEl, dice, roll, ask); board.append(track, side);
    const prog=ctx.prog||{};
    let lap=Math.max(0,(prog.step||1)-1), pos=prog.pos||0, rolled=prog.rolled||null, left=prog.left||0, busy=false, miss=0;
    const save=()=>ctx.save({step:lap+1, pos, rolled, left});
    // ô số i (0 = vạch xuất phát, L = đích) – đường thẳng: mọi hàng đi trái → phải, hàng dưới nối tiếp hàng trên (như thước kẻ)
    const cellXY=i=>{ const k=Math.max(0, i-1); return [k%COLS, Math.floor(k/COLS)]; };
    const cells=[];
    for(let i=1;i<=L;i++){ const d=el('div','rc-cell'+(i===L?' fin':''), i===L ? '🏁' : `<b>${i}</b>`); track.appendChild(d); cells[i]=d; }
    const car=el('div','rc-car', tk.car); track.appendChild(car);
    // cảnh hai bên đường (chỉ máy ngang, chỗ trống trên và dưới đường)
    const deco=el('div','rc-deco'); for(let i=0;i<8;i++) deco.appendChild(el('span','rc-d'+(i<4?' up':' dn'), tk.deco[i%tk.deco.length])); board.appendChild(deco);
    const placeCar=()=>{ const [c,r]=cellXY(Math.max(1,pos)); car.style.left=(c*100/COLS)+'%'; car.style.top=(r*100/ROWS)+'%'; car.classList.toggle('start', pos===0);
      cells.forEach((d,i)=>d && d.classList.toggle('past', i<=pos)); };
    layout=()=>{ track.style.setProperty('--c', COLS); track.style.setProperty('--r', ROWS); board.style.setProperty('--r', ROWS);
      cells.forEach((d,i)=>{ if(!d) return; const [c,r]=cellXY(i); d.style.gridColumn=c+1; d.style.gridRow=r+1; });
      car.style.width=(100/COLS)+'%'; car.style.height=(100/ROWS)+'%'; placeCar(); };
    const showDice=()=>{ dice.innerHTML=''; if(rolled) rolled.forEach(v=>dice.appendChild(rcDie(v))); else for(let i=0;i<ND;i++) dice.appendChild(el('div','rc-die blank','?')); };
    const total=()=>rolled ? rolled.reduce((a,b)=>a+b,0) : 0;
    const target=()=>Math.min(L, pos+left);
    const ui=()=>{ lapEl.textContent=`🏁 ${lap+1} / ${LAPS}`; roll.disabled=!!rolled; roll.classList.toggle('fe-hint', !rolled && !busy); car.classList.toggle('go', !!rolled && !ASK && left>0); };
    function doRoll(){
      if(rolled || busy) return; sfx.tap(); Hand.clear();
      rolled=Array.from({length:ND},()=>randInt(1,DMAX)); left=Math.min(total(), L-pos); miss=0;
      showDice(); [...dice.children].forEach(d=>animateOnce(d,'rc-spin')); save(); ui();
      const t=total();
      if(ND===2) say(LANG==='en' ? [`${rolled[0]} and ${rolled[1]}.`] : [`${rolled[0]} chấm và ${rolled[1]} chấm.`]);
      else say(LANG==='en' ? [`${NUM.en[t] || t}!`] : [`${rcNum(t)} chấm!`, {lang:'en', text: NUM.en[t] || String(t)}]);
      if(ASK) later(askWhere, 1100); else later(()=>say(tr(`Bé chạm xe cho xe chạy ${rcNum(left)} ô nhé!`, `Tap the car to drive ${left}!`)), 1300);
    }
    roll.onclick=doRoll;
    // mầm non: chạm xe, mỗi lần 1 ô
    car.onclick=()=>{
      if(busy) return;
      if(!rolled){ animateOnce(roll,'mg-pop'); say(tr('Bé tung xúc xắc trước nhé!','Roll the dice first!')); return; }
      if(ASK){ say(tr('Bé chọn ô xe sẽ tới nhé!','Pick where the car will stop!')); return; }
      step1(); };
    function step1(){
      pos++; left--; placeCar(); sfx.pop(); say(rcNum(pos));   // đọc số của ô vừa tới (Siegler: nói tên số khi đi)
      if(left<=0) arrive(); else save(); ui();
    }
    function askWhere(){
      ask.innerHTML=''; ask.classList.add('on'); side.classList.add('asking');
      const want=target(); ask.appendChild(el('div','rc-q', tr(`Xe đang ở ô ${pos||'xuất phát'}, đi ${total()} ô. Xe tới ô số mấy?`, `The car is at ${pos||'start'} and goes ${total()}. Where will it stop?`)));
      say(LANG==='en' ? [`The car goes ${total()}. Where will it stop?`] : [pos ? `Xe đang ở ô ${pos}, đi thêm ${total()} ô. Xe sẽ tới ô số mấy?` : `Xe đi ${total()} ô. Xe sẽ tới ô số mấy?`, {lang:'en', text:`Where will it stop?`}]);
      const row=el('div','rc-opts'); ask.appendChild(row);
      const opts=[want]; for(const v of shuffle([want+1, want-1, want+2, want-2])) if(v>pos && v<=L && opts.length<3 && !opts.includes(v)) opts.push(v);
      shuffle(opts).forEach(v=>{ const b=el('button','rc-opt', v===L ? '🏁' : String(v)); b.dataset.v=v; row.appendChild(b);
        b.onclick=()=>{ if(busy) return;
          if(v===want){ b.classList.add('right'); sfx.good && sfx.good(); Hand.clear(); drive(); return; }
          miss++; sfx.bad(); animateOnce(b,'mg-no'); cells[v] && animateOnce(cells[v],'mg-no');
          say(tr(`Bé đếm tiếp từ ô ${pos||'xuất phát'} thêm ${total()} ô nhé!`, `Count on ${total()} from ${pos||'start'}!`));
          if(miss>=2){ const ok=row.querySelector(`.rc-opt[data-v="${want}"]`); ok.classList.add('fe-hint'); Hand.tap(ok, {ms:2200}); for(let i=pos+1;i<=want;i++) later(()=>cells[i] && cells[i].classList.add('blink'), (i-pos)*180); } }; });
    }
    async function drive(){
      busy=true; const my=session; ask.classList.remove('on'); side.classList.remove('asking');
      cells.forEach(d=>d && d.classList.remove('blink'));
      for(let n=1; left>0; n++){ await mwait(420); if(my!==session) return; pos++; left--; placeCar(); sfx.pop(); say(String(pos)); }
      busy=false; arrive();
    }
    function arrive(){
      rolled=null; left=0; showDice(); ui();
      if(pos>=L){ busy=true; car.classList.add('win'); burstAt(cells[L], 18); sfx.win && sfx.win(); say(tr('Về đích rồi! Giỏi quá!','Finish line! Well done!'));
        later(()=>{ lap++; if(lap>=LAPS){ ctx.done(tr('Bé đua xong cả ba chặng rồi!','You finished all three races!')); return; }
          pos=0; busy=false; car.classList.remove('win'); placeCar(); save(); ui(); say(tr('Chặng mới! Bé tung xúc xắc nhé!','New race! Roll the dice!')); }, 2400);
        return; }
      save(); later(()=>{ if(!rolled && !busy) say(tr(`Xe ở ô ${pos} rồi! Tung tiếp nhé!`, `The car is on ${pos}! Roll again!`)); }, 500);
    }
    layout(); showDice(); ui();
    if(rolled && ASK && left>0) later(askWhere, 500);
    later(()=>{ if(ctx.prog) say(tr('Mình đua tiếp nhé!','Let\'s keep racing!'));
      else say([tr(`Bé tung xúc xắc, đếm chấm rồi cho xe chạy về đích nhé!`, `Roll the dice, count the dots and drive to the finish!`)]); }, 400);
    // kiểm thử
    stage.__auto=async()=>{ if(!rolled){ roll.click(); await mwait(80); }
      if(ASK){ if(!ask.classList.contains('on')) askWhere(); const b=ask.querySelector(`.rc-opt[data-v="${target()}"]`); b && b.click(); while(busy && pos<L){ await mwait(100); } }
      else while(left>0){ car.click(); await mwait(40); } };
    stage.__race=()=>({lap, pos, rolled, left, L, COLS, ND, ask:ASK});
    stage.__rcXY=i=>cellXY(i);
  });
}
GAMES.race = {ic:'🏎️', vi:'Đua xe đếm số', en:'Counting race', bg:'#9bb7d4', start:startRace, mascot:false};
