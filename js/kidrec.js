'use strict';
/* =========================================================
   🎤 BÉ THU GIỌNG ĐỌC THEO (bản 84) – trong Truyện cười và Đồng dao
   Bé chạm 🎤 rồi đọc trang đang mở (tối đa 30 giây), chạm ⏹ để dừng; chạm 🎧 nghe lại giọng mình.
   Lưu trên máy trong IndexedDB 'behocvui-media' (cùng chỗ giọng bố mẹ thu, nên có trong file sao lưu),
   khoá 'kid|<bé>|<truyện>|<trang>'. Mỗi bé giữ 12 bản mới nhất, bản cũ hơn tự xoá (danh sách ở store 'kidRec').
   ========================================================= */
const KidRec = {
  MAX:12, SECS:30, rec:null,
  key(story, pg){ return 'kid|'+KID+'|'+story+'|'+pg; },
  can(){ return !!(Media.db && window.isSecureContext && navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder); },
  url(story, pg){ return Media.voice(this.key(story, pg)) || null; },
  list(){ const a=store.get('kidRec', []); return Array.isArray(a) ? a.filter(k=>typeof k==='string' && k.startsWith('kid|')) : []; },
  async save(story, pg, blob){
    if(!Media.db || !blob) return false;
    const k=this.key(story, pg); await Media.set(k, 'voice', blob);
    let a=this.list().filter(x=>x!==k); a.unshift(k);
    const old=a.slice(this.MAX); a=a.slice(0, this.MAX); store.set('kidRec', a);
    for(const o of old){ try{ await Media.set(o, 'voice', null); }catch(e){} }
    return true;
  },
  /* bắt đầu thu; onDone(ok) khi dừng. Trả về false nếu máy không cho thu */
  async start(story, pg, onDone){
    if(this.rec){ this.stop(); return true; }
    if(!this.can()) return false;
    try{
      const stream=await navigator.mediaDevices.getUserMedia({audio:true});
      const mime=['audio/mp4','audio/webm','audio/ogg'].find(m=>MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(m))||'';
      const r=new MediaRecorder(stream, mime?{mimeType:mime}:undefined), chunks=[];
      this.rec=r;
      r.ondataavailable=e=>{ if(e.data && e.data.size) chunks.push(e.data); };
      r.onstop=async()=>{ stream.getTracks().forEach(t=>t.stop()); this.rec=null; let ok=false;
        if(chunks.length){ try{ ok=await this.save(story, pg, new Blob(chunks,{type:r.mimeType||mime||'audio/mp4'})); }catch(e){} }
        onDone && onDone(ok); };
      r.start(); setTimeout(()=>{ if(this.rec===r) r.stop(); }, this.SECS*1000);
      return true;
    }catch(e){ this.rec=null; return false; }
  },
  stop(){ if(this.rec) try{ this.rec.stop(); }catch(e){ this.rec=null; } },
  play(story, pg){ const u=this.url(story, pg); if(!u) return null; stopSpeech(); try{ const a=new Audio(u); a.play().catch(()=>{}); return a; }catch(e){ return null; } }
};
