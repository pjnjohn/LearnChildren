'use strict';
/* =========================================================
   TRANG BỐ MẸ: khoá bằng phép tính, cài đặt, hẹn giờ,
   thống kê học tập, ảnh thật & giọng thu
   ========================================================= */
function parentGate(onOk, opt){
  const a=randInt(3,9), b=randInt(3,9), ans=a+b;
  const p=el('div','pop'), c=el('div','card gate');
  c.innerHTML=`<div class="word">👨‍👩‍👧 ${tr('Dành cho bố mẹ','For parents')}</div><div class="gq">${a} + ${b} = ?</div>`;
  const ch=el('div','choices');
  const opts=new Set([ans]); while(opts.size<4) opts.add(randInt(6,18));
  shuffle([...opts]).forEach(v=>{
    const bt=el('button','choice',String(v));
    bt.onclick=e=>{ e.stopPropagation(); if(v===ans){ p.remove(); onOk(); } else { bt.classList.add('wrong'); setTimeout(()=>p.remove(),400); } };
    ch.appendChild(bt);
  });
  c.appendChild(ch); if(opt && opt.note) c.appendChild(el('p','gnote', opt.note));   // lời nhắc nhẹ (vd. trước khi chia sẻ clip), không thêm bước bấm
  c.onclick=e=>e.stopPropagation();
  p.appendChild(c); p.onclick=()=>p.remove(); document.body.appendChild(p);
}

/* ---------- thời gian chơi ---------- */
const usedToday = () => stats.days[todayKey()]||0;               // giây
/* số ngày có chơi (từ 1 phút) trong 7 ngày gần nhất, kể cả hôm nay */
const playDays7 = () => [...Array(7)].filter((_,i)=>{ const d=new Date(); d.setDate(d.getDate()-i); return (stats.days[todayKey(d)]||0)>=60; }).length;
const limitToday = () => settings.limitMin ? (settings.limitMin + (stats.bonus[todayKey()]||0))*60 : 0;
function timeTick(){
  if(document.hidden || $('#start') || !$('#parent').hidden || $('.timeup')) return;
  const k=todayKey(); stats.days[k]=(stats.days[k]||0)+10;
  if(currentGame){ stats.play=stats.play||{}; const d=stats.play[k]||(stats.play[k]={}); d[currentGame]=(d[currentGame]||0)+10; }
  saveStats();
  if(currentGame && typeof Rest!=='undefined') Rest.tick();
  checkTimeUp();
}
function checkTimeUp(){
  const lim=limitToday();
  if(lim && usedToday()>=lim && !$('.timeup')) showTimeUp();
}
function showTimeUp(){
  stopAll(); Music.stop();
  const p=el('div','pop timeup'), c=el('div','card');
  c.innerHTML=`<div class="em">😴</div><div class="word">${tr('Hết giờ chơi rồi!','Time to rest!')}</div><p style="text-align:center">${tr('Bé nghỉ ngơi, uống nước và chơi với bố mẹ nhé! 💖','Have a rest, drink some water and play with mom and dad! 💖')}</p>`;
  const b=el('button','pbtn','👨‍👩‍👧 '+tr('Bố mẹ','Parents'));
  b.onclick=()=>parentGate(()=>{ p.remove(); openParent(); });
  c.appendChild(b); p.appendChild(c); document.body.appendChild(p);
  say(tr('Hết giờ chơi rồi! Bé nghỉ ngơi nhé!','Time to rest now!'));
}

/* ---------- trang bố mẹ ---------- */
/* 🎬 bản 172: bố mẹ bật Studio / camera – một dòng giải thích và ngày bật (settings.camConsentAt) */
function camConsentMark(){ settings.camConsentAt=Date.now(); }
function camConsentText(){
  const t=tr('Hình của bé chỉ nằm trong máy này, không gửi đi đâu. Muốn gửi ông bà xem thì bố mẹ tự chia sẻ.','Your child\'s pictures stay on this device and are never sent anywhere. To show the grandparents, share them yourself.');
  const at=settings.camConsentAt; return at ? t+' '+tr('Đã bật ngày ','Turned on ')+new Date(at).toLocaleDateString(LANG==='en' ? 'en-GB' : 'vi-VN')+'.' : t;
}
function camConsentInfo(box){ if(box) box.textContent=camConsentText(); }
function switchEl(on, fn){ const s=el('button','switch'+(on?' on':'')); s.onclick=()=>{ s.classList.toggle('on'); fn(s.classList.contains('on')); }; return s; }
function row(label, ctrl){ const r=el('div','prow'); r.append(el('div','lbl',label)); if(ctrl) r.append(ctrl); return r; }
function selectEl(opts, val, fn){ const s=el('select'); opts.forEach(([v,t])=>{ const o=el('option',null,t); o.value=v; if(String(v)===String(val)) o.selected=true; s.appendChild(o); }); s.onchange=()=>fn(s.value); return s; }

function openParent(){
  stopAll(); Mascot.show(false);
  $('#home').hidden=true; $('#game').hidden=true; $('#parent').hidden=false;
  renderParent();
}
function closeParent(){ $('#parent').hidden=true; renderHome(); $('#home').hidden=false; Mascot.show(true); }

