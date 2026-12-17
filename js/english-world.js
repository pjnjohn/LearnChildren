'use strict';
/* =========================================================
   🌍 THẾ GIỚI TIẾNG ANH (bản 181) – một nơi trên bản đồ, ba cửa dùng chung kho chủ đề EN_TOPICS
   🎧 Nghe: truyện chữ sáng theo giọng (js/stories.js) + chant có bạn nhảy làm động tác theo phách
   🎮 Chơi: "Bạn nói nhầm" (bé dạy lại bạn đồng hành) + trò Tiếng Anh đã có
   🎤 Nói: thẻ Bé nói tiếng Anh của Studio với từ của chủ đề
   Không chấm điểm, không chuỗi, không phạt. Sổ từ đã gặp (EnSeen) chỉ có số đếm, chỉ bố mẹ xem.
   Nội dung truyện/chant: AI viết, kiểm bằng tools/en_check.mjs (CEFR-J), chủ dự án duyệt. Emoji ≤ Unicode 12.
   Thêm chủ đề: thêm một mục vào EN_TOPICS (từ phải có trong EN_RAW để có IPA và nghĩa), chạy en_check rồi tools/collect_en.mjs + make_voice_en.py.
   ========================================================= */
/* từ: [hình, từ, cụm cho câu "This is …"/"These are …", số nhiều] – hình là emoji, hoặc '#màu' cho chủ đề màu */
const EN_TOPICS = [
  { id:'animals', ic:'🐶', vi:'Con vật', en:'Animals', lvl:'mn', c:'#f6c98a',
    words:[['🐱','cat','a cat',0,['🐾','Vuốt râu mèo','Cat whiskers']],['🐶','dog','a dog',0,['🐕','Vẫy đuôi','Wag your tail']],['🦆','duck','a duck',0,['🦆','Vỗ cánh','Flap your wings']],['🐟','fish','a fish',0,['🌊','Tay bơi như cá','Swim like a fish']],
           ['🐮','cow','a cow',0,['🐂','Làm sừng bò','Cow horns']],['🐷','pig','a pig',0,['🐽','Đẩy mũi heo','Push up your nose']],['🐸','frog','a frog',0,'bounce'],['🐦','bird','a bird',0,['🕊️','Tay bay như chim','Fly like a bird']]],
    story:{ id:'enw-animals', ic:'🐾', vi:'Mình thấy các con vật', en:'I See Animals', color:'#f6c98a',
      tips:[[1,'Hỏi con: “Con chỉ cho mẹ con chó đâu? Tiếng Anh gọi là gì nhỉ?”'],[4,'Bố mẹ cố tình nói sai: “Con này là con mèo, đúng không con?” – để con sửa “frog!”']],
      pages:[
        ['garden',[['🐱',50,62,1.9]],'Mình thấy một con mèo. Meo meo!','I see a cat. Meow!'],
        ['garden',[['🐶',50,62,1.9]],'Mình thấy một con chó. Gâu gâu!','I see a dog. Woof!'],
        ['river', [['🦆',50,60,1.9]],'Mình thấy một con vịt. Cạp cạp!','I see a duck. Quack!'],
        ['mountain',[['🐮',50,62,1.9]],'Mình thấy một con bò. Ò ò!','I see a cow. Moo!'],
        ['river', [['🐸',50,64,1.9]],'Mình thấy một con ếch. Ộp ộp!','I see a frog. Ribbit!'],
        ['garden',[['🐱',20,66,1.1],['🐶',38,66,1.1],['🦆',56,66,1.1],['🐮',74,62,1.1],['🐸',90,70,0.9]],'Mèo, chó, vịt, bò, ếch. Mình yêu các con vật!','Cat, dog, duck, cow, frog. I love animals!']
      ] },
    chant:{ vi:'Con vật kêu', en:'Animal sounds', lines:[
      ['Cat, cat, meow, meow!','Mèo ơi, meo meo!','clap'],
      ['Dog, dog, woof, woof!','Chó ơi, gâu gâu!','stomp'],
      ['Duck, duck, quack, quack!','Vịt ơi, cạp cạp!','wave'],
      ['Frog, frog, jump, jump!','Ếch ơi, nhảy nhảy!','bounce'] ] } },
  { id:'colors', ic:'🎨', vi:'Màu sắc', en:'Colors', lvl:'mn', c:'#c6b6f0',
    words:[['#e53935','red','red',0,['🍎','Chỉ quả táo','Point to an apple']],['#1e88e5','blue','blue',0,['🌊','Tay sóng biển','Make waves']],['#fdd835','yellow','yellow',0,['☀️','Tay mặt trời','Make a sun']],['#43a047','green','green',0,['🌳','Tay làm cây','Be a tree']],
           ['#fb8c00','orange','orange',0,['🍊','Ôm quả cam tròn','Hold a round orange']],['#f48fb1','pink','pink',0,['🌸','Tay nở hoa','Bloom like a flower']],['#8e24aa','purple','purple',0,['🍇','Hái chùm nho','Pick some grapes']]],
    story:{ id:'enw-colors', ic:'🌈', vi:'Màu của mình', en:'My Colors', color:'#c6b6f0',
      tips:[[0,'Hỏi con: “Trong nhà mình có gì màu đỏ? Con chỉ cho mẹ xem!”'],[3,'Bố mẹ cố tình nói sai: “Con cá này màu đỏ, đúng không con?” – để con sửa “blue!”']],
      pages:[
        ['garden',[['🍎',50,60,1.9]],'Mình thấy một quả táo màu đỏ. Đỏ!','I see a red apple. Red!'],
        ['home',  [['🍌',50,60,1.9]],'Mình thấy một quả chuối màu vàng. Vàng!','I see a yellow banana. Yellow!'],
        ['garden',[['🐸',50,64,1.9]],'Mình thấy một con ếch màu xanh lá. Xanh lá!','I see a green frog. Green!'],
        ['sea',   [['🐟',50,66,1.9]],'Mình thấy một con cá màu xanh dương. Xanh dương!','I see a blue fish. Blue!'],
        ['garden',[['🐷',50,62,1.9]],'Mình thấy một con heo màu hồng. Hồng!','I see a pink pig. Pink!'],
        ['garden',[['🍎',18,64,1],['🍌',36,64,1],['🐸',54,66,1],['🐟',72,66,1],['🐷',88,64,1]],'Đỏ, vàng, xanh lá, xanh dương, hồng. Mình yêu màu sắc!','Red, yellow, green, blue, pink. I love colors!']
      ] },
    chant:{ vi:'Màu ơi màu', en:'Color chant', lines:[
      ['Red and blue, red and blue,','Đỏ và xanh dương, đỏ và xanh dương,','clap'],
      ['Yellow, green, and orange too!','Vàng, xanh lá, và cả cam nữa!','wave'],
      ['Pink and purple, look at me!','Hồng và tím, nhìn mình này!','raise'],
      ['Colors, colors, one, two, three!','Màu ơi màu, một, hai, ba!','stomp'] ] } },
  { id:'body', ic:'🙂', vi:'Từ đầu tới chân', en:'Head to toes', lvl:'mn', c:'#9fd8c4',
    words:[['🙂','head','my head',0,['🙆','Hai tay chạm đầu','Touch your head']],['👀','eyes','my eyes',1,['👀','Chỉ vào mắt','Point to your eyes']],['👂','ears','my ears',1,['👂','Kéo nhẹ tai','Touch your ears']],['👃','nose','my nose',0,['👃','Chạm mũi','Touch your nose']],
           ['👄','mouth','my mouth',0,['😮','Há miệng to','Open wide']],['👐','hands','my hands',1,'clap'],['🦶','feet','my feet',1,'stomp']],
    story:{ id:'enw-body', ic:'🧒', vi:'Đây là mình', en:'This Is Me', color:'#9fd8c4',
      tips:[[3,'Chơi chỉ nhanh: bố mẹ nói “nose”, con chạm mũi; bố mẹ nói “ears”, con chạm tai.'],[5,'Bố mẹ cố tình nói sai: chỉ vào tay mình và nói “feet!” – để con sửa “hands!”']],
      pages:[
        ['home',[['🙂',50,58,2]],'Đây là cái đầu của mình.','This is my head.'],
        ['home',[['👀',50,58,2]],'Đây là đôi mắt của mình. Mình nhìn!','These are my eyes. I see!'],
        ['home',[['👂',50,58,2]],'Đây là đôi tai của mình. Mình nghe!','These are my ears. I hear!'],
        ['home',[['👃',50,58,2]],'Đây là cái mũi của mình.','This is my nose.'],
        ['home',[['👄',50,58,2]],'Đây là cái miệng của mình. Mình ăn!','This is my mouth. I eat!'],
        ['garden',[['👐',50,58,2]],'Đây là đôi tay của mình. Vỗ tay, vỗ tay!','These are my hands. Clap, clap!']
      ] },
    chant:{ vi:'Vỗ tay, dậm chân', en:'Clap your hands', lines:[
      ['Clap, clap, clap your hands,','Vỗ, vỗ, vỗ tay nào,','clap'],
      ['Stamp, stamp, stamp your feet,','Dậm, dậm, dậm chân nào,','stomp'],
      ['Shake, shake, shake your hands,','Lắc, lắc, lắc tay nào,','shake'],
      ['Pat, pat, pat your head!','Vỗ, vỗ, vỗ đầu nào!',['🙆','Vỗ đầu','Pat your head']] ] } }
];
/* từ chức năng cơ bản mầm non được dùng thêm trong truyện/chant (tools/en_check.mjs đọc danh sách này) */
const EN_MN_FUNC = ['i','see','a','the','is','it','my','your','this','these','are','and','too','look','at','me','love','hear','eat','one','two','three','clap','stamp','shake','pat','jump','hello','yes','no'];
const enwStory = t => Object.assign({lang:'en', grp:'enworld', glossTap:true, enTopic:t.id}, t.story, { pages:t.story.pages.map(([bg, pic, vi, en])=>({bg, pic, vi, en})) });
const enwPic = (w, cls) => w[0][0]==='#' ? `<span class="${cls||'ewpic'} ewsw" style="background:${w[0]}"></span>` : `<span class="${cls||'ewpic'}">${w[0]}</span>`;
const enwSay = w => (w[3] ? 'These are ' : 'This is ')+w[2]+'!';

