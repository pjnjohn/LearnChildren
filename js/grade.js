'use strict';
/* =========================================================
   BỘ MÁY "HỌC THEO LỚP" dùng chung cho Toán, Tiếng Việt, Tiếng Anh, Khoa học
   Mỗi môn: BANK[grade] = mảng hàm sinh câu hỏi → {topic, q, a, opts, ex?, say?, sayLang?}
   ========================================================= */
/* "tiếng Việt|English" → chọn theo ngôn ngữ đang dùng */
const T = x => typeof x==='string' && x.includes('|') ? x.split('|')[LANG==='en'?1:0] : x;
const plain = h => String(h).replace(/<br\s*\/?>/g,'. ').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();

/* câu hỏi soạn sẵn: [câu hỏi, đáp án đúng, [3 đáp án sai], giải thích?] */
const bank = (topic, items) => () => { const it=pick(items);
  return {topic:T(topic), q:T(it[0]), a:T(it[1]), opts:[it[1],...it[2]].map(T), ex:it[3]?T(it[3]):null}; };
/* chọn cái đúng giữa các cái sai: "Con nào sống dưới nước?" */
const oneOf = (topic, q, rights, wrongs) => () => { const a=T(pick(rights));
  return {topic:T(topic), q:T(q), a, opts:[a, ...shuffle(wrongs.map(T)).slice(0,3)]}; };
/* xếp loại: groups = [[tên nhóm, [mục...]], ...]; q(mục) → câu hỏi */
const classify = (topic, q, groups) => () => { const g=pick(groups), it=T(pick(g[1]));
  return {topic:T(topic), q:q(it), a:T(g[0]), opts:groups.map(x=>T(x[0]))}; };
/* ghép cặp: list = [[x, y], ...]; hỏi x → đáp y (rev: hỏi y → đáp x) */
const pairs = (topic, q, list, rev=false) => () => {
  const P=list.map(p=>rev?[p[1],p[0]]:p), it=pick(P), a=T(it[1]);
  const others=shuffle([...new Set(P.map(p=>T(p[1])).filter(y=>y!==a))]).slice(0,3);
  return {topic:T(topic), q:q(T(it[0])), a, opts:[a,...others]}; };

// chỉ có hình (không kèm chữ/số): "👵 Bà" là chữ → nút cùng cỡ với các đáp án chữ khác, và được đọc khi bé chọn đúng
const isEmo = s => /^\s*(\p{Extended_Pictographic}|\p{Regional_Indicator})/u.test(s) && plain(s).length<=8 && !/[\p{L}\p{N}]/u.test(plain(s));

