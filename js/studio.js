'use strict';
/* =========================================================
   🎬 STUDIO CỦA BÉ (bản 153, đang ẩn – bố mẹ bật trong danh sách trò)
   Bé quay clip 15 giây bằng camera trước: đội đồ như thật (tự bám đầu), có bạn nhảy nhún theo nhạc.
   Thiết kế: docs/superpowers/specs/2026-12-15-studio-quay-clip-design.md
   - Không gửi hình hay clip đi đâu. Camera tắt ngay khi rời Studio hay ẩn trang.
   - Bố mẹ tắt camera (settings.studioCam=false) hoặc bé từ chối quyền → phông vẽ sẵn.
   ========================================================= */
const STUDIO_BACKDROPS = [
  {id:'castle', c:['#fbe3f0','#d9c8f5'], dots:'#ffffffaa'},
  {id:'garden', c:['#e3f5da','#fff4cf'], dots:'#ffd9e8'},
  {id:'stars',  c:['#33386b','#7466b5'], dots:'#fff6c2'},
  {id:'sea',    c:['#cdeef8','#78b8de'], dots:'#ffffffb0'}
];
// vị trí vẽ một món theo khuôn mặt (toạ độ chuẩn hoá theo canvas W×H): tâm, bề rộng s (px), góc
function studioAnchor(item, face, W, H){
  const fw=face.w*W, off=(item.dy||0)*fw, rot=face.rot||0;
  return {x:face.x*W - Math.sin(rot)*off, y:face.y*H + Math.cos(rot)*off, s:(item.w||1)*fw, rot};
}
const STUDIO_TUNES = ['bouncy','party','disco','adventure','sea','forest','snow','night'];
const STUDIO_TUNE_NAME = {bouncy:['Vui nhộn','Bouncy','🎈'], party:['Tiệc tùng','Party','🎉'], disco:['Sàn nhảy','Disco','💃'], adventure:['Phiêu lưu','Adventure','🗺️'],
  sea:['Biển xanh','Ocean','🌊'], forest:['Khu rừng','Forest','🌳'], snow:['Tuyết rơi','Snow','❄️'], night:['Đêm sao','Starry night','🌙']};
