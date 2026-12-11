'use strict';
/* =========================================================
   BỘ SƯU TẬP TRANH CỦA BÉ: tự lưu tranh đang tô vào máy (IndexedDB),
   mở lại tô tiếp, xem lại các tranh đã vẽ. Không gửi đi đâu cả.
   Mỗi bản ghi: {id, pic (tên tranh gốc hoặc '' nếu trang trắng), img: PNG lớp màu, thumb: PNG nhỏ, ts}
   ========================================================= */
const Art = {
  db:null, ready:null,
  init(){
    return this.ready || (this.ready = new Promise(res=>{
      if(!window.indexedDB) return res();
      const rq=indexedDB.open('behocvui-art', 1);
      rq.onupgradeneeded=()=>rq.result.createObjectStore('art', {keyPath:'id'});
      rq.onerror=()=>res(); rq.onsuccess=()=>{ this.db=rq.result; res(); };
    }));
  },
  key(id){ return (KID==='p0' || /^p\d+:/.test(id)) ? id : KID+':'+id; },
  mine(id){ return KID==='p0' ? !/^p\d+:/.test(id) : id.startsWith(KID+':'); },
  _tx(mode){ return this.db.transaction('art', mode).objectStore('art'); },
  async get(id){ await this.init(); if(!this.db) return null;
    return new Promise(res=>{ const q=this._tx('readonly').get(this.key(id)); q.onsuccess=()=>res(q.result||null); q.onerror=()=>res(null); }); },
  async list(){ await this.init(); if(!this.db) return [];
    return new Promise(res=>{ const q=this._tx('readonly').getAll(); q.onsuccess=()=>res((q.result||[]).filter(r=>this.mine(r.id)).sort((a,b)=>b.ts-a.ts)); q.onerror=()=>res([]); }); },
  async put(rec){ await this.init(); if(!this.db) return;
    return new Promise(res=>{ const t=this.db.transaction('art','readwrite'); t.objectStore('art').put(rec); t.oncomplete=res; t.onerror=res; }); },
  async del(id){ await this.init(); if(!this.db) return;
    return new Promise(res=>{ const t=this.db.transaction('art','readwrite'); t.objectStore('art').delete(this.key(id)); t.oncomplete=res; t.onerror=res; }); },
  toBlob(cv){ return new Promise(res=>cv.toBlob(b=>res(b),'image/png')); },
  /* lưu lớp màu + ảnh nhỏ (màu + nét) */
  busy:null,   // lần lưu đang chạy (Góc của bé chờ nó xong rồi mới đọc danh sách tranh)
  save(id, pic, colorCanvas, lineCanvas){ const p=this._save(id, pic, colorCanvas, lineCanvas).catch(()=>{}); this.busy=p; return p; },
  async _save(id, pic, colorCanvas, lineCanvas){
    const ctx=colorCanvas.getContext('2d'), d=ctx.getImageData(0,0,colorCanvas.width,colorCanvas.height).data;
    let painted=false; for(let i=0;i<d.length;i+=64){ if(d[i]<250||d[i+1]<250||d[i+2]<250){ painted=true; break; } }
    if(!painted){ await this.del(id); return; }   // trang trắng tinh thì khỏi lưu
    const th=document.createElement('canvas'); th.width=th.height=240; const t=th.getContext('2d');
    t.fillStyle='#fff'; t.fillRect(0,0,240,240); t.drawImage(colorCanvas,0,0,240,240); t.drawImage(lineCanvas,0,0,240,240);
    const [img, thumb]=await Promise.all([this.toBlob(colorCanvas), this.toBlob(th)]);
    await this.put({id:this.key(id), pic, img, thumb, ts:Date.now()});
  },
  /* vẽ lớp màu đã lưu lên canvas */
  async restore(rec, ctx){
    if(!rec || !rec.img) return false;
    const url=URL.createObjectURL(rec.img);
    try{ await new Promise((res,rej)=>{ const im=new Image(); im.onload=()=>{ ctx.drawImage(im,0,0); res(); }; im.onerror=rej; im.src=url; }); return true; }
    catch(e){ return false; } finally{ URL.revokeObjectURL(url); }
  }
};
Art.init();
