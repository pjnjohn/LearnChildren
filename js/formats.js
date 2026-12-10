'use strict';
/* =========================================================
   CÁC KIỂU CÂU MỚI (dùng trong lượt chơi của quiz())
   Một "bài" là dữ liệu thuần: {fmt, key, ask, topic?, ...dữ liệu riêng}
   FORMATS[fmt](box, task, api) vẽ bài vào box, báo kết quả bằng api.solve() / api.miss().
   Mỗi bộ vẽ gán box.__auto = async()=>{...}: tự làm đúng bài (chỉ dùng cho test).
   ========================================================= */
const FORMATS = {};
const isTask = t => !!(t && typeof t === 'object' && typeof t.fmt === 'string' && FORMATS[t.fmt]);
/* kiểm bài: null nếu hợp lệ, ngược lại là lỗi */
function validTask(t){
  if(!t || typeof t !== 'object') return 'không phải bài';
  if(!FORMATS[t.fmt]) return 'kiểu lạ: ' + t.fmt;
  if(t.key == null || t.key === '') return 'thiếu key';
  if(!t.ask || (Array.isArray(t.ask) && !t.ask.length)) return 'thiếu lời đọc';
  return FORMATS[t.fmt].valid ? FORMATS[t.fmt].valid(t) : null;
}
const fwait = ms => new Promise(r => setTimeout(r, ms));
const fplain = h => String(h).replace(/<[^>]+>/g,' ').replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}\u{1F3FB}-\u{1F3FF}]/gu,'').replace(/\s+/g,' ').trim();
const fsay = (api, x) => { if(x && (typeof x!=='string' || fplain(x))) api.say(typeof x==='string' ? fplain(x) : x); };
function ftile(v, html, cls='ftile'){ const b=el('button', cls, html==null ? String(v) : html); b.__v=v; return b; }
const frect = (n, x, y) => { const r=n.getBoundingClientRect(); return x>=r.left && x<=r.right && y>=r.top && y<=r.bottom; };
const fshake = n => { n.classList.remove('fbad'); void n.offsetWidth; n.classList.add('fbad'); setTimeout(()=>n.classList.remove('fbad'), 500); };
/* kéo một thẻ; thả lên đích nào thì gọi drop(đích), thả ra ngoài thì thẻ bay về */
function fdraggable(node, targets, drop){
  draggable(node, {
    onStart(){ node.style.animation='none'; node.classList.add('drag'); sfx.tap(); },   // bỏ hiệu ứng hiện ra để thẻ đi theo ngón tay ngay
    onMove(dx, dy){ node.style.transform=`translate(${dx}px,${dy}px) scale(1.08)`; },
    onDrop(x, y){
      node.classList.remove('drag');
      const t=targets().find(t=>frect(t, x, y));
      node.style.transform='';
      if(t) drop(t);
    }
  });
}
/* ---------- KÉO VÀO: ô trống (q có ☐) hoặc giỏ đếm đồ vật ---------- */
FORMATS.drag = function(box, t, api){
  const tray=el('div','ftray');
  if(t.basket){
    const bk=el('div','fbasket','<div class="fbk-ic">🧺</div><div class="fbk-got"></div><div class="fbk-n">0</div>');
    const got=bk.querySelector('.fbk-got'), nEl=bk.querySelector('.fbk-n'), ok=el('button','fok','✅');
    let n=0;
    const add=it=>{ n++; it.locked=true; got.appendChild(it); it.classList.add('in'); nEl.textContent=n; sfx.drop && sfx.drop(); api.say(num(n)); };
    const mk=()=>{ const it=ftile(t.item, t.item, 'ftile emo'); fdraggable(it, ()=>[bk], ()=>add(it)); return it; };
    for(let i=0;i<t.count+t.extra;i++) tray.appendChild(mk());
    ok.onclick=()=>{
      if(n===t.count){ api.solve(); return; }
      fshake(bk); [...got.children].forEach(c=>{ c.remove(); }); for(let i=0;i<n;i++) tray.appendChild(mk()); n=0; nEl.textContent=0; api.miss();
    };
    box.append(bk, tray, ok);
    box.__auto=async()=>{ for(let i=0;i<t.count;i++){ await fwait(420); const it=tray.querySelector('.ftile'); const [ax,ay]=__fc(it), [bx,by]=__fc(bk); __fpd(it, bx-ax, by-ay, bx, by); } await fwait(420); ok.click(); };
    return;
  }
  const q=el('div','fq'); let i=0;
  q.innerHTML=String(t.q).replace(/☐/g, ()=>`<span class="fslot" data-i="${i++}"></span>`);
  const slots=[...q.querySelectorAll('.fslot')];
  slots.forEach(s=>s.__i=+s.dataset.i);
  shuffle(t.tiles.slice()).forEach(v=>{
    const b=ftile(v);
    b.onclick=()=>fsay(api, v);
    fdraggable(b, ()=>slots.filter(s=>!s.classList.contains('on')), s=>{
      if(String(t.answer[s.__i])===String(v)){
        s.textContent=v; s.classList.add('on'); b.remove(); sfx.pop();
        if(slots.every(x=>x.classList.contains('on'))) api.solve();
      } else { fshake(s); api.miss(); }
    });
    tray.appendChild(b);
  });
  box.append(q, tray);
  box.__auto=async()=>{ for(const s of slots){ await fwait(420); const b=[...tray.querySelectorAll('.ftile')].find(x=>String(x.__v)===String(t.answer[s.__i])); const [ax,ay]=__fc(b), [bx,by]=__fc(s); __fpd(b, bx-ax, by-ay, bx, by); } };
};
FORMATS.drag.valid = t => {
  if(t.basket) return (t.count>=1 && t.count<=10 && t.extra>=1) ? null : 'giỏ: count 1–10, extra ≥ 1';
  const n=(String(t.q).match(/☐/g)||[]).length;
  if(!Array.isArray(t.answer) || n!==t.answer.length) return 'số ô ☐ khác số đáp án';
  if(new Set(t.tiles.map(String)).size!==t.tiles.length) return 'thẻ trùng';
  if(t.answer.some(a=>!t.tiles.map(String).includes(String(a)))) return 'đáp án không có trong thẻ';
  return null;
};
/* móc test: tâm phần tử và kéo bằng sự kiện con trỏ */
function __fc(n){ const r=n.getBoundingClientRect(); return [r.left+r.width/2, r.top+r.height/2]; }
function __fpd(n, dx, dy, ux, uy){ const [cx,cy]=__fc(n), o={bubbles:true,pointerId:1,isPrimary:true};
  n.dispatchEvent(new PointerEvent('pointerdown',{...o,clientX:cx,clientY:cy}));
  n.dispatchEvent(new PointerEvent('pointermove',{...o,clientX:cx+dx,clientY:cy+dy}));
  n.dispatchEvent(new PointerEvent('pointerup',{...o,clientX:ux,clientY:uy})); }

