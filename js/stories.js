'use strict';
/* =========================================================
   TRUYỆN CỔ TÍCH CÓ GIỌNG ĐỌC
   STORIES: {id, ic, vi, en, color, pages:[{bg, pic:[[emoji,x%,y%,scale]], vi, en}]}
   Nội dung nằm ở js/stories-vn.js, js/stories-world.js
   ========================================================= */
const STORIES = [];
const STORY_BG = {
  sky:     'linear-gradient(#8fd3ff,#d8f1ff 70%,#bfe8a8 70%)',
  field:   'linear-gradient(#9ad8ff,#e2f5ff 55%,#9ed36a 55%,#7cbf4b)',
  forest:  'linear-gradient(#a6dcb0,#d9f2d0 55%,#5f9e4f 55%,#3f7d3a)',
  sea:     'linear-gradient(#8fd3ff,#d6f0ff 45%,#4fb3e8 45%,#1f78c1)',
  night:   'linear-gradient(#1a2350,#3a3f8f 70%,#2b4a3a 70%)',
  palace:  'linear-gradient(#ffd6e8,#fff0f6 60%,#f3c58a 60%,#e3a85f)',
  home:    'linear-gradient(#ffe8c4,#fff6e6 62%,#c9965c 62%,#a87542)',
  garden:  'linear-gradient(#bde8ff,#eaf8ff 55%,#a8e08a 55%,#7cc35a)',
  mountain:'linear-gradient(#a7d8ff,#e0f2ff 50%,#9bb48f 50%,#6f8f62)',
  river:   'linear-gradient(#9ad8ff,#e2f5ff 50%,#8fce6a 50%,#8fce6a 62%,#4aa8e0 62%,#2f86c8)'
};
const STORY_GROUPS = [
  {id:'vn',       ic:'🇻🇳', vi:'Truyện Việt Nam', en:'Vietnamese tales'},
  {id:'princess', ic:'👸', vi:'Công chúa',       en:'Princess tales'},
  {id:'world',    ic:'🌍', vi:'Truyện thế giới', en:'World tales'}
];
const storyDone = () => store.get('storiesRead', {});

