'use strict';
/* =========================================================
   🎬 HOẠT CẢNH / PHIM CÓ PHỤ ĐỀ (bản 186 – Bản E2; bản 199 – PHIM0: bộ máy phim v2 + 🎬 Rạp phim)
   - Bộ máy diễn KỊCH BẢN DỮ LIỆU trên canvas: nhân vật (emoji) đứng trên nền vẽ bằng code, làm động tác (ACTS), cầm/đưa đồ vật.
   - Không có tệp âm thanh: mọi câu đọc bằng giọng AI Piper trong máy (AIVoiceEn) hoặc giọng máy.
   - Kịch bản nằm ở js/en-scenes/<cấp>.js (mn, g1…), CHỈ nạp khi bé mở cửa 🎬 (không nạp lúc khởi động); service worker giữ lại sau lần mở đầu.
   - Phụ đề tiếng Anh sáng từng chữ theo giọng; chạm một chữ (hoặc tranh từ khoá khi tắt phụ đề): phim dừng, nghe chữ + nghĩa tiếng Việt + IPA, rồi đọc lại câu.
   - Không âm báo sai, không ⭐, không đếm ngược, không tự phát phim tiếp.
   Định dạng cũ: { id, topic, keys, cast, bg, props, beats, tips } – vẫn chạy.
   Định dạng mới (PHIM0): { id, topic, kind:'film', lvl, series, ep, title, keys, props, scenes:[{bg, cast, beats}], tips }
   Nhịp: {who, say, act, vi, together} | {who, ask, tap, yes} | {who, wait:'Cat! Meow!'} | {who, do:'cat'} | {who, choose:[{pic, say}]}
         | {narr:'…', vi} | {sing:['…'], move:'clap'}
   Động tác: ACTS + enter, exit, feel:sad|surprised|sleepy|think
   ========================================================= */