/* ---------- GHÉP CẶP: chạm 1 thẻ bên này rồi 1 thẻ bên kia ---------- */
FORMATS.match = function(box, t, api){
  const wrap=el('div','fmatch'), L=el('div','fcol l'), R=el('div','fcol r');
  const pairOf=new Map(t.pairs.map(([a,b])=>[a,b])); let sel=null, nDone=0;
  const speak=v=>fsay(api, (t.names && t.names[v]) || v);   // không có cách đọc riêng thì đọc chữ trên thẻ (hình emoji thì im)
  const mk=(v, side)=>{ const c=ftile(v, v, 'fcard'+(/^\p{Extended_Pictographic}/u.test(v)?' emo':'')); c.__side=side;
    c.onclick=()=>{
      if(c.classList.contains('done')) return;
      speak(v);
      if(!sel || sel.__side===side){ if(sel) sel.classList.remove('sel'); sel=c; c.classList.add('sel'); sfx.tap(); return; }
      const [l, r] = side==='r' ? [sel, c] : [c, sel];
      sel.classList.remove('sel'); sel=null;
      if(pairOf.get(l.__v)===r.__v){
        const k='p'+(nDone%4); l.classList.add('done',k); r.classList.add('done',k); nDone++; sfx.pop(); burstAt(r, 6);
        if(nDone===t.pairs.length) api.solve();
      } else { fshake(l); fshake(r); api.miss(); }
    };
    return c; };
  t.pairs.forEach(([a])=>L.appendChild(mk(a,'l')));
  shuffle(t.pairs.map(p=>p[1])).forEach(b=>R.appendChild(mk(b,'r')));
  wrap.append(L, R); box.appendChild(wrap);
  box.__auto=async()=>{ for(const [a,b] of t.pairs){ await fwait(420); [...L.children].find(c=>c.__v===a).click(); await fwait(420); [...R.children].find(c=>c.__v===b).click(); } };
};
FORMATS.match.valid = t => {
  if(!Array.isArray(t.pairs) || t.pairs.length<3 || t.pairs.length>4) return 'cần 3–4 cặp';
  if(new Set(t.pairs.map(p=>String(p[0]))).size!==t.pairs.length) return 'vế trái trùng';
  if(new Set(t.pairs.map(p=>String(p[1]))).size!==t.pairs.length) return 'vế phải trùng';
  return null;
};