/* trang bố mẹ chia tab: bên trái (màn ngang) hoặc trên cùng (màn dọc) */
const PTABS = [
  {id:'prog',  ic:'📊', vi:'Bé học thế nào',      en:'Progress'},
  {id:'time',  ic:'⏱️', vi:'Giới hạn giờ chơi',   en:'Screen time'},
  {id:'games', ic:'🎮', vi:'Chọn trò cho bé',     en:'Choose games'},
  {id:'sound', ic:'🗣️', vi:'Giọng đọc',           en:'Voice'},
  {id:'media', ic:'📷', vi:'Ảnh & giọng bố mẹ',   en:'Your photos & voice'},
  {id:'data',  ic:'💾', vi:'Sao lưu & chuyển máy', en:'Backup & transfer'},
  {id:'sys',   ic:'⚙️', vi:'Cài đặt chung',        en:'General settings'}
]
let ptab='prog';
function renderParent(){
  const root=$('#pscroll'); const keepY={}; root.querySelectorAll('.ppane').forEach(p=>keepY[p.dataset.t]=p.scrollTop);
  root.innerHTML=''; root.classList.add('ptabbed');
  const nav=el('nav','pnav'), panes=el('div','ppanes'), P={};
  PTABS.forEach(t=>{
    const b=el('button','pnavb'+(t.id===ptab?' on':''),`<span class="pni">${t.ic}</span><span class="pnl">${tr(t.vi,t.en)}</span>`);
    b.onclick=()=>{ ptab=t.id; sfx.tap(); nav.querySelectorAll('.pnavb').forEach(x=>x.classList.toggle('on',x===b)); Object.values(P).forEach(p=>p.hidden=p.dataset.t!==ptab); P[ptab].scrollTop=0; };
    nav.appendChild(b);
    const p=el('div','ppane'); p.dataset.t=t.id; p.hidden=t.id!==ptab; P[t.id]=p; panes.appendChild(p);
  });
  root.append(nav, panes);
  let cur='prog';
  const sec=(title, tab)=>{ if(tab) cur=tab; const s=el('div','psec'); s.appendChild(el('h2',null,title)); P[cur].appendChild(s); return s; };
  setTimeout(()=>Object.values(P).forEach(p=>{ if(keepY[p.dataset.t]) p.scrollTop=keepY[p.dataset.t]; }),0);

  /* bản 198: NHẮC SAO LƯU ở đầu trang bố mẹ – chưa sao lưu mà bé đã chơi ≥ 3 ngày, hoặc lần sao lưu gần nhất đã ≥ 7 ngày.
     Trên iPad, xoá biểu tượng app là mất hết dữ liệu; chỉ hiện ở trang bố mẹ, không bao giờ trên màn của bé */
  { const last=+localStorage.getItem('lastBackup')||0, days=last ? Math.floor((Date.now()-last)/86400e3) : null, used=Object.keys(stats.days||{}).length;
    if((last && days>=7) || (!last && used>=3)){
      const b=el('div','bkremind', '<span>💾 '+(last ? tr(`Đã ${days} ngày chưa sao lưu.`, `Last backup ${days} days ago.`) : tr('Chưa sao lưu lần nào.','Never backed up.'))+' '+tr('Xoá biểu tượng app hoặc đổi máy sẽ mất sao và bài bé đã học – nên sao lưu ra một file.','Deleting the app icon or changing devices loses progress – back up to a file.')+'</span>');
      const go=el('button','pbtn','💾 '+tr('Sao lưu ngay','Back up now')); go.id='bkRemindGo'; go.onclick=()=>{ const i=PTABS.findIndex(t=>t.id==='data'); if(i>=0) nav.children[i].click(); };
      b.appendChild(go); P.prog.appendChild(b); } }

  /* báo cáo tuần */
  weeklyReport(sec('📊 '+tr(`Báo cáo tuần của ${kidCur().av} ${kidCur().name||'bé'}`, `Weekly report: ${kidCur().av} ${kidCur().name||'your child'}`)));

  /* bé tự chọn mở gì nhiều nhất trong 14 ngày (đếm trên máy, không gửi đi đâu) */
  favReport(sec('❤️ '+tr('Bé hay mở gì nhất 14 ngày qua','What your child opens most (14 days)')));

  /* gợi ý trò chuyện: một câu bố mẹ hỏi con hôm nay, dựa vào thứ bé vừa học */
  { const tp=talkPrompt(), st=sec('💬 '+tr('Hôm nay hỏi con điều gì?','What to ask today'));
    st.appendChild(el('p','phint',tr('Trẻ nhớ lâu hơn khi được kể lại điều vừa học cho người lớn nghe. Mỗi ngày một câu, hỏi lúc ăn cơm hay trước giờ ngủ.','Children remember more when they retell what they learned. One question a day, at dinner or bedtime.')));
    const q=el('p','talkq'); q.textContent='“'+tp.text+'”'; q.dataset.src=tp.src; st.appendChild(q);
    st.append(row(tr('Hiện câu gợi ý hỏi con ngay sau mỗi lượt và mỗi truyện','Show a question to ask after each round and story'), switchEl(settings.talkTips!==false, v=>{ settings.talkTips=v; saveSettings(); })));
    st.append(row(tr('Gấu hỏi bé một câu giữa truyện (bé trả lời bằng lời, không chấm điểm)','Bear asks one question mid-story (spoken answer, no scoring)'), switchEl(settings.storyAsk!==false, v=>{ settings.storyAsk=v; saveSettings(); }))); }

  /* lộ trình Học tiếp: mỗi môn theo lớp đã vững bao nhiêu chủ đề */
  { const rows=Object.keys(PATH_BANKS).filter(g=>GAMES[g] && availGames().includes(g)).map(g=>{ const ts=Path.topics(g), gr=Path.grade(g); if(!ts.length) return null;
      const n=ts.filter(t=>t.solid).length, nx=ts.find(t=>!t.solid), G=GAMES[g];
      const r=el('div','pathrow',`<b>${G.ic} ${tr(G.vi,G.en)} · ${gr==='mn'?tr('Mầm non','Preschool'):tr('lớp ','grade ')+gr}</b><span class="pathbar"><i style="width:${Math.round(n/ts.length*100)}%"></i></span><span class="pathn">${tr('vững','solid')} ${n}/${ts.length}</span><span class="pathnx">${nx ? tr('Tiếp theo: ','Next: ')+Path.esc(nx.topic) : tr('Đã vững hết!','All solid!')}</span>`);
      /* từng chủ đề: tỉ lệ đúng ngay lần đầu (30 ngày) */
      const det=el('details','pathdet'); det.appendChild(el('summary',null,tr('Xem từng chủ đề','Show each topic')));
      ts.forEach(t=>{ const nq=t.ok+t.bad, pc=nq ? Math.round(t.rate*100)+'%' : '–', lab={new:tr('chưa làm','not started'), learning:tr('đang học','learning'), hard:tr('cần luyện lại','needs practice'), solid:tr('đã vững','solid')}[t.level];
        const li=el('div','pathtopic lv-'+t.level, `<span class="pt-n">${Path.esc(t.topic)}</span><span class="pt-p">${pc}</span><span class="pt-c">${nq ? tr(`${t.ok}/${nq} câu`, `${t.ok}/${nq}`) : ''}</span><span class="pt-l">${lab}</span>`); det.appendChild(li); });
      r.appendChild(det);
      return r; }).filter(Boolean);
    if(rows.length){ const sp=sec('🧭 '+tr('Lộ trình học (nút Học tiếp)','Learning path (Keep learning button)'));
      sp.appendChild(el('p','phint',tr('Nút ▶️ Học tiếp ở màn hình chính tự chọn bài: ôn câu tới hạn, luyện chủ đề bé hay sai, rồi đi lần lượt các chủ đề. Bài tự điều chỉnh theo tỉ lệ bé đúng ngay lần đầu trong 30 ngày: 4 câu đầu đúng cả hoặc đúng từ 90% (từ 6 câu) là "vững" và được đi tiếp; đúng 75–90% là vừa sức, luyện đủ 12 câu; dưới 75% thì hôm sau luyện lại.',
        'The ▶️ Keep learning button picks the next lesson: due reviews, weak topics, then each topic in order. It adapts to first-try accuracy over 30 days: 4 right in a row or 90%+ (6+ answers) is "solid"; 75–90% is the sweet spot (12 answers); below 75% comes back the next day.')));
      rows.forEach(r=>sp.appendChild(r)); } }

  /* thời gian */
  const st=sec('⏱️ '+tr('Giới hạn giờ chơi mỗi ngày','Daily screen time'),'time');
  st.append(row(tr(`Hôm nay bé đã chơi: <b>${Math.round(usedToday()/60)} phút</b>`, `Played today: <b>${Math.round(usedToday()/60)} min</b>`)));
  st.append(row(tr('Giới hạn mỗi ngày','Daily limit'), selectEl([[0,tr('Không giới hạn','No limit')],[10,'10'],[15,'15'],[20,'20'],[30,'30'],[45,'45'],[60,'60'],[90,'90']].map(([v,t])=>[v, v?t+tr(' phút',' min'):t]),
    settings.limitMin, v=>{ settings.limitMin=+v; saveSettings(); })));
  st.append(row(tr('Gấu nhắc bé nghỉ sau khi chơi liền','Bear suggests a break after'), selectEl([[0,tr('Không nhắc','Off')],[10,'10'],[15,'15'],[20,'20'],[30,'30'],[45,'45']].map(([v,t])=>[v, v?t+tr(' phút',' min'):t]),
    Rest.mins(), v=>{ settings.breakMin=+v; saveSettings(); })));
  st.append(row(tr('Hiện kỷ lục của bé (số lần đúng nhiều nhất, số bước ít nhất)','Show personal bests (most correct, fewest moves)'), switchEl(settings.records!==false, v=>{ settings.records=v; saveSettings(); })));
  st.appendChild(el('p','phint',tr('Gấu chỉ gợi ý nghỉ ở chỗ dừng tự nhiên (hết lượt, hết truyện) và gợi ý một việc ngoài màn hình. Bé chọn nghỉ hay chơi thêm, không bị khoá.','The bear only suggests a break at natural stopping points and offers an off-screen idea. Nothing is locked.')));
  const more=el('button','pbtn','➕ '+tr('Cho chơi thêm 10 phút hôm nay','Allow 10 more minutes today'));
  more.onclick=()=>{ const k=todayKey(); stats.bonus[k]=(stats.bonus[k]||0)+10; saveStats(); more.textContent='✅ '+tr('Đã thêm 10 phút','Added 10 minutes'); };
  st.append(row('', more));
  // 7 ngày
  const bars=el('div','bars'); const days=[...Array(7)].map((_,i)=>{ const d=new Date(); d.setDate(d.getDate()-6+i); return d; });
  const mx=Math.max(60, ...days.map(d=>stats.days[todayKey(d)]||0));
  days.forEach(d=>{ const v=stats.days[todayKey(d)]||0; const c=el('div','barc',`<span>${Math.round(v/60)}′</span><i style="height:${Math.max(3,v/mx*100)}px"></i><span>${d.getDate()}/${d.getMonth()+1}</span>`); bars.appendChild(c); });
  st.append(bars);

  /* sao lưu & khôi phục */
  backupSection(sec('💾 '+tr('Sao lưu & chuyển máy','Backup & move to another device'),'data'));

  /* trò chơi */
  const sg=sec('🎮 '+tr('Trò chơi hiện cho bé','Games shown to the child'),'games');
  sg.appendChild(el('p','phint',tr('Chạm để bật / tắt. Kéo ☰ hoặc bấm ⬆️⬇️ để đổi chỗ, kéo trò sang cửa khác để chuyển. Bé thấy thứ tự này ở màn hình chính.',
    'Tap to show / hide. Drag ☰ or use ⬆️⬇️ to reorder; drag a game onto another door to move it. Your child sees this order on the home screen.')));
  homeArrange(sg);

  /* âm thanh & giao diện */
  const sy=sec('⚙️ '+tr('Cài đặt chung','General settings'),'sys');
  { const b=el('button','pbtn', A2HS.standalone() ? '✅ Đang mở từ màn hình chính' : '📲 Xem cách'); b.id='a2hsHelp'; b.disabled=A2HS.standalone(); b.onclick=()=>A2HS.help();
    sy.append(row('Đưa app ra màn hình chính <small>(chạm biểu tượng là vào chơi, kín màn hình, chơi không cần mạng)</small>', b)); }
  { const b=el('button','pbtn', levelShort()); b.id='lvPick'; b.onclick=()=>pickLevel(); sy.append(row(tr('Lớp của bé','Grade'), b)); }
  sy.append(row(tr('Ngôn ngữ','Language'), selectEl([['vi','🇻🇳 Tiếng Việt'],['en','🇬🇧 English']], LANG, v=>setLang(v, true))));
  sy.append(row(tr('Giao diện','Theme'), selectEl([['auto',tr('Tự động theo máy','Auto (system)')],['light',tr('Sáng','Light')],['dark',tr('Tối','Dark')]], settings.theme, v=>{ settings.theme=v; saveSettings(); applyTheme(); })));
  sy.append(row(tr('🍂 Trang trí theo mùa (Tết, Trung thu, Giáng sinh…)','🍂 Seasonal decorations'), selectEl([['on',tr('Bật','On')],['off',tr('Tắt – tối giản','Off – minimal')]], settings.seasonDeco===false ? 'off' : 'on', v=>{ settings.seasonDeco = v!=='off'; saveSettings(); if(typeof Season==='object') Season.deco(); })));
  sy.append(row(tr('Màn chính','Home screen'), selectEl([['map',tr('🗺️ Bản đồ thế giới','🗺️ World map')],['doors',tr('🚪 5 cửa lớn','🚪 5 big doors')]], MapHome.on() ? 'map' : 'doors', v=>{ settings.homeStyle=v; saveSettings(); })));
  sy.append(row(tr('Rút gọn mỗi cửa theo tuổi <small>(mầm non 8 trò, lớp 1–3: 12 trò – trò bé hay chơi và trò mới; còn lại sau nút ➕ Thêm trò)</small>','Fewer games per door by age <small>(preschool 8, grades 1–3: 12 – favourites and new ones; the rest behind ➕ More games)</small>'), switchEl(doorTrimOn(), v=>{ settings.trimDoors=v; saveSettings(); })));
  sy.append(row(tr('Rương sticker sau mỗi vài lượt và rương vàng <small>(tắt: hết lượt chỉ khen ngắn rồi tự chơi tiếp)</small>','Sticker chest every few rounds and golden chest <small>(off: short praise, then play on)</small>'), switchEl(Reward.on(), v=>{ settings.stickers=v; saveSettings(); })));
  sy.append(row(tr('🌙 Giờ đi ngủ: kể mấy truyện rồi mới nghe nhạc ru','🌙 Bedtime: stories before the lullaby'), selectEl([1,2,3,4,5,6,7,8,9,10].map(n=>[n, tr(n+' truyện', n+(n>1?' stories':' story'))]), bedStoryCount(), v=>{ settings.bedStories=+v; saveSettings(); })));
  sy.append(row(tr('🌙 Giờ đi ngủ: thêm “Truyện tiếng Anh hôm nay” trước nhạc ru <small>(cùng một truyện tiếng Anh trong 4 tối rồi mới đổi – bé nhớ từ tốt hơn)</small>','🌙 Bedtime: add “Today\'s English story” before the lullaby <small>(same story for 4 nights)</small>'), switchEl(settings.bedEn!==false, on=>{ settings.bedEn=on; saveSettings(); })));
  // bản 175: thẻ học trong Studio – số thẻ mỗi buổi (giống Giờ đi ngủ chọn số truyện), tuổi bé mầm non, Rạp phim nhà mình
  sy.append(row(tr('📚 Thẻ học trong Studio: mỗi buổi bé chọn mấy thẻ <small>(xong thẻ cuối là chào kết, không tự mở thẻ tiếp)</small>','📚 Studio learning cards per session <small>(ends with a goodbye, never auto-plays more)</small>'), selectEl([1,2,3].map(n=>[n, tr(n+' thẻ', n+(n>1?' cards':' card'))]), (+settings.studioCards>=1 && +settings.studioCards<=3) ? +settings.studioCards : 2, v=>{ settings.studioCards=+v; saveSettings(); })));
  sy.append(row(tr('Thẻ học mầm non cho bé','Preschool learning cards for'), selectEl([['small',tr('3–4 tuổi (kể ít tranh, 2 câu)','Age 3–4 (fewer pictures)')],['big',tr('5–6 tuổi','Age 5–6')]], settings.mnAge==='small' ? 'small' : 'big', v=>{ settings.mnAge=v; saveSettings(); })));
  sy.append(row(tr('💃 Nhảy cùng bạn: mỗi buổi mấy bài <small>(giúp bé vận động, tập thăng bằng, phối hợp và tập dừng đúng lúc. Gợi ý: cùng nhảy với con một bài nhé)</small>','💃 Dance with me: songs per session <small>(helps your child move, balance, coordinate and practise stopping on cue. Tip: dance one song together)</small>'), selectEl([1,2,3].map(n=>[n, tr(n+' bài', n+(n>1?' songs':' song'))]), (+settings.danceSongs>=1 && +settings.danceSongs<=3) ? +settings.danceSongs : 2, v=>{ settings.danceSongs=+v; saveSettings(); })));
  { const b=el('button','pbtn','🍿 '+tr('Mở','Open')); b.id='pCinema'; b.onclick=()=>{ if(typeof StudioCards==='object') StudioCards.parentCinema(); };
    sy.append(row(tr('🍿 Rạp phim nhà mình <small>(clip thẻ học của bé, câu gợi chuyện, "Con lớn lên thế nào")</small>','🍿 Family movie time <small>(learning-card clips, chat prompts, "How my child has grown")</small>'), b)); }
  sy.append(row(tr('Nhạc nền','Background music'), switchEl(settings.bgm, on=>{ settings.bgm=on; saveSettings(); if(on) Music.start(); else Music.sync(); })));
  sy.append(row(tr('Hiệu ứng âm thanh','Sound effects'), switchEl(settings.sfx, on=>{ settings.sfx=on; saveSettings(); })));
  sy.append(row(tr('Ôn xen câu lớp dưới (khoảng 1/6 số câu)','Mix in questions from the grade below'), switchEl(settings.mixPrev!==false, on=>{ settings.mixPrev=on; saveSettings(); })));
  if(FullScr.can()) sy.append(row(tr('Toàn màn hình khi chơi','Full screen while playing'), switchEl(settings.fullscreen!==false, on=>{ settings.fullscreen=on; saveSettings(); if(!on) FullScr.off(); })));
  { const info=el('p','phint camconsent'); info.id='camConsent';
    sy.append(row(tr('Cho bé dùng camera và micro trong 🎬 Studio <small>(clip chỉ lưu trong máy)</small>','Let the child use the camera and microphone in 🎬 Studio <small>(clips stay on this device)</small>'), switchEl(settings.studioCam!==false, on=>{ settings.studioCam=on; if(on) camConsentMark(); saveSettings(); camConsentInfo(info); })));
    sy.appendChild(info); camConsentInfo(info); }
  { const info=el('p','phint micconsent'); info.id='micConsent'; const txt=()=>{ const t=tr('Tiếng của bé chỉ nằm trong máy này. Giọng vui khi xem lại chỉ là hiệu ứng cho vui – giọng vui không làm giọng bé ẩn danh.','Your child\'s voice stays on this device. Fun voices on playback are just for fun – they do not make your child\'s voice anonymous.'), at=settings.micConsentAt;
      info.textContent=at && settings.studioMic!==false ? t+' '+tr('Đã bật ngày ','Turned on ')+new Date(at).toLocaleDateString(LANG==='en' ? 'en-GB' : 'vi-VN')+'.' : t; };   // bản 178
    /* bản 188: 🔍 Kiểm tra Studio – bố mẹ bấm, chụp màn hình gửi lại. Chạy trong cú bấm (xin quyền, AudioContext), không gửi gì ra ngoài */
    { const out=el('pre','pdiag'); out.hidden=true; const b=el('button','pbtn','🔍 '+tr('Kiểm tra Studio','Check Studio'));
      b.onclick=()=>{ out.hidden=false; out.textContent=''; const L=t=>{ out.textContent+=t+'\n'; };
        const AC=window.AudioContext || window.webkitAudioContext; let ac=null, acS='';
        try{ if(AC){ ac=new AC(); acS=ac.state; } }catch(e){ acS='lỗi '+e.name; }
        const gp=(navigator.mediaDevices && navigator.mediaDevices.getUserMedia) ? navigator.mediaDevices.getUserMedia({video:true, audio:true}) : Promise.reject(new Error('không có getUserMedia'));
        (async()=>{
          L('Bản: '+APP_VERSION); try{ L('CACHE: '+(await caches.keys()).filter(k=>/be-hoc-vui/.test(k)).join(', ')); }catch(e){ L('CACHE: ?'); }
          L('Màn hình chính (standalone): '+(navigator.standalone===true || (window.matchMedia && matchMedia('(display-mode: standalone)').matches) ? 'có' : 'không'));
          L('isSecureContext: '+window.isSecureContext+' · getUserMedia: '+!!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia)+' · MediaRecorder: '+!!window.MediaRecorder);
          L('recMime: '+(typeof Studio==='object' ? Studio.recMime() || '(không – chỉ chụp ảnh)' : '?')+' · mp4: '+(window.MediaRecorder && MediaRecorder.isTypeSupported ? MediaRecorder.isTypeSupported('video/mp4') : '?')+' · webm: '+(window.MediaRecorder && MediaRecorder.isTypeSupported ? MediaRecorder.isTypeSupported('video/webm') : '?'));
          for(const n of ['camera','microphone']){ try{ const p=await navigator.permissions.query({name:n}); L('Quyền '+n+': '+p.state); }catch(e){ L('Quyền '+n+': (máy không cho xem)'); } }
          L('Cài đặt: camera '+(settings.studioCam!==false ? 'bật' : 'tắt')+' · micro '+(settings.studioMic!==false ? 'bật' : 'tắt'));
          const ios=(navigator.userAgent.match(/OS (\d+)_(\d+)/) || []).slice(1).join('.'); L('iOS: '+(ios || '(không phải iOS)')+' · audioSession: '+(navigator.audioSession ? navigator.audioSession.type : '(không có)'));
          L('Âm thanh app: '+(typeof actx!=='undefined' && actx ? actx.state : 'chưa tạo')+' · âm thanh Studio: '+(typeof Studio==='object' && Studio.audio ? Studio.audio.ctx.state : 'chưa tạo'));
          if(typeof Studio==='object') L('Studio: '+(Studio.live ? 'đang mở' : 'đóng')+' · clip: '+(Studio.rec ? Studio.rec.state : '-')+' · nhảy: '+(typeof StudioDance==='object' && StudioDance.live ? 'đang mở' : 'không')+' · micro: '+((Studio.state.stream ? Studio.state.stream.getAudioTracks() : []).map(t=>t.readyState+(t.enabled ? ' bật' : ' tắt')+(t.muted ? ' câm' : '')).join(', ') || 'không có track'));
          try{ const s=await gp; const a=s.getAudioTracks(), v=s.getVideoTracks(); L('Xin {video, audio}: được – '+v.length+' hình, '+a.length+' tiếng'+(a[0] ? ' ('+a[0].label+')' : ''));
            if(a[0]){ a[0].enabled=false; const x=a[0].enabled; a[0].enabled=true; L('Bật/tắt micro: '+(!x && a[0].enabled ? 'được' : 'không')); } s.getTracks().forEach(t=>t.stop()); }
          catch(e){ L('Xin {video, audio}: LỖI '+((e && e.name) || '')+' '+((e && e.message) || '')); }
          if(ac){ try{ await ac.resume(); }catch(e){} L('AudioContext: '+acS+' → '+ac.state); try{ ac.close(); }catch(e){} } else L('AudioContext: '+(acS || 'không có'));
          const E=ErrLog.all(); L('Lỗi JS gần nhất ('+E.length+'):'); E.slice().reverse().forEach(x=>L('  '+new Date(x.at).toLocaleTimeString('vi-VN')+' '+(x.where||'')+' – '+x.msg));
          L(tr('Xong. Bố mẹ chụp màn hình phần này gửi lại nhé.','Done. Take a screenshot of this.')); })().catch(e=>L('Lỗi: '+e));
      };
      /* Thử micro 3 giây: so hai đường thu – thẳng vào MediaRecorder (như KidRec) và qua Web Audio (như Studio). Chỉ đo số byte, không lưu, không phát */
      const t3=el('button','pbtn','🎤 '+tr('Thử micro 3 giây','Test mic 3 s'));
      t3.onclick=()=>{ out.hidden=false; const L=t=>{ out.textContent+=t+'\n'; }; const AC=window.AudioContext || window.webkitAudioContext; const ac=AC ? new AC() : null; if(ac) ac.resume().catch(()=>{});
        try{ if(navigator.audioSession) navigator.audioSession.type='play-and-record'; }catch(e){}
        const rec3=st=>new Promise(res=>{ try{ const mr=new MediaRecorder(st), ch=[]; mr.ondataavailable=e=>{ if(e.data && e.data.size) ch.push(e.data); }; mr.onstop=()=>res(ch.reduce((a,b)=>a+b.size, 0)+' byte'); mr.start(500); setTimeout(()=>{ try{ mr.stop(); }catch(e){ res('lỗi dừng'); } }, 3000); setTimeout(()=>res('không kết thúc'), 5000); }catch(e){ res('LỖI '+e.name); } });
        L('— Thử micro 3 giây: bố mẹ nói vài câu…');
        navigator.mediaDevices.getUserMedia({audio:true}).then(async s=>{
          let wa='không có Web Audio'; const p1=rec3(s);
          if(ac && ac.createMediaStreamDestination){ const d=ac.createMediaStreamDestination(); ac.createMediaStreamSource(s).connect(d); wa=await rec3(d.stream); }
          L('Thu thẳng: '+(await p1)+' · qua Web Audio ('+(ac ? ac.state : '-')+'): '+wa); s.getTracks().forEach(t=>t.stop()); if(ac) ac.close().catch(()=>{});
          try{ if(navigator.audioSession) navigator.audioSession.type='playback'; }catch(e){} })
        .catch(e=>L('Xin micro: LỖI '+e.name));
      };
      sy.append(row(tr('🎤 Thử micro 3 giây <small>(so thu thẳng và thu qua Web Audio)</small>','Test mic 3 s'), t3));
      sy.append(row(tr('🔍 Kiểm tra camera, micro, âm thanh của Studio <small>(chụp màn hình gửi lại khi Studio có lỗi)</small>','🔍 Check Studio camera, mic and sound'), b)); sy.appendChild(out);
      sy.append(row(tr('Chế độ chẩn đoán Studio <small>(hiện chữ nhỏ ở góc khi chạm)</small>','Studio diagnostic mode'), switchEl(!!settings.studioDiag, on=>{ settings.studioDiag=on; saveSettings(); }))); }
    sy.append(row(tr('🎤 Cho bé dùng micro trong 🎬 Studio','🎤 Let the child use the microphone in 🎬 Studio'), switchEl(settings.studioMic!==false, on=>{ settings.studioMic=on; if(on) settings.micConsentAt=Date.now(); saveSettings(); txt(); })));
    sy.appendChild(info); txt();
    sy.append(row(tr('🎭 Giọng đóng vai khi xem lại clip <small>(bé tự chọn, mặc định giọng thật; tắt khi bé đang tập phát âm hay trị liệu ngôn ngữ)</small>','🎭 Character voices on clip playback <small>(child chooses, real voice by default; turn off during speech practice or therapy)</small>'), switchEl(settings.studioVoiceFx!==false, on=>{ settings.studioVoiceFx=on; saveSettings(); }))); }
  sy.append(row(tr('Kiểu dáng cho bé lớn (lớp 4–9) <small>(lời khen ngắn, không pháo hoa, bạn đồng hành ít nói)</small>','Grown-up style for grades 4–9 <small>(short praise, no confetti, quieter buddy)</small>'), switchEl(settings.grownStyle!==false, on=>{ settings.grownStyle=on; saveSettings(); Grown.sync(); })));
  sy.append(row(tr('Bạn Gấu 🐻 nói chuyện','Bear buddy 🐻'), switchEl(settings.mascot, on=>{ settings.mascot=on; saveSettings(); })));
  const sa=sec('🗣️ '+tr('Giọng đọc','Voice'),'sound');
  /* bản 220: tốc độ khi học theo từng bé – 100 / 90 / 80 (mặc định MN–lớp 5) / 70%; đọc lại lần 2 câu ngắn (mặc định MN–lớp 3) */
  const demo=()=>{ stopSpeech(); unlockAudio(); const g0=currentGame; currentGame='viet'; say(tr('Bé nghe đọc thế này nhé: con mèo.','Listen like this: cat.')); currentGame=g0; };
  sa.append(row(tr('Tốc độ đọc khi học <small>(dạy đọc tiếng Việt, tiếng Anh, chữ cái, phát âm – cả giọng AI và giọng máy; lời khen vẫn đọc thường. Lưu riêng từng bé)</small>','Reading speed in lessons <small>(per child; praise stays normal)</small>'),
    selectEl([[1,'100%'],[0.9,'90%'],[0.8,tr('80% (chậm, rõ)','80% (slow, clear)')],[0.7,tr('70% (rất chậm)','70% (very slow)')]], Learn.pct(), v=>{ store.set('readPct', +v); demo(); })));
  sa.append(row(tr('Đọc lại lần 2 <small>(chữ cái, từ, cụm ngắn đang học được đọc thêm một lần, nghỉ ~0,6 giây)</small>','Say it twice <small>(letters, words, short phrases repeated once)</small>'),
    switchEl(Learn.twice(), on=>{ store.set('readTwice', on); })));
  sa.append(row(tr('Tốc độ đọc','Speech speed'), selectEl([[0.7,tr('Chậm','Slow')],[0.85,tr('Vừa','Normal')],[1,tr('Nhanh','Fast')]], settings.rate, v=>{ settings.rate=+v; saveSettings(); say(tr('Xin chào bé!','Hello there!')); })));
  sa.append(row(tr('Cao độ giọng','Voice pitch'), selectEl([['',tr('Tự nhiên','Natural')],['0.6',tr('Rất trầm','Very low')],['0.8',tr('Trầm','Low')],['1.25',tr('Cao (dễ thương)','High (cute)')]], settings.pitch||'', v=>{ settings.pitch=v; saveSettings(); unlockAudio(); say(tr('Chào bé! Bé muốn chơi trò gì nào?','Hello! What do you want to play?')); })));
  if(LANG==='vi'){   // bản 197: chỉ còn giọng AI (mặc định, tự tải ngầm) và giọng của máy – bỏ giọng thu sẵn mp3
    const opts=[['ai','✨ Giọng AI – đọc mọi câu (mặc định, tải ngầm ~80 MB một lần)'], ['off','Giọng của máy']];
    const hear=()=>{ unlockAudio(); say('Chào bé! Bé muốn chơi trò gì nào?'); };
    const pv=el('button','pbtn','▶ Nghe thử'); pv.id='voicePreview'; pv.onclick=hear;
    const vw=el('span'); vw.style.cssText='display:flex;flex-wrap:wrap;align-items:center;gap:6px;min-width:0;max-width:100%'; vw.append(selectEl(opts, settings.voicePack==='ai' ? 'ai' : 'off', v=>{ settings.voicePack=v; saveSettings(); AIVoice.prepare(); hear(); renderParent(); }), ' ', pv);
    sa.append(row('Giọng đọc tiếng Việt <small>(giọng AI chưa sẵn sàng thì đọc bằng giọng của máy)</small>', vw));
    if(settings.voicePack==='ai'){   // giọng AI: trạng thái tải / sẵn sàng / lỗi
      const st=el('span'); st.id='aiVoiceStatus';
      const show=s=>{ st.textContent = s.ready ? '✅ Giọng AI đã sẵn sàng'+(s.loadMs ? ` (lần mở app này nạp mất ${Math.max(1,Math.round(s.loadMs/1000))} giây)` : '') : s.loading ? (s.stored ? '⏳ Đang nạp giọng AI vào bộ nhớ (mỗi lần mở app nạp một lần)…' : `⬇️ Đang tải ngầm ${s.pct}% (chỉ tải lúc ở màn hình chính, bé vẫn chơi bình thường)`)
        : s.err ? '⚠️ Giọng AI lỗi, đang đọc giọng của máy: '+s.err : (A2HS.holdDownload() ? '⏳ Sẽ tải khi bé mở app từ biểu tượng ngoài màn hình chính (khỏi tải 2 lần)' : '⏳ Sẽ tải ngầm khi về màn hình chính'); };
      AIVoice.onchange=show; show(AIVoice.status());
      const rm=el('button','pbtn','🗑️ Xoá giọng AI'); rm.onclick=async()=>{ await AIVoice.remove(); settings.voicePack='off'; saveSettings(); renderParent(); };
      const w=el('span'); w.append(st, ' ', rm); sa.append(row('Giọng AI <small>(Piper, chạy ngay trong máy, dùng được offline)</small>', w));
    } else     { // các trò hỏi đáp đọc bằng giọng máy: chỉ ngay chỗ này cách có giọng máy hay (iPhone/iPad: Linh Nâng cao)
      const dv=Voices.best('vi'), good=Voices.isGood(dv);
      const hb=el('button','pbtn', good ? '▶ Nghe giọng máy' : '✨ Cài giọng Linh Nâng cao'); hb.id='deviceVoiceTip';
      hb.onclick=good ? ()=>{ unlockAudio(); say('Bé ơi, năm cộng ba bằng mấy?'); } : showVoiceHelp;
      sa.append(row(good ? `Đang đọc bằng giọng máy: <b>${dv.name}</b> (giọng hay, chuẩn dấu)`
        : `Đang đọc bằng giọng máy${dv?': <b>'+dv.name+'</b> (bản rút gọn)':''}. <small>Tải giọng <b>Linh Nâng cao</b> miễn phí trong Cài đặt của iPhone/iPad để câu hỏi đọc hay và chuẩn dấu hơn, dùng được cả khi không có mạng.</small>`, hb)); }
  }
  const vv=Voices.best(LANG);
  const test=el('button','pbtn','▶ '+tr('Nghe thử','Test'));
  test.onclick=()=>{ unlockAudio(); stopSpeech(); speakRaw(tr('Xin chào bé! Một, hai, ba. Con mèo kêu meo meo.','Hello! One, two, three. The cat says meow.'), LANG, {noAI:true}); };   // thử giọng của máy
  const mine=Voices.list.filter(v=>(v.lang||'').toLowerCase().replace('_','-').startsWith(LANG));
  if(mine.length>1){
    const opts=[['',tr('Tự chọn giọng tốt nhất','Pick the best automatically')], ...mine.map(v=>[v.name, v.name+(v.localService?'':tr(' (cần mạng)',' (online)'))])];
    sa.append(row(tr('Giọng đọc','Voice'), selectEl(opts, (settings.voices||{})[LANG]||'', v=>{ settings.voices=Object.assign({},settings.voices,{[LANG]:v}); saveSettings(); unlockAudio(); say(tr('Bé ơi, con mèo kêu meo meo.','Hello! The cat says meow.')); renderParent(); })));
  }
  sa.append(row(tr('Giọng của máy đang dùng: ','Device voice in use: ')+`<b>${vv?vv.name:tr('⚠️ Chưa có giọng phù hợp','⚠️ No matching voice')}</b>`, test));
  { /* 🇺🇸🇬🇧 bản 180: giọng tiếng Anh – bố mẹ chọn Anh-Mỹ / Anh-Anh (IPA đổi theo); Anh-Mỹ đọc bằng giọng AI chạy trong máy (Piper, tải ngầm một lần) */
    const st=el('span','enpackst'); st.id='enVoiceStatus';
    const show=s=>{ if(!s) s=AIVoiceEn.status(); st.textContent = s.err==='space' ? tr('⚠️ Máy hết chỗ cho giọng thứ hai (~65 MB) – đang đọc giọng máy. Có thể xoá bớt một giọng bên dưới.','⚠️ Not enough space for a second voice (~65 MB) – using the device voice.')
      : settings.enAI===false ? tr('Đang dùng giọng của máy','Using the device voice')
      : s.ready ? tr('✅ Giọng AI tiếng Anh đã sẵn sàng','✅ English AI voice ready') : s.stored && !s.loading ? tr('✅ Đã tải (~65 MB) – nạp khi bé vào trò tiếng Anh','✅ Downloaded (~65 MB) – loads when an English game opens')
      : s.loading && s.pct ? tr(`⬇️ Đang tải ngầm ${s.pct}% (~65 MB, một lần)`,`⬇️ Downloading ${s.pct}% (~65 MB, once)`)
      : s.loading ? tr('⏳ Đang chuẩn bị giọng…','⏳ Preparing the voice…')   // TA1: chỉ báo nhỏ khi đang nạp giọng : s.err ? '⚠️ '+tr('Giọng AI lỗi, đang đọc giọng máy','AI voice error, using device voice')
      : tr('⏳ Sẽ tải ngầm khi về màn hình chính (~65 MB, một lần)','⏳ Will download on the home screen (~65 MB, once)'); };
    const EnAcc=()=>settings.enAccent==='uk' ? 'uk' : 'us';
    const hear=el('button','pbtn','▶ '+tr('Nghe thử','Test')); hear.onclick=()=>{ unlockAudio(); stopSpeech(); speakRaw('Hello! I see a cat. The cat is orange.', 'en'); };
    const sel=selectEl([['us','🇺🇸 '+tr('Anh-Mỹ','American')],['uk','🇬🇧 '+tr('Anh-Anh','British')]], EnAcc(), v=>{ settings.enAccent=v; saveSettings(); AIVoiceEn.switchAccent(); show(); listV(); });
    sel.id='enAccent'; const w=el('span'); w.style.cssText='display:flex;flex-wrap:wrap;align-items:center;gap:6px'; w.append(sel, hear, st);
    sa.append(row(tr('Giọng tiếng Anh <small>(phiên âm IPA đổi theo giọng)</small>','English accent <small>(IPA follows the accent)</small>'), w));
    sa.append(row(tr('Giọng AI tiếng Anh <small>(Piper, chạy ngay trong máy, offline; đọc mọi câu – tắt thì dùng giọng của máy)</small>','English AI voice <small>(Piper, on-device, offline; off = device voice)</small>'), switchEl(settings.enAI!==false, on=>{ settings.enAI=on; saveSettings(); if(on) AIVoiceEn.prepare(); show(); })));
    /* bản 186: hai giọng AI tiếng Anh nằm cùng trên máy; mỗi giọng một nút xoá riêng, không tự xoá giọng nào */
    const vl=el('div','envoices'); vl.id='enVoices';
    const listV=async()=>{ vl.innerHTML=''; for(const [k, v] of Object.entries(AIVoiceEn.VOICES)){ const has=await AIVoiceEn.storedOf(v); if(!has) continue;
      const r=el('span','envoice'); r.dataset.v=v; r.append(el('span', null, (k==='uk' ? '🇬🇧 ' : '🇺🇸 ')+tr('Giọng AI '+(k==='uk' ? 'Anh-Anh' : 'Anh-Mỹ')+' đã tải (~65 MB)', (k==='uk' ? 'British' : 'American')+' AI voice downloaded (~65 MB)')));
      const b=el('button','pbtn','🗑 '+tr('Xoá giọng này','Delete')); b.onclick=async()=>{ await AIVoiceEn.removeVoice(v); listV(); show(); }; r.appendChild(b); vl.appendChild(r); } };
    sa.append(row(tr('Giọng AI tiếng Anh trên máy','English AI voices on this device'), vl)); listV();
    AIVoiceEn.onchange=s=>{ show(s); if(s && s.stored && !vl.querySelector('[data-v="'+AIVoiceEn.ID+'"]')) listV(); }; show();
    /* PHIM0: phụ đề, câu tiếng Việt theo tuổi (tự động), số phim mỗi ngày, phim đã xem */
    const auto3=v=>v===true ? 'on' : v===false ? 'off' : (v || 'auto'), O3=[['auto',tr('Tự động theo tuổi','Auto by age')],['on',tr('Luôn bật','Always on')],['off',tr('Tắt','Off')]];
    sa.append(row(tr('🎬 Phim: phụ đề tiếng Anh <small>(tự động: mầm non tắt – chạm tranh từ khoá để nghe nghĩa; từ lớp 1 bật)</small>','🎬 Films: English captions <small>(auto: off for preschool, on from grade 1)</small>'), selectEl(O3, auto3(settings.enCap), v=>{ settings.enCap=v; saveSettings(); })));
    sa.append(row(tr('🎬 Phim: câu tiếng Việt <small>(tự động: bật ở lớp 4–7, còn lại tắt)</small>','🎬 Films: Vietnamese line <small>(auto: on for grades 4–7)</small>'), selectEl(O3, auto3(settings.enSubVi), v=>{ settings.enSubVi=v; saveSettings(); })));
    /* GC1 (bản 222): phim dừng hỏi bé – Thường ≤ 2–3 lần mỗi tập / Ít 1 lần / Không dừng (nhân vật hỏi rồi tự trả lời). Lưu theo bé; chế độ tối luôn không dừng */
    sa.append(row(tr('🎬 Phim dừng hỏi bé <small>(chế độ tối luôn không dừng. Lưu riêng từng bé)</small>','🎬 Films pause to ask <small>(never in dark mode; per child)</small>'), selectEl([['normal',tr('Thường (2–3 lần mỗi tập)','Normal (2–3 per episode)')],['few',tr('Ít (1 lần mỗi tập)','Few (once per episode)')],['off',tr('Không dừng','Never pause')]], store.get('filmAsk','normal'), v=>{ store.set('filmAsk', v); })));
    sa.append(row(tr('🍿 Số phim tối đa mỗi ngày','🍿 Films per day'), selectEl([[0,tr('Không giới hạn','No limit')],[1,'1'],[2,'2'],[3,'3'],[5,'5']], +settings.enFilmMax || 0, v=>{ settings.enFilmMax=+v; saveSettings(); })));
    { const V=store.get('enFilmViews', {}) || {}, ids=Object.keys(V).sort((a, b)=>V[b]-V[a]);
      const fl=el('div','pfilms'); fl.id='filmsWatched'; fl.innerHTML=ids.length ? ids.slice(0, 20).map(id=>{ const t=EN_TOPICS.find(x=>x.id===id), m=/^(.+)-film(\d+)$/.exec(id), t2=!t && m && EN_TOPICS.find(x=>x.id===m[1]); return `<span>${t ? t.ic+' '+enSp(t.en) : t2 ? t2.ic+' '+enSp(t2.en)+' · '+tr('phim ','film ')+m[2] : id}: <b>${V[id]}</b> ${tr('lần','×')}</span>`; }).join(' · ') : tr('Bé chưa xem phim nào.','No films watched yet.');
      sa.append(row(tr('🍿 Phim đã xem <small>(số lần xem, cả xem lại)</small>','🍿 Films watched <small>(views, incl. re-watches)</small>'), fl)); }
    sa.append(row(tr('➕ Tiếng Anh lớp 7–12: thêm phần Mở rộng <small>(cấu trúc ngoài sách của lớp, mặc định tắt)</small>','➕ English grades 7–12: add the Extension lane <small>(off-book structures, off by default)</small>'), switchEl(settings.enExtra===true, on=>{ settings.enExtra=on; saveSettings(); })));   // bản 187
    sa.append(row(tr('🌍 Thế giới tiếng Anh đọc chậm, rõ <small>(chậm hơn khoảng 30%, nghỉ giữa câu)</small>','🌍 English world: slow, clear voice <small>(about 30% slower, pauses between sentences)</small>'), switchEl(settings.enSlow===true || (settings.enSlow!==false && levelNum()<4), on=>{ settings.enSlow=on; saveSettings(); })));
    sa.append(row(tr('Tự đọc câu hỏi tiếng Anh <small>(mầm non – lớp 5; lớp 6+ tự chạm 🔊 để nghe)</small>','Read English questions aloud <small>(preschool – grade 5; grade 6+ tap 🔊)</small>'), switchEl(settings.enAutoRead!==false, on=>{ settings.enAutoRead=on; saveSettings(); }))); }
  if(!vv) { const h=el('button','pbtn','❓ '+tr('Cách cài giọng','How to install')); h.onclick=showVoiceHelp; sa.append(row('', h)); }
  else if(LANG==='vi' && !Voices.isGood(vv)) {
    const h=el('button','pbtn','✨ '+tr('Cài giọng hay hơn','Better voice')); h.onclick=showVoiceHelp;
    sa.append(row(tr('Giọng này là bản rút gọn, đọc thanh điệu chưa chuẩn lắm','This is a compact voice and may mispronounce tones'), h)); }
  if(LANG==='vi'){
    const inp=el('input'); inp.type='text'; inp.value=settings.callName||'bé'; inp.maxLength=16; inp.placeholder='con'; inp.style.cssText='width:9em;padding:8px 12px;border-radius:12px;border:2px solid var(--sh);font:inherit;background:var(--card);color:var(--text)';
    const tb=el('button','pbtn','▶'); const apply=()=>{ settings.callName=inp.value.trim()||'con'; saveSettings(); };
    inp.onchange=apply; tb.onclick=()=>{ apply(); unlockAudio(); say('Chào bé! Bé muốn chơi trò gì nào?'); };
    const w=el('span'); w.append(inp,' ',tb);
    sa.append(row(`Gọi ${kidCur().av} ${kidCur().name||'bé'} là <small>(chỉ cho bé này; bé khác đổi ở nút hình đại diện ngoài màn hình chính)</small>`, w));
  }
  if(LANG==='vi'){   // thử các cách đọc để tìm cách giọng máy đọc đúng
    const lab=el('div','chips');
    [['A','bé',{}],['B','Bé',{}],['C','bé',{rate:1}],['D','bé',{noVoice:true}],['E','em bé',{}],['F','Bé giỏi lắm!',{}],['G','bé ơi',{}],['H','bé.',{rate:0.7}]].forEach(([k,t,o])=>{
      const b=el('button','pbtn',`${k} · ${t}`); b.onclick=()=>{ unlockAudio(); stopSpeech(); speakRaw(t,'vi',o); }; lab.appendChild(b); });
    const det=el('details','padv'); det.appendChild(el('summary',null,tr('🧪 Nâng cao: thử cách đọc của giọng máy','Advanced: speech test')));
    det.appendChild(lab); sa.appendChild(det);
  }

  /* thống kê */
  const ss=sec('🧠 '+tr('Bé đã học được gì (từ trước tới nay)','Learning progress (all time)'),'prog');
  ss.append(row(tr(`Tổng số sao: <b>⭐ ${stars}</b>`, `Total stars: <b>⭐ ${stars}</b>`)));
  { const q=Quest.today(), d7=playDays7();   // bản 79: không hiện chuỗi ngày (vắng là mất); chỉ đếm số ngày có chơi trong 7 ngày qua
    ss.append(row(tr(`Bé có chơi <b>${d7}/7 ngày</b> trong tuần qua · Nhiệm vụ hôm nay: <b>${q.ids.filter(id=>q.done.includes(id)).length}/${q.ids.length}</b>`,
      `Played <b>${d7} of the last 7 days</b> · Today's quests: <b>${q.ids.filter(id=>q.done.includes(id)).length}/${q.ids.length}</b>`))); }
  /* bản 91: chỉ số đáng xem – dừng tự nhiên, đúng ngay lần đầu ở câu mới gặp (không phải số phút) */
  if(typeof Metrics!=='undefined'){ const m=Metrics.summary(14), pc=a=>a[0]+a[1] ? Math.round(a[0]/(a[0]+a[1])*100)+'%' : '–', box=el('div','metrics');
    box.append(el('h3','mtitle','📊 '+tr('Chỉ số đáng xem (14 ngày)','Signals worth watching (14 days)')));
    box.append(row(tr(`Dừng ở chỗ dừng tự nhiên (hết lượt, hết truyện, chơi tự do): <b>${pc(m.stop)}</b> <small>(${m.stop[0]}/${m.stop[0]+m.stop[1]} lần)</small>`,
      `Stopped at a natural point (end of round, end of story, free play): <b>${pc(m.stop)}</b> <small>(${m.stop[0]}/${m.stop[0]+m.stop[1]})</small>`)));
    box.append(row(tr(`Đúng ngay lần đầu – câu <b>mới gặp</b>: <b>${pc(m.fresh)}</b> <small>(${m.fresh[0]+m.fresh[1]} câu)</small> · câu đã gặp: <b>${pc(m.seen)}</b> <small>(${m.seen[0]+m.seen[1]} câu)</small>`,
      `Right first time – <b>new</b> questions: <b>${pc(m.fresh)}</b> <small>(${m.fresh[0]+m.fresh[1]})</small> · seen before: <b>${pc(m.seen)}</b> <small>(${m.seen[0]+m.seen[1]})</small>`)));
    box.append(el('p','phint',tr('Chơi nhiều phút hơn không làm bé học tốt hơn. Đáng mừng là khi bé dừng êm ở cuối lượt, và đúng được cả những câu chưa từng gặp – đó mới là bé hiểu bài, không phải nhớ câu.',
      'More minutes do not mean more learning. Good signs: your child stops calmly at the end of a round, and gets new, never-seen questions right – that is understanding, not memorising.')));
    ss.append(box); }
  Object.entries(GAMES).forEach(([id,g])=>{
    const r=stats.games[id]; if(!r) return;
    const tot=r.right+r.wrong, pct=tot?Math.round(r.right/tot*100):0;
    ss.append(row(`${g.ic} ${tr(g.vi,g.en)}`, el('div',null,`✅ ${r.right} · ❌ ${r.wrong} · <b>${pct}%</b>`)));
  });
  const due=Object.values(stats.known).filter(v=>v.due && v.due<=Date.now() && v.bad>0).length;
  if(due) ss.append(row(tr(`📅 Hôm nay có <b>${due}</b> mục đến hạn ôn — game sẽ tự hỏi lại khi bé chơi.`, `📅 <b>${due}</b> items are due for review — the games will ask them again.`)));
  const known=Object.entries(stats.known);
  const good=known.filter(([,v])=>v.ok>=2 && v.ok>v.bad), weak=known.filter(([,v])=>v.bad>=2 && v.bad>=v.ok);
  ss.append(el('h3',null,'🌟 '+tr('Bé đã biết','Knows well')));
  const c1=el('div','chips'); good.slice(0,120).forEach(([,v])=>c1.appendChild(el('span','chip',`${v.e} ${v.label}`))); if(!good.length) c1.textContent=tr('Chưa có — bé chơi thêm nhé!','Nothing yet — keep playing!'); ss.append(c1);
  ss.append(el('h3',null,'📌 '+tr('Cần ôn thêm','Needs practice')));
  const c2=el('div','chips'); weak.slice(0,80).forEach(([,v])=>c2.appendChild(el('span','chip weak',`${v.e} ${v.label}`))); if(!weak.length) c2.textContent='👍'; ss.append(c2);

  /* điểm yếu theo chủ đề (14 ngày) — bấm luyện thì mở đúng môn, đúng lớp, chỉ chủ đề đó */
  const sw=sec('🎯 '+tr('Điểm yếu (14 ngày qua)','Weak spots (last 14 days)'),'prog');
  const W=Review.weak().filter(w=>!(w.game==='english' && (w.grade==='mn' || +w.grade<=1)));   // bản 181: tiếng Anh mầm non – lớp 1 không gọi là "điểm yếu" (xem mục 🌍 Con đã quen)
  if(!W.length) sw.append(el('p',null,tr('Chưa có — bé làm tốt lắm! 👍','Nothing yet — great job! 👍')));
  W.forEach(w=>{ const G=GAMES[w.game]; if(!G) return;
    const r=el('div','weakrow'), gl=w.grade==='mn'?tr('Mầm non','Preschool'):tr('Lớp '+w.grade,'Grade '+w.grade);
    r.append(el('div','weakinfo',`<b>${G.ic} ${tr(G.vi,G.en)} · ${gl}</b><br>${w.topic} — ${tr('sai','missed')} <b>${w.bad}</b> · ${tr('đúng','right')} ${w.ok}`));
    const b=el('button','btn small',tr('🎯 Luyện chủ đề này','🎯 Practise this')); b.onclick=()=>{ sfx.tap(); closeParent(); Review.practice(w); };
    r.append(b); sw.append(r); });

  /* 🌍 bản 181: tiếng Anh – tiến bộ chỉ bố mẹ thấy: từ đã quen theo chủ đề, khoảnh khắc làm được, một gợi ý mỗi tuần */
  if(typeof EnSeen==='object'){ const se=sec('🌍 '+tr('Tiếng Anh: con đã quen','English: words your child knows'),'prog'); se.id='pEnSeen';
    const lv=levelNum(), need=lv>=1 ? 4 : 3, all=EnSeen.list();
    se.append(el('p','psmall', tr(`“Quen rồi” ✅ = gặp khoảng ${EnSeen.KNOWN} lần trong ít nhất ${need} ngày khác nhau. Con không thấy số này – đây chỉ cho bố mẹ.`, `“Known” ✅ = met about ${EnSeen.KNOWN} times on at least ${need} different days. Your child never sees these numbers.`)));
    if(!all.length) se.append(el('p',null,tr('Con chưa gặp từ tiếng Anh nào trong 🌍 Thế giới tiếng Anh.','No English words met yet in 🌍 English world.')));
    const inTopic=new Set();
    EN_TOPICS.forEach(t=>{ const ws=t.words.map(w=>w[1]).filter(w=>EnSeen.n(w)>0); if(!ws.length) return; ws.forEach(w=>inTopic.add(w));
      const k=ws.filter(w=>EnSeen.known(w, lv)).length, r=el('div','enseenrow');
      r.append(el('b',null, `${t.ic} ${t.en} · ${tr(t.vi, t.en)} — ${tr('quen','known')} ${k}/${t.words.length}`));
      const box=el('div','enseenw'); ws.forEach(w=>{ const g=EnSeen.get(w); box.appendChild(el('span','enw'+(EnSeen.known(w, lv) ? ' known' : ''), `${w} <small>${g.n} ${tr('lần','×')} · ${g.d} ${tr('ngày','d')}</small>${EnSeen.known(w, lv) ? ' ✅' : ''}`)); });
      r.appendChild(box); se.appendChild(r); });
    const rest=all.filter(([w])=>!inTopic.has(w)).slice(0, 30); if(rest.length){ const box=el('div','enseenw'); rest.forEach(([w, g])=>box.appendChild(el('span','enw', `${w} <small>${g.n} · ${g.d}${tr('ng','d')}</small>`))); se.append(el('b',null,tr('Từ khác','Other words')), box); }
    /* GC1 phần 2 (bản 223): 🎬 kệ poster các tập con đã xem – không đếm, không chuỗi ngày; mỗi tập một câu gợi trò chuyện. Nạp kịch bản khi bố mẹ mở */
    if(typeof EnScene==='object'){ const seen=store.get('enScn', {}) || {}; if(Object.keys(seen).length){ const dp=el('details','pfilms'); dp.appendChild(el('summary',null,'🎬 '+tr('Phim con đã xem – gợi ý trò chuyện','Films watched – talk ideas')));
      dp.addEventListener('toggle', ()=>{ if(!dp.open || dp.dataset.on) return; dp.dataset.on='1'; const lv=levelNum(), F=lv===0 ? ['mn'] : ['mn', 'g'+Math.max(1, lv-1), 'g'+lv];
        Promise.all([...new Set(F)].map(f=>EnScene.load(f))).then(()=>{ const box=el('div','pfgrid'); const L=EnScene.all().filter((x, i, A)=>x && x.id && A.indexOf(x)===i && EnScene.seen(EnScene.key(x))>0);
          L.forEach(x=>{ const t=EN_TOPICS.find(y=>y.id===x.topic), keys=(x.keys || []).slice(0, 4).join(', ');
            const ask=x.tips && x.tips[0] ? x.tips[0] : tr(`Hỏi con: “Trong phim có gì nhỉ?” – để con kể bằng tiếng Việt, gợi lại từ tiếng Anh: ${keys}.`, `Ask: “What was in the film?” – let them tell you; recall: ${keys}.`);
            const c=el('div','pfcard', `<img alt=""><b>${x.title ? enSp(x.title) : (t ? t.en : x.id)}</b><small>💬 ${ask}</small>`); box.appendChild(c); EnScene.coverLater(c.querySelector('img'), x); });
          if(!L.length) box.appendChild(el('p','psmall', tr('Chưa có phim nào.','No films yet.'))); dp.appendChild(box); }); });
      se.appendChild(dp); } }
    const M=store.get('enMoments', []) || []; if(M.length){ se.append(el('b',null,'🌟 '+tr('Khoảnh khắc con làm được','Moments')));
      M.slice(0, 5).forEach(m=>se.append(el('p','psmall', tr(`Con nghe và chọn đúng “${m.w}” ngay lần đầu ở 3 ngày khác nhau`, `Picked “${m.w}” right first time on 3 different days`)+` · ${new Date(m.t).toLocaleDateString(LANG==='vi' ? 'vi-VN' : 'en-GB')}`))); }
    const wk=Math.floor(Date.now()/(7*864e5)); se.append(el('p','entip', '💡 '+tr('Gợi ý tuần này: ','This week: ')+EN_WEEK_TIPS[wk % EN_WEEK_TIPS.length]));
    /* bản 182: tiếng Anh lớp 1 – học kỳ, chữ tiếng Anh, bảng tra sách (chỉ ở đây; màn của bé không bao giờ hiện tên hay số Unit) */
    if(lv>=1){ const ts=el('select'); ts.id='enTerm'; [['auto',tr('Tự động theo tháng','Auto (by month)')],['1',tr('Học kỳ 1 – nghe và nói','Term 1 – listen & speak')],['2',tr('Học kỳ 2 – thêm chữ cái','Term 2 – add letters')]].forEach(([v, t])=>{ const o=el('option', null, t); o.value=v; ts.appendChild(o); });
      ts.value=String(settings.enTerm||'auto'); ts.onchange=()=>{ settings.enTerm=ts.value==='auto' ? 'auto' : +ts.value; saveSettings(); };
      se.append(row(tr('Học kỳ tiếng Anh lớp 1','Grade 1 English term')+` <small>(${tr('đang là học kỳ','now term')} ${enTerm()})</small>`, ts));
      se.append(row(tr('Hiện chữ tiếng Anh <small>(học kỳ 1 chữ nhỏ dưới tranh; tắt thì chỉ nghe)</small>','Show English words <small>(small in term 1; off = listen only)</small>'), switchEl(settings.enShowText!==false, on=>{ settings.enShowText=on; saveSettings(); })));
      const G=EN_TOPICS.filter(t=>t.lvl===1 && t.ref); if(G.length){ const d=el('details','enref'); d.id='pEnRef';
        d.appendChild(el('summary', null, '📚 '+tr('Con học bài nào ở trường thì mở chủ đề nào?','Which topic matches the school book?')));
        const U=a=>(a||[]).map(x=>typeof x==='number' ? x : tr('phần mở đầu','intro')).join(', ');
        G.forEach(t=>d.appendChild(el('p','psmall', `${t.ic} <b>${t.vi}</b> — Global Success 1: Unit ${U(t.ref.gs)}${t.ref.ss && t.ref.ss.length ? ` · i-Learn Smart Start 1: ${t.ref.ss.every(x=>typeof x==='number') ? 'Unit ' : ''}${U(t.ref.ss)}` : ''}`)));
        /* bản 185: con đang học Unit mấy ở trường → chủ đề tương ứng lên đầu (🏫), không khoá chủ đề khác */
        const bk=settings.enBook||{}, bs=el('select'), us=el('select'); bs.id='enBook'; us.id='enUnit';
        [['', tr('— chưa chọn —','— none —')],['gs','Global Success 1'],['ss','i-Learn Smart Start 1']].forEach(([v, t])=>{ const o=el('option', null, t); o.value=v; bs.appendChild(o); });
        const fillU=()=>{ us.innerHTML=''; const n=bs.value==='ss' ? 10 : 16; for(let i=1;i<=n;i++){ const o=el('option', null, 'Unit '+i); o.value=String(i); us.appendChild(o); } us.disabled=!bs.value; };
        bs.value=bk.b||''; fillU(); if(bk.u) us.value=String(bk.u);
        const saveB=()=>{ settings.enBook=bs.value ? {b:bs.value, u:+us.value} : null; saveSettings(); };
        bs.onchange=()=>{ fillU(); saveB(); }; us.onchange=saveB;
        const ub=el('div','prow'); ub.append(el('div','lbl', tr('Con đang học bài nào ở trường? <small>(chủ đề tương ứng có 🏫 và lên đầu danh sách)</small>','Which unit at school? <small>(the matching topic gets 🏫 and moves first)</small>')), bs, us); d.appendChild(ub);
        d.appendChild(el('p','psmall', tr('App tự đặt tên chủ đề và tự viết truyện, chant – không chép sách. Thứ tự theo chủ đề gần gũi nên khác thứ tự sách.','Topic names, stories and chants are the app\'s own – nothing is copied from the books.')));
        se.appendChild(d); }
      /* bản 185: "10 phút cùng con" – mỗi chủ đề năm bước bằng tiếng Việt, nếu cả nhà rảnh. Không nhắc giờ, không giao bài */
      const C=EN_TOPICS.filter(t=>t.lvl===1 && t.story); if(C.length){ const d2=el('details','enref'); d2.id='pEn10';
        d2.appendChild(el('summary', null, '👨‍👩‍👧 '+tr('10 phút cùng con – nếu cả nhà rảnh','10 minutes together – if you have time')));
        C.forEach(t=>{ const c=el('div','en10'); c.dataset.id=t.id; c.appendChild(el('b', null, `${t.ic} ${t.vi}`));
          const play=el('button','pbtn','🔊 '+tr('Nghe truyện','Play story')); play.onclick=()=>{ stopSpeech(); const L=t.story.pages.map(p=>enSp(p[3])); (function nx(i){ if(i<L.length) Promise.resolve(speakRaw(L[i], 'en')).then(()=>setTimeout(()=>nx(i+1), 500)); })(0); };
          const tpr=(t.tpr||[])[0], tb=el('button','pbtn','🔊 '+(tpr||'')); tb.onclick=()=>{ stopSpeech(); speakRaw(tpr, 'en'); };
          const tip=(t.story.tips||[])[0], slip=t.slip ? t.slip[1] : '';
          const ol=el('ol','en10s');
          const li=(html, btn)=>{ const x=el('li', null, html); if(btn) x.appendChild(btn); ol.appendChild(x); };
          li(tr('Cùng nghe truyện “','Listen to “')+t.story.vi+'” (2 '+tr('phút','min')+'). ', play);
          li(tr('Hỏi con: ','Ask: ')+(tip ? tip[1] : ''));
          if(tpr) li(tr('Chơi động tác với đồ thật trong nhà: ','Play with real things at home: ')+'<i>'+tpr+'</i> ', tb);
          li(tr('Để con dạy lại bố mẹ một từ. Bố mẹ cố tình nói sai: ','Let your child teach you a word. Say it wrong on purpose: ')+'<i>“'+slip+'”</i>'+tr(' – để con sửa.',' – let them fix it.'));
          li(tr('Khen cụ thể (“Con chỉ đúng rồi!”), không sửa phát âm.','Praise something specific; don\'t correct pronunciation.'));
          c.appendChild(ol); d2.appendChild(c); });
        /* bản 186: gợi ý của hoạt cảnh 🎬 – nạp kịch bản khi bố mẹ mở mục này */
        d2.addEventListener('toggle', ()=>{ if(!d2.open || d2.dataset.sc || typeof EnScene!=='object') return; d2.dataset.sc='1'; EnScene.load('g1').then(()=>C.forEach(t=>{ const sc=EnScene.of(t.id), c=d2.querySelector('.en10[data-id="'+t.id+'"]'); if(sc && c && sc.tips) c.appendChild(el('p','psmall en10sc', '🎬 '+sc.tips.join(' · '))); })); });
        se.appendChild(d2); } } }

  /* 🐢 bản 208: nhật ký đơ – app ghi lúc màn hình đứng ≥ 1,5 giây hoặc giọng AI quá giờ; bố mẹ chép gửi cho người làm app */
  if(typeof FreezeLog==='object'){ const sf=sec('🐢 '+tr('Nhật ký đơ','Freeze log'),'sys'); sf.id='pFreeze'; const L=FreezeLog.list();
    sf.appendChild(el('p','phint', tr('App tự ghi lúc màn hình đứng lâu hơn 1,5 giây hoặc giọng đọc phải chờ quá lâu. Không gửi đi đâu – bố mẹ bấm Chép rồi dán gửi cho người làm app.','The app notes when the screen freezes over 1.5 s or the voice takes too long. Nothing is sent – copy and share it with the app maker.')));
    if(!L.length) sf.appendChild(el('p', null, '✅ '+tr('Chưa thấy lần đơ nào.','No freezes recorded.')));
    else { const pre=el('pre','pdiag'); pre.textContent=L.slice(-10).reverse().map(x=>FreezeLog.line(x)).join('\n'); sf.appendChild(el('p', null, tr(`Đã ghi ${L.length} lần (10 lần gần nhất):`, `${L.length} recorded (latest 10):`))); sf.appendChild(pre);
      const row=el('div','fbrow'), cp=el('button','pbtn','📋 '+tr('Chép','Copy')), cl=el('button','pbtn','🧹 '+tr('Xoá nhật ký','Clear'));
      cp.onclick=async()=>{ const txt=FreezeLog.text(); try{ await navigator.clipboard.writeText(txt); cp.textContent='✅ '+tr('Đã chép','Copied'); }catch(e){ prompt(tr('Chép đoạn này:','Copy this:'), txt); } };
      cl.onclick=()=>{ sfx.tap(); FreezeLog.clear(); pre.remove(); cl.remove(); cp.remove(); sf.appendChild(el('p', null, '✅ '+tr('Đã xoá.','Cleared.'))); };
      row.append(cp, cl); sf.appendChild(row); } }

  /* 🔬 DO1 (bản 203): đo hai nhóm từ – chỉ bố mẹ mở, không nhắc; kết quả dạng chữ, không phần trăm */
  if(typeof EnProbe==='object'){ const sp=sec('🔬 '+tr('Tiếng Anh: app có giúp con học từ không?','English: is the app helping?'),'prog'); sp.id='pEnProbe';
    const p=EnProbe.get(), go=(lb)=>{ const b=el('button','pbtn', lb); b.onclick=async()=>{ sfx.tap(); b.disabled=true; const ok=await EnProbe.begin(); b.disabled=false;
      if(!ok){ b.after(el('p','phint', tr('Con đã gặp gần hết từ của cấp này, chưa đủ từ mới để đo. Bố mẹ đo khi con lên cấp mới nhé.','Not enough new words to measure at this level yet.'))); return; }
      closeParent(); openGame('enprobe'); }; return b; };
    sp.appendChild(el('p', null, tr('So hai nhóm từ con chưa biết: nhóm con sẽ gặp trong app 3 tuần tới, và nhóm app tạm giữ lại. Con chơi "Chỉ tranh" khoảng 3 phút bây giờ và sau 3 tuần. Con không thấy đúng sai hay điểm.',
      'Compare two groups of new words: words your child will meet in the app over the next 3 weeks, and words the app holds back. Your child plays "Point to it" for about 3 minutes now and again in 3 weeks. No right/wrong or scores are shown.')));
    if(!p || !p.t0) sp.appendChild(go('▶️ '+tr('Bắt đầu đo','Start')));
    else { EnProbe.lines(p).forEach(t=>sp.appendChild(el('p','penprobe', t)));
      if(!p.t3){ const d=new Date(p.start+'T00:00:00'); d.setDate(d.getDate()+EnProbe.DAYS);
        if(EnProbe.due()) { sp.appendChild(el('p','penprobe', '📅 '+tr('Đến lúc đo lần 2.','Time for the second check.'))); sp.appendChild(go('▶️ '+tr('Đo lần 2','Second check'))); }
        else sp.appendChild(el('p','phint', tr('Đo lần 2 từ ngày ','Second check from ')+d.toLocaleDateString(LANG==='en' ? 'en-GB' : 'vi-VN')+'.')); }
      else { sp.appendChild(el('p','penprobe penverdict', '💡 '+EnProbe.verdict(p)));
        const row2=el('div','fbrow'), cp=el('button','pbtn','📋 '+tr('Chép kết quả','Copy result')), txt=EnProbe.copyText(p);
        cp.onclick=async()=>{ try{ await navigator.clipboard.writeText(txt); cp.textContent='✅ '+tr('Đã chép','Copied'); }catch(e){ prompt(tr('Chép dòng này:','Copy this:'), txt); } };
        const again=el('button','pbtn','🔁 '+tr('Đo đợt mới','New round')); again.onclick=()=>{ sfx.tap(); EnProbe.reset(); renderParent(); };
        row2.append(cp, again); sp.appendChild(row2);
        sp.appendChild(el('p','phint', tr('Muốn giúp người làm app? Dán dòng vừa chép vào mục "Góp ý" (Google Form). Dòng này chỉ có số, không có tên con.','Want to help? Paste the copied line into the Feedback form. It only has numbers, no names.'))); } } }

  /* ảnh & giọng */
  const sm=sec('📷 '+tr('Ảnh thật & giọng thu của bố mẹ','Your own photos & voice'),'media');
  sm.append(el('p',null,tr('Chụp ảnh đồ vật thật trong nhà (con mèo, quả táo…) và thu giọng bố mẹ đọc tên. Game sẽ dùng ảnh và giọng này thay cho hình vẽ và giọng máy. Mọi thứ chỉ lưu trên máy này, chơi offline được.',
    'Take photos of real things at home and record your own voice saying their names. The game will use them instead of the drawings and computer voice. Everything stays on this device and works offline.')));
  if(!window.isSecureContext) sm.append(el('p',null,'⚠️ '+tr('Thu âm cần mở game bằng địa chỉ https:// (ví dụ Netlify). Ảnh thì dùng được ngay.','Recording needs the game opened via https://. Photos work anyway.')));
  const list=el('div');
  const pickCat=selectEl(CATS.map((c,i)=>[i, c.ic+' '+catName(c)]), 0, v=>fill(+v));
  sm.append(row(tr('Nhóm','Group'), pickCat), list);
  function fill(ci){
    list.innerHTML='';
    CATS[ci].items.forEach(a=>{
      const r=el('div','mrow');
      const pv=el('div','mpic',pic(a[0])), name=el('div','mname',nm(a));
      const fi=el('input'); fi.type='file'; fi.accept='image/*'; fi.hidden=true;
      const bPhoto=el('button','pbtn','📷 '+tr('Ảnh','Photo')), bRec=el('button','pbtn','🎤 '+tr('Thu','Record')),
            bPlay=el('button','pbtn','▶'), bDel=el('button','pbtn','🗑️');
      const refresh=()=>{ pv.innerHTML=pic(a[0]); bPlay.hidden=!Media.voice(vkey(a[0])); bDel.hidden=!(Media.photo(a[0])||Media.voice(vkey(a[0]))); };
      bPhoto.onclick=()=>fi.click();
      fi.onchange=async()=>{ const f=fi.files[0]; if(!f) return; try{ await Media.set(a[0],'photo', await squareJpeg(f)); refresh(); }catch(e){ alert(tr('Không lưu được ảnh.','Could not save the photo.')); } };
      bRec.onclick=()=>recordVoice(vkey(a[0]), bRec, refresh);
      bPlay.onclick=()=>{ unlockAudio(); playVoice(a[0]); };
      bDel.onclick=async()=>{ if(!confirm(tr('Xoá ảnh và giọng thu của mục này?','Delete photo and recording for this item?'))) return; await Media.set(a[0],'photo',null); await Media.set(vkey(a[0]),'voice',null); refresh(); };
      r.append(pv,name,bPhoto,bRec,bPlay,bDel,fi); list.appendChild(r); refresh();
    });
  }
  fill(0);

  /* xoá */
  feedbackSection(sec('💬 '+tr('Góp ý & báo lỗi','Feedback & bug reports'),'sys'));
  const si=sec('ℹ️ '+tr('Thông tin','About'),'sys');
  si.append(row(tr('Phiên bản game','Game version'), el('span',null,APP_VERSION)));
  si.append(row(tr('Hình cờ (máy không có sẵn), hình Ghép hình gỗ','Flag images (fallback), wooden puzzle pictures'), el('span','credit','Twemoji © Twitter, CC BY 4.0 · Twemoji Country Flags © TalkJS, MIT')));
  { /* bản 180: ghi công & giấy phép (file đầy đủ trong thư mục licenses/) */
    const cr=sec('📜 '+tr('Ghi công & giấy phép','Credits & licences'),'sys'); cr.id='pCredits';
    [['Piper TTS (Rhasspy / OHF-Voice) – '+tr('giọng AI tiếng Việt và tiếng Anh','Vietnamese and English AI voices'),'MIT'],
     ['Kristin – '+tr('giọng AI tiếng Anh (dữ liệu LibriVox, Bryce Beattie)','English AI voice (LibriVox data, Bryce Beattie)'),tr('dữ liệu công cộng','public domain data')],
     ['onnxruntime-web © Microsoft','MIT'],
     ['eSpeak NG – '+tr('đổi chữ ra âm cho giọng AI','phonemizer for the AI voices'),'GPL-3.0'],
     ['CMUdict © Carnegie Mellon University – '+tr('phiên âm IPA Anh-Mỹ','American IPA'),'BSD 2-Clause'],
     ['Twemoji © Twitter – '+tr('hình cờ, hình ghép','flags, puzzle pictures'),'CC BY 4.0'],
     ['CEFR-J Wordlist (Tono Laboratory, TUFS) – '+tr('danh sách từ để kiểm truyện tiếng Anh','word list for checking English stories'),tr('dùng có ghi nguồn','used with attribution')]].forEach(([a, b])=>cr.append(row(a, el('span','credit', b)))); }
  si.append(row(tr('Bé đang chơi','Current kid'), el('span',null,`${kidCur().av} ${kidCur().name||tr('Bé','Kid')}`)));
  const sr=sec('🧹 '+tr('Làm lại từ đầu','Reset'),'sys');
  const rb=el('button','pbtn','🗑️ '+tr('Xoá sao và thống kê học tập','Clear stars and progress'));
  rb.onclick=()=>{ if(!confirm(tr('Xoá hết sao và thống kê?','Clear all stars and progress?'))) return;
    stars=0; store.set('stars',0); stats.games={}; stats.known={}; store.set('stats',stats); showStars(); renderParent(); };
  sr.append(rb);
}
/* ảnh: cắt vuông giữa, thu nhỏ 512px, nén JPEG */
function squareJpeg(file){
  return new Promise((res,rej)=>{
    const u=URL.createObjectURL(file), im=new Image();
    im.onload=()=>{
      const s=Math.min(im.naturalWidth, im.naturalHeight), c=document.createElement('canvas'); c.width=c.height=512;
      c.getContext('2d').drawImage(im,(im.naturalWidth-s)/2,(im.naturalHeight-s)/2,s,s,0,0,512,512);
      URL.revokeObjectURL(u); c.toBlob(b=>b?res(b):rej(new Error('blob')),'image/jpeg',0.85);
    };
    im.onerror=()=>{ URL.revokeObjectURL(u); rej(new Error('img')); };
    im.src=u;
  });
}
let recorder=null;
async function recordVoice(key, btn, done){
  if(recorder){ recorder.stop(); return; }
  if(!window.isSecureContext || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder){
    alert(tr('Máy/trình duyệt này chưa cho thu âm. Hãy mở game bằng địa chỉ https:// trên Safari.','Recording is not available here. Open the game via https:// in Safari.')); return;
  }
  try{
    const stream=await navigator.mediaDevices.getUserMedia({audio:true});
    const mime=['audio/mp4','audio/webm','audio/ogg'].find(m=>MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(m))||'';
    const r=new MediaRecorder(stream, mime?{mimeType:mime}:undefined), chunks=[];
    recorder=r; btn.classList.add('rec'); btn.textContent='⏹ '+tr('Dừng','Stop');
    r.ondataavailable=e=>{ if(e.data && e.data.size) chunks.push(e.data); };
    r.onstop=async()=>{
      stream.getTracks().forEach(t=>t.stop()); recorder=null;
      btn.classList.remove('rec'); btn.textContent='🎤 '+tr('Thu','Record');
      if(chunks.length){ await Media.set(key,'voice',new Blob(chunks,{type:r.mimeType||mime||'audio/mp4'})); done(); }
    };
    r.start(); setTimeout(()=>{ if(recorder===r) r.stop(); }, 6000);
  }catch(e){ recorder=null; alert(tr('Chưa được phép dùng micro.','Microphone permission was denied.')); }
}
function showVoiceHelp(){
  const p=popup(`<div class="word">🗣️ ${tr('Cài giọng đọc','Install a voice')}</div>
  <p>${tr(
   `<b>iPad / iPhone:</b> Cài đặt → Trợ năng → Nội dung được đọc → Giọng nói → <b>Tiếng Việt</b> → tải giọng <b>Linh</b> (bản Nâng cao đọc hay hơn). Sau đó mở lại game.<br><br>
    <b>Máy tính Windows — không bắt buộc, chọn 1 trong 2:</b><br>
    • Mở game bằng <b>Microsoft Edge</b>: có sẵn giọng tiếng Việt HoaiMy/NamMinh (cần có mạng), không phải cài gì.<br>
    • Dùng <b>Google Chrome</b>: Chrome không có giọng tiếng Việt riêng mà dùng giọng của Windows → vào Cài đặt Windows → Thời gian & ngôn ngữ → Ngôn ngữ → Thêm ngôn ngữ <b>Tiếng Việt</b> (tick "Giọng nói / Speech") → khởi động lại Chrome.<br><br>
    <b>Android:</b> Cài đặt → Hỗ trợ tiếp cận → Chuyển văn bản thành giọng nói → Google → tải Tiếng Việt.<br><br>
    Hoặc bố mẹ tự thu giọng trong mục 📷 Ảnh thật & giọng thu.`,
   `<b>iPad / iPhone:</b> Settings → Accessibility → Spoken Content → Voices → <b>English</b> → download an Enhanced voice (e.g. Samantha, Ava). Then reopen the game.<br><br>
    <b>Windows:</b> use <b>Microsoft Edge</b>, or Settings → Time & language → Speech → Add voices.<br><br>
    <b>Android:</b> Settings → Accessibility → Text-to-speech → Google → install voice data.`)}</p>`, null, {calm:true});
  p.querySelector('.card').onclick=e=>e.stopPropagation();
}

