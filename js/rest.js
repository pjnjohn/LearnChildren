'use strict';
/* =========================================================
   🌿 LỜI CHÀO DỪNG ÊM (bản 80)
   Bé chơi liền được một khoảng (bố mẹ chọn; từ bản 159 mặc định tắt) thì gấu gợi ý nghỉ và một việc ngoài màn hình.
   Hiện ở điểm dừng tự nhiên: lúc mở rương cuối lượt, lúc hết truyện, lúc về màn chính. Trò chơi tự do không có điểm dừng
   thì hiện sau thêm 5 phút. Không chặn, không đếm ngược, không mất gì: bé chọn "Nghỉ thôi" hoặc "Chơi thêm một chút".
   Chỉ đếm thời gian đang chơi (timeTick 10 giây/lần); máy tắt màn hình quá 10 phút thì đếm lại từ đầu.
   ========================================================= */
const REST_IDEAS = [
  ['💧','Bé uống một cốc nước nhé!','Drink a glass of water!'],
  ['👀','Bé nhìn ra cửa sổ, tìm ba thứ màu xanh nhé!','Look out of the window and find three green things!'],
  ['🖍️','Bé lấy giấy bút vẽ con vật bé thích nhé!','Draw your favourite animal on paper!'],
  ['🗣️','Bé kể cho bố mẹ nghe trò bé vừa chơi nhé!','Tell mum or dad about the game you just played!'],
  ['🦘','Bé nhảy lò cò mười cái nào!','Hop ten times!'],
  ['🧸','Bé xếp gọn đồ chơi giúp mẹ nhé!','Help tidy up your toys!'],
  ['🙆','Bé vươn vai thật cao, rồi cúi chạm ngón chân nhé!','Stretch up high, then touch your toes!'],
  ['🌱','Bé ra tưới cây cùng bố mẹ nhé!','Water the plants with mum or dad!']
];
const Rest = {
  sec:0, last:0, open:false, n:0,
  mins(){ const v=settings.breakMin; return v===undefined || v===null || v==='' ? 0 : Math.max(0, +v||0); },   // bản 159: mặc định Không nhắc (bố mẹ chọn số phút trong trang bố mẹ)
  /* gọi mỗi 10 giây khi bé đang trong một trò */
  tick(){
    const now=Date.now(); if(this.last && now-this.last>10*60*1000) this.sec=0;
    this.last=now; this.sec+=10;
    const m=this.mins(); if(m && this.sec>=m*60+300) this.maybe(true);   // trò chơi tự do: không có điểm dừng thì nhắc sau thêm 5 phút
  },
  due(){ const m=this.mins(); return !!m && this.sec>=m*60; },
  /* điểm dừng tự nhiên: hiện nếu đã tới giờ */
  maybe(now){
    if(this.open || !this.due()) return false;
    if($('.timeup') || $('#start') || ($('#parent') && !$('#parent').hidden) || document.querySelector('.pop:not(#start):not(.restpop)')) return false;
    if(now) this.show(); else setTimeout(()=>{ if(!this.open && this.due()) this.show(); }, 1800);
    return true;
  },
  show(){
    if(this.open) return; this.open=true;
    const idea=REST_IDEAS[(this.n++)%REST_IDEAS.length], mins=Math.max(1, Math.round(this.sec/60));
    /* bản 213: bong bóng nhỏ của gấu ở góc màn (không phủ màn, bé vẫn chơi được), tự ẩn sau 8 giây */
    const p=el('div','restpop restnote'), c=el('div','card restcard');
    c.innerHTML=`<div class="restbear">🐻<span>😴</span></div><div class="word">${tr(`Bé chơi được ${mins} phút rồi!`, `You have played for ${mins} minutes!`)}</div>`
      +`<p class="restline">${tr('Mình nghỉ mắt một chút nhé.','Let\'s rest our eyes for a bit.')}</p><p class="restidea"><span>${idea[0]}</span> ${tr(idea[1], idea[2])}</p>`;
    const btns=el('div','restbtns'), stop=el('button','btn restok', tr('🌿 Nghỉ thôi','🌿 Take a break')), more=el('button','btn restmore', tr('▶️ Chơi thêm một chút','▶️ A little more'));
    let shut=false; const close=()=>{ if(shut) return; shut=true; clearTimeout(auto); p.classList.remove('restpop'); p.classList.add('out'); setTimeout(()=>p.remove(), 300); this.open=false; };
    stop.onclick=()=>{ sfx.tap(); stopSpeech(); close(); this.sec=0; if(typeof Metrics!=='undefined') Metrics.mark(); if(typeof goHome==='function' && currentGame) goHome(); say(tr('Bé giỏi lắm! Lát nữa mình chơi tiếp nhé!','Well done! See you in a bit!')); };
    more.onclick=e=>{ if(e){ sfx.tap(); stopSpeech(); } close(); const m=this.mins()*60; this.sec=Math.max(0, m-Math.min(600, Math.round(m/2))); };   // nhắc lại sau nửa khoảng (tối đa 10 phút)
    btns.append(stop, more); c.appendChild(btns); p.appendChild(c); document.body.appendChild(p);
    const auto=setTimeout(()=>more.onclick(), 8000);   // bé không chọn: coi như chơi thêm, nhắc lại sau nửa khoảng
    sfx.whoosh && sfx.whoosh();
    say([tr(`Bé chơi được ${mins} phút rồi! Mình nghỉ mắt một chút nhé.`, `You have played for ${mins} minutes! Let's rest our eyes.`), tr(idea[1], idea[2])]);
  }
};
