'use strict';
/* =========================================================
   🎬 HOẠT CẢNH CÓ PHỤ ĐỀ (bản 186 – Bản E2)
   - Bộ máy diễn KỊCH BẢN DỮ LIỆU trên canvas: nhân vật (emoji) đứng trên nền vẽ bằng code, làm động tác (ACTS), cầm/đưa đồ vật.
   - Không có tệp âm thanh: mọi câu đọc bằng giọng AI Piper trong máy (AIVoiceEn) hoặc giọng máy.
   - Kịch bản nằm ở js/en-scenes/<cấp>.js (mn, g1…), CHỈ nạp khi bé mở cửa 🎬 (không nạp lúc khởi động); service worker giữ lại sau lần mở đầu.
   - Phụ đề tiếng Anh sáng từng chữ theo giọng; chạm một chữ: cảnh dừng, nghe chữ đó + nghĩa tiếng Việt + IPA, rồi đọc lại câu.
   - Điểm dừng (ask): nhân vật hỏi, chờ bé chạm, không đếm giờ. Chạm khác: nhân vật nói nhẹ rồi hỏi lại, không âm báo sai.
   Định dạng: { id, topic, keys:[3 từ], cast:[...], bg, props:{từ:'emoji'}, beats:[{who, say, act, vi, together} | {who, ask, tap, yes}], tips:[…] }
   ========================================================= */
