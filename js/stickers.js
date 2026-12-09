'use strict';
/* =========================================================
   SỔ STICKER PHẦN THƯỞNG
   Sticker càng về sau càng cần nhiều sao (stickerCost) để sổ không đầy quá nhanh:
   10 sticker đầu mỗi cái 4 ⭐, 10 cái tiếp 6 ⭐, rồi 8, 10… (100 sticker ≈ 1300 ⭐).
   Bấm vào ô ⭐ ở góc trên để mở sổ: xem bộ sưu tập, kéo sticker dán lên trang.
   ========================================================= */
const STICKER_COST = 4;                       // giá sticker đầu tiên
const stickerCost = i => STICKER_COST + Math.floor(i/10)*2;   // giá sticker thứ i (đếm từ 0)
const REWARD_STK = [
  '🐱','🐶','🐰','🐻','🐼','🦄','🦋','🐞','🐠','🐬','🦁','🐯','🐸','🐵','🐧','🦉','🐢','🦕','🐙','🦀',
  '🌸','🌻','🌈','⭐','🌙','☀️','⛅','❄️','🍀','🍄','🌷','🌺',
  '🍓','🍉','🍌','🍒','🍭','🍦','🧁','🍩','🍪','🎂',
  '🚗','🚀','✈️','🚂','⛵','🚁','🎈','🎁','🧸','🎠','⚽','🎨','🎵','👑','💎','🏰','🎀','💖',
  '🦒','🦓','🐘','🦛','🐨','🦘','🦩','🦜','🐳','🦈','🐝','🐌','🦔','🐿️','🦚','🐲',
  '🌵','🌴','🍁','🌼','🌊','🔥','🌟','☄️',
  '🍇','🍍','🥝','🍑','🥕','🌽','🍕','🧃',
  '🚲','🛴','🚒','🚜','🛸','🪁','🎺','🥁','🪄','🔮','🏆','🎪'
];
const STICKER_BG = ['linear-gradient(#bfe6ff,#e8f7ff 60%,#a5dc86 60%)','linear-gradient(#1f2a5a,#4a4fa0)','linear-gradient(#ffe0ef,#fff5fa)','linear-gradient(#8fd3ff,#4fb3e8 55%,#f3d9a0 55%)'];
/* số sao cần để có đủ n sticker */
const starsForStickers = n => { let t=0; for(let i=0;i<n;i++) t+=stickerCost(i); return t; };
function stickerCount(){
  let n=0; while(n<REWARD_STK.length && starsForStickers(n+1)<=stars) n++;
  // bé đã nhận sticker theo cách tính cũ thì vẫn giữ, không bị mất
  return Math.max(n, Math.min(REWARD_STK.length, +store.get('stickerSeen',0)||0));
}

/* gọi sau mỗi lần cộng sao: có sticker mới thì báo */
function checkSticker(){
  const have=stickerCount(), seen=+store.get('stickerSeen',0)||0;
  if(have<=seen) return;
  store.set('stickerSeen', have);
  const s=REWARD_STK[have-1];
  setTimeout(()=>{
    const p=el('div','pop'), c=el('div','card send newstk',`<div class="stk-new">${s}</div><div class="word">${tr('Sticker mới!','New sticker!')}</div>`);
    const ok=el('button','btn',tr('📒 Xem sổ','📒 Open book')), later=el('button','btn',tr('👍 Chơi tiếp','👍 Keep playing'));
    ok.onclick=()=>{ p.remove(); openStickerBook(); }; later.onclick=()=>p.remove();
    c.append(ok,later); p.appendChild(c); document.body.appendChild(p);
    sfx.sparkle && sfx.sparkle(); say(tr('Bé được một sticker mới!','You got a new sticker!'));
  }, 1200);
}