const STUDIO_DRAG0 = {head:{x:0.5,y:0.26,s:0.36}, ears:{x:0.5,y:0.24,s:0.42}, face:{x:0.5,y:0.42,s:0.3}};
const Studio = {
  state:{mode:'camera', video:null, stream:null, canvas:null, ctx:null, landscape:false, backdrop:'castle'},
  root:null, live:false, raf:0, _gen:0,
  camAllowed(){ return settings.studioCam!==false && window.isSecureContext && !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia); },
  note(vi, en){ const n=this.root && this.root.querySelector('.sd-note'); if(!n) return; n.textContent=vi ? tr(vi,en) : ''; n.hidden=!vi; },
  async camOn(){
    const st=this.state, gen=++this._gen;
    if(!this.camAllowed()){
      st.mode='backdrop';
      if(settings.studioCam===false) this.note('Bố mẹ đã tắt camera trong Studio. Bé dùng phông vẽ sẵn nhé!','Camera is turned off by a parent. Use a painted backdrop!');
      else this.note('Máy này chưa mở được camera. Bé dùng phông vẽ sẵn nhé!','The camera is not available. Use a painted backdrop!');
      return false;
    }
    try{
      const s=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user', width:{ideal:960}, height:{ideal:960}}, audio:false});
      if(!this.live || gen!==this._gen || document.hidden){ s.getTracks().forEach(t=>t.stop()); return false; }
      st.stream=s; st.video.srcObject=s; st.mode='camera'; this.note('');
      try{ await st.video.play(); }catch(e){}
      return true;
    }catch(e){
      if(gen!==this._gen) return false;
      st.mode='backdrop';
      this.note('Chưa mở được camera. Bố mẹ vào Cài đặt → Safari → Camera → Cho phép, rồi mở lại Studio. Bây giờ bé dùng phông vẽ sẵn nhé!',
        'Could not open the camera. A parent can allow it in Settings → Safari → Camera, then reopen Studio. For now, use a painted backdrop!');
      return false;
    }
  },
  camOff(){
    const st=this.state; this._gen++;
    if(st.stream) st.stream.getTracks().forEach(t=>t.stop());
    st.stream=null; if(st.video) st.video.srcObject=null;
  },
  size(){
    const st=this.state, c=st.canvas; if(!c || !this.root) return;
    const r=this.root.getBoundingClientRect(), dpr=Math.min(2, window.devicePixelRatio||1);
    st.landscape = r.width>r.height;
    c.width=Math.max(2, Math.round(r.width*dpr)); c.height=Math.max(2, Math.round(r.height*dpr));
  },
  drawBackdrop(ctx, W, H){
    const b=STUDIO_BACKDROPS.find(x=>x.id===this.state.backdrop) || STUDIO_BACKDROPS[0];
    const g=ctx.createLinearGradient(0,0,0,H); g.addColorStop(0,b.c[0]); g.addColorStop(1,b.c[1]); ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
    ctx.fillStyle=b.dots; for(let i=0;i<40;i++){ const x=(i*97%100)/100*W, y=(i*61%100)/100*H, r=(2+i%4)*W/400; ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.fill(); }
  },
  // vẽ một khung: camera lật gương phủ kín (hoặc phông vẽ sẵn)
  drawBase(ctx, W, H){
    const v=this.state.video;
    if(this.state.mode==='camera' && v && v.readyState>=2 && v.videoWidth){
      const s=Math.max(W/v.videoWidth, H/v.videoHeight), w=v.videoWidth*s, h=v.videoHeight*s;
      ctx.save(); ctx.translate(W,0); ctx.scale(-1,1); ctx.drawImage(v, (W-w)/2, (H-h)/2, w, h); ctx.restore();
    } else this.drawBackdrop(ctx, W, H);
  },
  /* ---- đồ gắn: hình thật nếu có, không thì hình tạm vẽ một lần ---- */
  chosen:{}, _cache:{}, _tab:'head', _tray:null,
  _src(id){ return STUDIO_ART.includes(id) ? 'img/studio/'+id+'.webp' : ''; },
  item(id){ return STUDIO_ITEMS.find(x=>x.id===id); },
  placeholder(it){
    const fr=it.group==='frame', bd=it.group==='buddy', W=fr?540:256, H=fr?960:bd?384:256;
    const c=document.createElement('canvas'); c.width=W; c.height=H; const x=c.getContext('2d');
    const ch=bd && typeof STUDIO_CHARS==='object' && STUDIO_CHARS[it.id];
    if(ch){ x.translate(W/2, H-6); ch.draw(x, H-14, 0.3, 0.5); return c; }
    x.textAlign='center'; x.textBaseline='middle';
    if(fr){ x.lineWidth=70; x.strokeStyle=it.c; x.globalAlpha=0.85; x.strokeRect(35,35,W-70,H-70); x.globalAlpha=1; x.font='64px sans-serif';
      for(let i=0;i<10;i++){ const t=i/10, p=i<5 ? [35+t*2*(W-70), 35] : [W-35-(t-0.5)*2*(W-70), H-35]; x.fillText(it.ic, p[0], p[1]); }
      for(let i=1;i<6;i++){ x.fillText(it.ic, 35, i*H/6); x.fillText(it.ic, W-35, i*H/6); } return c; }
    const g=x.createRadialGradient(W*0.4,H*0.35,10,W/2,H/2,W*0.6); g.addColorStop(0,'#ffffff'); g.addColorStop(1,it.c);
    x.fillStyle=g; x.beginPath(); if(bd){ x.ellipse(W/2,H*0.62,W*0.42,H*0.36,0,0,Math.PI*2); x.moveTo(W/2+W*0.26,H*0.22); x.arc(W/2,H*0.22,W*0.26,0,Math.PI*2); } else x.ellipse(W/2,H/2,W*0.46,H*0.4,0,0,Math.PI*2); x.fill();
    x.font=(bd?150:150)+'px sans-serif'; x.fillText(it.ic, W/2, bd?H*0.5:H/2+6); return c;
  },
  img(id){
    const k=this._cache[id]; if(k) return k.el;
    const it=this.item(id); if(!it) return null;
    const rec=this._cache[id]={el:this.placeholder(it)}, src=this._src(id);
    if(src){ const im=new Image(); im.onload=()=>{ if(this._cache[id]===rec){ rec.el=im; this.refreshThumb(id); } }; im.src=src; }
    return rec.el;
  },
  refreshThumb(id){ const t=this._tray && this._tray.querySelector('.sd-item[data-id="'+id+'"] canvas'); if(t) this.paintThumb(t, id); },
  paintThumb(cv, id){ const im=this.img(id), x=cv.getContext('2d'), W=cv.width, H=cv.height, w=im.width||im.naturalWidth, h=im.height||im.naturalHeight, s=Math.min(W/w, H/h)*0.92;
    x.clearRect(0,0,W,H); x.drawImage(im, (W-w*s)/2, (H-h*s)/2, w*s, h*s); },
  loadPick(){ const p=Mini.get('sd_pick', null); this.chosen = (p && typeof p==='object') ? Object.assign({}, p) : {}; },
  pick(id){
    const it=this.item(id); if(!it) return;
    if(this.chosen[it.group]===id) delete this.chosen[it.group]; else { if(STUDIO_DRAG0[it.group]) this._active=it.group; this.chosen[it.group]=id; if(this.rec==null || this.rec.state!=='rec') say(biSay(it.vi, it.en)); }
    Mini.set('sd_pick', this.chosen); sfx.tap(); this.renderTray();
  },
  tab(g){ if(STUDIO_GROUPS.includes(g) || g==='music'){ this._tab=g; this.renderTray(); } },
  buildTray(root){
    const tray=el('div','sd-tray'), tabs=el('div','sd-tabs'), row=el('div','sd-items');
    [...STUDIO_GROUPS,'music'].forEach(g=>{ const n=g==='music' ? ['Nhạc','Music','🎵'] : STUDIO_GROUP_NAME[g], b=el('button','sd-tab', n[2]); b.dataset.g=g; b.setAttribute('aria-label', tr(n[0],n[1])); b.onclick=()=>{ sfx.tap(); this.tab(g); }; tabs.appendChild(b); });
    tray.append(tabs, row); root.appendChild(tray); this._tray=tray; this.renderTray();
  },
  renderTray(){
    const tray=this._tray; if(!tray) return; const row=tray.querySelector('.sd-items'); row.innerHTML='';
    tray.querySelectorAll('.sd-tab').forEach(b=>b.classList.toggle('on', b.dataset.g===this._tab));
    if(this._tab==='music'){ STUDIO_TUNES.forEach(t=>{ const n=STUDIO_TUNE_NAME[t], b=el('button','sd-tune'+(t===this._tune?' on':''), `<span>${n[2]}</span><b>${tr(n[0],n[1])}</b>`);
      b.dataset.t=t; b.onclick=()=>{ sfx.tap(); this.tune(t); }; row.appendChild(b); }); return; }
    STUDIO_ITEMS.filter(x=>x.group===this._tab).forEach(it=>{
      const b=el('button','sd-item'+(this.chosen[it.group]===it.id?' on':'')), cv=document.createElement('canvas'); cv.width=cv.height=112;
      b.dataset.id=it.id; b.setAttribute('aria-label', tr(it.vi, it.en)); b.title=it.vi+' · '+it.en; b.appendChild(cv); this.paintThumb(cv, it.id);
      b.onclick=()=>this.pick(it.id); row.appendChild(b); });
  },
  /* ---- nhận diện khuôn mặt (Worker) ---- */
  face:{mode:'drag', status:'off', fps:0, faces:[], worker:null, busy:false, last:0, seenAt:0, readyAt:0, count:0},
  faceStart(){
    const F=this.face; Object.assign(F, {mode:'drag', status:'off', fps:0, faces:[], busy:false, last:0, seenAt:0, readyAt:0, count:0});
    if(window.STUDIO_NO_FACE || typeof Worker==='undefined' || typeof createImageBitmap==='undefined') return;
    let w; try{ w=new Worker('js/studio-face-worker.js', {type:'module'}); }catch(e){ F.status='error'; return; }
    F.worker=w; F.status='loading';
    w.onerror=()=>{ F.status='error'; this.faceStop(); };
    w.onmessage=e=>{ const m=e.data||{};
      if(m.type==='ready'){ F.status='ready'; F.mode='track'; F.readyAt=performance.now(); F.count=0; }
      else if(m.type==='error'){ F.status='error'; F.err=m.msg; this.faceStop(); }
      else if(m.type==='faces'){ F.busy=false; F.count++;
        const now=performance.now(), el=now-F.readyAt;
        if(el>=3000 && !F.fps){ F.fps=F.count*1000/el; if(F.fps<6){ F.status='slow'; this.faceStop(); return; } }
        if(m.faces.length){ F.seenAt=now; F.faces=this.smooth(F.faces, m.faces.map(f=>this.mapFace(f))); } } };
    w.postMessage({type:'init', base:new URL('vendor/mediapipe/', location.href).href});
  },
  faceStop(){ const F=this.face; if(F.worker){ try{ F.worker.terminate(); }catch(e){} } F.worker=null; F.busy=false; F.mode='drag'; F.faces=[]; },
  facePump(){
    const F=this.face, v=this.state.video, now=performance.now();
    if(F.status!=='ready' || F.busy || !F.worker || this.state.mode!=='camera' || !v || v.readyState<2 || now-F.last<66) return;
    F.busy=true; F.last=now;
    createImageBitmap(v).then(bmp=>{ if(F.worker) F.worker.postMessage({type:'frame', bmp, t:now}, [bmp]); else { bmp.close(); F.busy=false; } }).catch(()=>{ F.busy=false; });
  },
  // toạ độ khung camera (đã lật) → toạ độ chuẩn hoá trên canvas (camera phủ kín, cắt giữa)
  mapFace(f){
    const v=this.state.video, c=this.state.canvas; if(!v || !v.videoWidth || !c) return f;
    const W=c.width, H=c.height, k=Math.max(W/v.videoWidth, H/v.videoHeight), dx=(W-v.videoWidth*k)/2, dy=(H-v.videoHeight*k)/2;
    return {x:(dx+f.x*v.videoWidth*k)/W, y:(dy+f.y*v.videoHeight*k)/H, w:f.w*v.videoWidth*k/W, rot:f.rot};
  },
  smooth(old, nw){ return nw.map((f,i)=>{ const o=old[i]; if(!o || Math.abs(o.x-f.x)>0.2) return f; const m=(a,b)=>a+(b-a)*0.55; return {x:m(o.x,f.x), y:m(o.y,f.y), w:m(o.w,f.w), rot:m(o.rot,f.rot)}; }); },
  /* ---- vẽ đồ ---- */
  dragPos:{}, _active:'head',
  pos(group){ if(!this.dragPos[group]) this.dragPos[group]=Object.assign({}, STUDIO_DRAG0[group]); return this.dragPos[group]; },
  dpr(){ const c=this.state.canvas; return c && c.clientWidth ? c.width/c.clientWidth : 1; },
  dragRect(group){ const c=this.state.canvas, id=this.chosen[group]; if(!c || !id) return null; const p=this.pos(group), im=this.img(id), d=this.dpr();
    const w=p.s*c.width, h=w*((im.height||im.naturalHeight)/(im.width||im.naturalWidth)); return {x:(p.x*c.width-w/2)/d, y:(p.y*c.height-h/2)/d, w:w/d, h:h/d}; },
  handleRect(group){ const r=this.dragRect(group); if(!r) return null; return {x:r.x+r.w-26, y:r.y+r.h-26, w:52, h:52}; },
  drawItem(ctx, id, x, y, w, rot){ const im=this.img(id); if(!im) return; const h=w*((im.height||im.naturalHeight)/(im.width||im.naturalWidth));
    ctx.save(); ctx.translate(x,y); if(rot) ctx.rotate(rot); ctx.drawImage(im, -w/2, -h/2, w, h); ctx.restore(); },
  drawItems(ctx, W, H){
    const F=this.face, track=F.mode==='track' && F.faces.length && performance.now()-F.seenAt<800;
    ['ears','head','face'].forEach(g=>{ const id=this.chosen[g]; if(!id) return; const it=this.item(id);
      if(track) F.faces.forEach(f=>{ const a=studioAnchor(it, f, W, H); this.drawItem(ctx, id, a.x, a.y, a.s, a.rot); });
      else { const p=this.pos(g); this.drawItem(ctx, id, p.x*W, p.y*H, p.s*W, 0); } });
    if(!track && F.mode==='drag' && this.chosen[this._active] && STUDIO_DRAG0[this._active] && !(this.rec && this.rec.state==='rec')){
      const h=this.handleRect(this._active), d=this.dpr(); if(h){ ctx.save(); ctx.fillStyle='#ffffffee'; ctx.strokeStyle='#c79bd8'; ctx.lineWidth=4*d;
        ctx.beginPath(); ctx.arc((h.x+h.w/2)*d, (h.y+h.h/2)*d, 18*d, 0, Math.PI*2); ctx.fill(); ctx.stroke();
        ctx.fillStyle='#7a5aa0'; ctx.font=(22*d)+'px sans-serif'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText('↘', (h.x+h.w/2)*d, (h.y+h.h/2)*d); ctx.restore(); }
    }
  },
  onDown(e){
    const c=this.state.canvas, b=c.getBoundingClientRect(), px=e.clientX-b.left, py=e.clientY-b.top, inR=r=>r && px>=r.x && px<=r.x+r.w && py>=r.y && py<=r.y+r.h;
    const canDrag=this.face.mode==='drag' || (this.face.mode==='track' && !this.face.faces.length);
    let g=null, mode='move';
    if(canDrag){ if(inR(this.handleRect(this._active))){ g=this._active; mode='size'; } else g=['face','head','ears'].find(x=>this.chosen[x] && inR(this.dragRect(x))); }
    if(!g){ if(inR(this.buddyRect())){ this.buddySide = this.buddySide==='left' ? 'right' : 'left'; sfx.tap(); } return; }
    this._active=g; e.preventDefault();
    const p=this.pos(g), x0=e.clientX, y0=e.clientY, p0=Object.assign({}, p), cw=b.width, ch=b.height;
    const mv=ev=>{ const dx=ev.clientX-x0, dy=ev.clientY-y0;
      if(mode==='move'){ p.x=Math.max(0, Math.min(1, p0.x+dx/cw)); p.y=Math.max(0, Math.min(1, p0.y+dy/ch)); }
      else p.s=Math.max(0.08, Math.min(1.2, p0.s+(dx+dy)/cw)); };
    const up=()=>{ window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); };
    window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
  },
  /* ---- nhạc của Studio (Web Audio: phát ra loa và vào clip) ---- */
  audio:null, _tune:'bouncy', _bufs:{},
  get beat(){ return (Music.THEMES[this._tune] || Music.THEMES.bouncy).step*2; },
  audioOn(){
    if(this.audio) return this.audio; const AC=window.AudioContext || window.webkitAudioContext; if(!AC) return null;
    const ctx=new AC(), gain=ctx.createGain(), dest=ctx.createMediaStreamDestination ? ctx.createMediaStreamDestination() : null;
    gain.connect(ctx.destination); if(dest) gain.connect(dest);
    return (this.audio={ctx, gain, dest, src:null, t0:0});
  },
  audioOff(){ const A=this.audio; this.audio=null; if(!A) return; try{ A.src && A.src.stop(); }catch(e){} try{ A.ctx.close(); }catch(e){} },
  async tune(name){
    if(!Music.THEMES[name]) return; this._tune=name; if(this._tray && this._tab==='music') this.renderTray();
    const A=this.audioOn(); if(!A) return;
    A.gain.gain.value = settings.bgm===false ? 0 : 0.9;
    try{ if(A.ctx.state!=='running') await A.ctx.resume(); }catch(e){}
    let buf=this._bufs[name];
    if(!buf){ try{ const url=Music.make(name, 0.32), ab=await (await fetch(url)).arrayBuffer(); URL.revokeObjectURL(url);
      buf=this._bufs[name]=await new Promise((res,rej)=>A.ctx.decodeAudioData(ab, res, rej)); }catch(e){ return; } }
    if(this._tune!==name || this.audio!==A) return;
    try{ A.src && A.src.stop(); }catch(e){}
    const src=A.ctx.createBufferSource(); src.buffer=buf; src.loop=true; src.connect(A.gain); src.start(); A.src=src; A.t0=A.ctx.currentTime;
  },
  time(){ const A=this.audio; return A && A.src ? A.ctx.currentTime-A.t0 : performance.now()/1000; },
  /* ---- bạn nhảy ---- */
  buddySide:'left',
  buddyPose(t){
    const b=this.beat, ph=((t%b)+b)%b/b, calm=window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, k=calm ? 0.3 : 1;
    return {dy:calm ? 0 : -Math.abs(Math.sin(Math.PI*ph))*0.05, rot:calm ? 0 : 0.08*Math.sin(Math.PI*t/b), sx:1+0.03*k*Math.cos(2*Math.PI*ph), sy:1-0.03*k*Math.cos(2*Math.PI*ph), arm:0.6*Math.sin(2*Math.PI*t/b)};
  },
  buddyRect(){
    const id=this.chosen.buddy, c=this.state.canvas; if(!id || !c) return null;
    const cr=c.getBoundingClientRect(), Wc=cr.width, Hc=cr.height; let r=Wc, b=Hc;
    if(this._tray && !this._tray.hidden){ const t=this._tray.getBoundingClientRect(); if(t.top-cr.top > Hc*0.5) b=t.top-cr.top-6; else if(t.left-cr.left > Wc*0.5) r=t.left-cr.left-6; }
    const im=this.img(id), ar=(im.width||im.naturalWidth)/(im.height||im.naturalHeight), h=Math.min(b*0.6, (r*0.42)/ar), w=h*ar, m=Math.max(8, r*0.03);
    return {x:this.buddySide==='left' ? m : r-w-m, y:b-h, w, h};
  },
  buddyIsChar(){ const id=this.chosen.buddy; return !!(id && typeof STUDIO_CHARS==='object' && STUDIO_CHARS[id]); },
  drawBuddy(ctx){
    const r=this.buddyRect(); if(!r) return; const d=this.dpr();
    if(this.buddyIsChar()){   // bạn nhảy vẽ bằng code: tự chớp mắt, vẫy tay, nhún theo nhịp (máy bật giảm chuyển động thì chậm lại)
      const calm=window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, t=this.time()*(calm ? 0.35 : 1);
      ctx.save(); ctx.translate((r.x+r.w/2)*d, (r.y+r.h)*d); STUDIO_CHARS[this.chosen.buddy].draw(ctx, r.h*d*0.97, t, this.beat*(calm ? 2 : 1)); ctx.restore(); return;
    }
    const p=this.buddyPose(this.time()), im=this.img(this.chosen.buddy);
    ctx.save(); ctx.translate((r.x+r.w/2)*d, (r.y+r.h)*d + p.dy*r.h*d); ctx.rotate(p.rot); ctx.scale(p.sx, p.sy);
    ctx.drawImage(im, -r.w/2*d, -r.h*d, r.w*d, r.h*d); ctx.restore();
  },
  drawFrame(ctx, W, H){ const id=this.chosen.frame; if(id) ctx.drawImage(this.img(id), 0, 0, W, H); },
  draw(){ const st=this.state, c=st.canvas; if(!c) return; this.facePump(); this.drawBase(st.ctx, c.width, c.height); this.drawFrame(st.ctx, c.width, c.height); this.drawBuddy(st.ctx); this.drawItems(st.ctx, c.width, c.height); },
  loop(){ if(!this.live) return; if(!document.hidden) this.draw(); this.raf=requestAnimationFrame(()=>this.loop()); }
};

