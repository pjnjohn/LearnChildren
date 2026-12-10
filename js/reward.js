'use strict';
/* =========================================================
   RƯƠNG CUỐI LƯỢT
   Sticker chỉ đến từ rương: mỗi lượt chơi xong rót 1 phần vào rương,
   đầy (NEED lượt) thì ra 1 sticker, tối đa DAILY sticker/ngày cho mỗi bé.
   Đã đủ trong ngày: rương dừng ở mức đầy, hôm sau lượt đầu tiên ra sticker ngay.
   ========================================================= */
const Reward = {
  NEED: 3,
  DAILY: 3,
  state(){
    const s = Object.assign({fill:0, day:todayKey(), today:0}, store.get('chest', {}));
    if(s.day !== todayKey()){ s.day = todayKey(); s.today = 0; }
    return s;
  },
  grant(){
    const s = this.state(); let seen = +store.get('stickerSeen', 0) || 0;
    s.fill = Math.min(this.NEED, s.fill + 1);
    const full = seen >= REWARD_STK.length;
    let sticker = null;
    if(s.fill === this.NEED && s.today < this.DAILY && !full){
      seen++; s.today++; s.fill = 0; sticker = REWARD_STK[seen-1];
      store.set('stickerSeen', seen);
    }
    store.set('chest', s);
    return {sticker, fill:s.fill, capped: s.fill === this.NEED && s.today >= this.DAILY, full: seen >= REWARD_STK.length};
  },
  roundsToNext(){ const s = this.state(); return Math.max(1, this.NEED - s.fill); },
  /* lần đầu dùng rương: giữ số sticker bé đã có theo cách tính cũ (theo sao) */
  migrate(){
    if(store.get('chest', null)) return;
    let n = 0; while(n < REWARD_STK.length && starsForStickers(n+1) <= stars) n++;
    store.set('stickerSeen', Math.max(+store.get('stickerSeen', 0) || 0, n));
    store.set('chest', {fill:0, day:todayKey(), today:0});
  }
};
Reward.migrate();