/* ---------- XẾP THỨ TỰ: chạm các thẻ theo đúng thứ tự, thẻ bay vào hàng ---------- */
FORMATS.order = function(box, t, api){
  const row=el('div','frow'), tray=el('div','ftray'); let next=0;
  const slots=t.items.map(()=>row.appendChild(el('span','fslot')));
  shuffle(t.items.slice()).forEach(v=>{
    const b=ftile(v);
    b.onclick=()=>{
      if(b.__placed) return;
      if(t.speak!==false) fsay(api, v);
      if(String(v)===String(t.items[next])){
        b.__placed=true; const s=slots[next++]; s.innerHTML=v; s.classList.add('on'); b.classList.add('gone'); sfx.pop();
        if(next===t.items.length) api.solve();
      } else { fshake(b); api.miss(); }
    };
    tray.appendChild(b);
  });
  box.append(row, tray);
  box.__auto=async()=>{ for(const v of t.items){ await fwait(420); [...tray.children].find(b=>String(b.__v)===String(v) && !b.__placed).click(); } };
};
FORMATS.order.valid = t => {
  if(!Array.isArray(t.items) || t.items.length<3 || t.items.length>6) return 'cần 3–6 thẻ';
  if(new Set(t.items.map(String)).size!==t.items.length) return 'thẻ trùng';
  return null;
};

/* ---------- TÌM TRONG CẢNH: các thứ chuyển động trong khung, chạm đúng những thứ được hỏi ---------- */
FORMATS.find = function(box, t, api){
  const scene=el('div','fscene'), n=t.scene.length, cols=n<=4 ? n : Math.ceil(n/2);
  scene.style.gridTemplateColumns=`repeat(${cols},1fr)`;
  let left=t.scene.filter(x=>x.ok).length;
  shuffle(t.scene.map((x,i)=>({...x,i}))).forEach((x,k)=>{
    const cell=el('div','fcell'), th=el('button','fthing fmove-'+(t.move||'float'), x.e);
    th.__ok=!!x.ok; th.style.animationDelay=(-k*0.37)+'s'; th.style.animationDirection=k%2?'reverse':'normal';
    th.onclick=()=>{
      if(th.classList.contains('found')) return;
      if(th.__ok){ th.classList.add('found'); sfx.pop(); burstAt(th, 8); if(x.say) api.say(x.say); if(--left===0) api.solve(); }
      else { fshake(th); api.miss(); }
    };
    cell.appendChild(th); scene.appendChild(cell);
  });
  box.appendChild(scene);
  box.__auto=async()=>{ for(const th of [...scene.querySelectorAll('.fthing')].filter(x=>x.__ok)){ await fwait(420); th.click(); } };
};
FORMATS.find.valid = t => {
  if(!Array.isArray(t.scene) || t.scene.length<3 || t.scene.length>8) return 'cảnh cần 3–8 thứ';
  const ok=t.scene.filter(x=>x.ok).length;
  if(ok<1) return 'không có thứ đúng'; if(t.scene.length-ok<2) return 'cần ít nhất 2 thứ sai';
  return null;
};

