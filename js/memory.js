'use strict';
/* =========================================================
   7. LẬT THẺ TÌM CẶP (trí nhớ)
   ========================================================= */
function startMemory(stage){
  let lastCat=null;
  const LV=[[2,2,2],[3,3,2],[4,4,2],[6,4,3],[8,4,4]];   // [số cặp, cột, hàng] (màn hình dọc thì đảo)
  // bé / bố mẹ chọn số cặp; giữ nguyên qua các bàn và lần mở sau (mỗi bé nhớ riêng). Mặc định: mầm non 3 cặp, lớp 1+ 4 cặp
  const chosen=()=>{ const n=store.get('memPairs', null); return LV.find(l=>l[0]===n) || LV.find(l=>l[0]===(settings.level==='mn'?3:4)); };
  let onResize=null;
  function build(){
    stage.innerHTML='';
    const [pairs,c0]=chosen();
    const bar=el('div','msize'); stage.appendChild(bar);
    LV.forEach(([n,c,r])=>{
      const b=el('button','msz'+(n===pairs?' on':''), `<span class="mini" style="grid-template-columns:repeat(${c},1fr)">${'<i></i>'.repeat(c*r)}</span><b>${n}</b>`);
      b.dataset.n=n; b.setAttribute('aria-label', tr(`${n} cặp`,`${n} pairs`));
      b.onclick=()=>{ if(n===pairs) return; sfx.tap(); store.set('memPairs', n); session++; stopSpeech(); build(); };
      bar.appendChild(b);
    });
    const cat=pick(CATS.filter(c=>c!==lastCat)); lastCat=cat; const items=shuffle(cat.items.slice()).slice(0,pairs);
    const deck=shuffle([...items, ...items]);
    const grid=el('div','mgrid'); stage.appendChild(grid);
    const cards=deck.map((a,i)=>{
      const b=el('button','mcard flip',`<div class="inner"><div class="face front">⭐</div><div class="face back"><span class="${animOf(a[0],cat.anim)}" style="display:inline-block">${pic(a[0])}</span></div></div>`);
      b.style.animationDelay=(i*0.05)+'s'; b.item=a; grid.appendChild(b); return b;
    });
    function layout(){
      const r=stage.getBoundingClientRect(), bh=bar.getBoundingClientRect().height+10, H=r.height-bh, n=pairs*2, gap=12;
      // thử mọi lưới vừa khít số thẻ (vd. 4×4, 8×2), chọn lưới cho thẻ to nhất trên màn này
      let cols=c0, s=0;
      for(let c=2;c<=n;c++){ if(n%c) continue; const rw=n/c, sz=Math.min((r.width-20-gap*(c-1))/c, (H-20-gap*(rw-1))/rw);
        if(sz>s+0.5 || (Math.abs(sz-s)<=0.5 && Math.abs(c-rw)<Math.abs(cols-n/cols))){ s=sz; cols=c; } }
      // bố cục 2026-12-14: thẻ lấp vùng dưới hàng chọn số cặp – cạnh ngắn là s, cạnh dài giãn tối đa 1,6 lần (một hàng thẻ thì 1,9) (không chặn 190 px nữa)
      const rws=n/cols, cw=(r.width-20-gap*(cols-1))/cols, ch=(H-28-gap*(rws-1))/rws;
      s=Math.floor(Math.min(s, 320)); const w=Math.floor(Math.min(cw, s*1.6)), h=Math.floor(Math.min(ch, s*(rws===1 ? 1.9 : 1.6)));
      grid.style.gridTemplateColumns=`repeat(${cols}, ${w}px)`;
      cards.forEach(c=>{ c.style.width=w+'px'; c.style.height=h+'px'; c.style.fontSize=s+'px'; });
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
            addStar(); sfx.win();
            say([praise(), tr('Bé tìm được hết rồi!','You found them all!')]);
            later(()=>Reward.showChest(stage, {again: build, home: goHome}), 1500);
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