const EnScene = {
  ACTS:['hold','fly','hug','wave','run','jump','point','show','hide','happy','eat','dance','sleep','touch','give','enter','exit','feel'],
  BGS:['room','park','kitchen','class','farm','night','home','river','beach','shop','garden','street','bedroom'],
  CAST:{nam:'👦', mai:'👧', bear:'🐻', bunny:'🐰', cat:'🐱', fox:'🦊', mom:'👩', dad:'👨', baby:'👶', dog:'🐶', bird:'🐦', duck:'🦆', monkey:'🐵', grandma:'👵', grandpa:'👴', frog:'🐸'},
  FACES:{cat:{sad:'😿', surprised:'🙀', happy:'😺', sleepy:'😺', think:'😺'}},
  BUBBLE:{sad:'💧', surprised:'❗', sleepy:'💤', think:'💭'},
  /* thời gian chờ bé (ms) – test thu nhỏ được */
  T:{wait:[7000, 4000], ask:[10000, 20000], do:6000, sing:3000, choose:20000},
  /* nhịp together: bé nhỏ (mầm non – lớp 3) cần chờ lâu hơn (bằng lần chờ thứ hai của wait); lớp 4+ giữ 2,2 giây */
  togetherMs(lvl){ return (lvl==='mn' ? 0 : +lvl)<=3 ? this.T.wait[1] : 2200; },
  runs:0,   // số phim xem hết trong buổi này (mầm non: 3 phim liền thì cáo gợi ý đi chơi)
  loaded:{},
  file(t){ return t.lvl==='mn' ? 'mn' : 'g'+t.lvl; },
  load(name){ if(this.loaded[name]) return this.loaded[name];
    return (this.loaded[name]=new Promise(res=>{ const s=document.createElement('script'); s.src='js/en-scenes/'+name+'.js'; s.onload=()=>res(true); s.onerror=()=>{ delete this.loaded[name]; res(false); }; document.head.appendChild(s); })); },
  of(id){ return typeof window.EN_SCENES==='object' && window.EN_SCENES ? window.EN_SCENES[id] || null : null; },
  all(){ return typeof window.EN_SCENES==='object' && window.EN_SCENES ? Object.values(window.EN_SCENES) : []; },
  async forTopic(t){ await this.load(this.file(t)); return this.of(t.id); },
  seen(id){ const o=store.get('enScn', {}) || {}; return (o[id] || []).length; },
  /* PHIM2 (bản 202): mỗi chủ đề có thể nhiều phim – phim 1 có khoá = id chủ đề (sổ cũ giữ nguyên), phim khác ghi theo id riêng */
  key(sc){ return !sc ? '' : this.of(sc.topic)===sc || !sc.id ? sc.topic : sc.id; },
  mark(id, film){ const o=store.get('enScn', {}) || {}, d=EnSeen.day(), k=film || id;
    for(const x of new Set([id, k])) o[x]=(o[x] || []).filter(y=>y!==d).concat(d).slice(-10); store.set('enScn', o);
    const v=store.get('enFilmViews', {}) || {}; v[k]=(v[k] || 0)+1; store.set('enFilmViews', v);
    const day=store.get('enFilmDay', null) || {}; store.set('enFilmDay', day.d===d ? {d, n:(day.n || 0)+1} : {d, n:1}); },
  views(id){ return (store.get('enFilmViews', {}) || {})[id] || 0; },
  /* bố mẹ giới hạn số phim mỗi ngày (0 = không giới hạn) */
  dayFull(){ const m=+settings.enFilmMax || 0; if(!m) return false; const day=store.get('enFilmDay', null) || {}; return day.d===EnSeen.day() && (day.n || 0)>=m; },
  /* cấp của phim: lvl ghi trong phim, không có thì theo chủ đề */
  lvlOf(sc){ if(sc.lvl!=null) return sc.lvl; const t=typeof EN_TOPICS!=='undefined' && EN_TOPICS.find(x=>x.id===sc.topic); return t ? t.lvl : 1; },
  /* luật theo giai đoạn (kế hoạch PHIM): phụ đề, câu tiếng Việt, tốc độ Piper */
  phase(lvl){ const g=lvl==='mn' ? 0 : (+lvl || 1);
    return g===0 ? {cap:false, vi:false, scale:1.3} : g<=3 ? {cap:true, vi:false, scale:1.2} : g<=5 ? {cap:true, vi:true, scale:1.0}
      : g<=7 ? {cap:true, vi:true, scale:0.95} : g<=9 ? {cap:true, vi:false, scale:0.95} : {cap:true, vi:false, scale:0.9}; },
  capOn(sc){ const v=settings.enCap; return v==='on' ? true : v==='off' ? false : this.phase(this.lvlOf(sc)).cap; },
  viOn(sc){ const v=settings.enSubVi; return v===true || v==='on' ? true : v===false || v==='off' ? false : this.phase(this.lvlOf(sc)).vi; },
  /* tốc độ đọc của phim; công tắc "đọc chậm" của bố mẹ vẫn dùng: tắt thì không chậm hơn 1,0; bật thì ít nhất 1,3 */
  scaleOf(sc){ let s=this.phase(this.lvlOf(sc)).scale; if(settings.enSlow===false) s=Math.min(s, 1.0); if(settings.enSlow===true) s=Math.max(s, 1.3); return s; },
  scenesOf(sc){ return Array.isArray(sc.scenes) && sc.scenes.length ? sc.scenes : [{bg:sc.bg, cast:sc.cast || ['fox'], beats:sc.beats || []}]; },
  /* hình của một từ: props của cảnh → từ của chủ đề (emoji hoặc '#màu'); không phải chữ a–z thì coi là emoji sẵn */
  pic(sc, k){ if(sc.props && sc.props[k]) return sc.props[k]; if(!/^[a-z][a-z ']*$/i.test(String(k))) return String(k);
    for(const t of EN_TOPICS){ const w=t.words.find(x=>x[1]===k); if(w) return w[0]; } return '⭐'; },
  picHtml(p){ return p[0]==='#' ? `<i class="ewsw" style="background:${p}"></i>` : `<span>${p}</span>`; },
  phrase(k){ for(const t of EN_TOPICS){ const w=t.words.find(x=>x[1]===k); if(w) return w[2] && w[0][0]!=='#' ? w[2] : k; } return k; },
  /* EW2 (bản 208): nền vẽ kiểu cover – giữ tỉ lệ 16:9 của tranh, phủ kín khung, canh đáy (sàn ở dưới); khung dọc/vuông không bị kéo méo */
  BG_RATIO:16/9, lastBg:null,
  paintCover(ctx, W, H, name){ const R=this.BG_RATIO; let vw=W, vh=W/R; if(vh<H){ vh=H; vw=H*R; }
    ctx.save(); ctx.translate((W-vw)/2, H-vh); this.paintBg(ctx, vw, vh, name); ctx.restore(); this.lastBg=[vw, vh]; },
  /* nền vẽ bằng code – dùng chung cho phim và ảnh bìa (EW1) */
  paintBg(ctx, W, H, name){
    const sky=(a, b)=>{ const g=ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle=g; ctx.fillRect(0, 0, W, H); };
    const sun=()=>{ ctx.fillStyle='#ffd54f'; ctx.beginPath(); ctx.arc(W*0.86, H*0.16, H*0.08, 0, 7); ctx.fill(); };
    const bgs={
      room(){ ctx.fillStyle='#fde9d4'; ctx.fillRect(0, 0, W, H); ctx.fillStyle='#e7c39d'; ctx.fillRect(0, H*0.72, W, H); ctx.fillStyle='#bfe3f7'; ctx.fillRect(W*0.08, H*0.12, W*0.2, H*0.26); ctx.strokeStyle='#fff'; ctx.lineWidth=5; ctx.strokeRect(W*0.08, H*0.12, W*0.2, H*0.26); },
      home(){ bgs.room(); ctx.fillStyle='#c58b5c'; ctx.fillRect(W*0.8, H*0.3, W*0.12, H*0.42); ctx.fillStyle='#f4d35e'; ctx.beginPath(); ctx.arc(W*0.9, H*0.52, 5, 0, 7); ctx.fill(); },
      park(){ sky('#bfe6ff', '#e9f8ff'); ctx.fillStyle='#9ad68a'; ctx.fillRect(0, H*0.72, W, H); sun();
        ctx.fillStyle='#8d6e63'; ctx.fillRect(W*0.1, H*0.36, W*0.03, H*0.36); ctx.fillStyle='#66bb6a'; ctx.beginPath(); ctx.arc(W*0.115, H*0.33, H*0.13, 0, 7); ctx.fill(); },
      kitchen(){ ctx.fillStyle='#fff4e0'; ctx.fillRect(0, 0, W, H); ctx.strokeStyle='#f3dcc0'; ctx.lineWidth=1; for(let x=0; x<W; x+=28) for(let y=0; y<H*0.6; y+=28) ctx.strokeRect(x, y, 28, 28); ctx.fillStyle='#d7a86e'; ctx.fillRect(0, H*0.72, W, H); },
      class(){ ctx.fillStyle='#eef3e2'; ctx.fillRect(0, 0, W, H); ctx.fillStyle='#3e6b4f'; ctx.fillRect(W*0.25, H*0.08, W*0.5, H*0.3); ctx.strokeStyle='#a1887f'; ctx.lineWidth=6; ctx.strokeRect(W*0.25, H*0.08, W*0.5, H*0.3); ctx.fillStyle='#cfd8a8'; ctx.fillRect(0, H*0.72, W, H); },
      farm(){ bgs.park(); ctx.fillStyle='#d9534f'; ctx.fillRect(W*0.72, H*0.36, W*0.18, H*0.36); ctx.fillStyle='#b23b37'; ctx.beginPath(); ctx.moveTo(W*0.7, H*0.37); ctx.lineTo(W*0.81, H*0.22); ctx.lineTo(W*0.92, H*0.37); ctx.fill(); ctx.strokeStyle='#fff'; ctx.lineWidth=3; for(let x=0; x<W*0.6; x+=W*0.06){ ctx.beginPath(); ctx.moveTo(x, H*0.62); ctx.lineTo(x, H*0.74); ctx.stroke(); } },
      night(){ ctx.fillStyle='#2b3566'; ctx.fillRect(0, 0, W, H); ctx.fillStyle='#fff6c8'; ctx.beginPath(); ctx.arc(W*0.84, H*0.18, H*0.07, 0, 7); ctx.fill(); ctx.fillStyle='#3d477c'; ctx.fillRect(0, H*0.72, W, H); for(let i=0;i<14;i++){ ctx.fillStyle='rgba(255,255,255,.7)'; ctx.fillRect((i*97)%W, (i*53)%(H*0.6), 2, 2); } },
      /* PHIM0: nền mới, vẽ bằng code */
      river(){ sky('#bfe6ff', '#e9f8ff'); sun(); ctx.fillStyle='#9ad68a'; ctx.fillRect(0, H*0.56, W, H); ctx.fillStyle='#7ec8e3'; ctx.beginPath(); ctx.moveTo(0, H*0.62); ctx.bezierCurveTo(W*0.3, H*0.58, W*0.6, H*0.7, W, H*0.64); ctx.lineTo(W, H*0.76); ctx.bezierCurveTo(W*0.6, H*0.82, W*0.3, H*0.7, 0, H*0.74); ctx.fill();
        ctx.strokeStyle='rgba(255,255,255,.7)'; ctx.lineWidth=2; for(let i=0;i<5;i++){ ctx.beginPath(); ctx.moveTo(W*(0.1+i*0.18), H*0.68); ctx.lineTo(W*(0.16+i*0.18), H*0.68); ctx.stroke(); } },
      beach(){ sky('#bfe9ff', '#eafaff'); sun(); ctx.fillStyle='#5fb8e6'; ctx.fillRect(0, H*0.5, W, H*0.2); ctx.fillStyle='#f6e0a8'; ctx.fillRect(0, H*0.7, W, H); ctx.fillStyle='rgba(255,255,255,.8)'; ctx.fillRect(0, H*0.69, W, 3); },
      shop(){ ctx.fillStyle='#fff1e6'; ctx.fillRect(0, 0, W, H); ctx.fillStyle='#d9a066'; for(let i=0;i<3;i++) ctx.fillRect(W*0.06, H*(0.18+i*0.16), W*0.36, 6); ctx.fillStyle='#f28b82'; ctx.fillRect(W*0.55, H*0.08, W*0.4, H*0.1);
        for(let i=0;i<4;i++){ ctx.fillStyle=i%2 ? '#fff' : '#f28b82'; ctx.fillRect(W*(0.55+i*0.1), H*0.18, W*0.1, H*0.05); } ctx.fillStyle='#c9a27e'; ctx.fillRect(0, H*0.72, W, H); },
      garden(){ sky('#d6f0ff', '#f1fbff'); sun(); ctx.fillStyle='#8fd07c'; ctx.fillRect(0, H*0.66, W, H); const fl=['#f48fb1', '#ffd54f', '#ce93d8', '#ff8a65'];
        for(let i=0;i<9;i++){ const x=W*(0.05+i*0.11), y=H*(0.66+(i%2)*0.04); ctx.strokeStyle='#4caf50'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y-H*0.06); ctx.stroke(); ctx.fillStyle=fl[i%4]; ctx.beginPath(); ctx.arc(x, y-H*0.07, H*0.018, 0, 7); ctx.fill(); } },
      street(){ sky('#dfeefa', '#f4f9fd'); const hs=['#f6c9a0', '#cfe3c1', '#f3d1dc', '#d6d1f0']; for(let i=0;i<4;i++){ ctx.fillStyle=hs[i]; ctx.fillRect(W*(0.02+i*0.25), H*0.26, W*0.21, H*0.4); ctx.fillStyle='#bfe3f7'; ctx.fillRect(W*(0.07+i*0.25), H*0.34, W*0.06, H*0.08); }
        ctx.fillStyle='#b0b7bf'; ctx.fillRect(0, H*0.66, W, H*0.1); ctx.fillStyle='#8a929b'; ctx.fillRect(0, H*0.76, W, H); ctx.fillStyle='#fff'; for(let x=0; x<W; x+=W*0.12) ctx.fillRect(x, H*0.86, W*0.06, 3); },
      bedroom(){ ctx.fillStyle='#e8e0ff'; ctx.fillRect(0, 0, W, H); ctx.fillStyle='#cdbfe8'; ctx.fillRect(0, H*0.72, W, H); ctx.fillStyle='#fff6c8'; ctx.beginPath(); ctx.arc(W*0.18, H*0.22, H*0.06, 0, 7); ctx.fill();
        ctx.fillStyle='#9fa8da'; ctx.fillRect(W*0.62, H*0.5, W*0.32, H*0.22); ctx.fillStyle='#fff'; ctx.fillRect(W*0.64, H*0.45, W*0.1, H*0.07); }
    };
    (bgs[name] || bgs.room)();
  },
  /* ảnh bìa (EW1): nền cảnh 1 + tối đa 2 nhân vật + 2–3 đồ vật + số tập; vẽ một lần, giữ tối đa 60 bìa */
  covers:new Map(), COVER_MAX:60,
  cover(sc){ const id=sc.id || sc.topic; if(this.covers.has(id)){ const u=this.covers.get(id); this.covers.delete(id); this.covers.set(id, u); return u; }
    let url=''; try{ const c=document.createElement('canvas'), W=320, H=200; c.width=W; c.height=H; const x=c.getContext('2d'), S0=this.scenesOf(sc)[0];
      this.paintBg(x, W, H, S0.bg || 'room');
      const emo=(e, cx, cy, sz)=>{ x.font=`${sz}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`; x.textAlign='center'; x.textBaseline='bottom'; x.fillText(e, cx, cy); };
      const ball=(col, cx, cy, r, i)=>{ if(i%2){ x.fillStyle='#66bb6a'; x.fillRect(cx-2, cy-r*1.1, 4, r*1.3); x.fillStyle=col; for(let k=0;k<5;k++){ x.beginPath(); x.arc(cx+Math.cos(k*1.256)*r*0.45, cy-r*1.4+Math.sin(k*1.256)*r*0.45, r*0.42, 0, 7); x.fill(); } x.fillStyle='#ffe082'; x.beginPath(); x.arc(cx, cy-r*1.4, r*0.25, 0, 7); x.fill(); }
        else { x.strokeStyle='#8d8d8d'; x.lineWidth=1.5; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx, cy-r*1.2); x.stroke(); x.fillStyle=col; x.beginPath(); x.ellipse(cx, cy-r*1.9, r*0.62, r*0.75, 0, 0, 7); x.fill(); x.fillStyle='rgba(255,255,255,.45)'; x.beginPath(); x.ellipse(cx-r*0.2, cy-r*2.1, r*0.14, r*0.22, -0.4, 0, 7); x.fill(); } };
      const cast=(S0.cast || ['fox']).slice(0, 2), ep=+sc.ep || 0, flip=ep%2===0;
      const pos=cast.length>1 ? [0.24, 0.5] : [0.3]; cast.forEach((k, i)=>{ const cx=W*(flip ? 1-pos[i] : pos[i]); if(typeof EnFig==='object' && EnFig.has(k)) EnFig.draw(x, k, {x:cx, y:H*0.95, h:H*0.72, facing:cx<W/2 ? 1 : -1, pose:i ? 'wave' : 'idle', t:0.3, st:{bn:9}}); else emo(this.CAST[k] || '🙂', cx, H*0.95, H*0.46); });
      const keys=(sc.keys || []).slice(Math.max(0, ep-1)%Math.max(1, (sc.keys || []).length)).concat(sc.keys || []).filter((k, i, a)=>a.indexOf(k)===i).slice(0, 3);
      keys.forEach((k, i)=>{ const p=this.pic(sc, k), cx=W*(flip ? 0.1+i*0.13 : 0.66+i*0.13), cy=H*(0.9-(i%2)*0.12); if(p[0]==='#') ball(p, cx, cy, H*0.13, i); else emo(p, cx, cy, H*0.26); });
      if(ep){ x.fillStyle='rgba(255,255,255,.92)'; x.beginPath(); x.arc(24, 24, 17, 0, 7); x.fill(); x.fillStyle='#4a4560'; x.font='bold 18px sans-serif'; x.textAlign='center'; x.textBaseline='middle'; x.fillText(String(ep), 24, 25); }
      url=c.toDataURL('image/png'); c.width=0; }catch(e){}
    this.covers.set(id, url); while(this.covers.size>this.COVER_MAX) this.covers.delete(this.covers.keys().next().value); return url; },
  /* vẽ bìa sau khi lưới đã hiện, mỗi lần một bìa (không chặn màn) */
  coverLater(img, sc){ const q=this._cq || (this._cq=[]); q.push([img, sc]); if(this._cqOn) return; this._cqOn=true;
    const idle=window.requestIdleCallback ? f=>requestIdleCallback(f, {timeout:300}) : f=>setTimeout(f, 16);
    const step=()=>{ const it=q.shift(); if(!it){ this._cqOn=false; return; } if(it[0].isConnected){ it[0].src=this.cover(it[1]); it[0].classList.add('on'); } idle(step); }; idle(step); },

  /* màn xem trước từ khoá: tranh to + tiếng Anh + cử chỉ; chạm để nghe. Không bắt chờ */
  preview(box, sc, go){
    box.innerHTML=''; const g=el('div','escn-pre'), wr=el('div','escn-prew');
    try{ const c=document.createElement('canvas'); c.width=480; c.height=270; this.paintBg(c.getContext('2d'), 480, 270, (this.scenesOf(sc)[0] || {}).bg || 'room'); wr.style.setProperty('--pbg', `url(${c.toDataURL('image/jpeg', 0.8)})`); c.width=0; }catch(e){}
    sc.keys.forEach(k=>{ const p=this.pic(sc, k), tw=EN_TOPICS.map(t=>t.words.find(x=>x[1]===k)).find(Boolean), gs=tw && typeof enGest==='function' ? enGest(tw[4]) : null;
      const b=el('button','escn-key', `${this.picHtml(p)}<b>${enSp(k)}</b>${gs ? `<small>${gs[0]} ${tr(gs[1], gs[2])}</small>` : ''}`); b.dataset.k=k;
      b.onclick=()=>{ sfx.tap(); stopSpeech(); speakRaw(enSp(k), 'en'); EnSeen.add(k); animateOnce(b, 'ewbeat'); }; g.appendChild(b); });
    const pl=el('button','btn escn-go','▶️ '+tr(sc.kind==='film' ? 'Xem phim' : 'Xem hoạt cảnh', 'Watch')); pl.onclick=()=>{ sfx.boing(); go(); };
    wr.append(g, pl); box.append(wr);
  },

  /* diễn phim; trả về hàm dừng. opt: {back, next(), again} */
  play(box, sc, opt={}){
    const self=this, Tm=this.T; let stopped=false, raf=0, tapped=false;
    const lvl=this.lvlOf(sc), mn=lvl==='mn';
    box.innerHTML=''; const wrap=el('div','escn'+(mn ? ' escn-mn' : '')+(this.capOn(sc) ? '' : ' nocap'));
    const stageEl=el('div','escn-stage'), cv=document.createElement('canvas'); stageEl.appendChild(cv);
    const keys=el('div','escn-keys');
    sc.keys.forEach(k=>{ const s=el('span','escn-k', this.picHtml(this.pic(sc, k))); s.dataset.k=k; s.onclick=()=>gloss(k, s); keys.appendChild(s); });
    const sub=el('div','escn-sub'), vi=el('div','escn-vi'), askBox=el('div','escn-ask'), chip=el('div','escn-chip', '🎤 '+tr('Nói cùng mình nhé!','Say it with me!'));
    chip.hidden=true; vi.hidden=!this.viOn(sc); wrap.dataset.prompts='0';
    stageEl.append(chip, askBox); wrap.append(stageEl, sub, keys, vi); box.appendChild(wrap);   // EW2: phụ đề, dải từ sát dưới khung; ô hỏi và nhãn chờ nằm trên khung
    /* tốc độ giọng theo cấp của phim, trả lại khi dừng */
    const AV=typeof AIVoiceEn==='object' ? AIVoiceEn : null, oldScale=AV ? AV.filmScale : null; if(AV) AV.filmScale=this.scaleOf(sc);
    const ctx=cv.getContext('2d'); let W=0, H=0, dirty=true;
    const fit=()=>{ if(stopped) return; const r=stageEl.getBoundingClientRect(), d=Math.min(2.5, window.devicePixelRatio || 1); W=Math.max(10, r.width); H=Math.max(10, r.height); cv.width=Math.round(W*d); cv.height=Math.round(H*d); ctx.setTransform(d, 0, 0, d, 0, 0); dirty=true; };
    fit(); const ro=typeof ResizeObserver!=='undefined' ? new ResizeObserver(fit) : null; if(ro) ro.observe(stageEl);
    const T=()=>performance.now()/1000;
    /* các cảnh */
    const S=this.scenesOf(sc); let si=0, cur=S[0], actors=[], center=null, speaker=null, fade=null, kidWaiting=false, talking=false;
    const mkActors=s=>{ const cast=s.cast || ['fox'], n=cast.length;
      return cast.map((k, i)=>{ const first=(s.beats || []).find(b=>b.who===k && b.act); return {k, emo:this.CAST[k] || '🙂', x:(i+1)/(n+1), act:'', t0:0, prop:null, pmode:'', fx:'', feel:'', ear:false, loop:'', hidden:!!(first && String(first.act).startsWith('enter')), anim:null, fig:typeof EnFig==='object' && EnFig.has(k), st:{}, arg:'', mw:-9, pfig:''}; }); };
    const setScene=i=>{ si=i; cur=S[i]; actors=mkActors(cur); center=null; speaker=null; wrap.dataset.scene=String(i); wrap.dataset.bg=cur.bg || 'room'; dirty=true; };
    setScene(0);
    const actor=k=>actors.find(a=>a.k===k) || actors[0];
    const apply=(a, act)=>{ if(!a || !act) return; const [name, arg]=String(act).split(':'); dirty=true;
      if(name==='feel'){ a.feel=arg || ''; return; }
      a.act=name; a.arg=arg || ''; a.t0=T(); if(name==='happy') a.feel='';
      const P=arg ? this.pic(sc, arg) : null, pf=arg && typeof EnFig==='object' && EnFig.has(arg) && !(sc.props && sc.props[arg]) ? arg : '';   // EW3: ôm/cầm một con vật có bản vẽ → vẽ con vật nhỏ trong tay
      if(name==='enter'){ a.hidden=false; a.anim={type:'enter', t0:T()}; }
      else if(name==='exit'){ a.anim={type:'exit', t0:T()}; setTimeout(()=>{ if(a.anim && a.anim.type==='exit'){ a.hidden=true; a.anim=null; dirty=true; } }, 1000); }
      else if(name==='hold' || name==='fly' || name==='hug' || name==='eat') { a.prop=P; a.pmode=name; a.pfig=pf; }
      else if(name==='give'){ const b=actors.find(x=>x!==a && !x.hidden); if(b){ b.prop=P || a.prop; b.pfig=P ? pf : a.pfig; b.pmode='hold'; a.prop=null; } }
      else if(name==='show') center={p:P, t0:T(), fig:pf, st:{}};
      else if(name==='hide'){ if(center && (!P || center.p===P)) center=null; actors.forEach(x=>{ if(!P || x.prop===P) x.prop=null; }); }
      else if(name==='point' || name==='touch') a.fx=name==='point' ? '👉' : '👆'; };
    const drawEmo=(e, x, y, size, rot=0, alpha=1)=>{ ctx.save(); ctx.globalAlpha=alpha; ctx.translate(x, y); ctx.rotate(rot); if(e[0]==='#'){ ctx.fillStyle=e; ctx.beginPath(); ctx.arc(0, -size*0.4, size*0.38, 0, 7); ctx.fill(); ctx.lineWidth=3; ctx.strokeStyle='rgba(0,0,0,.15)'; ctx.stroke(); }
      else { ctx.font=`${size}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`; ctx.textAlign='center'; ctx.textBaseline='bottom'; ctx.fillText(e, 0, 0); } ctx.restore(); };
    /* EW3: vẽ nhân vật rối giấy – tư thế theo động tác, miệng theo tiếng, đồ vật nằm ở bàn tay */
    const POSE={hold:'hold', fly:'fly', hug:'hug', wave:'wave', run:'run', jump:'jump', point:'point', show:'show', happy:'happy', eat:'eat', dance:'dance', sleep:'sleep', touch:'touch', give:'give', enter:'walk', exit:'walk', clap:'clap', walk:'walk', listen:'listen', think:'think'};
    const figDraw=(a, x, y, s, al, on, act, t, dt2)=>{ const h=Math.min(H*0.62, s*1.75), held=a.prop && (a.pmode==='hold' || a.pmode==='hug' || a.pmode==='eat');
      let pose=a.ear ? 'listen' : a.act==='sleep' ? 'sleep' : a.anim ? 'walk' : on ? POSE[act] || 'idle' : held ? (a.pmode==='hug' ? 'hug' : 'hold') : 'idle';
      if(pose==='eat' && dt2>1.8) pose='idle';
      const talk=a===speaker && talking, wk=t-a.mw, mouth=!talk ? 0 : wk<0.18 ? 0.85 : wk<0.3 ? 0.85*(1-(wk-0.18)/0.12) : Math.abs(Math.sin(t*11))*0.6;
      const mood=a.act==='sleep' ? 'sleepy' : on && a.act==='happy' ? 'happy' : a.feel==='sad' || a.feel==='surprised' || a.feel==='sleepy' ? a.feel : a.feel==='happy' ? 'happy' : '';
      const facing=a.x<0.5 ? 1 : -1;
      const R=EnFig.draw(ctx, a.k, {x, y, h, facing, pose, arg:a.arg, t, mouth, mood, st:a.st, alpha:al}); a.mouth=mouth;
      if(a.prop && R){ const ps=s*0.42;
        const at=a.pmode==='fly' ? [x+s*0.15*facing, R.top-ps*0.2+Math.sin(t*2)*H*0.02] : a.pmode==='hug' && R.prop ? [R.prop[0], R.prop[1]+ps*0.45] : [R.hand[0], R.hand[1]+ps*0.45];
        if(a.pmode==='eat'){ const kk=Math.max(0, 1-dt2/1.8); if(kk<=0) a.prop=null; else if(a.pfig) EnFig.draw(ctx, a.pfig, {x:at[0], y:at[1]+ps*0.1, h:h*0.45*kk, facing, pose:'idle', t, st:a.pst || (a.pst={})}); else drawEmo(a.prop, at[0], at[1], ps*kk); }
        else if(a.pfig) EnFig.draw(ctx, a.pfig, {x:at[0], y:at[1]+ps*0.3, h:h*0.45, facing, pose:'idle', t, st:a.pst || (a.pst={})});
        else drawEmo(a.prop, at[0], at[1], ps, a.pmode==='fly' ? Math.sin(t*2)*0.2 : 0); }
      if(on && act==='happy') for(let i=0;i<3;i++) drawEmo('✨', x+Math.cos(dt2*3+i*2)*s*0.6, R.top+s*0.3+Math.sin(dt2*3+i*2)*s*0.4, s*0.22);
      if(a.act==='sleep') drawEmo('💤', x+s*0.45*facing, R.top+s*0.1-((t*20)%20), s*0.3);
      if(a.feel && self.BUBBLE[a.feel] && a.feel!=='happy') drawEmo(self.BUBBLE[a.feel], x+s*0.5*facing, R.top+Math.sin(t*2)*3, s*0.28); };
    /* máy quay: phóng nhẹ (≤ 1,12) vào người đang nói, chuyển mượt khoảng 0,8 giây */
    const cam={z:1, x:0.5, y:0.6}; let lastT=T(), lastDraw=0;
    const busy=t=>!!(speaker || fade || center && t-center.t0<0.5 || actors.some(a=>!a.hidden && (t-a.t0<1.8 || a.anim || a.loop || a.act==='sleep' || a.ear)) || Math.abs(cam.z-(speaker ? 1.12 : 1))>0.002);
    const draw=()=>{ if(stopped) return; if(!box.isConnected){ stop(); return; } raf=requestAnimationFrame(draw); if(document.hidden) return;
      const t=T(), dt=Math.min(0.1, t-lastT); lastT=t;
      const fig=actors.some(a=>a.fig && !a.hidden), b=busy(t);
      if(!b && !dirty && !(fig && t-lastDraw>=1/15)) return;          // cảnh đứng yên: không vẽ lại (có nhân vật rối giấy thì 15 khung hình/giây để thở, nháy mắt)
      if(kidWaiting && !speaker && !fade && t-lastDraw<1/15 && !dirty) return;   // đang chờ bé: 15 khung hình/giây
      dirty=false; lastDraw=t;
      const tz=speaker ? 1.12 : 1, tx=speaker ? speaker.x : 0.5, k=1-Math.exp(-dt/0.22); cam.z+=(tz-cam.z)*k; cam.x+=(tx-cam.x)*k; cam.y+=((speaker ? 0.62 : 0.5)-cam.y)*k;
      ctx.save(); const cx=Math.min(W-W/(2*cam.z), Math.max(W/(2*cam.z), cam.x*W)), cy=Math.min(H-H/(2*cam.z), Math.max(H/(2*cam.z), cam.y*H));
      ctx.translate(W/2, H/2); ctx.scale(cam.z, cam.z); ctx.translate(-cx, -cy);
      self.paintCover(ctx, W, H, cur.bg); const vis=actors.filter(a=>!a.hidden), n=Math.max(1, actors.length), sz=Math.min(H*0.3, W/(n+1)*0.85), base=H*0.86;
      vis.forEach(a=>{ const dt2=t-a.t0, on=dt2<1.8 || !!a.loop, act=a.loop || a.act; let x=a.x*W, y=base, rot=0, s=sz, al=1;
        if(a.anim){ const p=Math.min(1, (t-a.anim.t0)/1), e=p*p*(3-2*p), off=(a.x<0.5 ? -0.18 : 1.18)*W; if(a.anim.type==='enter'){ x=off+(a.x*W-off)*e; al=e; if(p>=1) a.anim=null; } else { x=a.x*W+(off-a.x*W)*e; al=1-e; } }
        if(a===speaker && !a.ear) y-=Math.abs(Math.sin(t*Math.PI*2))*H*0.03; else if(speaker) s*=1+Math.sin(t*2+a.x*5)*0.012;
        if(on){ const d3=a.loop ? t : dt2; if(act==='jump' || act==='dance') y-=Math.abs(Math.sin(d3*6))*H*0.12; if(act==='run') x+=Math.sin(d3*5)*W*0.08; if(act==='wave' || act==='dance') rot=Math.sin(d3*10)*0.18; if(act==='hug' || act==='happy') s*=1+Math.sin(d3*8)*0.05; }
        if(a.act==='sleep') rot=0.25; if(a.ear) rot=-0.14;
        if(a.fig){ figDraw(a, x, y, s, al, on, act, t, dt2); return; }
        const face=(self.FACES[a.k] || {})[on && a.act==='happy' ? 'happy' : a.feel] || a.emo;
        drawEmo(face, x, y, s, rot, al);
        if(a.prop){ const ps=s*0.5; if(a.pmode==='fly') drawEmo(a.prop, x+s*0.2, y-s*1.15+Math.sin(t*2)*H*0.03, ps, Math.sin(t*2)*0.2);
          else if(a.pmode==='hug') drawEmo(a.prop, x, y-s*0.05, ps*0.9);
          else if(a.pmode==='eat'){ const kk=Math.max(0, 1-dt2/1.8); if(kk>0) drawEmo(a.prop, x+s*0.25, y-s*0.45, ps*kk); else a.prop=null; }
          else drawEmo(a.prop, x+s*0.42, y-s*0.2+Math.sin(t*3)*3, ps); }
        if(on && act==='wave') drawEmo('👋', x-s*0.45, y-s*0.55, s*0.35, Math.sin(dt2*10)*0.4);
        if(on && act==='happy') for(let i=0;i<3;i++) drawEmo('✨', x+Math.cos(dt2*3+i*2)*s*0.6, y-s*0.6+Math.sin(dt2*3+i*2)*s*0.4, s*0.25);
        if(a.act==='sleep') drawEmo('💤', x+s*0.4, y-s*0.9-((t*20)%20), s*0.3);
        if(a.feel && self.BUBBLE[a.feel]) drawEmo(self.BUBBLE[a.feel], x+s*0.42, y-s*0.95+Math.sin(t*2)*3, s*0.3);
        if(a.ear) drawEmo('🤚', x-s*0.5, y-s*0.62, s*0.3, -0.3);
        if(on && a.fx) drawEmo(a.fx, x+s*0.5, y-s*(a.fx==='👆' ? 0.75 : 0.35), s*0.32); });
      if(center){ const kk=Math.min(1, (t-center.t0)*3); if(center.fig) EnFig.draw(ctx, center.fig, {x:W*0.5, y:H*0.62+Math.sin(t*2)*4, h:Math.min(H*0.42, W*0.3)*kk, facing:1, pose:'wave', t, st:center.st}); else drawEmo(center.p, W*0.5, H*0.5+Math.sin(t*2)*4, Math.min(H*0.28, W*0.2)*kk); }
      ctx.restore();
      if(fade){ const p=Math.min(1, (t-fade.t0)/0.3), a=fade.out ? p : 1-p; ctx.fillStyle=`rgba(58,51,70,${(a*0.85).toFixed(3)})`; ctx.fillRect(0, 0, W, H); } };   // mờ dần, không nháy sáng
    raf=requestAnimationFrame(draw);
    // phụ đề
    const toks=s=>String(s).toLowerCase().match(/[a-z]+(?:'[a-z]+)?/g) || [];
    const keySet=new Set(sc.keys.flatMap(k=>k.split(' ')));
    const setSub=(text, who)=>{ sub.innerHTML=''; const emo=who==='narr' ? '📖' : self.CAST[who] || '🦊'; sub.appendChild(el('span','escn-who', emo));
      const L=enSp(text); const re=/\S+/g; let m; while((m=re.exec(L))){ const w=m[0], c=w.toLowerCase().replace(/[^a-z']/g, ''), sp=el('span','escn-w'+(keySet.has(c) || keySet.has(c.replace(/s$/, '')) ? ' key' : ''), w); sp.dataset.i=m.index; sp.dataset.w=c;
        sp.onclick=()=>gloss(c, sp); sub.appendChild(sp); sub.append(' '); }
      keys.querySelectorAll('.escn-k').forEach(k=>k.classList.toggle('lit', toks(text).join(' ').includes(k.dataset.k))); return L; };
    const lightAt=ci=>{ const ws=[...sub.querySelectorAll('.escn-w')]; let c=null; ws.forEach(w=>{ if(+w.dataset.i<=ci) c=w; }); ws.forEach(w=>w.classList.toggle('now', w===c)); };
    const speakLine=async text=>{ const L=enSp(text); speakRaw.onword=(e)=>{ if(e.name && e.name!=='word') return; lightAt(e.charIndex); if(speaker) speaker.mw=T(); };
      talking=true; dirty=true; try{ await speakRaw(L, 'en'); } finally{ talking=false; dirty=true; speakRaw.onword=null; sub.querySelectorAll('.escn-w.now').forEach(w=>w.classList.remove('now')); } };
    const wait=ms=>new Promise(r=>setTimeout(r, ms));
    /* chờ bé: chỉ đếm khi màn hình đang hiện và không đang giải nghĩa; xong sớm khi done() đúng */
    const kidWait=async(ms, done=()=>false)=>{ let left=ms; while(left>0){ if(stopped) return false; if(done()) return true; await wait(100); if(!document.hidden && !glossP) left-=100; } return !!done(); };
    /* chạm chữ: dừng, nghe chữ + nghĩa + IPA, rồi đọc lại câu */
    let glossP=null;
    const gloss=(w, sp)=>{ if(!w || stopped || glossP) return; tapped=true; stopSpeech(); EnSeen.add(w);
      glossP=(async()=>{ const d=typeof enD==='function' ? enD(w) || enD(w.replace(/s$/, '')) : null; const tip=el('div','escn-tip', `<b>${enSp(w)}</b>${d && d[0] ? ` <i>/${d[0]}/</i>` : ''}${d && d[1] ? ` – ${d[1]}` : ''}`);
        wrap.appendChild(tip); sp.classList.add('now'); await speakRaw(enSp(w), 'en'); if(d && d[1] && LANG==='vi') await say(d[1]); await wait(400); tip.remove(); sp.classList.remove('now'); glossP=null; })();
    };
    const said=b=>EnSeen.add(toks(b).filter(w=>keySet.has(w) || keySet.has(w.replace(/s$/, ''))));
    const sayIt=async(text, who)=>{ for(;;){ tapped=false; setSub(text, who); await speakLine(text); if(stopped) return; if(tapped){ while(glossP) await glossP; if(stopped) return; continue; } break; } said(text); };
    const line=async b=>{ speaker=actor(b.who); apply(speaker, b.act); vi.textContent=b.vi || ''; askBox.innerHTML='';
      await sayIt(b.say, b.who); if(stopped) return;
      if(b.together){ chip.textContent='🎤 '+tr('Nói cùng mình nhé!','Say it with me!'); chip.hidden=false; await wait(500); if(stopped) return; await speakLine(b.say); await kidWait(self.togetherMs(lvl)); chip.hidden=true; }
      speaker=null; await wait(450); };
    /* 📖 lời người kể */
    const narr=async b=>{ speaker=null; vi.textContent=b.vi || ''; askBox.innerHTML=''; await sayIt(b.narr, 'narr'); if(stopped) return; await wait(450); };
    /* 🎤 đến lượt bé: chờ 7 giây, im lặng thì nói mẫu lại và chờ 4 giây, rồi nhân vật tự nói tiếp thật vui. Không chấm điểm */
    const waitBeat=async b=>{ const a=actor(b.who); speaker=a; apply(a, b.act); vi.textContent=b.vi || ''; askBox.innerHTML='';
      const prompt=async()=>{ wrap.dataset.prompts=String(+wrap.dataset.prompts+1); speaker=a; await sayIt(b.wait, b.who); speaker=null; };
      let heard=false; const V=window.EnVAD, off=V && V.on && typeof V.listen==='function' ? V.listen(()=>{ heard=true; }) : null;
      await prompt(); if(stopped) return;
      chip.textContent='🎤 '+tr('Đến lượt con','Your turn'); chip.hidden=false; a.ear=true; kidWaiting=true; wrap.dataset.waiting='1';
      let got=await kidWait(Tm.wait[0], ()=>heard);
      if(!got && !stopped){ chip.hidden=true; a.ear=false; await prompt(); if(stopped) return; chip.hidden=false; a.ear=true; got=await kidWait(Tm.wait[1], ()=>heard); }
      if(off) try{ off(); }catch(e){}
      chip.hidden=true; a.ear=false; kidWaiting=false; delete wrap.dataset.waiting; if(stopped) return;
      speaker=a; apply(a, 'happy'); if(heard){ setSub('Yes!', b.who); await speakLine('Yes!'); } else await sayIt(b.wait, b.who);
      speaker=null; await wait(450); };
    /* 🙌 làm theo: cử chỉ của từ (enGest), nhân vật làm mẫu, chờ bé 6 giây */
    const doBeat=async b=>{ const a=actor(b.who), k=b.do, tw=EN_TOPICS.map(t=>t.words.find(x=>x[1]===k)).find(Boolean), gs=tw && typeof enGest==='function' ? enGest(tw[4]) : null;
      vi.textContent=b.vi || ''; askBox.innerHTML=''; speaker=a; apply(a, b.act || 'dance');
      chip.textContent=gs ? `${gs[0]} ${tr(gs[1], gs[2])}` : '🙌 '+tr('Làm theo nhé!','Do it with me!'); chip.hidden=false;
      await sayIt(b.say || enSp(k)+'!', b.who); if(stopped) return; speaker=null;
      a.loop=gs ? 'dance' : 'jump'; kidWaiting=true; wrap.dataset.doing=k; await kidWait(Tm.do); a.loop=''; kidWaiting=false; delete wrap.dataset.doing; chip.hidden=true; dirty=true; if(stopped) return; await wait(300); };
    /* ❓ hỏi: chạm đúng thì đi tiếp; 10 giây chưa chạm thì đáp án nhấp nháy nhẹ; 20 giây thì nhân vật tự chỉ và nói câu yes */
    const ask=b=>new Promise(res=>{ const who=b.who || 'fox'; speaker=actor(who); setSub(b.ask, who); vi.textContent=b.vi || '';
      const pool=[...new Set(sc.keys.concat(Object.keys(sc.props || {})))].filter(k=>k!==b.tap), opts=shuffle([b.tap, ...shuffle(pool).slice(0, 2)]); let first=true, done=false;
      askBox.innerHTML=''; const o=el('div','escn-opts'); let good=null;
      const finish=async(btn, auto)=>{ done=true; o.querySelectorAll('button').forEach(x=>x.disabled=true); btn.classList.add('right'); btn.classList.remove('hint'); if(!auto) EnSeen.ask(b.tap, first);
        const y=b.yes || 'Yes!'; speaker=actor(who); apply(speaker, auto ? 'point' : 'happy'); setSub(y, who); await speakLine(y); kidWaiting=false; await wait(350); askBox.innerHTML=''; speaker=null; res(); };
      opts.forEach(k=>{ const btn=el('button','escn-opt', this.picHtml(this.pic(sc, k))); btn.dataset.k=k; btn.dataset.ok=k===b.tap ? '1' : ''; if(k===b.tap) good=btn;
        btn.onclick=async()=>{ if(stopped || done) return; stopSpeech();
          if(k===b.tap){ sfx.good(); finish(btn, false); }
          else { first=false; sfx.tap(); btn.classList.add('dim'); const again=`That's ${self.phrase(k)}! ${b.ask}`; setSub(again, who); await speakLine(again); } };
        o.appendChild(btn); });
      askBox.appendChild(o); speakLine(b.ask).then(()=>{ if(!done){ speaker=null; kidWaiting=true; } });
      (async()=>{ if(await kidWait(Tm.ask[0], ()=>done) || stopped) return; good.classList.add('hint');
        if(await kidWait(Tm.ask[1]-Tm.ask[0], ()=>done) || stopped) return; stopSpeech(); finish(good, true); })(); });
    /* 🎈 bé chọn (lớp 1+): mọi lựa chọn đều đúng, nhân vật làm theo; không chọn thì sau một lúc nhân vật tự chọn */
    const choose=b=>new Promise(res=>{ const who=b.who || 'fox', a=actor(who); speaker=a; vi.textContent=b.vi || ''; askBox.innerHTML=''; let done=false;
      const o=el('div','escn-opts escn-choose');
      const go=async c=>{ if(done || stopped) return; done=true; o.querySelectorAll('button').forEach(x=>x.disabled=true); stopSpeech(); kidWaiting=false;
        speaker=a; apply(a, 'happy'); const p=self.pic(sc, c.pic); a.prop=p; a.pmode='hold'; await sayIt(c.say, who); askBox.innerHTML=''; speaker=null; await wait(350); res(); };
      b.choose.forEach(c=>{ const btn=el('button','escn-opt', this.picHtml(this.pic(sc, c.pic))); btn.dataset.k=c.pic; btn.onclick=()=>{ sfx.tap(); go(c); }; o.appendChild(btn); });
      askBox.appendChild(o); setSub(b.ask || 'You choose!', who); speakLine(b.ask || 'You choose!').then(()=>{ if(!done){ speaker=null; kidWaiting=true; } });
      (async()=>{ if(await kidWait(Tm.choose, ()=>done) || stopped) return; go(b.choose[0]); })(); });
    /* 🎵 chant ôn cuối phim: đọc theo nhịp, dừng 3 giây sau mỗi dòng để bé nói theo */
    const sing=async b=>{ const who=b.who || 'fox', a=actor(who); vi.textContent=b.vi || ''; askBox.innerHTML='';
      for(const L of b.sing){ if(stopped) return; actors.forEach(x=>{ if(!x.hidden) apply(x, b.move==='clap' ? 'happy' : 'dance'); }); speaker=a; await sayIt(L, who); if(stopped) return;
        speaker=null; chip.textContent='🎤 '+tr('Con nói theo nhé!','Your turn!'); chip.hidden=false; kidWaiting=true; await kidWait(Tm.sing); kidWaiting=false; chip.hidden=true; } };
    /* chuyển cảnh: mờ dần 0,6 giây */
    const transition=async i=>{ fade={t0:T(), out:true}; await wait(300); setScene(i); fade={t0:T(), out:false}; await wait(300); fade=null; dirty=true; };
    const stop=()=>{ if(stopped) return; stopped=true; cancelAnimationFrame(raf); if(ro) ro.disconnect(); speakRaw.onword=null; stopSpeech(); if(AV) AV.filmScale=oldScale; cv.width=0; cv.height=0; };   // TA1: trả bộ nhớ khung vẽ (iPad)
    wrap.__stop=stop;
    (async()=>{ await wait(300);
      /* lần xem thứ hai trở đi: cáo mời nói cùng */
      if(self.seen(self.key(sc))>0 || opt.again){ setSub('', 'fox'); sub.innerHTML=''; vi.textContent=''; await say(tr('Lần này con nói cùng cáo nhé!','This time, say it with Fox!')); }
      for(let i=0; i<S.length; i++){ if(stopped) return; if(i>0) await transition(i);
        for(const b of (S[i].beats || [])){ if(stopped) return;
          if(b.ask) await ask(b); else if(b.wait) await waitBeat(b); else if(b.do) await doBeat(b); else if(b.choose) await choose(b);
          else if(b.narr) await narr(b); else if(b.sing) await sing(b); else if(b.say) await line(b); } }
      if(stopped) return; this.mark(sc.topic, this.key(sc)); this.runs++; sub.innerHTML=''; askBox.innerHTML=''; vi.textContent='';
      const end=el('div','escn-end'), re=el('button','btn escn-again','🔁 '+tr('Xem lại','Watch again')), ok=el('button','btn escn-done','✅ '+tr('Xong','Done'));
      re.onclick=()=>{ sfx.tap(); stop(); self.play(box, sc, Object.assign({}, opt, {again:true})); }; ok.onclick=()=>{ sfx.tap(); stop(); opt.back && opt.back(); };
      end.append(re, ok);
      const nx=typeof opt.next==='function' ? opt.next() : null;   // ➡️ phim tiếp: chỉ chạy khi bé bấm
      if(nx){ const nb=el('button','btn escn-next','➡️ '+tr('Phim tiếp','Next film')); nb.onclick=()=>{ sfx.tap(); stop(); opt.playNext && opt.playNext(nx); }; end.appendChild(nb); }
      askBox.appendChild(end); if(opt.done) opt.done();
      /* mầm non xem 3 phim liền: cáo ngáp, gợi ý đi chơi; bé vẫn bấm xem tiếp được */
      if(mn && this.runs>=3 && this.runs%3===0){ const f=actor('fox'); apply(f, 'sleep'); wrap.dataset.rest='1';
        const m=el('div','escn-vi escn-rest', '🦊 '+tr('Mình đi chơi một chút nhé?','Shall we go and play for a bit?')); askBox.insertBefore(m, end); say(tr('Mình đi chơi một chút nhé?','Shall we go and play for a bit?')); } })();
    return stop;
  }
};
