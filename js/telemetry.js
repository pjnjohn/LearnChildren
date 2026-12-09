'use strict';
/* =========================================================
   THỐNG KÊ ẨN DANH + GÓP Ý + TỰ BÁO LỖI
   ---------------------------------------------------------
   ĐIỀN 2 DÒNG DƯỚI ĐÂY (để trống = tắt):
   • goat: tên trang GoatCounter, ví dụ 'behocvui' (từ behocvui.goatcounter.com)
   • form: link Google Form. Muốn app tự điền thông tin máy vào form:
           trong Google Form chọn ⋮ → "Lấy đường liên kết điền sẵn",
           gõ chữ INFO vào ô "Thông tin máy", bấm "Lấy đường liên kết" rồi dán vào đây.
           App sẽ thay chữ INFO bằng phiên bản app + loại máy.
   ---------------------------------------------------------
   Chỉ gửi: trang/trò được mở, phiên bản app, cỡ màn hình, lỗi kỹ thuật.
   KHÔNG gửi tên bé, ảnh, giọng thu, sao, hay bất kỳ nội dung nào bé làm.
   GoatCounter không dùng cookie. Bố mẹ tắt được trong ⚙️ Cài đặt chung.
   ========================================================= */
const TELEMETRY = {
  goat: 'trungnguyen',
  form: 'https://docs.google.com/forms/d/e/1FAIpQLSeNVo7Op7Cbr2XXsBhbIxWpKdqiGBDleqiAJscwkWk0jnIR6w/viewform?usp=pp_url&entry.613193589=INFO',
  issues: 'https://github.com/pjnjohn/LearnChildren/issues/new'
};