function startStories(stage, opt={}){
  stage.innerHTML='';
  const bed=!!opt.bedtime;
  let sgrp=store.get('storyGrp','vn'), cur=null, pg=0, auto=bed||store.get('storyAuto', true), gen=0;
  const root=el('div','stories'+(bed?' bedtime':'')); stage.appendChild(root);

  function shelf(){
    gen++; stopSpeech(); cur=null; root.innerHTML='';
    const done=storyDone(), grid=el('div','sgrid'), tabs=el('div','ggroups');
    const grps=STORY_GROUPS.filter(G=>STORIES.some(s=>(s.grp||'world')===G.id));
    if(!grps.some(G=>G.id===sgrp)) sgrp=grps.length?grps[0].id:'world';
    grps.forEach(G=>{ const n=STORIES.filter(s=>(s.grp||'world')===G.id).length;
      const b=el('button','gbtn'+(G.id===sgrp?' on':''),`${G.ic} ${tr(G.vi,G.en)} <small>${n}</small>`);
      b.onclick=()=>{ sgrp=G.id; store.set('storyGrp',sgrp); sfx.tap(); say(tr(G.vi,G.en)); shelf(); }; tabs.appendChild(b); });
    STORIES.filter(s=>(s.grp||'world')===sgrp).forEach(s=>{
      const b=el('button','scard',`<span class="sic">${s.ic}</span><span class="sn">${tr(s.vi,s.en)}</span><small>${s.pages.length} ${tr('trang','pages')}</small>${done[s.id]?'<span class="sdone">⭐</span>':''}`);
      b.style.background=s.color||'#90caf9';
      b.onclick=()=>{ sfx.boing(); open(s); };
      grid.appendChild(b);
    });
    if(bed){
      const rnd=el('button','gbtn bedrnd','🎲 '+tr('Chọn giúp bé','Pick one for me'));
      rnd.onclick=()=>{ sfx.boing(); open(pick(STORIES.filter(s=>(s.grp||'world')===sgrp))); };
      root.append(el('div','word','🌙 '+tr('Chọn một truyện trước khi ngủ','Pick a bedtime story')), tabs, rnd, grid);
    } else root.append(el('div','word','📖 '+tr('Chọn truyện','Pick a story')), tabs, grid);
  }

  function open(s){ cur=s; pg=0; root.innerHTML=''; build(); show(); }

  let scene, text, num, bPlay, bAuto;
  function build(){
    const book=el('div','sbook'); scene=el('div','sscene'); text=el('div','stext'); num=el('span','snum');
    const bar=el('div','sbar');
    const bBack=el('button','pbtn','📚'), bPrev=el('button','pbtn','⬅️'), bNext=el('button','pbtn','➡️');
    bPlay=el('button','pbtn','🔊'); bAuto=el('button','pbtn sauto','');
    const setAuto=()=>{ bAuto.textContent = auto ? '▶️ '+tr('Tự lật','Auto') : '✋ '+tr('Tự bấm','Manual'); bAuto.classList.toggle('on',auto); };
    bAuto.onclick=()=>{ auto=!auto; store.set('storyAuto',auto); setAuto(); sfx.tap(); if(auto) read(); }; setAuto();
    bBack.onclick=()=>{ sfx.tap(); shelf(); };
    bPrev.onclick=()=>{ if(pg>0){ pg--; sfx.whoosh(); show(); } };
    bNext.onclick=()=>next();
    bPlay.onclick=()=>read();
    scene.onclick=()=>read();
    // vuốt trái/phải để lật trang
    let sx=null; scene.addEventListener('pointerdown',e=>{ sx=e.clientX; });
    scene.addEventListener('pointerup',e=>{ if(sx==null) return; const dx=e.clientX-sx; sx=null;
      if(dx<-60) next(); else if(dx>60 && pg>0){ pg--; sfx.whoosh(); show(); } });
    bar.append(bBack,bPrev,num,bNext,bPlay,bAuto);
    book.append(scene,text); root.append(book,bar);
  }

  function fit(){ if(scene) scene.style.setProperty('--sh', scene.clientHeight+'px'); }
  window.addEventListener('resize', fit);
  function next(){
    if(pg<cur.pages.length-1){ pg++; sfx.whoosh(); show(); }
    else finish();
  }
  function finish(){
    gen++; const d=storyDone(); d[cur.id]=(d[cur.id]||0)+1; store.set('storiesRead',d);
    if(typeof addStar==='function') addStar();
    if(typeof markToday==='function') markToday('stories');
    const s=cur;
    if(bed){ // giờ đi ngủ: hết truyện → chúc ngủ ngon → nhạc ru có hẹn giờ
      cur=null;
      afterSay(tr('Hết truyện rồi. Giờ mình nghe nhạc ru và ngủ ngon nhé!','The end. Now let\'s listen to a lullaby and go to sleep!'), ()=>{ window.__bedtimeMusic=true; openGame('music'); });
      return;
    }
    const qs=(typeof STORY_QUIZ!=='undefined' && STORY_QUIZ[s.id])||[];
    if(qs.length && !opt.noQuiz) return storyQuiz(s, qs, 0, 0);
    endPop(s);
  }
  /* câu hỏi sau truyện: chọn hình */
  function storyQuiz(s, qs, i, ok){
    if(i>=qs.length){ return Reward.showChest($('#stage'), {again(){ open(s); }, home(){ shelf(); }, againLabel:tr('🔁 Đọc lại','🔁 Read again'), homeLabel:tr('📚 Truyện khác','📚 Another story')}); }
    const q=qs[i];
    const ov=el('div','pop squiz'), c=el('div','card send');
    c.append(el('div','sqnum',`${tr('Câu hỏi','Question')} ${i+1}/${qs.length}`), el('div','word',tr(q.vi,q.en)));
    const ch=el('div','sqch'); let tried=false, answered=false;
    q.a.forEach((a,j)=>{ const b=el('button','choice sqa',a); b.__ok=j===q.ok;
      b.onclick=()=>{
        if(answered) return;
        if(j===q.ok){ answered=true; sfx.good(); burstAt(b,12); b.classList.add('right'); track(!tried, s.id+':'+i, tr(s.vi,s.en)+' – '+tr(q.vi,q.en), s.ic);
          if(!tried){ ok++; addStar(); }
          afterSay(praise(), ()=>{ ov.remove(); storyQuiz(s, qs, i+1, ok); });
        } else { tried=true; sfx.bad(); b.classList.add('wrong'); setTimeout(()=>b.classList.remove('wrong'),600); say(tr('Chưa đúng rồi, bé thử lại nhé!','Not quite, try again!')); }
      }; ch.appendChild(b); });
    const rep=el('button','pbtn','🔊'); rep.onclick=()=>say(tr(q.vi,q.en));
    c.append(ch, rep); ov.appendChild(c); document.body.appendChild(ov);
    say((i===0?tr('Bé trả lời câu hỏi nhé! ','Let\'s answer some questions! '):'')+tr(q.vi,q.en));
  }
  function endPop(s, ok, n){
    const ov=el('div','pop'), c=el('div','card send',`<div class="big">🎉📖</div><div class="word">${tr('Hết truyện!','The end!')}</div>${n?`<div class="sqres">${'⭐'.repeat(ok)}${'☆'.repeat(n-ok)}</div>`:''}`);
    const again=el('button','btn',tr('🔁 Đọc lại','🔁 Read again')), back=el('button','btn',tr('📚 Truyện khác','📚 Another story'));
    again.onclick=()=>{ ov.remove(); open(s); }; back.onclick=()=>{ ov.remove(); shelf(); };
    c.append(again,back); ov.appendChild(c); document.body.appendChild(ov);
    say(tr('Hết truyện rồi! Bé giỏi quá!','The end! Well done!'));
  }

  function show(){
    const p=cur.pages[pg]; fit();
    scene.style.background=STORY_BG[p.bg]||STORY_BG.sky;
    scene.innerHTML='';
    if(p.bg==='night') for(let i=0;i<14;i++){ const s=el('span','sstar','✦'); s.style.left=(Math.random()*100)+'%'; s.style.top=(Math.random()*55)+'%'; s.style.animationDelay=(Math.random()*2)+'s'; scene.appendChild(s); }
    (p.pic||[]).forEach(([e,x,y,k],i)=>{
      const s=el('span','sp',e); s.style.left=x+'%'; s.style.top=y+'%'; s.style.fontSize=`calc(var(--sh) * ${0.18*(k||1)})`;
      s.style.animationDelay=(i*0.12)+'s'; scene.appendChild(s);
    });
    // chữ chia theo câu để sáng lên khi đọc; chạm vào một từ để nghe từ đó
    text.innerHTML='';
    splitSent(tr(p.vi,p.en)).forEach(sn=>{ const sp=el('span','ssent');
      sn.split(/\s+/).forEach((w,i)=>{ if(i) sp.append(' '); const ws=el('span','swd',w);
        ws.onclick=e=>{ e.stopPropagation(); gen++; stopSpeech(); animateOnce(ws,'pulse1'); speakRaw(w.replace(/[.,!?:;"“”]/g,''), LANG); };
        sp.appendChild(ws); });
      text.append(sp,' '); });
    num.textContent=(pg+1)+' / '+cur.pages.length;
    animateOnce(scene,'pulse1');
    read();
  }

  async function read(){
    const my=++gen, p=cur && cur.pages[pg]; if(!p) return;
    text.classList.add('reading');
    const ss=[...text.querySelectorAll('.ssent')];
    for(const sp of ss){
      if(my!==gen) break;
      ss.forEach(x=>x.classList.toggle('on', x===sp));
      await say(sp.textContent);
    }
    ss.forEach(x=>x.classList.remove('on'));
    if(my!==gen) return;
    text.classList.remove('reading');
    if(auto){ await new Promise(r=>setTimeout(r,1400)); if(my===gen && cur) next(); }
  }

  shelf();
  return ()=>{ gen++; stopSpeech(); window.removeEventListener('resize',fit); document.querySelectorAll('.pop:not(#start)').forEach(p=>p.remove()); };
}
GAMES.bedtime = {ic:'🌙', vi:'Giờ đi ngủ', en:'Bedtime', bg:'#3949ab', start:s=>startStories(s,{bedtime:true}), mascot:false, bgm:false};
GAMES.stories = {ic:'🧚', vi:'Truyện cổ tích', en:'Stories', bg:'#8d6e63', start:startStories, mascot:false, bgm:false};