function startStudio(stage){
  stage.innerHTML='';
  const st=Studio.state;
  const root=el('div','sd'), canvas=el('canvas','sd-canvas'), video=el('video','sd-video'), note=el('div','sd-note');
  video.muted=true; video.playsInline=true; video.setAttribute('playsinline',''); video.autoplay=true; note.hidden=true;
  const pal=el('div','sd-pal','<span class="sd-buddy">🦊</span>'), bubble=el('div','sd-bubble'); pal.appendChild(bubble);
  root.append(canvas, video, pal, note); stage.appendChild(root);
  Object.assign(st, {canvas, ctx:canvas.getContext('2d'), video, mode:'camera', stream:null});
  Studio.root=root; Studio.live=true; Studio.rec=null; Studio.loadPick(); Studio.buildTray(root);
  const buddy=(vi,en)=>{ bubble.textContent=tr(vi,en); animateOnce(bubble,'mg-pop'); if(!Grown.on()) say(tr(vi,en)); };
  if(!store.get('studioIntro', false)){ store.set('studioIntro', true); buddy('Mình cùng quay clip nhé! Chọn đồ đội lên đầu rồi bấm nút quay.','Let\'s make a clip! Pick something to wear, then press record.'); }
  else pal.hidden=true;
  Studio.size();
  const onResize=()=>Studio.size(), onVis=()=>{ if(document.hidden) Studio.camOff(); else if(Studio.live) Studio.camOn(); };
  window.addEventListener('resize', onResize); document.addEventListener('visibilitychange', onVis);
  canvas.addEventListener('pointerdown', e=>Studio.onDown(e));
  root.addEventListener('pointerdown', ()=>{ const A=Studio.audio; if(A && A.ctx.state==='suspended') A.ctx.resume().catch(()=>{}); }, true);
  Studio.buddySide='left'; Studio.tune(Studio._tune);
  Studio.dragPos={}; Studio.camOn(); Studio.faceStart(); Studio.loop();
  return ()=>{ Studio.live=false; cancelAnimationFrame(Studio.raf); Studio.camOff(); Studio.faceStop(); Studio.audioOff();
    window.removeEventListener('resize', onResize); document.removeEventListener('visibilitychange', onVis); Studio.root=null; Studio._tray=null; };
}
GAMES.studio = {ic:'🎬', vi:'Studio của bé', en:'Kid studio', bg:'#c79bd8', start:startStudio, mascot:false, bgm:false};
