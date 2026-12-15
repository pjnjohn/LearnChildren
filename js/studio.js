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
  draw(){ const st=this.state, c=st.canvas; if(!c) return; this.drawBase(st.ctx, c.width, c.height); },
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
  Studio.root=root; Studio.live=true;
  const buddy=(vi,en)=>{ bubble.textContent=tr(vi,en); animateOnce(bubble,'mg-pop'); if(!Grown.on()) say(tr(vi,en)); };
  if(!store.get('studioIntro', false)){ store.set('studioIntro', true); buddy('Mình cùng quay clip nhé! Chọn đồ đội lên đầu rồi bấm nút quay.','Let\'s make a clip! Pick something to wear, then press record.'); }
  else pal.hidden=true;
  Studio.size();
  const onResize=()=>Studio.size(), onVis=()=>{ if(document.hidden) Studio.camOff(); else if(Studio.live) Studio.camOn(); };
  window.addEventListener('resize', onResize); document.addEventListener('visibilitychange', onVis);
  Studio.camOn(); Studio.loop();
  return ()=>{ Studio.live=false; cancelAnimationFrame(Studio.raf); Studio.camOff();
    window.removeEventListener('resize', onResize); document.removeEventListener('visibilitychange', onVis); Studio.root=null; };
}
GAMES.studio = {ic:'🎬', vi:'Studio của bé', en:'Kid studio', bg:'#c79bd8', start:startStudio, mascot:false, bgm:false};
