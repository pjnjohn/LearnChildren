'use strict';
/* =========================================================
   9. PHÂN LOẠI: kéo hình vào đúng nhóm
   ========================================================= */
function startSort(stage){
  let level=0, onResize=null;
  function build(){
    stage.innerHTML='';
    const nCat = level<3 ? 2 : 3, per = nCat===2 ? 3 : 2;
    const cats=shuffle(CATS.slice()).slice(0,nCat);
    const items=shuffle(cats.flatMap(c=>shuffle(c.items.slice()).slice(0,per).map(a=>({a,c}))));
    const bins=el('div','bins'); stage.appendChild(bins);
    const binEls=cats.map(c=>{
      const b=el('div','bin',`<div class="bic a-jelly">${c.ic}</div><div class="bnm">${catName(c)}</div><div class="bgot"></div>`);
      b.cat=c; bins.appendChild(b); return b;
    });
    let done=0;
    const nodes=items.map(({a,c},i)=>{
      const n=el('div','sitem',`<span class="${animOf(a[0],c.anim)}" style="display:inline-block">${pic(a[0])}</span>`);
      n.style.animation=`dropin .5s ${i*0.1}s backwards`;
      n.item=a; n.cat=c; stage.appendChild(n);
      later(()=>tone(600+i*80,0.08,'sine',0,0.1), i*100);
      let ox, oy;
      draggable(n, {
        onStart(){ ox=n.x; oy=n.y; n.classList.add('drag'); sfx.tap(); say([rec(a)]); },
        onMove(dx,dy,ev){ n.x=ox+dx; n.y=oy+dy; place(n); binEls.forEach(b=>b.classList.toggle('hot', inside(b,ev))); },
        onDrop(x,y,ev){
          n.classList.remove('drag'); binEls.forEach(b=>b.classList.remove('hot'));
          const bin=binEls.find(b=>inside(b,ev));
          if(!bin){ n.x=ox; n.y=oy; place(n); return; }
          if(bin.cat===c){
            const br=bin.getBoundingClientRect(), sr=stage.getBoundingClientRect();
            n.locked=true; n.classList.add('in');
            n.x=br.left-sr.left+br.width/2-n.offsetWidth/2; n.y=br.top-sr.top+br.height/2-n.offsetHeight/2; place(n);
            setTimeout(()=>{ n.remove(); bin.querySelector('.bgot').innerHTML+=pic(a[0]); }, 600);
            animateOnce(bin,'yum'); sfx.drop(); burstAt(bin,8); track(true, a[0], nm(a), a[0]);
            if(++done===items.length){
              level++; addStar(); sfx.win();
              say([praise(), tr('Bé xếp đúng hết rồi!','Everything is in the right place!')]);
              later(()=>nextButton(stage, tr('Chơi tiếp ➡️','Next ➡️'), build), 1400);
            } else say(LANG==='en' ? [rec(a), `goes in ${catName(c)}!`] : [rec(a), `thuộc nhóm ${catName(c)}!`]);
          } else {
            n.x=ox; n.y=oy; place(n); sfx.bad(); Mascot.oops(); track(false, a[0], nm(a), a[0]);
            say(LANG==='en' ? [rec(a), `is not in ${catName(bin.cat)}. Try again!`] : [rec(a), `không phải ${catName(bin.cat)}. Bé thử lại nhé!`]);
          }
        }
      });
      return n;
    });
    function inside(b, ev){ const r=b.getBoundingClientRect(); return ev.clientX>=r.left && ev.clientX<=r.right && ev.clientY>=r.top && ev.clientY<=r.bottom; }
    function place(n){ n.style.left=n.x+'px'; n.style.top=n.y+'px'; }
    function layout(){
      const r=stage.getBoundingClientRect(), W=r.width, H=r.height;
      const binH=Math.max(110, Math.min(H*0.34, 200)); bins.style.height=binH+'px';
      const zoneH=H-binH-24, n=nodes.length;
      const cols=Math.ceil(Math.sqrt(n*W/zoneH)), rows=Math.ceil(n/cols);
      const cw=W/cols, ch=zoneH/rows, size=Math.max(44,Math.min(cw,ch,170)*0.55);
      stage.style.setProperty('--isz', size+'px');
      nodes.forEach((nd,i)=>{
        if(nd.locked) return;
        const cx=i%cols, cy=Math.floor(i/cols);
        nd.x=cx*cw+(cw-size)/2+(Math.random()-0.5)*cw*0.2; nd.y=cy*ch+(ch-size)/2+(Math.random()-0.5)*ch*0.2+6;
        place(nd);
      });
    }
    layout();
    window.removeEventListener('resize', onResize); onResize=layout; window.addEventListener('resize', onResize);
    later(()=>say(tr('Bé kéo mỗi hình vào đúng nhóm nhé!','Drag each picture into the right group!')), 500);
  }
  requestAnimationFrame(build);
  return ()=>window.removeEventListener('resize', onResize);
}
GAMES.sort = {ic:'🧺', vi:'Phân loại', en:'Sorting', bg:'#7986cb', start:startSort, mascot:false, maxLevel:2};