/* ---------- báo cáo tuần: thời gian, trò chơi, đúng/sai, so với tuần trước, gợi ý ---------- */
/* 14 ngày gần nhất: mỗi trò bé mở mấy lần, chơi mấy phút, trong mấy ngày. Xếp theo số lần mở vì đó là thứ bé tự chọn. */
function favData(days=14){
  const keys=[...Array(days)].map((_,i)=>{ const d=new Date(); d.setDate(d.getDate()-i); return todayKey(d); }), o={};
  keys.forEach(k=>{ const op=(stats.open||{})[k]||{}, pl=(stats.play||{})[k]||{};
    new Set([...Object.keys(op), ...Object.keys(pl)]).forEach(g=>{ if(!GAMES[g]) return; const x=o[g]||(o[g]={id:g, opens:0, sec:0, days:0}); x.opens+=+op[g]||0; x.sec+=+pl[g]||0; x.days++; }); });
  return Object.values(o).filter(x=>x.opens || x.sec).sort((a,b)=>b.opens-a.opens || b.sec-a.sec);
}
function favReport(box){
  const L=favData();
  if(!L.length){ box.appendChild(el('p','favnone', tr('Chưa có số liệu. Bảng này sẽ hiện sau khi bé chơi vài ngày.','No data yet. This fills in after a few days of play.'))); return; }
  const mx=Math.max(1, ...L.map(x=>x.opens)), list=el('div','rbars favbars');
  L.slice(0,8).forEach(x=>{ const G=GAMES[x.id];
    list.appendChild(el('div','rbar',`<span class="rn">${G.ic} ${tr(G.vi,G.en)}</span><span class="rt"><i style="width:${Math.max(4,x.opens/mx*100)}%"></i></span><span class="rv">${x.opens} ${tr('lần','×')} · ${Math.round(x.sec/60)}′ · ${x.days} ${tr('ngày','d')}</span>`)); });
  box.appendChild(list);
  const top=L[0], G=GAMES[top.id], door=homeLayout().find(d=>d.ids.includes(top.id));
  box.appendChild(el('p','favtip', tr(`Bé tự mở <b>${G.ic} ${G.vi}</b> nhiều nhất`+(door?` (cửa ${door.ic} ${door.vi})`:'')+`. Bố mẹ thử hỏi bé thích gì ở trò này, rồi cùng bé chơi một lượt nhé.`, `Your child opens <b>${G.ic} ${G.en}</b> the most. Ask what they like about it and play a round together.`)));
  box.appendChild(el('p','favnote', tr('Số liệu này chỉ nằm trên máy, không gửi đi đâu; giữ 35 ngày gần nhất.','These numbers stay on this device and are kept for 35 days.')));
}
function weeklyReport(box){
  const dayList=(off)=>[...Array(7)].map((_,i)=>{ const d=new Date(); d.setDate(d.getDate()-6-off+i); return todayKey(d); });
  const wk=dayList(0), prev=dayList(7);
  const sum=(keys,f)=>keys.reduce((a,k)=>a+f(k),0);
  const mins=sum(wk,k=>stats.days[k]||0)/60, minsPrev=sum(prev,k=>stats.days[k]||0)/60;
  const active=wk.filter(k=>(stats.days[k]||0)>=60).length;
  const res=(keys)=>{ const o={}; keys.forEach(k=>{ const d=(stats.res||{})[k]; if(d) Object.entries(d).forEach(([g,[r,w]])=>{ const x=o[g]||(o[g]=[0,0]); x[0]+=r; x[1]+=w; }); }); return o; };
  const R=res(wk), RP=res(prev);
  const play={}; wk.forEach(k=>{ const d=(stats.play||{})[k]; if(d) Object.entries(d).forEach(([g,s])=>play[g]=(play[g]||0)+s); });
  const tot=Object.values(R).reduce((a,[r,w])=>[a[0]+r,a[1]+w],[0,0]);
  const pct=tot[0]+tot[1] ? Math.round(tot[0]/(tot[0]+tot[1])*100) : null;
  const arrow=(a,b)=> b==null||a==null ? '' : a>b+3 ? ' <span class="up">▲</span>' : a<b-3 ? ' <span class="down">▼</span>' : ' <span class="eq">●</span>';
  const cards=el('div','rcards');
  const card=(ic,big,lab)=>cards.appendChild(el('div','rcard',`<div class="ric">${ic}</div><div class="rbig">${big}</div><div class="rlab">${lab}</div>`));
  card('⏱️', Math.round(mins)+tr(' phút',' min')+arrow(mins,minsPrev), tr('tuần này','this week'));
  card('📅', active+'/7', tr('ngày có chơi','days played'));
  card('🎯', pct==null?'—':pct+'%', tr('trả lời đúng','correct answers'));
  card('📖', Object.keys(storyDone? storyDone():{}).length, tr('truyện đã đọc','stories read'));
  const artC=card('🖼️', '…', tr('tranh đã tô','pictures colored'));
  card('📒', (typeof stickerCount==='function'?stickerCount():0)+'', tr('sticker','stickers'));
  if(typeof Art!=='undefined') Art.list().then(l=>{ const b=cards.querySelectorAll('.rcard')[4]; if(b) b.querySelector('.rbig').textContent=l.length; });
  box.appendChild(cards);
  // thời gian theo trò
  const ent=Object.entries(play).filter(([g])=>GAMES[g]).sort((a,b)=>b[1]-a[1]);
  if(ent.length){
    box.appendChild(el('h3',null,'🎮 '+tr('Bé chơi gì nhiều nhất','Most played')));
    const mx=ent[0][1], list=el('div','rbars');
    ent.slice(0,8).forEach(([g,s])=>{ const G=GAMES[g], r=R[g], p=r&&(r[0]+r[1])?Math.round(r[0]/(r[0]+r[1])*100):null, rp=RP[g], pp=rp&&(rp[0]+rp[1])?Math.round(rp[0]/(rp[0]+rp[1])*100):null;
      list.appendChild(el('div','rbar',`<span class="rn">${G.ic} ${tr(G.vi,G.en)}</span><span class="rt"><i style="width:${Math.max(4,s/mx*100)}%"></i></span><span class="rv">${Math.max(1,Math.round(s/60))}′${p!=null?' · '+p+'%'+arrow(p,pp):''}</span>`)); });
    box.appendChild(list);
  }
  // gợi ý cho bố mẹ
  const tips=[];
  const weakG=Object.entries(R).filter(([g,[r,w]])=>GAMES[g] && r+w>=8 && r/(r+w)<0.7).sort((a,b)=>a[1][0]/(a[1][0]+a[1][1])-b[1][0]/(b[1][0]+b[1][1]))[0];
  if(weakG){ const G=GAMES[weakG[0]]; tips.push(tr(`Bé còn hay nhầm ở <b>${G.ic} ${G.vi}</b>. Bố mẹ ngồi chơi cùng bé vài lượt nhé.`, `Your child still struggles with <b>${G.ic} ${G.en}</b>. Try playing it together.`)); }
  const weakItems=Object.values(stats.known).filter(v=>v.bad>=2 && v.bad>=v.ok).sort((a,b)=>b.bad-a.bad).slice(0,6);
  if(weakItems.length) tips.push(tr('Những mục bé hay sai: ','Often missed: ')+weakItems.map(v=>`${v.e} ${v.label}`).join(', ')+'.');
  const learnIds=homeLayout().filter(d=>d.quest==='learn').flatMap(d=>d.ids), learnT=learnIds.reduce((a,g)=>a+(play[g]||0),0), allT=Object.values(play).reduce((a,b)=>a+b,0);
  if(allT>600 && learnT/allT<0.25) tips.push(tr('Tuần này bé chủ yếu chơi vẽ, nhạc và trò chơi. Thử gợi ý bé chơi thêm các trò trong cửa 🔤 Chữ và số và 🌍 Khám phá.', 'Mostly creative play this week. Encourage a few 🔤 Letters & numbers or 🌍 Discover games too.'));
  if(mins>0 && active<=2) tips.push(tr('Chơi đều mỗi ngày 10–15 phút sẽ nhớ lâu hơn chơi dồn một lúc.', 'Short daily sessions (10–15 min) help more than one long session.'));
  if(pct!=null && pct>=90 && tot[0]+tot[1]>=30) tips.push(tr('Bé làm đúng rất nhiều 🎉. Có thể nâng cấp độ cho bé ở nút 🎓.', 'Very high accuracy 🎉. Consider raising the level with the 🎓 button.'));
  if(!mins) tips.push(tr('Tuần này bé chưa chơi. Báo cáo sẽ có khi bé chơi.', 'No play this week yet.'));
  if(tips.length){ box.appendChild(el('h3',null,'💡 '+tr('Gợi ý cho bố mẹ','Tips'))); const ul=el('ul','rtips'); tips.forEach(t=>ul.appendChild(el('li',null,t))); box.appendChild(ul); }
}