function openStickerBook(){
  const p=el('div','pop stkpop'), c=el('div','card stkbook');
  const tabs=el('div','ggroups'), body=el('div','stkbody'), close=el('button','pbtn stkclose','✕');
  close.onclick=()=>{ p.remove(); sfx.whoosh(); };
  const have=stickerCount();
  const next=Math.max(1, starsForStickers(have+1) - stars);
  c.append(close, el('div','word',`📒 ${tr('Sổ sticker','Sticker book')} <small>${have}/${REWARD_STK.length}</small>`), tabs, body);
  p.appendChild(c); document.body.appendChild(p);

  function grid(){
    body.innerHTML='';
    if(have<REWARD_STK.length) body.appendChild(el('div','stkhint',tr(`Thêm ${next} ⭐ nữa là có sticker mới!`, `${next} more ⭐ for a new sticker!`)));
    const g=el('div','stkgrid');
    REWARD_STK.forEach((s,i)=>{ const b=el('button','stk'+(i<have?'':' locked'), i<have?s:'❔');
      if(i<have) b.onclick=()=>{ sfx.tap(); animateOnce(b,'pulse1'); };
      g.appendChild(b); });
    body.appendChild(g);
  }
  function page(){
    body.innerHTML='';
    const st=store.get('stickerPage',{bg:0,items:[]});
    const sc=el('div','stkscene'), tray=el('div','stktray'), tools=el('div','stktools');
    sc.style.background=STICKER_BG[st.bg]||STICKER_BG[0];
    const save=()=>store.set('stickerPage',st);
    function place(it){
      const s=el('span','stkp',it.e); s.style.left=it.x+'%'; s.style.top=it.y+'%';
      let drag=null;
      s.addEventListener('pointerdown',e=>{ e.preventDefault(); drag=true; try{ s.setPointerCapture(e.pointerId); }catch(_){}; s.classList.add('drag'); });
      s.addEventListener('pointermove',e=>{ if(!drag) return; const r=sc.getBoundingClientRect();
        it.x=Math.max(0,Math.min(100,(e.clientX-r.left)/r.width*100)); it.y=Math.max(0,Math.min(100,(e.clientY-r.top)/r.height*100));
        s.style.left=it.x+'%'; s.style.top=it.y+'%'; });
      const up=()=>{ if(!drag) return; drag=null; s.classList.remove('drag'); save(); };
      s.addEventListener('pointerup',up); s.addEventListener('pointercancel',up);
      sc.appendChild(s);
    }
    st.items.forEach(place);
    REWARD_STK.slice(0,have).forEach(e=>{ const b=el('button','stk',e);
      b.onclick=()=>{ if(st.items.length>=60) return; const it={e,x:20+Math.random()*60,y:20+Math.random()*60}; st.items.push(it); place(it); save(); sfx.pop ? sfx.pop() : sfx.tap(); };
      tray.appendChild(b); });
    if(!have) tray.appendChild(el('div','stkhint',tr('Bé chơi để nhận sticker nhé!','Play games to earn stickers!')));
    const bBg=el('button','pbtn','🖼️'), bUndo=el('button','pbtn','↩️'), bClr=el('button','pbtn','🗑️');
    bBg.onclick=()=>{ st.bg=(st.bg+1)%STICKER_BG.length; sc.style.background=STICKER_BG[st.bg]; save(); sfx.tap(); };
    bUndo.onclick=()=>{ if(!st.items.length) return; st.items.pop(); sc.lastElementChild && sc.lastElementChild.remove(); save(); sfx.whoosh(); };
    bClr.onclick=()=>{ if(!st.items.length || !confirm(tr('Gỡ hết sticker trên trang?','Remove all stickers?'))) return; st.items=[]; sc.innerHTML=''; save(); };
    tools.append(bBg,bUndo,bClr);
    body.append(sc, tools, tray);
  }
  [['📒',tr('Bộ sưu tập','Collection'),grid],['🖼️',tr('Trang dán','Sticker page'),page]].forEach(([ic,n,fn],i)=>{
    const b=el('button','gbtn'+(i?'':' on'),ic+' '+n);
    b.onclick=()=>{ tabs.querySelectorAll('.gbtn').forEach(x=>x.classList.toggle('on',x===b)); sfx.tap(); fn(); };
    tabs.appendChild(b); });
  grid(); sfx.whoosh(); say(tr('Sổ sticker của bé','Your sticker book'));
}
document.addEventListener('click', e=>{ if(e.target.closest('.starbox')){ openStickerBook(); } });