/* màn chơi theo lớp. o = {bank, grades, say:(q,grade)→parts|'', sayRight:(q,grade)→parts|''} */
function gradeGame(stage, o){
  const grades=o.grades.filter(g=>o.bank[g]);
  const want = settings.level==='mn' ? 'mn' : +settings.level;
  const nums=grades.filter(g=>g!=='mn');
  let grade = grades.includes(want) ? want : want==='mn' ? grades[0] : nums.reduce((b,g)=>Math.abs(g-want)<Math.abs(b-want)?g:b);
  // bố mẹ bấm "Luyện chủ đề này": mở đúng lớp, chỉ hỏi chủ đề đó (đổi lớp thì thôi)
  let only=null; const f=Review.focus; Review.focus=null;
  if(f && String(f.id).startsWith(currentGame+':')){ const fg=String(f.id).split(':')[1], g2=fg==='mn'?'mn':+fg; if(grades.includes(g2)){ grade=g2; only=f.topic; } }
  const top=el('div','tabs'), area=el('div','area');
  const sel=el('select','gradesel');
  grades.forEach(g=>{ const op=el('option',null, g==='mn'?tr('Mầm non','Preschool'):tr(`Lớp ${g}`,`Grade ${g}`)); op.value=g; if(g===grade) op.selected=true; sel.appendChild(op); });
  const chip=el('span','tab on focuschip'); top.append(el('span','tab on','🎓'), sel, chip); stage.append(top, area);
  sel.hidden = grade==='mn' || +grade<=3;   // V0b: bé nhỏ không tự đổi lớp trong trò – đổi lớp qua 🎓 (khoá bố mẹ)
  function run(){
    session++; stopSpeech(); area.innerHTML='';
    // luyện chủ đề: tên chủ đề có thể có số ngẫu nhiên ("Bảng nhân 2/5") → thử sinh vài lần, và sinh lại tới khi đúng chủ đề
    const can=g=>{ for(let i=0;i<16;i++){ try{ if(T(g(i%9).topic)===only) return true; }catch(e){ return false; } } return false; };
    const only1=g=>(lv)=>{ let t; for(let i=0;i<40;i++){ t=g(lv); if(T(t.topic)===only) return t; } return t; };
    let gens=o.bank[grade], tks=(o.tasks && o.tasks[grade]) || [];
    if(only){ const g1=gens.filter(can); if(g1.length){ gens=g1.map(only1); tks=tks.filter(can).map(only1); } else only=null; }
    chip.hidden=!only; chip.textContent=only?'🎯 '+only:'';
    let tries=0;
    /* bản 97: ÔN LỚP DƯỚI (truy hồi xen kẽ) – từ lớp 2, khoảng 1/6 số câu lấy từ lớp ngay dưới, có nhãn 🔁; không áp dụng khi luyện một chủ đề */
    const prevG = (!only && typeof grade==='number' && grade>=2 && o.bank[grade-1] && settings.mixPrev!==false) ? grade-1 : null;
    const make=()=>{ let q; do{ const fromPrev = prevG && Math.random()<1/6; q=(fromPrev ? pick(o.bank[prevG]) : pick(gens))(); if(fromPrev) q.prev=prevG; q.topic=T(q.topic); q.a=String(q.a).normalize('NFC'); q.opts=[...new Set(q.opts.map(x=>String(x).normalize('NFC')))];   /* chuẩn hoá dấu: hai chuỗi nhìn giống nhau luôn là một lựa chọn */ }while(q.opts.length<2 && ++tries<30); return q; };
    area.__make=make;   // móc test
    quiz(area, {
      choiceClass:'choice wide', roundLen: roundLen(grade), tasks: tks,
      review: currentGame+':'+grade, noDue: !!only, validTarget: q => q && typeof q.q==='string' && q.a!=null && Array.isArray(q.opts) && q.opts.length>=2 && q.opts.map(String).includes(String(q.a)),
      pickTarget: make,
      key: q => plain(q.q), group: q => q.topic, label: q => `${grade==='mn'?tr('Mầm non','Preschool'):tr('Lớp ','Grade ')+(q.prev||grade)} · ${q.topic}: ${plain(q.q).slice(0,60)}`,
      options: q => shuffle([q.a, ...shuffle(q.opts.filter(x=>x!==q.a)).slice(0,3)]),
      same: (x,q) => x===String(q.a) || (Array.isArray(q.alts) && q.alts.map(String).includes(x)),   // F0: q.alts = đáp án khác cũng đúng (câu hỏi sở thích)
      renderChoice: x => isEmo(x) ? `<span class="emo ${animOf(plain(x),'a-jelly')}" style="display:inline-block">${x}</span>` : x,
      renderPrompt: (box,q) => { box.append(el('div','mtopic',(q.prev ? `<span class="prevbadge">🔁 ${tr('Ôn lớp '+q.prev,'Review grade '+q.prev)}</span> ` : '')+q.topic), el('div','mq'+(plain(q.q).length>60?' long':''),q.q)); if(o.promptExtra) try{ o.promptExtra(box,q,grade); }catch(e){} },
      onRight: (box,q,b) => { q.picked = b && b.__it!=null ? String(b.__it) : String(q.a); if(q.ex) box.appendChild(el('div','mex','💡 '+q.ex)); if(o.rightExtra) try{ o.rightExtra(box,q,grade); }catch(e){} },
      askText: q => (o.say && o.say(q,grade)) || '',
      gentle: ()=> o.gentle ? o.gentle(grade) : ((grade==='mn' || +grade<=3) ? true : 'teen'),   // V0a: mọi môn, mọi lớp – không âm báo sai, không mặt buồn
      hintText: o.hint ? (q=>o.hint(q, grade)) : null,
      rightText: q => [praise(), ...((o.sayRight && o.sayRight(q,grade)) || [])],
      wrongText: () => (grade==='mn' || +grade<=3) ? tr('Mình thử cách khác nhé!','Let\'s try another way!') : tr('Thử lại nhé!','Try again!')   // V0a: lớp 4+ không gọi "bé"
    });
  }
  sel.onchange=()=>{ grade = sel.value==='mn' ? 'mn' : +sel.value; only=null; sfx.whoosh(); run(); };
  run();
}
