'use strict';
/* =========================================================
   7. LẬT THẺ TÌM CẶP (trí nhớ)
   ========================================================= */
function startMemory(stage){
  let level=0, lastCat=null;
  const LV=[[3,3,2],[4,4,2],[6,4,3],[8,4,4]];   // [số cặp, cột, hàng] (màn hình dọc thì đảo)
  let onResize=null;
  function build(){
    stage.innerHTML='';
    const [pairs,c0,r0]=LV[Math.min(level,LV.length-1)];
    const cat=pick(CATS.filter(c=>c!==lastCat)); lastCat=cat; const items=shuffle(cat.items.slice()).slice(0,pairs);
    const deck=shuffle([...items, ...items]);
    const grid=el('div','mgrid'); stage.appendChild(grid);
    const cards=deck.map((a,i)=>{
      const b=el('button','mcard flip',`<div class="inner"><div class="face front">⭐</div><div class="face back"><span class="${animOf(a[0],cat.anim)}" style="display:inline-block">${pic(a[0])}</span></div></div>`);
      b.style.animationDelay=(i*0.05)+'s'; b.item=a; grid.appendChild(b); return b;
    });
    function layout(){
      const r=stage.getBoundingClientRect(), port=r.height>r.width;
      const cols = port ? r0 : c0, rows = port ? c0 : r0, gap=12;
      const s=Math.floor(Math.min((r.width-20-gap*(cols-1))/cols, (r.height-20-gap*(rows-1))/rows, 190));
      grid.style.gridTemplateColumns=`repeat(${cols}, ${s}px)`;
      cards.forEach(c=>{ c.style.width=c.style.height=s+'px'; c.style.fontSize=s+'px'; });
    }
    layout();
    window.removeEventListener('resize', onResize); onResize=layout; window.addEventListener('resize', onResize);

    let first=null, lock=true, found=0;
    say(tr('Bé nhìn kỹ các hình nhé!','Look carefully!'));
    later(()=>{ cards.forEach((c,i)=>later(()=>{ c.classList.remove('flip'); sfx.flip(); }, i*60)); later(()=>{ lock=false; say(tr('Bé lật thẻ tìm hai hình giống nhau nhé!','Find the matching pairs!')); }, cards.length*60+200); }, 2200);
    cards.forEach(c=>c.onclick=()=>{
      if(lock || c.classList.contains('flip')) return;
      c.classList.add('flip'); sfx.flip();
      if(!first){ first=c; return; }
      const a=first, b=c; first=null;
      if(a.item===b.item){
        found++;
        later(()=>{
          a.classList.add('matched'); b.classList.add('matched'); sfx.good(); burstAt(a,8); burstAt(b,8);
          track(true, a.item[0], nm(a.item), a.item[0]);
          if(found===pairs){
            addStar(); sfx.win(); level++;
            say([praise(), tr('Bé tìm được hết rồi!','You found them all!')]);
            later(()=>nextButton(stage, tr('Chơi tiếp ➡️','Next ➡️'), build), 1500);
          } else say([rec(a.item)]);
        }, 350);
      } else {
        lock=true; track(false, null);
        later(()=>{ a.classList.remove('flip'); b.classList.remove('flip'); sfx.flip(); lock=false; }, 1000);
      }
    });
  }
  requestAnimationFrame(build);
  return ()=>window.removeEventListener('resize', onResize);
}
GAMES.memory = {ic:'🃏', vi:'Lật thẻ', en:'Memory', bg:'#f06292', start:startMemory, mascot:false};