/* ---------- SAO LƯU: gom mọi dữ liệu của app vào 1 file .json (không gửi đi đâu) ---------- */
const blob2url = b => new Promise((res,rej)=>{ const r=new FileReader(); r.onload=()=>res(r.result); r.onerror=rej; r.readAsDataURL(b); });
const url2blob = u => fetch(u).then(r=>r.blob());
function idbAll(name, storeName){
  return new Promise(res=>{ if(!window.indexedDB) return res([]);
    const rq=indexedDB.open(name); rq.onerror=()=>res([]);
    rq.onupgradeneeded=()=>{ try{ rq.transaction.abort(); }catch(e){} res([]); };
    rq.onsuccess=()=>{ const db=rq.result; if(!db.objectStoreNames.contains(storeName)){ db.close(); return res([]); }
      const q=db.transaction(storeName).objectStore(storeName).getAll(); q.onsuccess=()=>{ res(q.result||[]); db.close(); }; q.onerror=()=>{ res([]); db.close(); }; };
  });
}
function idbPutAll(name, storeName, keyPath, recs){
  return new Promise(res=>{ if(!window.indexedDB) return res();
    const rq=indexedDB.open(name, 1);
    rq.onupgradeneeded=()=>{ if(!rq.result.objectStoreNames.contains(storeName)) rq.result.createObjectStore(storeName,{keyPath}); };
    rq.onerror=()=>res();
    rq.onsuccess=()=>{ const db=rq.result, t=db.transaction(storeName,'readwrite'), os=t.objectStore(storeName); os.clear(); recs.forEach(r=>os.put(r)); t.oncomplete=()=>{ db.close(); res(); }; t.onerror=()=>{ db.close(); res(); }; };
  });
}
async function packBlobs(recs, fields){
  const out=[];
  for(const r of recs){ const o={...r}; for(const f of fields) if(o[f] instanceof Blob) o[f]={__blob:await blob2url(o[f])}; out.push(o); }
  return out;
}
async function unpackBlobs(recs){
  for(const r of recs) for(const k of Object.keys(r)) if(r[k] && r[k].__blob) r[k]=await url2blob(r[k].__blob);
  return recs;
}
async function makeBackup(){
  const ls={}; for(let i=0;i<localStorage.length;i++){ const k=localStorage.key(i); if(k!=='lastBackup' && k!=='restoreOffer') ls[k]=localStorage.getItem(k); }
  const art=await packBlobs(await idbAll('behocvui-art','art'), ['img','thumb']);
  const media=await packBlobs(await idbAll('behocvui-media','media'), ['photo','voice']);
  return {app:'be-hoc-vui', v:1, at:new Date().toISOString(), version:APP_VERSION, localStorage:ls, art, media};
}
async function restoreBackup(data){
  if(!data || data.app!=='be-hoc-vui' || !data.localStorage) throw new Error('bad');
  localStorage.clear();
  Object.entries(data.localStorage).forEach(([k,v])=>{ try{ localStorage.setItem(k,v); }catch(e){} });
  await idbPutAll('behocvui-art','art','id', await unpackBlobs(data.art||[]));
  await idbPutAll('behocvui-media','media','key', await unpackBlobs(data.media||[]));
}
function backupSection(box){
  const last=+localStorage.getItem('lastBackup')||0, days=last?Math.floor((Date.now()-last)/86400e3):null;
  box.appendChild(el('p',null,tr('Lưu toàn bộ dữ liệu của các bé (hồ sơ, sao, sticker, tranh đã tô, truyện đã đọc, báo cáo, ảnh & giọng bố mẹ thu, cài đặt) vào <b>1 file</b>. Cất file vào iCloud Drive / Tệp, hoặc gửi qua Zalo, AirDrop. Sang máy khác, hoặc lỡ xoá app, chỉ cần bấm <b>Khôi phục</b> và chọn file đó.',
    'Save all data (profiles, stars, stickers, colored pictures, stories, report, your photos & recordings, settings) into <b>one file</b>. Keep it in iCloud Drive/Files or send it via chat/AirDrop. On another device, tap <b>Restore</b> and pick that file.')));
  box.appendChild(el('p',null, last ? tr(`Lần sao lưu gần nhất: <b>${new Date(last).toLocaleDateString('vi-VN')}</b>`+(days>=7?` — ⚠️ đã ${days} ngày, nên sao lưu lại.`:''), `Last backup: <b>${new Date(last).toLocaleDateString()}</b>`+(days>=7?` — ⚠️ ${days} days ago.`:''))
                                    : '⚠️ '+tr('Chưa sao lưu lần nào.','Never backed up.')));
  const bSave=el('button','pbtn','💾 '+tr('Sao lưu','Back up')), bLoad=el('button','pbtn','📂 '+tr('Khôi phục','Restore'));
  const msg=el('div','bkmsg');
  const fi=document.createElement('input'); fi.type='file'; fi.accept='.json,application/json'; fi.hidden=true;
  bSave.onclick=async()=>{
    bSave.disabled=true; msg.textContent='⏳ '+tr('Đang gom dữ liệu…','Collecting…');
    try{
      const data=await makeBackup(), txt=JSON.stringify(data);
      const d=new Date(), name=`be-hoc-vui-${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}.json`;
      const file=new File([txt], name, {type:'application/json'});
      let shared=false;
      if(navigator.canShare && navigator.canShare({files:[file]})){
        try{ await navigator.share({files:[file], title:name}); shared=true; }catch(e){ if(e && e.name==='AbortError'){ msg.textContent=tr('Đã huỷ.','Cancelled.'); bSave.disabled=false; return; } }
      }
      if(!shared){ const a=document.createElement('a'); a.href=URL.createObjectURL(file); a.download=name; document.body.appendChild(a); a.click(); setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); }, 4000); }
      localStorage.setItem('lastBackup', Date.now()); RestoreOffer.off();
      msg.textContent='✅ '+tr(`Đã tạo file ${name} (${Math.max(1,Math.round(txt.length/1024))} KB).`, `Created ${name} (${Math.max(1,Math.round(txt.length/1024))} KB).`);
    }catch(e){ msg.textContent='❌ '+tr('Không sao lưu được: ','Backup failed: ')+(e&&e.message||e); }
    bSave.disabled=false;
  };
  bLoad.onclick=()=>fi.click();
  fi.onchange=async()=>{
    const f=fi.files[0]; fi.value=''; if(!f) return;
    try{
      const data=JSON.parse(await f.text());
      if(data.app!=='be-hoc-vui') throw new Error(tr('Đây không phải file sao lưu của Bé Học Vui','Not a backup file'));
      const kids=(()=>{ try{ return JSON.parse(data.localStorage.profiles||'null'); }catch(e){ return null; } })();
      const who=kids&&kids.length ? kids.map(k=>k.av+' '+(k.name||'bé')).join(', ') : '';
      if(!confirm(tr(`Khôi phục bản sao lưu ngày ${new Date(data.at).toLocaleString('vi-VN')}${who?' ('+who+')':''}?\n\nDữ liệu hiện tại trên máy này sẽ được thay bằng dữ liệu trong file.`,
                     `Restore the backup from ${new Date(data.at).toLocaleString()}${who?' ('+who+')':''}?\n\nCurrent data on this device will be replaced.`))) return;
      msg.textContent='⏳ '+tr('Đang khôi phục…','Restoring…');
      await restoreBackup(data);
      localStorage.setItem('lastBackup', Date.parse(data.at)||Date.now());
      msg.textContent='✅ '+tr('Xong! App sẽ mở lại…','Done! Reloading…');
      setTimeout(()=>location.reload(), 900);
    }catch(e){ msg.textContent='❌ '+tr('Không khôi phục được: ','Restore failed: ')+(e&&e.message||e); }
  };
  const r=el('div','kidrow'); r.append(bSave,bLoad); box.append(r, msg, fi);
}