/* 📒 sổ từ đã gặp – theo từng bé (KID_KEYS), chỉ số nguyên: {n lần, d số ngày khác nhau, last ngày gặp cuối, f:[đúng ngay lần đầu, số lần hỏi], fd số ngày chọn đúng ngay, fl ngày đúng cuối}
   "Quen rồi" = khoảng 10 lần VÀ ≥ 3 ngày (mầm non) / ≥ 4 ngày (lớp 1+). Không hiện cho bé. */
const EnSeen = {
  KNOWN:10, MAX:600,
  day(){ const d=new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); },
  all(){ const o=store.get('enSeen', {}); return o && typeof o==='object' ? o : {}; },
  save(o){ const ks=Object.keys(o); if(ks.length>this.MAX) ks.sort((a, b)=>String(o[a].last).localeCompare(String(o[b].last))).slice(0, ks.length-this.MAX).forEach(k=>delete o[k]); store.set('enSeen', o); },
  rec(o, w){ w=String(w||'').toLowerCase(); if(!w) return null; let r=o[w]; if(typeof r==='number') r={n:r, d:1, last:''}; if(!r) r={n:0, d:0, last:''}; o[w]=r; return r; },
  add(ws){ const o=this.all(), t=this.day(); [].concat(ws).forEach(w=>{ const r=this.rec(o, w); if(!r) return; r.n++; if(r.last!==t){ r.d++; r.last=t; } }); this.save(o); },
  /* bé được hỏi từ này (nghe rồi chọn): ok = đúng ngay lần đầu */
  ask(w, ok){ const o=this.all(), t=this.day(), r=this.rec(o, w); if(!r) return; r.f=r.f||[0, 0]; r.f[1]++;
    if(ok){ r.f[0]++; if(r.fl!==t){ r.fd=(r.fd||0)+1; r.fl=t; if(r.fd===3) this.moment(w); } } this.save(o); },
  moment(w){ const m=store.get('enMoments', []) || []; m.unshift({w, t:Date.now()}); store.set('enMoments', m.slice(0, 12)); },
  get(w){ const r=this.all()[String(w).toLowerCase()]; return typeof r==='number' ? {n:r, d:1} : (r || {n:0, d:0}); },
  n(w){ return this.get(w).n; }, days(w){ return this.get(w).d; },
  known(w, lv){ const r=this.get(w); return r.n>=this.KNOWN && r.d>=((lv==null ? levelNum() : lv)>=1 ? 4 : 3); },
  /* từ trong câu thuộc chủ đề (truyện, chant) */
  inText(t, text){ const toks=String(text).toLowerCase().match(/[a-z]+/g)||[]; return t.words.map(w=>w[1]).filter(w=>toks.includes(w)); },
  /* sắp từ để chơi: ít ngày gặp trước, rồi tỉ lệ đúng lần đầu thấp */
  order(ws){ return ws.map(w=>{ const r=this.get(w[1]), f=r.f||[0, 0]; return [w, r.d*10 + (f[1] ? f[0]/f[1] : 0.5)*5 + Math.random()]; }).sort((a, b)=>a[1]-b[1]).map(x=>x[0]); },
  list(){ const o=this.all(); return Object.keys(o).map(w=>[w, this.get(w)]).sort((a, b)=>b[1].n-a[1].n || a[0].localeCompare(b[0])); }
};
/* 🌙 truyện tiếng Anh hôm nay (Giờ đi ngủ): cùng một truyện của chủ đề đang học trong 4 tối khác nhau rồi mới đổi chủ đề */
const EnBed = {
  NIGHTS:4,
  on(){ return settings.bedEn!==false && EN_TOPICS.length>0; },
  pick(){ const st=store.get('enBed', null) || {}, ok=t=>t.lvl==='mn' || levelNum()>=+t.lvl, T=EN_TOPICS.filter(ok); if(!T.length) return null;
    let t=T.find(x=>x.id===st.id);
    if(!t || (st.days||[]).length>=this.NIGHTS && !(st.days||[]).includes(EnSeen.day())){ const cur=store.get('enwTopic', ''), i=t ? T.indexOf(t) : -1;
      t=!t && T.find(x=>x.id===cur) || T[(i+1) % T.length]; store.set('enBed', {id:t.id, days:[]}); }
    return t; },
  story(){ const t=this.pick(); return t ? enwStory(t) : null; },
  told(id){ const st=store.get('enBed', null) || {id, days:[]}, d=EnSeen.day(); if(st.id!==id) return; st.days=st.days||[]; if(!st.days.includes(d)) st.days.push(d); store.set('enBed', st); }
};
/* gợi ý mỗi tuần cho bố mẹ (khu bố mẹ) */
const EN_WEEK_TIPS = [
  'Tối nay nghe lại đúng truyện tiếng Anh hôm qua – bé nhớ từ tốt hơn khi nghe cùng một truyện nhiều tối.',
  'Bố mẹ không cần nói tiếng Anh: app đọc, bố mẹ hỏi bằng tiếng Việt “Con chỉ cho mẹ … đâu?”.',
  'Thử cố tình nói sai một từ (“Con mèo này là dog hả con?”) để con sửa – bé rất thích làm cô giáo.',
  'Làm cử chỉ cùng con khi nghe từ (đẩy mũi khi nghe “pig”) – cử chỉ giúp bé nhớ từ.',
  'Mỗi ngày vài phút là đủ. Gặp lại từ ở nhiều ngày khác nhau quan trọng hơn chơi lâu một lần.',
  'Khen cụ thể (“Con nói ‘frog’ rõ ghê!”), không sửa phát âm – bé sẽ tự chỉnh dần khi nghe nhiều.'
];
const enGest = g => !g ? null : Array.isArray(g) ? g : (typeof DANCE_MOVES==='object' && DANCE_MOVES[g]) ? DANCE_MOVES[g].slice(0, 3) : null;

