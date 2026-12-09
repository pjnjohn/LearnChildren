'use strict';
/* =========================================================
   TRANG BỐ MẸ: khoá bằng phép tính, cài đặt, hẹn giờ,
   thống kê học tập, ảnh thật & giọng thu
   ========================================================= */
function parentGate(onOk){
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
  c.appendChild(ch); c.onclick=e=>e.stopPropagation();
  p.appendChild(c); p.onclick=()=>p.remove(); document.body.appendChild(p);
}

/* ---------- thời gian chơi ---------- */
const usedToday = () => stats.days[todayKey()]||0;               // giây
const limitToday = () => settings.limitMin ? (settings.limitMin + (stats.bonus[todayKey()]||0))*60 : 0;
function timeTick(){
  if(document.hidden || $('#start') || !$('#parent').hidden || $('.timeup')) return;
  const k=todayKey(); stats.days[k]=(stats.days[k]||0)+10; saveStats();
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
function switchEl(on, fn){ const s=el('button','switch'+(on?' on':'')); s.onclick=()=>{ s.classList.toggle('on'); fn(s.classList.contains('on')); }; return s; }
function row(label, ctrl){ const r=el('div','prow'); r.append(el('div','lbl',label)); if(ctrl) r.append(ctrl); return r; }
function selectEl(opts, val, fn){ const s=el('select'); opts.forEach(([v,t])=>{ const o=el('option',null,t); o.value=v; if(String(v)===String(val)) o.selected=true; s.appendChild(o); }); s.onchange=()=>fn(s.value); return s; }

function openParent(){
  stopAll(); Mascot.show(false);
  $('#home').hidden=true; $('#game').hidden=true; $('#parent').hidden=false;
  renderParent();
}
function closeParent(){ $('#parent').hidden=true; renderHome(); $('#home').hidden=false; Mascot.show(true); }

function renderParent(){
  const box=$('#pscroll'); box.innerHTML='';
  const sec=(title)=>{ const s=el('div','psec'); s.appendChild(el('h2',null,title)); box.appendChild(s); return s; };

  /* thời gian */
  const st=sec('⏱️ '+tr('Thời gian chơi','Play time'));
  st.append(row(tr(`Hôm nay bé đã chơi: <b>${Math.round(usedToday()/60)} phút</b>`, `Played today: <b>${Math.round(usedToday()/60)} min</b>`)));
  st.append(row(tr('Giới hạn mỗi ngày','Daily limit'), selectEl([[0,tr('Không giới hạn','No limit')],[10,'10'],[15,'15'],[20,'20'],[30,'30'],[45,'45'],[60,'60'],[90,'90']].map(([v,t])=>[v, v?t+tr(' phút',' min'):t]),
    settings.limitMin, v=>{ settings.limitMin=+v; saveSettings(); })));
  const more=el('button','pbtn','➕ '+tr('Cho chơi thêm 10 phút hôm nay','Allow 10 more minutes today'));
  more.onclick=()=>{ const k=todayKey(); stats.bonus[k]=(stats.bonus[k]||0)+10; saveStats(); more.textContent='✅ '+tr('Đã thêm 10 phút','Added 10 minutes'); };
  st.append(row('', more));
  // 7 ngày
  const bars=el('div','bars'); const days=[...Array(7)].map((_,i)=>{ const d=new Date(); d.setDate(d.getDate()-6+i); return d; });
  const mx=Math.max(60, ...days.map(d=>stats.days[todayKey(d)]||0));
  days.forEach(d=>{ const v=stats.days[todayKey(d)]||0; const c=el('div','barc',`<span>${Math.round(v/60)}′</span><i style="height:${Math.max(3,v/mx*100)}px"></i><span>${d.getDate()}/${d.getMonth()+1}</span>`); bars.appendChild(c); });
  st.append(bars);

  /* trò chơi */
  const sg=sec('🎮 '+tr('Trò chơi hiện cho bé','Games shown to the child'));
  Object.entries(GAMES).forEach(([id,g])=>sg.append(row(`${g.ic} ${tr(g.vi,g.en)}`, switchEl(settings.enabled[id]!==false, on=>{ settings.enabled[id]=on; saveSettings(); }))));

  /* âm thanh & giao diện */
  const sa=sec('🔊 '+tr('Âm thanh, giọng đọc & giao diện','Sound, voice & display'));
  sa.append(row(tr('Ngôn ngữ','Language'), selectEl([['vi','🇻🇳 Tiếng Việt'],['en','🇬🇧 English']], LANG, v=>setLang(v, true))));
  sa.append(row(tr('Giao diện','Theme'), selectEl([['auto',tr('Tự động theo máy','Auto (system)')],['light',tr('Sáng','Light')],['dark',tr('Tối','Dark')]], settings.theme, v=>{ settings.theme=v; saveSettings(); applyTheme(); })));
  sa.append(row(tr('Nhạc nền','Background music'), switchEl(settings.bgm, on=>{ settings.bgm=on; saveSettings(); if(on) Music.start(); })));
  sa.append(row(tr('Hiệu ứng âm thanh','Sound effects'), switchEl(settings.sfx, on=>{ settings.sfx=on; saveSettings(); })));
  sa.append(row(tr('Bạn Gấu 🐻 nói chuyện','Bear buddy 🐻'), switchEl(settings.mascot, on=>{ settings.mascot=on; saveSettings(); })));
  sa.append(row(tr('Tốc độ đọc','Speech speed'), selectEl([[0.7,tr('Chậm','Slow')],[0.85,tr('Vừa','Normal')],[1,tr('Nhanh','Fast')]], settings.rate, v=>{ settings.rate=+v; saveSettings(); say(tr('Xin chào bé!','Hello there!')); })));
  sa.append(row(tr('Cao độ giọng','Voice pitch'), selectEl([['',tr('Tự nhiên','Natural')],['0.6',tr('Rất trầm','Very low')],['0.8',tr('Trầm','Low')],['1.25',tr('Cao (dễ thương)','High (cute)')]], settings.pitch||'', v=>{ settings.pitch=v; saveSettings(); unlockAudio(); say(tr('Chào bé! Bé muốn chơi trò gì nào?','Hello! What do you want to play?')); })));
  if(LANG==='vi' && Object.values(Pack.avail).some(Boolean)){
    const opts=[...Object.entries(PACKS).filter(([n])=>Pack.avail[n]).map(([n,l])=>[n,l+' (đọc sẵn, chuẩn dấu)']), ['off','Giọng của máy']];
    sa.append(row('Giọng đọc tiếng Việt <small>(câu nào chưa đọc sẵn thì dùng giọng của máy)</small>', selectEl(opts, Pack.name||'off', async v=>{ settings.voicePack=v; saveSettings(); await Pack.load(); say('Chào bé! Bé muốn chơi trò gì nào?'); renderParent(); })));
    if(Pack.map){
      const dl=el('button','pbtn','⬇️ Tải về để chơi offline'), st=el('span',null,'');
      dl.onclick=async()=>{
        dl.disabled=true; const all=Pack.files(), fs=all.slice(), base=Pack.base; let n=0, bad=0;
        const c = 'caches' in window ? await caches.open('be-hoc-vui-voice') : null;
        const work=async()=>{ while(fs.length){ const u=base+fs.pop();
          try{ if(!(c && await c.match(u))){ const r=await fetch(u); if(!r.ok) bad++; } }catch(e){ bad++; }
          n++; if(n%20===0) st.textContent=` ${n}/${all.length}`; } };
        await Promise.all([work(),work(),work(),work(),work(),work()]);
        st.textContent = bad ? ` ⚠️ còn ${bad} câu chưa tải được, bấm lại khi có mạng` : ' ✅ Đã tải xong'; dl.disabled=false;
      };
      const w=el('span'); w.append(dl, st);
      sa.append(row(`${PACKS[Pack.name]}: ${Pack.files().length} câu (khoảng ${Math.round(Pack.files().length*11/1000)} MB nếu tải hết)`, w));
    }
  }
  const vv=Voices.best(LANG);
  const test=el('button','pbtn','▶ '+tr('Nghe thử','Test'));
  test.onclick=()=>{ unlockAudio(); say(tr('Xin chào bé! Một, hai, ba. Con mèo kêu meo meo.','Hello! One, two, three. The cat says meow.')); };
  const mine=Voices.list.filter(v=>(v.lang||'').toLowerCase().replace('_','-').startsWith(LANG));
  if(mine.length>1){
    const opts=[['',tr('Tự chọn giọng tốt nhất','Pick the best automatically')], ...mine.map(v=>[v.name, v.name+(v.localService?'':tr(' (cần mạng)',' (online)'))])];
    sa.append(row(tr('Giọng đọc','Voice'), selectEl(opts, (settings.voices||{})[LANG]||'', v=>{ settings.voices=Object.assign({},settings.voices,{[LANG]:v}); saveSettings(); unlockAudio(); say(tr('Bé ơi, con mèo kêu meo meo.','Hello! The cat says meow.')); renderParent(); })));
  }
  sa.append(row(tr('Giọng đọc đang dùng: ','Voice in use: ')+`<b>${vv?vv.name:tr('⚠️ Chưa có giọng phù hợp','⚠️ No matching voice')}</b>`, test));
  if(!vv) { const h=el('button','pbtn','❓ '+tr('Cách cài giọng','How to install')); h.onclick=showVoiceHelp; sa.append(row('', h)); }
  else if(LANG==='vi' && !/enhanced|premium|nâng cao|natural|neural|hoaimy|namminh/i.test(vv.name)) {
    const h=el('button','pbtn','✨ '+tr('Cài giọng hay hơn','Better voice')); h.onclick=showVoiceHelp;
    sa.append(row(tr('Giọng này là bản rút gọn, đọc thanh điệu chưa chuẩn lắm','This is a compact voice and may mispronounce tones'), h)); }
  if(LANG==='vi'){
    const inp=el('input'); inp.type='text'; inp.value=settings.callName||'bé'; inp.maxLength=16; inp.placeholder='con'; inp.style.cssText='width:9em;padding:8px 12px;border-radius:12px;border:2px solid var(--sh);font:inherit;background:var(--card);color:var(--text)';
    const tb=el('button','pbtn','▶'); const apply=()=>{ settings.callName=inp.value.trim()||'con'; saveSettings(); };
    inp.onchange=apply; tb.onclick=()=>{ apply(); unlockAudio(); say('Chào bé! Bé muốn chơi trò gì nào?'); };
    const w=el('span'); w.append(inp,' ',tb);
    sa.append(row(`Gọi ${kidCur().av} ${kidCur().name||'bé'} là <small>(chỉ cho bé này; bé khác đổi ở nút hình đại diện ngoài màn hình chính)</small>`, w));
  }
  sa.append(row(tr('Phiên bản game','Game version'), el('span',null,APP_VERSION)));
  if(LANG==='vi'){   // thử các cách đọc để tìm cách giọng máy đọc đúng
    const lab=el('div','chips');
    [['A','bé',{}],['B','Bé',{}],['C','bé',{rate:1}],['D','bé',{noVoice:true}],['E','em bé',{}],['F','Bé giỏi lắm!',{}],['G','bé ơi',{}],['H','bé.',{rate:0.7}]].forEach(([k,t,o])=>{
      const b=el('button','pbtn',`${k} · ${t}`); b.onclick=()=>{ unlockAudio(); stopSpeech(); speakRaw(t,'vi',o); }; lab.appendChild(b); });
    sa.append(row(tr('🧪 Thử cách đọc (bấm từng nút, xem nút nào đọc đúng)','Speech test'), lab));
  }

  /* thống kê */
  const ss=sec('📊 '+tr('Bé đã học được gì','Learning progress'));
  ss.append(row(tr(`Tổng số sao: <b>⭐ ${stars}</b>`, `Total stars: <b>⭐ ${stars}</b>`)));
  Object.entries(GAMES).forEach(([id,g])=>{
    const r=stats.games[id]; if(!r) return;
    const tot=r.right+r.wrong, pct=tot?Math.round(r.right/tot*100):0;
    ss.append(row(`${g.ic} ${tr(g.vi,g.en)}`, el('div',null,`✅ ${r.right} · ❌ ${r.wrong} · <b>${pct}%</b>`)));
  });
  const known=Object.entries(stats.known);
  const good=known.filter(([,v])=>v.ok>=2 && v.ok>v.bad), weak=known.filter(([,v])=>v.bad>=2 && v.bad>=v.ok);
  ss.append(el('h3',null,'🌟 '+tr('Bé đã biết','Knows well')));
  const c1=el('div','chips'); good.slice(0,120).forEach(([,v])=>c1.appendChild(el('span','chip',`${v.e} ${v.label}`))); if(!good.length) c1.textContent=tr('Chưa có — bé chơi thêm nhé!','Nothing yet — keep playing!'); ss.append(c1);
  ss.append(el('h3',null,'📌 '+tr('Cần ôn thêm','Needs practice')));
  const c2=el('div','chips'); weak.slice(0,80).forEach(([,v])=>c2.appendChild(el('span','chip weak',`${v.e} ${v.label}`))); if(!weak.length) c2.textContent='👍'; ss.append(c2);

  /* ảnh & giọng */
  const sm=sec('📷 '+tr('Ảnh thật & giọng thu của bố mẹ','Your own photos & voice'));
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
  const sr=sec('🧹 '+tr('Làm lại từ đầu','Reset'));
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
    <b>Android:</b> Settings → Accessibility → Text-to-speech → Google → install voice data.`)}</p>`);
  p.querySelector('.card').onclick=e=>e.stopPropagation();
}