/* ---------- bố mẹ sắp xếp 5 cửa của màn hình chính (kéo ☰ hoặc ⬆️⬇️, ô chọn chuyển cửa) ---------- */
function homeArrange(host){
  const box=el('div','harr'); host.appendChild(box);
  const state=()=>{ const L=homeLayout(); return {doors:L.map(d=>d.id), ids:Object.fromEntries(L.map(d=>[d.id,[...d.ids]])), custom:L.filter(d=>d.custom).map(d=>d.id)}; };
  const commit=S=>{ saveHomeLayout(S); draw(); };
  const mark=(S,d)=>{ if(!S.custom.includes(d)) S.custom.push(d); };
  const moveDoor=(id,to)=>{ const S=state(), a=S.doors.filter(x=>x!==id); a.splice(Math.max(0,Math.min(to,a.length)),0,id); S.doors=a; commit(S); };
  // chuyển trò: tới cửa `door`, chèn trước trò `before` (null = cuối cửa); `fixed` = bố mẹ chọn chỗ cụ thể
  const moveGame=(id,door,before,fixed)=>{ const S=state(); Object.keys(S.ids).forEach(d=>{ S.ids[d]=S.ids[d].filter(x=>x!==id); });
    const a=S.ids[door], k=before ? a.indexOf(before) : -1; a.splice(k<0 ? a.length : k, 0, id);
    if(fixed) mark(S,door); commit(S); };
  const btn=(cls,txt,on,off)=>{ const b=el('button','pbtn '+cls,txt); b.disabled=!!off; b.onclick=e=>{ e.stopPropagation(); sfx.tap(); on(); }; return b; };
  // kéo bằng tay nắm ☰: thả lên nửa trên = chèn trước, nửa dưới = chèn sau
  const drag=(grip,item,kind)=>{
    let sc=null, st0=0, over=null, hit=null, far=false, py=0, live=false, ldx=0, ldy=0;
    const place=()=>{ item.style.transform=`translate(${ldx}px,${ldy+(sc ? sc.scrollTop-st0 : 0)}px)`; };
    // tự cuộn khi ngón tay ở sát mép khung cuộn (kể cả khi giữ yên)
    const tick=()=>{ if(!live) return; if(sc){ const r=sc.getBoundingClientRect(), v= py<r.top+70 ? -12 : py>r.bottom-70 ? 12 : 0; if(v){ sc.scrollTop+=v; place(); } } requestAnimationFrame(tick); };
    const find=(x,y)=>{ item.style.visibility='hidden'; const e=document.elementFromPoint(x,y); item.style.visibility='';
      if(!e) return null;
      if(kind==='door'){ const d=e.closest('.harr-door'); if(!d || d===item || !box.contains(d)) return null; const r=d.getBoundingClientRect(); return {node:d, after:y>r.top+r.height/2}; }
      const g=e.closest('.harr-game'); if(g && g!==item && box.contains(g)){ const r=g.getBoundingClientRect(); return {node:g, after:y>r.top+r.height/2}; }
      const d=e.closest('.harr-door'); return d && box.contains(d) ? {node:d, end:true} : null; };
    grip.dataset.notap='1';   // tay nắm sắp xếp ở trang bố mẹ: chỉ kéo
    draggable(grip,{
      onStart(){ sc=item.closest('.ppane');
        // kéo cửa: thu gọn mọi cửa chỉ còn tiêu đề để cả 5 cửa nằm trong 1 màn; giữ tay nắm đứng yên dưới ngón tay
        if(kind==='door'){ const y0=grip.getBoundingClientRect().top; box.classList.add('harr-dd'); if(sc) sc.scrollTop+=grip.getBoundingClientRect().top-y0; }
        st0=sc ? sc.scrollTop : 0; item.classList.add('harr-drag'); far=false; ldx=ldy=0; py=grip.getBoundingClientRect().top; live=true; requestAnimationFrame(tick); },
      onMove(dx,dy,ev){
        py=ev.clientY; ldx=dx; ldy=dy; if(Math.abs(dx)>8 || Math.abs(dy)>8) far=true; place();
        hit=find(ev.clientX,ev.clientY); if(over) over.classList.remove('harr-over'); over=hit && hit.node; if(over) over.classList.add('harr-over'); },
      onDrop(x,y){
        live=false; hit=far ? find(x,y) : null; item.classList.remove('harr-drag'); item.style.transform=''; if(over) over.classList.remove('harr-over'); box.classList.remove('harr-dd');
        if(!hit){ draw(); return; }
        const id=item.dataset.id, tid=hit.node.dataset.id;
        if(kind==='door'){ const a=state().doors.filter(x=>x!==id); moveDoor(id, a.indexOf(tid)+(hit.after?1:0)); }
        else if(hit.end){ if(tid===item.closest('.harr-door').dataset.id){ draw(); return; } moveGame(id, tid, null, true); }   // khe trống trong chính cửa của nó: giữ nguyên
        else { const door=hit.node.closest('.harr-door').dataset.id, a=state().ids[door].filter(x=>x!==id), k=a.indexOf(tid)+(hit.after?1:0);
          moveGame(id, door, a[k]||null, true); }
        sfx.tap(); }
    });
  };
  const draw=()=>{
    box.innerHTML='';
    const L=homeLayout(), S=state();
    L.forEach((D,di)=>{
      const dv=el('div','harr-door'); dv.dataset.id=D.id; dv.style.setProperty('--hc', deepBg(D.c));
      const dh=el('div','harr-dh'), grip=el('span','harr-grip','☰');
      dh.append(grip, el('h3',null,`${D.ic} ${tr(D.vi,D.en)}`),
        btn('harr-up','⬆️',()=>moveDoor(D.id,di-1),di===0), btn('harr-down','⬇️',()=>moveDoor(D.id,di+1),di===L.length-1));
      drag(grip,dv,'door');
      const list=el('div','harr-list');
      D.ids.forEach((id,gi)=>{
        const g=GAMES[id], on=settings.enabled[id]!==false, row=el('div','harr-game'); row.dataset.id=id;
        const gg=el('span','harr-grip','☰');
        const t=el('button','gtog'+(on?' on':''),`<span class="gti">${g.ic}</span><span class="gtn">${tr(g.vi,g.en)}</span><span class="gts"></span>`);
        t.onclick=()=>{ const v=!(settings.enabled[id]!==false); settings.enabled[id]=v; if(id==='studio' && v) camConsentMark(); saveSettings(); t.classList.toggle('on',v); sfx.tap();
          if(id==='studio'){ let n=row.querySelector('.camconsent'); if(v){ if(!n){ n=el('p','phint camconsent'); row.appendChild(n); } camConsentInfo(n); } else if(n) n.remove(); camConsentInfo(document.getElementById('camConsent')); } };
        const swap=k=>{ const S2=state(), a=S2.ids[D.id]; [a[gi],a[k]]=[a[k],a[gi]]; mark(S2,D.id); commit(S2); };
        const mv=selectEl(L.map(x=>[x.id,`${x.ic} ${tr(x.vi,x.en)}`]), D.id, v=>{ if(v!==D.id) moveGame(id,v,null,false); });
        mv.classList.add('harr-move'); mv.title=tr('Chuyển sang cửa','Move to door');
        const ctl=el('span','harr-ctl'); ctl.append(btn('harr-up','⬆️',()=>swap(gi-1),gi===0), btn('harr-down','⬇️',()=>swap(gi+1),gi===D.ids.length-1), mv);
        row.append(gg,t,ctl); drag(gg,row,'game'); list.appendChild(row);
      });
      dv.append(dh,list); box.appendChild(dv);
    });
    const rs=el('button','pbtn harr-reset','↺ '+tr('Về mặc định','Reset to default'));
    rs.onclick=()=>{ sfx.tap(); saveHomeLayout(null); draw(); };
    box.appendChild(rs);
  };
  draw();
}

