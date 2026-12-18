'use strict';
/* =========================================================
   🐢 NHẬT KÝ ĐƠ (bản 208) – ghi lại lúc app đứng hình để bố mẹ chép gửi, khỏi phải đoán.
   - Đồng hồ nhẹ 0,5 giây một lần: hai lần cách nhau quá 2 giây trong lúc trang đang hiện → màn hình đã đứng ≥ 1,5 giây.
   - Luồng giọng AI quá giờ cũng ghi một dòng (aivoice.js gọi FreezeLog.add).
   - Mỗi dòng: giờ, bản, màn đang mở, số giây, giọng AI Việt/Anh (sẵn sàng / đang nạp / tắt), số luồng giọng đang chạy, máy.
   - Giữ 30 dòng gần nhất trong localStorage. Không gửi đi đâu; trang bố mẹ có nút 📋 Chép.
   ========================================================= */
const FreezeLog = {
  KEY:'freezeLog', MAX:30, GAP:2000,
  list(){ try{ const L=JSON.parse(localStorage.getItem(this.KEY)); return Array.isArray(L) ? L : []; }catch(e){ return []; } },
  clear(){ try{ localStorage.removeItem(this.KEY); }catch(e){} },
  vs(v){ return !v ? '-' : v.ready ? 'sẵn' : v.loading ? 'nạp' : v.err ? 'lỗi' : 'tắt'; },
  where(){ let s=typeof currentGame!=='undefined' && currentGame ? currentGame : 'home';
    const t=document.querySelector('#stage .ewtitle'); if(s==='enworld' && t) s+=' · '+t.textContent.trim().slice(0, 30);
    return s; },
  add(o){ try{
    const V=typeof AIVoice==='object' ? AIVoice : null, E=typeof AIVoiceEn==='object' ? AIVoiceEn : null;
    const row=Object.assign({t:Date.now(), v:String(typeof APP_VERSION!=='undefined' ? APP_VERSION : '').split('·').pop().trim(), at:this.where(),
      vi:this.vs(V), en:this.vs(E), w:(V && V.w ? 1 : 0)+(E && E.w ? 1 : 0)}, o);
    const L=this.list(); L.push(row); localStorage.setItem(this.KEY, JSON.stringify(L.slice(-this.MAX))); }catch(e){} },
  line(x){ const d=new Date(x.t), p=n=>String(n).padStart(2, '0');
    return `${p(d.getDate())}/${p(d.getMonth()+1)} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())} · bản ${x.v} · ${x.at} · `
      +(x.kind==='stall' ? `đứng ${x.sec} giây` : x.kind==='voice' ? `giọng AI quá giờ (${x.op}, ${x.lang})` : x.kind)+` · giọng Việt ${x.vi}, Anh ${x.en}, ${x.w} luồng`; },
  text(){ const dev=typeof Tele==='object' && Tele.device ? Tele.device().text : navigator.userAgent;
    return ['🐢 Nhật ký đơ – '+dev].concat(this.list().map(x=>this.line(x))).join('\n'); },
  start(){ let last=performance.now();
    document.addEventListener('visibilitychange', ()=>{ last=performance.now(); });   // ẩn rồi hiện lại không tính là đơ
    window.addEventListener('pageshow', ()=>{ last=performance.now(); });
    setInterval(()=>{ const n=performance.now(), gap=n-last; last=n;
      if(document.visibilityState==='visible' && gap>this.GAP) this.add({kind:'stall', sec:+((gap-500)/1000).toFixed(1)}); }, 500); }
};
FreezeLog.start();