/* ---------- PHÂN NHÓM: kéo từng thứ vào đúng giỏ ---------- */
FORMATS.group = function(box, t, api){
  const bins=el('div','fbins'), tray=el('div','ftray');
  const B=t.groups.map((g,i)=>{ const b=el('div','fbin',`<div class="fbin-h"><span class="fbin-ic">${g.ic||''}</span> ${g.name}</div><div class="fgot"></div>`); b.__g=i;
    b.onclick=()=>fsay(api, g.say || g.name); bins.appendChild(b); return b; });
  let left=t.items.length;
  shuffle(t.items.slice()).forEach(x=>{
    const it=ftile(x.e, x.e, 'ftile'+(/^\p{Extended_Pictographic}/u.test(x.e)?' emo':''));
    it.onclick=()=>fsay(api, x.say || x.e);
    fdraggable(it, ()=>B, b=>{
      if(b.__g===x.g){ it.locked=true; it.classList.add('in'); b.querySelector('.fgot').appendChild(it); sfx.pop(); if(--left===0) api.solve(); }
      else { fshake(b); api.miss(); }
    });
    tray.appendChild(it);
  });
  box.append(bins, tray);
  box.__auto=async()=>{ for(const x of t.items){ await fwait(420); const it=[...tray.children].find(c=>c.__v===x.e); const [ax,ay]=__fc(it), [bx,by]=__fc(B[x.g]); __fpd(it, bx-ax, by-ay, bx, by); } };
};
FORMATS.group.valid = t => {
  if(!Array.isArray(t.groups) || t.groups.length<2 || t.groups.length>3) return 'cần 2–3 nhóm';
  if(!Array.isArray(t.items) || t.items.length<3 || t.items.length>8) return 'cần 3–8 thứ';
  if(t.items.some(x=>!(x.g>=0 && x.g<t.groups.length))) return 'nhóm không hợp lệ';
  if(t.groups.some((_,i)=>!t.items.some(x=>x.g===i))) return 'có nhóm rỗng';
  if(new Set(t.items.map(x=>String(x.e))).size!==t.items.length) return 'thứ trùng';
  return null;
};

/* dựng bài phân nhóm / ghép cặp từ danh sách có sẵn (không trùng thứ, không trùng vế) */
const fGroup=(topic, ask, groups, per)=>{ const items=[]; const used=new Set();
  groups.forEach((g,i)=>{ for(const w of shuffle(g.words.slice())){ if(items.filter(x=>x.g===i).length>=per) break; if(used.has(w)) continue; used.add(w); items.push({e:w, g:i}); } });
  return {fmt:'group', topic, key:'group:'+items.map(x=>x.e).sort().join(','), ask, groups:groups.map(g=>({name:g.name, ic:g.ic})), items}; };
const fMatch=(topic, ask, list, n)=>{ const ps=[]; const L=new Set(), R=new Set();
  for(const [a,b] of shuffle(list.slice())){ if(ps.length>=n) break; if(a===b||L.has(a)||R.has(b)||L.has(b)||R.has(a)) continue; L.add(a); R.add(b); ps.push([a,b]); }
  return {fmt:'match', topic, key:'match:'+ps.map(p=>p[0]).sort().join(','), ask, pairs:ps}; };