const EnScene = {
  ACTS:['hold','fly','hug','wave','run','jump','point','show','hide','happy','eat','dance','sleep','touch','give'],
  BGS:['room','park','kitchen','class','farm','night','home'],
  CAST:{nam:'👦', mai:'👧', bear:'🐻', bunny:'🐰', cat:'🐱', fox:'🦊', mom:'👩', dad:'👨', baby:'👶', dog:'🐶', bird:'🐦', duck:'🦆', monkey:'🐵', grandma:'👵', grandpa:'👴', frog:'🐸'},
  loaded:{},
  file(t){ return t.lvl==='mn' ? 'mn' : 'g'+t.lvl; },
  load(name){ if(this.loaded[name]) return this.loaded[name];
    return (this.loaded[name]=new Promise(res=>{ const s=document.createElement('script'); s.src='js/en-scenes/'+name+'.js'; s.onload=()=>res(true); s.onerror=()=>{ delete this.loaded[name]; res(false); }; document.head.appendChild(s); })); },
  of(id){ return typeof window.EN_SCENES==='object' && window.EN_SCENES ? window.EN_SCENES[id] || null : null; },
  async forTopic(t){ await this.load(this.file(t)); return this.of(t.id); },
  seen(id){ const o=store.get('enScn', {}) || {}; return (o[id] || []).length; },
  mark(id){ const o=store.get('enScn', {}) || {}, d=EnSeen.day(); o[id]=(o[id] || []).filter(x=>x!==d).concat(d).slice(-10); store.set('enScn', o); },
  /* hình của một từ: props của cảnh → từ của chủ đề (emoji hoặc '#màu') */
  pic(sc, k){ if(sc.props && sc.props[k]) return sc.props[k]; for(const t of EN_TOPICS){ const w=t.words.find(x=>x[1]===k); if(w) return w[0]; } return '⭐'; },
  picHtml(p){ return p[0]==='#' ? `<i class="ewsw" style="background:${p}"></i>` : `<span>${p}</span>`; },
  phrase(k){ for(const t of EN_TOPICS){ const w=t.words.find(x=>x[1]===k); if(w) return w[2] && w[0][0]!=='#' ? w[2] : k; } return k; },

  /* màn xem trước 3 từ khoá: tranh to + tiếng Anh + cử chỉ; chạm để nghe. Không bắt chờ */
  preview(box, sc, go){
    box.innerHTML=''; const g=el('div','escn-pre');
    sc.keys.forEach(k=>{ const p=this.pic(sc, k), tw=EN_TOPICS.map(t=>t.words.find(x=>x[1]===k)).find(Boolean), gs=tw && typeof enGest==='function' ? enGest(tw[4]) : null;
      const b=el('button','escn-key', `${this.picHtml(p)}<b>${enSp(k)}</b>${gs ? `<small>${gs[0]} ${tr(gs[1], gs[2])}</small>` : ''}`); b.dataset.k=k;
      b.onclick=()=>{ sfx.tap(); stopSpeech(); speakRaw(enSp(k), 'en'); EnSeen.add(k); animateOnce(b, 'ewbeat'); }; g.appendChild(b); });
    const pl=el('button','btn escn-go','▶️ '+tr('Xem hoạt cảnh','Watch')); pl.onclick=()=>{ sfx.boing(); go(); };
    box.append(g, pl);
  },

  /* diễn cảnh; trả về hàm dừng */
  play(box, sc, opt={}){
    const self=this; let stopped=false, raf=0, paused=null, resumeFn=null, tapped=false;
    box.innerHTML=''; const wrap=el('div','escn');
    const stageEl=el('div','escn-stage'), cv=document.createElement('canvas'); stageEl.appendChild(cv);
    const keys=el('div','escn-keys'); sc.keys.forEach(k=>{ const s=el('span','escn-k', this.picHtml(this.pic(sc, k))); s.dataset.k=k; keys.appendChild(s); });
    const sub=el('div','escn-sub'), vi=el('div','escn-vi'), askBox=el('div','escn-ask'), chip=el('div','escn-chip', '🎤 '+tr('Nói cùng mình nhé!','Say it with me!'));
    chip.hidden=true; vi.hidden=!settings.enSubVi;
    wrap.append(stageEl, keys, sub, vi, chip, askBox); box.appendChild(wrap);
    const ctx=cv.getContext('2d'); let W=0, H=0;
    const fit=()=>{ const r=stageEl.getBoundingClientRect(), d=Math.min(2.5, window.devicePixelRatio || 1); W=Math.max(10, r.width); H=Math.max(10, r.height); cv.width=Math.round(W*d); cv.height=Math.round(H*d); ctx.setTransform(d, 0, 0, d, 0, 0); };
    fit(); const ro=typeof ResizeObserver!=='undefined' ? new ResizeObserver(fit) : null; if(ro) ro.observe(stageEl);
    // diễn viên
    const n=sc.cast.length, actors=sc.cast.map((k, i)=>({k, emo:this.CAST[k] || '🙂', x:(i+1)/(n+1), act:'', t0:0, prop:null, pmode:'', fx:''}));
    const actor=k=>actors.find(a=>a.k===k) || actors[0];
    let center=null, speaker=null;
    const T=()=>performance.now()/1000;
    const apply=(a, act)=>{ if(!act) return; const [name, arg]=String(act).split(':'); a.act=name; a.t0=T();
      const P=arg ? this.pic(sc, arg) : null;
      if(name==='hold' || name==='fly' || name==='hug' || name==='eat') { a.prop=P; a.pmode=name; }
      else if(name==='give'){ const b=actors.find(x=>x!==a); if(b){ b.prop=P || a.prop; b.pmode='hold'; a.prop=null; } }
      else if(name==='show') center={p:P, t0:T()};
      else if(name==='hide'){ if(center && (!P || center.p===P)) center=null; actors.forEach(x=>{ if(!P || x.prop===P) x.prop=null; }); }
      else if(name==='point' || name==='touch') a.fx=name==='point' ? '👉' : '👆'; };
    const drawEmo=(e, x, y, size, rot=0, alpha=1)=>{ ctx.save(); ctx.globalAlpha=alpha; ctx.translate(x, y); ctx.rotate(rot); if(e[0]==='#'){ ctx.fillStyle=e; ctx.beginPath(); ctx.arc(0, -size*0.4, size*0.38, 0, 7); ctx.fill(); ctx.lineWidth=3; ctx.strokeStyle='rgba(0,0,0,.15)'; ctx.stroke(); }
      else { ctx.font=`${size}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`; ctx.textAlign='center'; ctx.textBaseline='bottom'; ctx.fillText(e, 0, 0); } ctx.restore(); };
    const bgs={
      room(){ ctx.fillStyle='#fde9d4'; ctx.fillRect(0, 0, W, H); ctx.fillStyle='#e7c39d'; ctx.fillRect(0, H*0.72, W, H); ctx.fillStyle='#bfe3f7'; ctx.fillRect(W*0.08, H*0.12, W*0.2, H*0.26); ctx.strokeStyle='#fff'; ctx.lineWidth=5; ctx.strokeRect(W*0.08, H*0.12, W*0.2, H*0.26); },
      home(){ bgs.room(); ctx.fillStyle='#c58b5c'; ctx.fillRect(W*0.8, H*0.3, W*0.12, H*0.42); ctx.fillStyle='#f4d35e'; ctx.beginPath(); ctx.arc(W*0.9, H*0.52, 5, 0, 7); ctx.fill(); },
      park(){ const g=ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#bfe6ff'); g.addColorStop(1, '#e9f8ff'); ctx.fillStyle=g; ctx.fillRect(0, 0, W, H); ctx.fillStyle='#9ad68a'; ctx.fillRect(0, H*0.72, W, H);
        ctx.fillStyle='#ffd54f'; ctx.beginPath(); ctx.arc(W*0.86, H*0.16, H*0.08, 0, 7); ctx.fill(); ctx.fillStyle='#8d6e63'; ctx.fillRect(W*0.1, H*0.36, W*0.03, H*0.36); ctx.fillStyle='#66bb6a'; ctx.beginPath(); ctx.arc(W*0.115, H*0.33, H*0.13, 0, 7); ctx.fill(); },
      kitchen(){ ctx.fillStyle='#fff4e0'; ctx.fillRect(0, 0, W, H); ctx.strokeStyle='#f3dcc0'; ctx.lineWidth=1; for(let x=0; x<W; x+=28) for(let y=0; y<H*0.6; y+=28) ctx.strokeRect(x, y, 28, 28); ctx.fillStyle='#d7a86e'; ctx.fillRect(0, H*0.72, W, H); },
      class(){ ctx.fillStyle='#eef3e2'; ctx.fillRect(0, 0, W, H); ctx.fillStyle='#3e6b4f'; ctx.fillRect(W*0.25, H*0.08, W*0.5, H*0.3); ctx.strokeStyle='#a1887f'; ctx.lineWidth=6; ctx.strokeRect(W*0.25, H*0.08, W*0.5, H*0.3); ctx.fillStyle='#cfd8a8'; ctx.fillRect(0, H*0.72, W, H); },
      farm(){ bgs.park(); ctx.fillStyle='#d9534f'; ctx.fillRect(W*0.72, H*0.36, W*0.18, H*0.36); ctx.fillStyle='#b23b37'; ctx.beginPath(); ctx.moveTo(W*0.7, H*0.37); ctx.lineTo(W*0.81, H*0.22); ctx.lineTo(W*0.92, H*0.37); ctx.fill(); ctx.strokeStyle='#fff'; ctx.lineWidth=3; for(let x=0; x<W*0.6; x+=W*0.06){ ctx.beginPath(); ctx.moveTo(x, H*0.62); ctx.lineTo(x, H*0.74); ctx.stroke(); } },
      night(){ ctx.fillStyle='#2b3566'; ctx.fillRect(0, 0, W, H); ctx.fillStyle='#fff6c8'; ctx.beginPath(); ctx.arc(W*0.84, H*0.18, H*0.07, 0, 7); ctx.fill(); ctx.fillStyle='#3d477c'; ctx.fillRect(0, H*0.72, W, H); for(let i=0;i<14;i++){ ctx.fillStyle='rgba(255,255,255,.7)'; ctx.fillRect((i*97)%W, (i*53)%(H*0.6), 2, 2); } }
    };
    const draw=()=>{ if(stopped) return; if(!box.isConnected){ stop(); return; } raf=requestAnimationFrame(draw); if(document.hidden) return;
      const t=T(); (bgs[sc.bg] || bgs.room)(); const sz=Math.min(H*0.3, W/(n+1)*0.85), base=H*0.86;
      actors.forEach(a=>{ const dt=t-a.t0, on=dt<1.8; let x=a.x*W, y=base, rot=0, s=sz;
        if(a===speaker) y-=Math.abs(Math.sin(t*8))*H*0.02;
        if(on){ if(a.act==='jump' || a.act==='dance') y-=Math.abs(Math.sin(dt*6))*H*0.12; if(a.act==='run') x+=Math.sin(dt*5)*W*0.08; if(a.act==='wave' || a.act==='dance') rot=Math.sin(dt*10)*0.18; if(a.act==='hug' || a.act==='happy') s*=1+Math.sin(dt*8)*0.05; if(a.act==='sleep') rot=0.25; }
        drawEmo(a.emo, x, y, s, rot);
        if(a.prop){ const ps=s*0.5; if(a.pmode==='fly') drawEmo(a.prop, x+s*0.2, y-s*1.15+Math.sin(t*2)*H*0.03, ps, Math.sin(t*2)*0.2);
          else if(a.pmode==='hug') drawEmo(a.prop, x, y-s*0.05, ps*0.9);
          else if(a.pmode==='eat'){ const k=Math.max(0, 1-dt/1.8); if(k>0) drawEmo(a.prop, x+s*0.25, y-s*0.45, ps*k); else a.prop=null; }
          else drawEmo(a.prop, x+s*0.42, y-s*0.2+Math.sin(t*3)*3, ps); }
        if(on && a.act==='wave') drawEmo('👋', x-s*0.45, y-s*0.55, s*0.35, Math.sin(dt*10)*0.4);
        if(on && a.act==='happy') for(let i=0;i<3;i++) drawEmo('✨', x+Math.cos(dt*3+i*2)*s*0.6, y-s*0.6+Math.sin(dt*3+i*2)*s*0.4, s*0.25);
        if(a.act==='sleep') drawEmo('💤', x+s*0.4, y-s*0.9-((t*20)%20), s*0.3);
        if(on && a.fx) drawEmo(a.fx, x+s*0.5, y-s*(a.fx==='👆' ? 0.75 : 0.35), s*0.32); });
      if(center){ const k=Math.min(1, (t-center.t0)*3); drawEmo(center.p, W*0.5, H*0.5+Math.sin(t*2)*4, Math.min(H*0.28, W*0.2)*k); } };
    raf=requestAnimationFrame(draw);
    // phụ đề
    const toks=s=>String(s).toLowerCase().match(/[a-z]+(?:'[a-z]+)?/g) || [];
    const keySet=new Set(sc.keys.flatMap(k=>k.split(' ')));
    const setSub=(text, who)=>{ sub.innerHTML=''; const emo=self.CAST[who] || '🦊'; sub.appendChild(el('span','escn-who', emo));
      const L=enSp(text); const re=/\S+/g; let m; while((m=re.exec(L))){ const w=m[0], c=w.toLowerCase().replace(/[^a-z']/g, ''), sp=el('span','escn-w'+(keySet.has(c) || keySet.has(c.replace(/s$/, '')) ? ' key' : ''), w); sp.dataset.i=m.index; sp.dataset.w=c;
        sp.onclick=()=>gloss(c, sp); sub.appendChild(sp); sub.append(' '); }
      keys.querySelectorAll('.escn-k').forEach(k=>k.classList.toggle('lit', toks(text).join(' ').includes(k.dataset.k))); return L; };
    const lightAt=ci=>{ const ws=[...sub.querySelectorAll('.escn-w')]; let cur=null; ws.forEach(w=>{ if(+w.dataset.i<=ci) cur=w; }); ws.forEach(w=>w.classList.toggle('now', w===cur)); };
    const speakLine=async(text, slow)=>{ const L=enSp(text); speakRaw.onword=(e)=>{ if(e.name && e.name!=='word') return; lightAt(e.charIndex); };
      try{ await speakRaw(L, 'en'); } finally{ speakRaw.onword=null; sub.querySelectorAll('.escn-w.now').forEach(w=>w.classList.remove('now')); } };
    const wait=ms=>new Promise(r=>setTimeout(r, ms));
    /* chạm chữ: dừng, nghe chữ + nghĩa + IPA, rồi đọc lại câu */
    let glossP=null;
    const gloss=(w, sp)=>{ if(!w || stopped || glossP) return; tapped=true; stopSpeech(); EnSeen.add(w);
      glossP=(async()=>{ const d=typeof enD==='function' ? enD(w) || enD(w.replace(/s$/, '')) : null; const tip=el('div','escn-tip', `<b>${w}</b>${d && d[0] ? ` <i>/${d[0]}/</i>` : ''}${d && d[1] ? ` – ${d[1]}` : ''}`);
        wrap.appendChild(tip); sp.classList.add('now'); await speakRaw(w, 'en'); if(d && d[1] && LANG==='vi') await say(d[1]); await wait(400); tip.remove(); sp.classList.remove('now'); glossP=null; })();
    };
    const line=async b=>{ speaker=actor(b.who); apply(speaker, b.act); setSub(b.say, b.who); vi.textContent=b.vi || ''; askBox.innerHTML='';
      for(;;){ tapped=false; await speakLine(b.say); if(stopped) return; if(tapped){ while(glossP) await glossP; if(stopped) return; continue; } break; }
      EnSeen.add(toks(b.say).filter(w=>keySet.has(w) || keySet.has(w.replace(/s$/, ''))));
      if(b.together){ chip.hidden=false; await wait(500); if(stopped) return; await speakLine(b.say); await wait(2200); chip.hidden=true; }
      speaker=null; await wait(450); };
    const ask=b=>new Promise(res=>{ speaker=actor(b.who || 'fox'); setSub(b.ask, b.who || 'fox'); vi.textContent=b.vi || '';
      const pool=[...new Set(sc.keys.concat(Object.keys(sc.props || {})))].filter(k=>k!==b.tap), opts=shuffle([b.tap, ...shuffle(pool).slice(0, 2)]); let first=true;
      askBox.innerHTML=''; const o=el('div','escn-opts');
      opts.forEach(k=>{ const btn=el('button','escn-opt', this.picHtml(this.pic(sc, k))); btn.dataset.k=k; btn.dataset.ok=k===b.tap ? '1' : '';
        btn.onclick=async()=>{ if(stopped) return; stopSpeech();
          if(k===b.tap){ sfx.good(); btn.classList.add('right'); o.querySelectorAll('button').forEach(x=>x.disabled=true); EnSeen.ask(k, first); const y=b.yes || 'Yes!'; setSub(y, b.who || 'fox'); apply(speaker, 'happy'); await speakLine(y); await wait(350); askBox.innerHTML=''; speaker=null; res(); }
          else { first=false; sfx.tap(); btn.classList.add('dim'); const again=`That's ${self.phrase(k)}! ${b.ask}`; setSub(again, b.who || 'fox'); await speakLine(again); } };
        o.appendChild(btn); });
      askBox.appendChild(o); speakLine(b.ask); });
    const stop=()=>{ if(stopped) return; stopped=true; cancelAnimationFrame(raf); if(ro) ro.disconnect(); speakRaw.onword=null; stopSpeech(); cv.width=0; cv.height=0; };   // TA1: trả bộ nhớ khung vẽ (iPad)
    (async()=>{ await wait(300);
      for(const b of sc.beats){ if(stopped) return; if(b.ask) await ask(b); else await line(b); }
      if(stopped) return; this.mark(sc.topic); sub.innerHTML=''; askBox.innerHTML='';
      const end=el('div','escn-end'), re=el('button','btn escn-again','🔁 '+tr('Xem lại','Watch again')), ok=el('button','btn escn-done','✅ '+tr('Xong','Done'));
      re.onclick=()=>{ sfx.tap(); stop(); self.play(box, sc, opt); }; ok.onclick=()=>{ sfx.tap(); stop(); opt.back && opt.back(); };
      end.append(re, ok); askBox.appendChild(end); if(opt.done) opt.done(); })();
    return stop;
  }
};
