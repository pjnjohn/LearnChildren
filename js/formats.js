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
const fplain = h => String(h).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
function ftile(v, html, cls='ftile'){ const b=el('button', cls, html==null ? String(v) : html); b.__v=v; return b; }
const frect = (n, x, y) => { const r=n.getBoundingClientRect(); return x>=r.left && x<=r.right && y>=r.top && y<=r.bottom; };
const fshake = n => { n.classList.remove('fbad'); void n.offsetWidth; n.classList.add('fbad'); setTimeout(()=>n.classList.remove('fbad'), 500); };
/* kéo một thẻ; thả lên đích nào thì gọi drop(đích), thả ra ngoài thì thẻ bay về */
function fdraggable(node, targets, drop){
  draggable(node, {
    onStart(){ node.classList.add('drag'); sfx.tap(); },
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
    b.onclick=()=>api.say(fplain(v));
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
