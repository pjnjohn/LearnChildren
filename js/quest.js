'use strict';
/* =========================================================
   NHIỆM VỤ HÔM NAY + CHUỖI NGÀY + RƯƠNG VÀNG
   - Mỗi ngày 3 việc (mỗi khu 1 trò), chốt một lần trong ngày cho từng bé.
   - Một việc "xong" khi: mở rương cuối lượt / tô xong tranh / đọc hết truyện,
     còn trò không có lượt (ROUNDLESS) thì chơi đủ playMs.
   - Xong cả 3 việc: chuỗi ngày 🔥 tăng; mỗi tuần (từ thứ Hai) được lỡ 1 ngày ❄️.
   - Xong cả 3 việc còn được mở rương vàng 1 lần/ngày (sticker thêm, vượt giới hạn 3/ngày).
   ========================================================= */
const Quest = {
  ROUNDLESS: ['color','music','bedtime'],   // trò không có lượt/rương: chơi đủ thời gian là xong
  playMs: 60000,
  _d(s){ const [y,m,d]=s.split('-').map(Number); return new Date(y, m-1, d); },
  _key(dt){ return todayKey(dt); },
  _add(s, n){ const d=this._d(s); d.setDate(d.getDate()+n); return this._key(d); },
  _gap(a, b){ return Math.round((this._d(b)-this._d(a))/864e5); },          // số ngày từ a tới b
  _week(s){ const d=this._d(s); d.setDate(d.getDate()-((d.getDay()+6)%7)); return this._key(d); },   // thứ Hai của tuần
  today(){
    const day=todayKey(); let q=store.get('quest', null);
    if(!q || q.day!==day || !Array.isArray(q.ids) || !Array.isArray(q.done)){
      const ids = typeof questPicks==='function' ? questPicks() : [];
      const old=store.get('today',{});                            // dữ liệu kiểu cũ trong cùng ngày
      const done = (old && old.day===dayKey() && Array.isArray(old.done)) ? old.done.slice() : [];
      q={day, ids, done, gold:false}; store.set('quest', q);
    }
    return q;
  },
  isDone(id){ return this.today().done.includes(id); },
  complete(){ const q=this.today(); return q.ids.length>0 && q.ids.every(id=>q.done.includes(id)); },
  goldReady(){ return this.complete() && !this.today().gold; },
  mark(id){
    if(!id) return;
    const q=this.today(); if(q.done.includes(id)) return;
    q.done.push(id); store.set('quest', q);
    if(this.complete()) this._streakUp(q.day);
  },
  _streakUp(day){
    const s=Object.assign({n:0, last:null, freezeWeek:null}, store.get('streak', {}));
    if(s.last===day) return;
    const gap = s.last ? this._gap(s.last, day) : 99;
    if(gap===1) s.n++;
    else if(gap===2 && s.freezeWeek!==this._week(this._add(day,-1))){ s.n++; s.freezeWeek=this._week(this._add(day,-1)); }
    else s.n=1;
    s.last=day; store.set('streak', s);
  },
  /* chuỗi đang hiện: còn sống nếu hôm nay/hôm qua đã xong, hoặc lỡ đúng 1 ngày mà tuần đó chưa dùng ngày nghỉ */
  streak(){
    const s=Object.assign({n:0, last:null, freezeWeek:null}, store.get('streak', {})), day=todayKey();
    let n=0;
    if(s.last){ const g=this._gap(s.last, day);
      if(g<=1 || (g===2 && s.freezeWeek!==this._week(this._add(day,-1)))) n=s.n; }
    return {n, frozen: s.freezeWeek===this._week(day)};
  }
};

/* rương vàng: 1 sticker thêm khi xong cả 3 việc, mỗi ngày 1 lần */
Reward.grantGold = function(){
  if(!Quest.goldReady()) return null;
  const q=Quest.today(); q.gold=true; store.set('quest', q);
  if(stickerCount()>=REWARD_STK.length) return {sticker:null, completedSet:null, full:true};
  return Stk.next();
};
Reward.showGold = function(){
  const old=document.querySelector('.goldwrap'); if(old) old.remove();
  const wrap=el('div','chestwrap goldwrap'), box=el('div','chestbox');
  const chest=el('button','chest gold','🏆'), msg=el('div','chestmsg', tr('Rương vàng! Bé chạm vào nhé!','Golden chest! Tap it!')), btns=el('div','chestbtns');
  box.append(chest, msg, btns); wrap.appendChild(box); document.body.appendChild(wrap);
  say(tr('Bé làm xong nhiệm vụ hôm nay rồi! Mở rương vàng nào!','You finished today\'s quests! Open the golden chest!'));
  let opened=false;
  chest.onclick=()=>{
    if(opened) return; opened=true; stopSpeech();
    const g=Reward.grantGold(); chest.disabled=true; chest.classList.add('open');
    burstAt(chest, 30); confetti(); Mascot.cheer(); sfx.sparkle && sfx.sparkle();
    let talk;
    if(g && g.sticker){ chest.innerHTML=`<span class="stk-new">${g.sticker}</span>`; talk=tr('Bé được sticker vàng!','You got a golden sticker!');
      if(g.completedSet){ const cs=g.completedSet; box.insertBefore(setBadge(cs), btns); talk=tr(`Bé sưu tập đủ bộ ${cs.vi} rồi!`, `You completed the ${cs.en} set!`); }
      const book=el('button','btn',tr('📒 Xem sổ','📒 Open book')); book.onclick=()=>{ sfx.tap(); wrap.remove(); openStickerBook(); }; btns.appendChild(book); }
    else { chest.textContent='🎉'; talk=tr('Bé giỏi quá!','Well done!'); }
    msg.textContent=talk; say(talk);
    const h=el('button','btn',tr('👍 Xong','👍 Done')); h.onclick=()=>{ sfx.tap(); stopSpeech(); wrap.remove(); if(!$('#home').hidden) renderHome(); };
    btns.appendChild(h);
  };
};
