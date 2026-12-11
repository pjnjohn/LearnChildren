'use strict';
/* =========================================================
   GIỌNG AI (thử nghiệm): đọc MỌI câu tiếng Việt bằng một giọng AI (Piper vais1000) chạy ngay trong máy, offline.
   - Bố mẹ chọn "Giọng AI" ở trang bố mẹ. Chỉ khi đó app mới tải (~80 MB, một lần) – tải NGẦM, chỉ lúc đang ở màn hình chính.
   - Mọi việc nặng chạy trong js/aivoice-worker.js (Web Worker) → màn hình không đứng.
   - MỘT TRÒ MỘT GIỌNG: lúc mở trò mà giọng AI đã sẵn sàng thì cả trò đọc giọng AI; chưa sẵn sàng thì cả trò đọc như cũ.
   - Câu nhiều đoạn: đang đọc đoạn này thì tạo trước đoạn sau. Câu đã tạo giữ lại tối đa 40 câu (khoảng 7 MB), cũ nhất bỏ trước.
   - Lỗi bất kỳ → đọc như cũ (giọng máy), ghi vào nhật ký lỗi.
   ========================================================= */
const AIVoice = {
  ID:'vi_VN-vais1000-medium', w:null, rid:0, pend:{}, ready:false, loading:false, prog:null, err:'', cache:new Map(), MAXC:40,
  lockGame:undefined, locked:false, turn:0, onchange:null,
  wanted(){ return settings.voicePack==='ai' && LANG==='vi' && typeof Worker!=='undefined' && 'caches' in window; },
  emit(){ try{ this.onchange && this.onchange(this.status()); }catch(e){} },
  status(){ return {ready:this.ready, loading:this.loading, pct:this.prog&&this.prog.total ? Math.min(100, Math.round(this.prog.loaded*100/this.prog.total)) : 0, err:this.err}; },
  worker(){
    if(this.w) return this.w;
    this.w=new Worker('js/aivoice-worker.js', {type:'module'});
    this.w.onmessage=e=>{ const d=e.data, p=this.pend[d.id]; if(!p) return; if(d.prog){ p.prog&&p.prog(d.prog); return; }
      delete this.pend[d.id]; d.err ? p.no(new Error(d.err)) : p.ok(d.ok); };
    this.w.onerror=e=>{ this.fail(new Error('luồng giọng AI bị tắt: '+(e.message||'thiếu bộ nhớ?'))); };
    return this.w;
  },
  call(op, args, prog){ return new Promise((ok,no)=>{ const id=++this.rid; this.pend[id]={ok,no,prog}; this.worker().postMessage({id, op, args}); }); },
  fail(e){
    this.err=String(e&&e.message||e); this.ready=false; this.locked=false;
    for(const k in this.pend){ this.pend[k].no(new Error(this.err)); delete this.pend[k]; }
    if(this.w){ try{ this.w.terminate(); }catch(x){} this.w=null; }
    try{ Tele.error('aivoice '+this.err, 'giọng AI'); }catch(x){}
    this.emit();
  },
  /* tải + nạp ngầm: chỉ khi đang ở màn hình chính (bé chưa vào trò) → không tranh máy với lúc bé chơi */
  idle(){ const h=document.getElementById('home'); return !!h && !h.hidden && document.visibilityState==='visible'; },
  async prepare(){
    if(!this.wanted() || this.ready || this.loading) return;
    if(!this.idle()){ clearTimeout(this.t); this.t=setTimeout(()=>this.prepare(), 15000); return; }
    this.loading=true; this.err=''; this.emit();
    try{
      await this.call('download', {v:this.ID}, p=>{ this.prog=p; this.emit(); });
      await this.call('warm', {v:this.ID});   // nạp sẵn mô hình: câu đầu trong trò không phải chờ
      this.ready=true; if(!this.inGame()) this.turn++;   // đang ở màn hình chính: câu sau dùng luôn giọng AI
    }catch(e){ this.fail(e); }
    finally{ this.loading=false; this.emit(); }
  },
  inGame(){ return typeof currentGame!=='undefined' && !!currentGame; },
  /* chốt giọng theo lượt: mỗi lần mở trò / về màn hình chính (turn++) mới quyết định lại, kể cả mở lại đúng trò vừa chơi */
  active(){
    if(!this.wanted()) return false;
    if(this.turn!==this.lockGame){ this.lockGame=this.turn; this.locked=this.ready; }
    return this.locked && this.ready;
  },
  synth(text){
    const k=text; if(this.cache.has(k)){ const v=this.cache.get(k); this.cache.delete(k); this.cache.set(k, v); return v; }
    const p=this.call('predict', {text, v:this.ID}).catch(e=>{ this.cache.delete(k); throw e; });
    this.cache.set(k, p); while(this.cache.size>this.MAXC) this.cache.delete(this.cache.keys().next().value);
    return p;
  },
  play({pcm, rate}, g){
    unlockAudio(false); if(!actx) return Promise.reject(new Error('no audio'));
    return new Promise(res=>{
      if(g!==speakGen){ res(); return; }
      const b=actx.createBuffer(1, pcm.length, rate); b.copyToChannel(pcm, 0);
      const src=actx.createBufferSource(); src.buffer=b; src.connect(actx.destination);
      let done=false; const fin=()=>{ if(!done){ done=true; if(curClip===src) curClip=null; res(); } };
      src.onended=fin; curClip=src; src.start(); setTimeout(fin, b.duration*1000+400);   // stopSpeech() dừng curClip
    });
  },
  async speak(t, g){
    const ss=splitSent(callBe(t)); if(!ss.length) return;
    let next=this.synth(ss[0]);
    for(let i=0;i<ss.length;i++){
      const cur=await next; if(g!==speakGen) return;
      next = i+1<ss.length ? this.synth(ss[i+1]) : null;   // đọc đoạn này, tạo trước đoạn sau
      if(next) next.catch(()=>{});   // bị huỷ (dừng đọc / lỗi) thì thôi, không thành lỗi ngầm
      await this.play(cur, g); if(g!==speakGen) return;
    }
  },
  /* tạo trước một câu sắp đọc (vd câu hỏi tiếp theo) – không chặn gì, lỗi thì bỏ qua */
  prefetch(t){ if(this.active()) for(const s of splitSent(callBe(t))) this.synth(s).catch(()=>{}); },
  async remove(){ this.ready=false; this.cache.clear(); try{ await this.call('remove', {}); }catch(e){} this.emit(); }
};
/* bọc speakText (core.js): tiếng Việt + giọng AI đang chốt cho trò này → đọc giọng AI; lỗi → đọc như cũ */
{
  const base=speakText;
  speakText=async function(t, lang, g){
    if(lang==='vi' && AIVoice.active()){
      try{ return await AIVoice.speak(t, g); }catch(e){ AIVoice.fail(e); if(g!==speakGen) return; }
    }
    return base(t, lang, g);
  };
}
// mỗi lần mở trò / về màn hình chính là một lượt mới (main.js nạp sau file này nên bọc lúc trang đã nạp xong)
window.addEventListener('DOMContentLoaded', ()=>{
  for(const n of ['openGame','goHome']){ const f=window[n]; if(typeof f==='function') window[n]=function(...a){ AIVoice.turn++; return f.apply(this, a); }; }
});
// mở app: đã chọn giọng AI thì chuẩn bị ngầm sau khi màn hình chính hiện xong
window.addEventListener('load', ()=>setTimeout(()=>AIVoice.prepare(), 4000));