/* Câu gợi ý trò chuyện hôm nay (trang bố mẹ). Ưu tiên: chủ đề bé vừa học hôm nay qua nút Học tiếp → từ bé mới biết → câu chung xoay theo ngày.
   Cùng một ngày luôn ra cùng một câu. */
const TALK_GENERIC = [
  ['Hôm nay con thích trò nào nhất? Vì sao?', 'Which game did you like best today? Why?'],
  ['Con dạy bố mẹ một điều con mới học được nhé!', 'Teach me one thing you learned today!'],
  ['Hôm nay có câu nào khó không? Con đã làm thế nào?', 'Was anything tricky today? What did you do?'],
  ['Con kể cho bố mẹ nghe một câu chuyện con đã đọc nhé!', 'Tell me a story you read!'],
  ['Nếu được vẽ thêm một bức tranh, con sẽ vẽ gì?', 'If you could draw one more picture, what would it be?'],
  ['Con đếm giúp bố mẹ trong nhà mình có mấy cái ghế nhé!', 'Can you count the chairs in our home?'],
  ['Từ tiếng Anh nào con thấy vui tai nhất?', 'Which English word sounds the funniest to you?']];
function talkPrompt(){
  const day=todayKey(), n=[...day].reduce((a,ch)=>a*31+ch.charCodeAt(0)>>>0, 7);
  try{
    const st=Path.state(), done=Object.keys(st.done||{}).filter(k=>st.done[k]===st.day).map(k=>{ const i=k.indexOf('|'), game=k.slice(0,i).split(':')[0]; return {game, topic:k.slice(i+1)}; }).filter(x=>GAMES[x.game] && x.topic);
    if(done.length){ const d=done[n%done.length], G=GAMES[d.game];
      return {src:'topic', text:tr(`Hôm nay con học ${G.vi}: ${d.topic}. Con kể cho bố mẹ nghe con đã làm gì nào?`, `Today you did ${G.en}: ${d.topic}. Can you tell me what you did?`)}; }
    const known=Object.values(stats.known||{}).filter(v=>v && v.label && v.ok>=1);
    if(known.length){ const v=known[n%known.length];
      return {src:'word', text:tr(`Con biết "${v.label}" rồi đấy. Con kể cho bố mẹ nghe về ${v.label} nhé!`, `You know "${v.label}" now. Tell me about it!`)}; }
  }catch(e){}
  const g=TALK_GENERIC[n%TALK_GENERIC.length]; return {src:'generic', text:tr(g[0], g[1])};
}