function startEnWorld(stage){
  stage.innerHTML='';
  const root=el('div','ew'); stage.appendChild(root);
  let gen=0, topic=EN_TOPICS.find(t=>t.id===store.get('enwTopic', ''))||null, chantStop=null;
  const lvOk=t=>t.lvl==='mn' || levelNum()>=+t.lvl;
  const head=(txt, back)=>{ const h=el('div','ewhead'); if(back){ const b=el('button','ewback','⬅️'); b.setAttribute('aria-label', tr('Quay lại','Back')); b.onclick=()=>{ sfx.tap(); back(); }; h.appendChild(b); } h.appendChild(el('div','ewtitle', txt)); return h; };
  const pal=(vi, en, speak=true, enLine)=>{ const p=el('div','ewpal'), bub=el('div','ewbub', tr(vi, en)+(enLine ? `<b class="ewen">${enLine}</b>` : '')); p.append(el('span','ewbuddy','🦊'), bub);
    if(speak && !Grown.on()) say(enLine ? [tr(vi, en), {lang:'en', text:enLine}] : tr(vi, en)); return p; };
  const clear=()=>{ gen++; if(chantStop){ chantStop(); chantStop=null; } stopSpeech(); root.innerHTML=''; };

  /* 1. chọn chủ đề – bạn đồng hành dẫn vào */
  function topics(){
    clear(); root.append(head('🌍 '+tr('Thế giới tiếng Anh','English world')), pal('Hello! Mình là cáo. Bé chọn một chủ đề để mình cùng khám phá nhé!','Hello! I\'m Fox. Pick a topic to explore together!', true));
    const g=el('div','ewtopics');
    EN_TOPICS.filter(lvOk).forEach(t=>{ const b=el('button','ewtopic', `<span class="ewti">${t.ic}</span><b>${t.en}</b><small>${LANG==='vi' ? t.vi : ''}</small>`);
      b.dataset.id=t.id; b.style.setProperty('--tc', t.c); b.onclick=()=>{ sfx.boing(); topic=t; store.set('enwTopic', t.id); doors(); }; g.appendChild(b); });
    root.appendChild(g);
  }
  /* 2. ba cửa của chủ đề */
  function doors(){
    clear(); const t=topic;
    root.append(head(`${t.ic} ${t.en}${LANG==='vi' ? ' · '+t.vi : ''}`, topics), pal(`${t.vi}! Bé muốn nghe, chơi hay nói?`, `${t.en}! Listen, play or talk?`, true, t.en));
    const D=[['listen','🎧','Nghe','Listen', listen],['play','🎮','Chơi','Play', play],['talk','🎤','Nói','Talk', talk]], g=el('div','ewdoors');
    D.forEach(([id, ic, vi, en, fn])=>{ const b=el('button','ewdoor ewd-'+id, `<span class="ewdi">${ic}</span><b>${tr(vi, en)}</b><small>${LANG==='vi' ? en : ''}</small>`);
      b.dataset.door=id; b.onclick=()=>{ sfx.boing(); fn(); }; g.appendChild(b); });
    const strip=el('div','ewwords'); t.words.forEach(w=>{ const b=el('button','ewword', enwPic(w)+`<b>${w[1]}</b>`); b.onclick=()=>{ sfx.tap(); stopSpeech(); speakRaw(w[1], 'en'); EnSeen.add(w[1]); }; strip.appendChild(b); });
    root.append(g, strip);
  }
  /* 🎧 Nghe: truyện hoặc chant */
  function listen(){
    clear(); const t=topic;
    root.append(head('🎧 '+tr('Nghe','Listen'), doors), pal('Bé nghe truyện hay hát chant cùng mình?','A story or a chant?', true));
    const g=el('div','ewdoors ewtwo');
    const bs=el('button','ewdoor ewd-story', `<span class="ewdi">📖</span><b>${t.story.en}</b><small>${LANG==='vi' ? t.story.vi : ''}</small>`); bs.dataset.go='story'; bs.onclick=()=>{ sfx.boing(); story(); };
    const bc=el('button','ewdoor ewd-chant', `<span class="ewdi">🎵</span><b>${t.chant.en}</b><small>${LANG==='vi' ? t.chant.vi : ''}</small>`); bc.dataset.go='chant'; bc.onclick=()=>{ sfx.boing(); chant(); };
    g.append(bs, bc); root.appendChild(g);
  }
  function story(){
    clear(); const box=el('div','ewstory'); root.appendChild(box);
    const stop=startStories(box, {story:enwStory(topic), back:()=>{ chantStop=null; if(stop) stop(); listen(); }, noQuiz:true}); chantStop=stop;
  }
  /* chant: 4 dòng theo nhịp nhạc chậm, bạn nhảy làm động tác (thẻ động tác của 💃 Nhảy cùng bạn), đếm 4 phách mỗi dòng. Không chấm điểm */
  function chant(){
    clear(); const t=topic, my=gen, L=t.chant.lines;
    root.append(head('🎵 '+t.chant.en, listen));
    const stagec=el('div','ewchant'), dancer=el('div','ewdancer','<span class="ewbody">🦊</span><span class="ewmove"></span>'), card=el('div','ewmcard'), beats=el('div','ewbeats','<i></i><i></i><i></i><i></i>'), lines=el('div','ewlines');
    L.forEach(([en, vi])=>{ const d=el('div','ewline', `<b>${en}</b>${LANG==='vi' ? `<small>${vi}</small>` : ''}`); lines.appendChild(d); });
    const play=el('button','btn ewplay','▶️ '+tr('Hát cùng nhau','Chant together'));
    stagec.append(dancer, card, beats); root.append(stagec, lines, play);
    const moveOf=k=>enGest(k) || ['👏','Vỗ tay','Clap'];
    const show=k=>{ const m=moveOf(k); dancer.className='ewdancer ewm-'+(typeof k==='string' ? k : 'own'); dancer.querySelector('.ewmove').textContent=m[0]; card.innerHTML=`<span>${m[0]}</span><b>${tr(m[1], m[2])}</b>`; };
    show(L[0][2]);
    const prevTheme=Music.theme;
    chantStop=()=>{ gen++; stopSpeech(); try{ Music.setTheme(prevTheme && prevTheme!=='snow' ? prevTheme : 'calm'); }catch(e){} };
    let running=false;
    const run=async()=>{
      if(running) return; running=true; play.disabled=true; unlockAudio(); try{ Music.setTheme('snow'); }catch(e){}
      for(let round=0; round<2; round++){
        if(round===1){ if(my!==gen) return; await say(tr('Giờ bé hát và làm cùng mình nhé!','Now you chant and move with me!')); }
        for(let i=0;i<L.length;i++){ if(my!==gen) return;
          const [en, , mv]=L[i]; show(mv); lines.querySelectorAll('.ewline').forEach((d, j)=>d.classList.toggle('on', j===i));
          const bt=[...beats.children], beat=650; bt.forEach(b=>b.classList.remove('on'));
          const tick=k=>{ if(my===gen && k<4){ bt.forEach((b, j)=>b.classList.toggle('on', j<=k)); animateOnce(dancer, 'ewbeat'); setTimeout(()=>tick(k+1), beat); } }; tick(0);
          EnSeen.add(EnSeen.inText(t, en));
          await Promise.all([speakRaw(en, 'en'), new Promise(r=>setTimeout(r, beat*4))]);
        }
      }
      if(my!==gen) return; lines.querySelectorAll('.ewline').forEach(d=>d.classList.remove('on'));
      running=false; play.disabled=false; play.textContent='🔁 '+tr('Hát lại','Again'); sfx.good(); say(tr('Hay quá! Mình cùng làm động tác vui ghê!','Great moves! That was fun!'));
      if(typeof markToday==='function') markToday('enworld');
    };
    play.onclick=()=>{ sfx.tap(); run(); };
    say([tr('Bé xem bạn cáo làm động tác rồi làm theo nhé!','Watch Fox move, then copy!')]);
  }
  /* 🎮 Chơi */
  function play(){
    clear(); const t=topic;
    root.append(head('🎮 '+tr('Chơi','Play'), doors), pal('Bé chọn trò nhé!','Pick a game!', true));
    const g=el('div','ewdoors');
    const b0=el('button','ewdoor ewd-meet', `<span class="ewdi">🌟</span><b>${tr('Gặp từ','Meet words')}</b><small>${tr('Nhìn, làm, nói cùng cáo','Look, move, say with Fox')}</small>`); b0.dataset.go='meet'; b0.onclick=()=>{ sfx.boing(); meet(); }; g.appendChild(b0);
    const b1=el('button','ewdoor ewd-oops', `<span class="ewdi">🙊</span><b>${tr('Bạn cáo nói nhầm','Silly Fox')}</b><small>${tr('Bé dạy lại bạn cáo','Teach Fox the words')}</small>`); b1.dataset.go='oops'; b1.onclick=()=>{ sfx.boing(); oops(); };
    const b2=el('button','ewdoor ewd-eng', `<span class="ewdi">🌍</span><b>${tr('Trò Tiếng Anh','English games')}</b><small>${tr('Nghe và chọn hình','Listen and pick')}</small>`); b2.dataset.go='english'; b2.onclick=()=>{ sfx.boing(); window.EN_FOCUS=t.words.map(w=>w[1]); openGame('english'); };
    g.append(b1, b2); root.appendChild(g);
  }
  /* 🌟 Vòng gặp từ năm bước (dùng chung mọi chủ đề): (1) tranh to + tiếng → (2) cử chỉ cố định, cáo làm mẫu → (3) nói cùng (thang nói: chạm → nói cùng → nói sau)
     → (4) cáo nói đúng trước rồi mới nói nhầm, bé sửa → (5) phút cuối: "Cáo quên tên con này rồi", chờ rồi cáo nói. 3 từ ít ngày gặp nhất (mầm non 2–3 từ mới). Không âm báo sai */
  function meet(){
    clear(); const t=topic, my=gen, W=EnSeen.order(t.words).slice(0, 3), ok=()=>my===gen && root.isConnected;
    const wait=ms=>new Promise(r=>setTimeout(r, ms));
    root.append(head('🌟 '+tr('Gặp từ','Meet words'), play));
    const area=el('div','ewmeet'), dots=el('div','ewdots'); root.append(dots, area);
    W.forEach(()=>dots.appendChild(el('i'))); const dot=i=>[...dots.children].forEach((d, j)=>d.classList.toggle('on', j<=i));
    const fox=(vi, en, enLine)=>{ const b=area.querySelector('.ewfox'); if(b){ b.innerHTML=`<span class="ewbuddy">🦊</span><span>${tr(vi, en)}${enLine ? ` <b class="ewen">${enLine}</b>` : ''}</span>`; animateOnce(b, 'mg-pop'); }
      return say(enLine ? [tr(vi, en), {lang:'en', text:enLine}] : tr(vi, en)); };
    const pic=w=>{ area.innerHTML=''; const b=el('div','ewbub ewfox','<span class="ewbuddy">🦊</span><span></span>'), p=el('button','ewbig', enwPic(w, 'ewbigpic')+`<b class="ewbigw">${w[1]}</b>`);
      p.onclick=()=>{ sfx.tap(); stopSpeech(); speakRaw(w[1], 'en'); EnSeen.add(w[1]); animateOnce(p, 'pulse1'); }; area.append(b, p); return p; };
    (async()=>{
      for(let i=0;i<W.length;i++){ const w=W[i]; if(!ok()) return; dot(i);
        const p=pic(w); animateOnce(p, 'ewpeek'); EnSeen.add(w[1]);
        await fox('Nhìn này!','Look!', w[1]); if(!ok()) return; await wait(300); await speakRaw(w[1], 'en'); if(!ok()) return;
        const g=enGest(w[4]); if(g){ const c=el('div','ewmcard ewgest', `<span>${g[0]}</span><b>${tr(g[1], g[2])}</b>`); area.appendChild(c); animateOnce(c, 'ewbeat');
          await fox('Làm cùng mình nhé!','Do it with me!', w[1]); if(!ok()) return; await wait(1200); }
        if(!ok()) return; await fox('Cùng nói nào!','Say it together!', w[1]); if(!ok()) return;
        await wait(1800); if(!ok()) return; await speakRaw(enwSay(w), 'en'); if(!ok()) return; await wait(900);
      }
      if(!ok()) return; dot(W.length);
      const w=pick(W), other=pick(t.words.filter(x=>x!==w)); pic(w);
      await fox('Ơ, con gì đây nhỉ…','Hmm, what is this…', enwSay(other).replace('!','?')); if(!ok()) return;
      await new Promise(done=>{ const row=el('div','ewyn'), no=el('button','btn ewno','🙅 '+tr('Không phải!','No!')); row.appendChild(no); area.appendChild(row);
        no.onclick=()=>{ sfx.tap(); row.remove(); const opts=el('div','ewopts'); let tries=0;
          [w, other].sort(()=>Math.random()-0.5).forEach(c=>{ const b=el('button','ewopt', `<b>${c[1]}</b>`); b.dataset.w=c[1];
            b.onclick=()=>{ if(opts.dataset.done) return; tries++;
              if(c===w){ opts.dataset.done='1'; sfx.good(); burstAt(b, 10); area.dataset.thanks='1'; EnSeen.ask(w[1], tries===1); EnSeen.add(w[1]); fox('Cảm ơn bạn đã dạy mình!','Thank you for teaching me!', enwSay(w)).then(done); }
              else { b.classList.add('dim'); b.disabled=true; speakRaw(c[1], 'en'); fox('Hmm, chưa phải. Thử cái kia nhé!','Hmm, try the other one!'); } }; opts.appendChild(b); });
          area.appendChild(opts); fox('Mình nhầm à? Vậy là gì? Bé chỉ mình với!','Oops! What is it then?'); }; });
      if(!ok()) return; await wait(600);
      const r=W[0], r2=pick(t.words.filter(x=>x!==r)); pic(r); area.querySelector('.ewbigw').textContent='?'; area.dataset.recall='1';
      await fox('Ơ, mình quên tên con này rồi… Bé nhớ không?','Oh, I forgot this one… Do you remember?'); if(!ok()) return;
      const opts=el('div','ewopts'); let tapped=false, tries=0; area.appendChild(opts);
      [r, r2].sort(()=>Math.random()-0.5).forEach(c=>{ const b=el('button','ewopt', `<b>${c[1]}</b>`); b.dataset.w=c[1];
        b.onclick=()=>{ if(tapped) return; tries++; if(c===r){ tapped=true; sfx.good(); EnSeen.ask(r[1], tries===1); } else { b.classList.add('dim'); b.disabled=true; } }; opts.appendChild(b); });
      await wait(2600); if(!ok()) return; area.querySelector('.ewbigw').textContent=r[1];
      await fox(tapped ? 'Đúng rồi, bé nhớ giỏi ghê!' : 'À nhớ rồi!', tapped ? 'Yes! Great memory!' : 'Oh, I remember!', enwSay(r)); EnSeen.add(r[1]); if(!ok()) return;
      area.dataset.done='1'; if(typeof markToday==='function') markToday('enworld'); if(typeof Metrics!=='undefined') Metrics.mark();
      await wait(1200); if(ok()) play();
    })();
  }
  /* 🙊 Bạn cáo nói nhầm: cáo gọi tên một hình (thường là sai), bé chạm "Không phải!" rồi chỉ từ đúng – cáo cảm ơn. Không phạt, không lượt */
  function oops(){
    clear(); const t=topic, my=gen;
    root.append(head('🙊 '+tr('Bạn cáo nói nhầm','Silly Fox'), play));
    const area=el('div','ewoops'); root.appendChild(area);
    let last=null;
    const pickWord=()=>EnSeen.order(t.words.filter(w=>w!==last))[0];   // ưu tiên từ gặp ít ngày
    const round=()=>{ if(my!==gen) return;
      const w=pickWord(); last=w; EnSeen.add(w[1]);
      const silly=Math.random()<0.7, other=pick(t.words.filter(x=>x!==w)), said=silly ? other : w;
      area.innerHTML=''; area.dataset.word=w[1]; area.dataset.said=said[1];
      const pic=el('div','ewbig', enwPic(w, 'ewbigpic'));
      const bub=el('div','ewbub ewfox', `<span class="ewbuddy">🦊</span><span><b class="ewen">${enwSay(said)}</b></span>`);
      const row=el('div','ewyn'), yes=el('button','btn ewyes','👍 '+tr('Đúng rồi!','Yes!')), no=el('button','btn ewno','🙅 '+tr('Không phải!','No!'));
      row.append(yes, no); area.append(bub, pic, row);
      const foxSays=(vi, en, enLine)=>{ bub.innerHTML=`<span class="ewbuddy">🦊</span><span>${tr(vi, en)}${enLine ? ` <b class="ewen">${enLine}</b>` : ''}</span>`; animateOnce(bub, 'mg-pop'); return say(enLine ? [tr(vi, en), {lang:'en', text:enLine}] : tr(vi, en)); };
      speakRaw(enwSay(said), 'en');
      const next=()=>setTimeout(()=>{ if(my===gen) round(); }, 1800);
      yes.onclick=()=>{ sfx.tap();
        if(!silly){ sfx.good(); burstAt(pic, 10); area.dataset.thanks='1'; foxSays('Đúng rồi! Cảm ơn bạn!','Yes! Thank you!', enwSay(w)).then(next); }
        else foxSays('Ơ… bé nhìn kỹ lại giúp mình nhé. Có đúng không?','Hmm… look again. Is that right?'); };
      no.onclick=()=>{ sfx.tap();
        if(!silly){ foxSays('Ơ, lần này mình nói đúng mà!','Oh, this time I was right!', enwSay(w)).then(next); return; }
        row.remove(); const opts=el('div','ewopts'), choices=[w, said, pick(t.words.filter(x=>x!==w && x!==said))].filter(Boolean).sort(()=>Math.random()-0.5);
        let tries=0;
        choices.forEach(c=>{ const b=el('button','ewopt', `<b>${c[1]}</b>`); b.dataset.w=c[1];
          b.onclick=()=>{ if(opts.dataset.done) return; tries++;
            if(c===w){ opts.dataset.done='1'; EnSeen.ask(w[1], tries===1); sfx.good(); burstAt(b, 12); b.classList.add('right'); area.dataset.thanks='1'; EnSeen.add(w[1]);
              foxSays('Cảm ơn bạn đã dạy mình! Đây là…','Thank you for teaching me! It\'s…', enwSay(w)).then(next); }
            else { b.classList.add('dim'); b.disabled=true; speakRaw(c[1], 'en'); foxSays('Hmm, chưa phải đâu. Mình thử từ khác nhé!','Hmm, not that one. Let\'s try another!'); } };
          opts.appendChild(b); });
        area.appendChild(opts); foxSays('Mình nói nhầm à? Vậy đây là gì? Bé chỉ mình với!','Oops! Then what is it? Show me!'); };
    };
    say(tr('Bạn cáo hay nói nhầm lắm. Bé nghe cáo nói, sai thì chạm Không phải nhé!','Fox makes silly mistakes. If Fox is wrong, tap No!')).then(round);
  }
  /* 🎤 Nói: mở thẻ Bé nói tiếng Anh của Studio với từ của chủ đề */
  function talk(){
    const t=topic; EnSeen.add(t.words.map(w=>w[1]));
    window.EN_WORLD_TOPIC=[t.id, t.ic, t.words.map(w=>w[0][0]==='#' ? {c:w[0], w:w[1]} : {e:w[0], w:w[1]})];
    openGame('studio');
  }
  if(topic && lvOk(topic)) doors(); else topics();
  return ()=>{ gen++; if(chantStop) chantStop(); stopSpeech(); };
}
GAMES.enworld = {ic:'🌍', vi:'Thế giới tiếng Anh', en:'English world', bg:'#7b8fd6', start:startEnWorld, mascot:false};   // bạn đồng hành là cáo – không hiện thêm gấu
