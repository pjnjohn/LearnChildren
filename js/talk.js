'use strict';
/* =========================================================
   👪 CÂU GỢI Ý HỎI CON NGAY SAU MỖI LƯỢT VÀ MỖI TRUYỆN (bản 81)
   Nghiên cứu 2025: người lớn có sẵn câu để hỏi trẻ khi cùng đọc/chơi thì trẻ hiểu và nhớ hơn hẳn so với chỉ ngồi cạnh.
   Một dòng nhỏ ở màn rương / màn hết truyện, viết cho bố mẹ đọc; chạm 🔊 thì gấu đọc to. Bố mẹ tắt được ở trang bố mẹ.
   Câu xoay vòng, không lặp liền (store 'talkN' riêng từng bé).
   ========================================================= */
const TALK_LEARN = [
  ['Con vừa học {g}. Con chỉ cho bố mẹ một câu con làm đúng nhé!', 'You just did {g}. Show me one you got right!'],
  ['Trong {g}, câu nào khó nhất? Con đã nghĩ thế nào?', 'Which one in {g} was hardest? How did you work it out?'],
  ['Con đố lại bố mẹ một câu giống câu vừa rồi nhé!', 'Ask me a question like the one you just did!'],
  ['Con dạy bố mẹ điều con vừa học trong {g} nhé!', 'Teach me what you just learned in {g}!']];
const TALK_TOPIC = [
  ['Con vừa học {t}. Con kể cho bố mẹ nghe con đã làm gì nhé!', 'You just learned {t}. Tell me what you did!'],
  ['{t}: con tìm một ví dụ trong nhà mình cho bố mẹ xem nhé!', '{t}: can you find an example at home?']];
const TALK_PLAY = [
  ['Con thích gì nhất ở trò {g}?', 'What do you like most about {g}?'],
  ['Nếu con tự làm trò {g}, con sẽ thêm gì vào?', 'If you made {g} yourself, what would you add?']];
const TALK_STORY = {
  fun:   [['Đoạn nào trong truyện «{s}» làm con cười nhất?', 'Which part of "{s}" made you laugh most?'],
          ['Con kể lại truyện «{s}» cho bố mẹ nghe bằng ba câu nhé!', 'Tell me "{s}" in three sentences!']],
  rhyme: [['Bố mẹ và con cùng đọc lại bài «{s}», vừa đọc vừa vỗ tay theo nhịp nhé!', 'Say "{s}" together and clap along!'],
          ['Trong bài «{s}», con thích câu nào nhất?', 'Which line of "{s}" do you like best?']],
  any:   [['Trong truyện «{s}», con thích nhân vật nào nhất? Vì sao?', 'Who is your favourite in "{s}"? Why?'],
          ['Nếu con là nhân vật trong truyện «{s}», con sẽ làm gì?', 'If you were in "{s}", what would you do?'],
          ['Con kể lại truyện «{s}» cho bố mẹ nghe nhé!', 'Tell me the story of "{s}"!']]
};
const Talk = {
  story:null,     // truyện vừa đọc xong (stories.js đặt trước khi mở rương)
  on(){ return settings.talkTips!==false; },
  _pick(list){ const n=(+store.get('talkN',0)||0); store.set('talkN', n+1); return list[n%list.length]; },
  fill(t, m){ return t.replace(/\{(\w)\}/g, (_,k)=>m[k]||''); },
  /* câu cho trò / truyện vừa xong; null nếu không có gì hợp */
  text(game){
    const s=this.story;
    if(s){ const L=TALK_STORY[s.grp]||TALK_STORY.any, q=this._pick(L), nm=tr(s.vi,s.en); return this.fill(tr(q[0],q[1]), {s:nm}); }
    const G=game && GAMES[game]; if(!G) return null;
    const nm=tr(G.vi,G.en);
    let topic=null; try{ if(typeof Path!=='undefined' && Path.active && typeof Review!=='undefined' && Review.focus) topic=Review.focus.topic; }catch(e){}
    if(topic){ const q=this._pick(TALK_TOPIC); return this.fill(tr(q[0],q[1]), {t:topic, g:nm}); }
    let learn=false; try{ learn=homeLayout().some(d=>d.quest==='learn' && d.ids.includes(game)); }catch(e){}
    const q=this._pick(learn ? TALK_LEARN : TALK_PLAY); return this.fill(tr(q[0],q[1]), {g:nm});
  },
  /* dòng gợi ý cho bố mẹ */
  card(game){
    if(!this.on()) return null;
    const t=this.text(game); this.story=null; if(!t) return null;
    const c=el('div','talkcard'), b=el('button','talksay','🔊');
    c.innerHTML=`<span class="talkh">👪 ${tr('Bố mẹ hỏi bé:','Ask your child:')}</span> <span class="talkt"></span>`;
    c.querySelector('.talkt').textContent=t;
    b.setAttribute('aria-label', tr('Đọc to câu hỏi','Read the question aloud'));
    b.onclick=e=>{ e.stopPropagation(); sfx.tap(); say(t); }; c.appendChild(b);
    return c;
  }
};