const Tele = {
  QKEY: 'teleQueue',
  // không đếm khi chạy thử trên máy tính (localhost, mạng nội bộ) để số liệu chỉ là người dùng thật
  local: /^(localhost|127\.|10\.|192\.168\.|\[::1\])/.test(location.hostname) || location.protocol==='file:',
  on(){ return !!TELEMETRY.goat && settings.telemetry !== false && (!this.local || TELEMETRY.test===true); },
  /* gửi 1 lượt: path = '/' (mở app) hoặc 'game/math', 'error/…' (sự kiện) */
  hit(p, title='', event=true){
    if(!this.on()) return;
    const q=this.queue(); q.push({p:String(p).slice(0,180), t:String(title).slice(0,300), e:event, at:Date.now()+Math.random()});
    try{ localStorage.setItem(this.QKEY, JSON.stringify(q.slice(-40))); }catch(e){}   // giữ tối đa 40 lượt khi mất mạng
    this.flush();
  },
  queue(){ try{ return JSON.parse(localStorage.getItem(this.QKEY))||[]; }catch(e){ return []; } },
  url(h){
    const s=`${screen.width}x${screen.height},${devicePixelRatio||1}`;
    return `https://${TELEMETRY.goat}.goatcounter.com/count?p=${encodeURIComponent(h.p)}&t=${encodeURIComponent(h.t)}`
         + `&e=${h.e?'true':'false'}&s=${encodeURIComponent(s)}&r=&q=&rnd=${Math.random().toString(36).slice(2)}`;
  },
  send(u){ return fetch(u, {mode:'no-cors', keepalive:true, cache:'no-store', credentials:'omit'}); },
  busy:false,
  async flush(){
    if(this.busy || !this.on() || (navigator.onLine===false)) return;
    this.busy=true;
    const drop=h=>{ const q=this.queue(), i=q.findIndex(x=>x.at===h.at && x.p===h.p); if(i>=0){ q.splice(i,1); try{ localStorage.setItem(this.QKEY, JSON.stringify(q)); }catch(e){} } };
    try{
      for(let h; (h=this.queue()[0]); ){          // đọc lại hàng đợi mỗi vòng: lượt mới thêm vào trong lúc gửi không bị mất
        if(Date.now()-h.at > 14*86400e3){ drop(h); continue; }   // quá 2 tuần thì bỏ
        try{ await this.send(this.url(h)); }catch(e){ break; }   // vẫn mất mạng → để lần sau
        drop(h);
      }
    } finally { this.busy=false; }
  },
  /* mở app: mỗi ngày 1 lượt "/" + 1 sự kiện phiên bản & loại máy */
  start(){
    const day=new Date().toISOString().slice(0,10);
    if(localStorage.getItem('teleDay')!==day){
      try{ localStorage.setItem('teleDay', day); }catch(e){}
      this.hit('/', 'Mở app', false);
      this.hit('version/'+APP_VERSION, 'Phiên bản');
      this.hit('device/'+this.device().kind, this.device().text);
      if(window.matchMedia && matchMedia('(display-mode: standalone)').matches || navigator.standalone) this.hit('installed', 'Đã thêm vào màn hình chính');
    } else this.flush();
    window.addEventListener('online', ()=>this.flush());
  },
  device(){
    const ua=navigator.userAgent;
    const ipad=/iPad/.test(ua) || (/Macintosh/.test(ua) && 'ontouchend' in document);
    const kind = ipad ? 'ipad' : /iPhone/.test(ua) ? 'iphone' : /Android/.test(ua) ? (/Mobile/.test(ua)?'android-phone':'android-tablet') : 'desktop';
    const ios=(ua.match(/OS (\d+)[_.](\d+)/)||[]).slice(1).join('.');
    const ver=(ua.match(/Version\/([\d.]+)/)||ua.match(/Chrome\/([\d]+)/)||[])[1]||'';
    return {kind, text:`${kind}${ios?' iOS '+ios:''} ${ver?'browser '+ver:''} ${screen.width}x${screen.height}`.trim()};
  },
  game(id){ this.hit('game/'+id, (typeof GAMES==='object' && GAMES[id]) ? GAMES[id].vi : id); },
  /* lỗi: chỉ báo mỗi loại 1 lần / phiên, tối đa 8 lỗi */
  seen:new Set(),
  error(msg, where=''){
    msg=String(msg||'?').replace(/^Uncaught (Error: )?/,'').replace(/https?:\/\/[^\s)]+\//g,'').slice(0,140);
    if(/ResizeObserver loop|Script error\.?$|extension:\/\//i.test(msg)) return;
    const key=msg+'|'+where; if(this.seen.has(key) || this.seen.size>=8) return; this.seen.add(key);
    const g=(typeof currentGame!=='undefined' && currentGame) || 'home';
    this.hit('error/'+msg, `${APP_VERSION} · ${g} · ${where} · ${this.device().text}`);
  },
  /* thông tin máy để dán vào góp ý */
  info(){ return `Phiên bản ${APP_VERSION} · ${this.device().text} · ${LANG} · ${(typeof Pack==='object'&&Pack.name)||'giọng máy'}`; },
  formUrl(){
    if(!TELEMETRY.form) return '';
    return TELEMETRY.form.includes('INFO') ? TELEMETRY.form.replace('INFO', encodeURIComponent(this.info())) : TELEMETRY.form;
  },
  issueUrl(){
    return `${TELEMETRY.issues}?title=${encodeURIComponent('[Góp ý] ')}&body=${encodeURIComponent('Mô tả:\n\n\n---\n'+this.info())}`;
  }
};

/* bắt lỗi toàn app (kể cả lỗi khi tải các file sau) */
window.addEventListener('error', e=>{
  if(e.target && e.target!==window && (e.target.src||e.target.href)){   // file không tải được
    const u=String(e.target.src||e.target.href); if(/\.(js|css)(\?|$)/.test(u)) Tele.error('load '+u.split('/').pop(), 'tải file'); return; }
  Tele.error(e.message || (e.error && e.error.message), (e.filename||'').split('/').pop()+':'+(e.lineno||0));
}, true);
window.addEventListener('unhandledrejection', e=>{
  const r=e.reason; Tele.error((r && (r.message||r.name)) || r, 'promise');
});

/* nút góp ý cho trang bố mẹ */
function feedbackSection(box){
  box.appendChild(el('p',null,tr('Gặp lỗi, muốn thêm trò hay truyện, hoặc có ý tưởng? Gửi cho người làm app nhé. Thông tin máy (phiên bản, loại máy) được gửi kèm để dễ sửa lỗi; không gửi tên hay dữ liệu của bé.',
    'Found a bug or have an idea? Send it to us. Device info (app version, device type) is attached; no child data is sent.')));
  const w=el('div','fbrow');
  const f=Tele.formUrl();
  if(f){ const b=el('button','pbtn','💬 '+tr('Góp ý / Báo lỗi','Send feedback')); b.onclick=()=>{ Tele.hit('feedback/form','Mở form góp ý'); window.open(f,'_blank'); }; w.appendChild(b); }
  const gi=el('button','pbtn','🐞 '+tr('Báo lỗi trên GitHub','Report on GitHub')); gi.onclick=()=>window.open(Tele.issueUrl(),'_blank'); w.appendChild(gi);
  const cp=el('button','pbtn','📋 '+tr('Chép thông tin máy','Copy device info'));
  cp.onclick=async()=>{ try{ await navigator.clipboard.writeText(Tele.info()); cp.textContent='✅ '+tr('Đã chép','Copied'); }catch(e){ prompt(tr('Chép dòng này:','Copy this:'), Tele.info()); } };
  w.appendChild(cp); box.appendChild(w);
  box.appendChild(el('p','phint',Tele.info()));
  box.appendChild(row(tr('Gửi thống kê & lỗi ẩn danh <small>(giúp biết trò nào bé thích, lỗi nào cần sửa)</small>','Send anonymous usage & error reports'),
    switchEl(settings.telemetry!==false, on=>{ settings.telemetry=on; saveSettings(); if(on) Tele.start(); })));
  if(!TELEMETRY.goat) box.appendChild(el('p','phint',tr('ℹ️ Chưa cài đặt trang thống kê, hiện không gửi gì.','ℹ️ Analytics not configured; nothing is sent.')));
}
