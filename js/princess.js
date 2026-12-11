'use strict';
/* =========================================================
   👸 TRANG ĐIỂM CÔNG CHÚA (cửa Đóng vai) – chơi tự do: không lượt, không sao, không rương; tự lưu, mở lại là làm tiếp.
   Bé chọn kiểu tóc, màu tóc, vương miện, váy, son, má hồng, màu mắt, vòng cổ, hoa tai, nền. Công chúa vẽ bằng bộ nét chân dung
   của Phòng vẽ (js/pics-pr-portrait.js → PrPortrait.draw), ở đây tô sẵn màu theo lựa chọn của bé.
   ========================================================= */
const PR_DEF = {hair:'flow', hairC:'#6d4c41', tiara:true, flowers:false, gold:'#ffd54f', dress:'#f48fb1', frill:'#ffffff', bodice:'gems', skin:'#fde0cc',
  lip:'#e57373', blush:'rgba(255,138,128,.45)', eye:'#64b5f6', neck:'gem', ear:true, gem:'#4dd0e1', decor:'spark', bg:'#fdf1f7'};
const PR_TABS = [
  {id:'hair', ic:'💇', vi:'Tóc', en:'Hair', groups:[
    {k:'hair', opts:[['flow','🌊','Tóc buông','Flowing hair'],['updo','🎀','Tóc búi','Hair bun'],['braid','🌾','Tóc tết','Braid'],['wavy','🌀','Tóc xoăn','Wavy hair']]},
    {k:'hairC', cols:['#6d4c41','#2d2d3a','#f6d365','#e07a5f','#f8a5c2','#b39ddb','#80cbc4']}]},
  {id:'crown', ic:'👑', vi:'Vương miện', en:'Crown', groups:[
    {k:'tiara', opts:[[true,'👑','Đội vương miện','Tiara on'],[false,'🚫','Không vương miện','No tiara']]},
    {k:'flowers', opts:[[true,'🌸','Cài hoa','Flowers'],[false,'🚫','Không cài hoa','No flowers']]},
    {k:'gold', cols:['#ffd54f','#e0e0e0','#f8bbd0','#b3e5fc']}]},
  {id:'dress', ic:'👗', vi:'Váy', en:'Dress', groups:[
    {k:'dress', cols:['#f48fb1','#ce93d8','#90caf9','#80deea','#a5d6a7','#fff59d','#ffab91','#ef5350']},
    {k:'bodice', opts:[['gems','💎','Đính đá','Gems'],['bow','🎀','Thắt nơ','Bow']]},
    {k:'frill', cols:['#ffffff','#fce4ec','#fff9c4','#e1f5fe']}]},
  {id:'makeup', ic:'💄', vi:'Trang điểm', en:'Make-up', groups:[
    {k:'lip', cols:['#e57373','#f06292','#d81b60','#ff8a65','#ba68c8']},
    {k:'blush', opts:[['rgba(255,138,128,.45)','😊','Má hồng','Rosy cheeks'],['rgba(255,183,77,.45)','🍑','Má cam đào','Peach cheeks'],['','🚫','Không má hồng','No blush']]},
    {k:'eye', cols:['#64b5f6','#81c784','#8d6e63','#9575cd','#4db6ac']},
    {k:'skin', cols:['#fde0cc','#f6c9a8','#d9a57c']}]},
  {id:'jewel', ic:'📿', vi:'Trang sức', en:'Jewels', groups:[
    {k:'neck', opts:[['gem','💎','Vòng cổ đá quý','Gem necklace'],['heart','💗','Vòng cổ trái tim','Heart necklace'],['none','🚫','Không vòng cổ','No necklace']]},
    {k:'ear', opts:[[true,'✨','Đeo hoa tai','Earrings'],[false,'🚫','Không hoa tai','No earrings']]},
    {k:'gem', cols:['#4dd0e1','#f06292','#ba68c8','#aed581','#ffd54f']}]},
  {id:'bg', ic:'🌸', vi:'Phông nền', en:'Background', groups:[
    {k:'decor', opts:[['spark','✨','Lấp lánh','Sparkles'],['rose','🌹','Hoa hồng','Roses'],['snow','❄️','Bông tuyết','Snowflakes'],['none','🚫','Nền trơn','Plain']]},
    {k:'bg', cols:['#fdf1f7','#eef6ff','#f3ecfb','#eefaf0','#fff8e1','#ffe9e3']}]}
];
/* giữ lại những gì hợp lệ trong dữ liệu đã lưu, còn lại lấy mặc định */
function prClean(d){
  const o=Object.assign({}, PR_DEF); if(!d || typeof d!=='object') return o;
  for(const t of PR_TABS) for(const g of t.groups){ const ok = g.cols ? g.cols : g.opts.map(x=>x[0]); if(ok.includes(d[g.k])) o[g.k]=d[g.k]; }
  return o;
}
function prDraw(cv, d){
  const c=cv.getContext('2d'), N=cv.width; c.setTransform(N/800,0,0,N/800,0,0);
  c.fillStyle=d.bg; c.fillRect(0,0,800,800); c.lineWidth=9; c.lineCap=c.lineJoin='round'; c.strokeStyle='#2d2d3a';
  PrPortrait.draw(c, {hair:d.hair, tiara:d.tiara, flowers:d.flowers, ear:d.ear, neck:d.neck==='none'?false:d.neck, bodice:d.bodice, decor:d.decor},
    {skin:d.skin, hair:d.hairC, white:'#ffffff', eye:d.eye, lip:d.lip, blush:d.blush, dress:d.dress, frill:d.frill, bow:d.gem, gem:d.gem, jewel:d.gold, gold:d.gold,
     spark:'#fff3a0', flower:'#f8a5c2', flowerc:'#ffe082', leaf:'#a5d6a7'});
}
function startPrincess(stage){
  let d=prClean(Mini.get('princess', null)), tab=PR_TABS[0].id, tSave=0, raf=0, dead=false;
  stage.innerHTML='';
  const root=el('div','mg pr'), head=el('div','mg-title pr-head'), main=el('div','pr-main'), wrap=el('div','pr-wrap'), cv=el('canvas','pr-cv'), pal=el('div','pr-pal'), tabs=el('div','pr-tabs'), row=el('div','pr-row');
  const rndB=el('button','mg-back pr-rand','🎲'), doneB=el('button','pr-done', tr('✨ Xong','✨ Done'));
  rndB.setAttribute('aria-label', tr('Đổi ngẫu nhiên','Surprise me')); cv.width=cv.height=800; cv.setAttribute('role','img'); cv.setAttribute('aria-label', tr('Công chúa của bé','Your princess'));
  head.append(rndB, el('span', null, ''), doneB);   // tên trò đã có ở thanh trên cùng
  wrap.appendChild(cv); pal.append(tabs, row); main.append(wrap, pal); root.append(head, main); stage.appendChild(root);
  const paint=()=>{ cancelAnimationFrame(raf); raf=requestAnimationFrame(()=>{ if(!dead) prDraw(cv, d); }); };
  const save=()=>{ clearTimeout(tSave); tSave=setTimeout(()=>{ tSave=0; Mini.set('princess', d); }, 250); };
  const fit=()=>{ cv.style.width=cv.style.height='0px'; const s=Math.max(120, Math.floor(Math.min(wrap.clientWidth, wrap.clientHeight))); cv.style.width=cv.style.height=s+'px'; };
  function set(k, v, label){ if(d[k]===v) return; d[k]=v; paint(); save(); showRow(); animateOnce(cv,'pr-pop'); if(label) say(label); }
  function showRow(){
    row.innerHTML=''; const T=PR_TABS.find(t=>t.id===tab);
    [...tabs.children].forEach(b=>b.classList.toggle('on', b.dataset.id===tab));
    for(const g of T.groups){ const box=el('div','pr-group'); box.dataset.k=g.k;
      if(g.cols) g.cols.forEach((col,i)=>{ const b=el('button','pr-sw'+(d[g.k]===col?' on':'')); b.style.background=col; b.dataset.v=col; b.setAttribute('aria-label', tr(`Màu ${i+1}`, `Colour ${i+1}`)); b.onclick=()=>{ sfx.pop(); set(g.k, col); }; box.appendChild(b); });
      else g.opts.forEach(([v,ic,vi,en])=>{ const b=el('button','pr-opt'+(d[g.k]===v?' on':''), ic); b.dataset.v=String(v); b.setAttribute('aria-label', tr(vi,en)); b.onclick=()=>{ sfx.pop(); set(g.k, v, tr(vi,en)); }; box.appendChild(b); });
      row.appendChild(box); }
  }
  PR_TABS.forEach(t=>{ const b=el('button','pr-tab', `<span class="ic">${t.ic}</span><span class="nm">${tr(t.vi,t.en)}</span>`); b.dataset.id=t.id;
    b.onclick=()=>{ if(tab===t.id) return; sfx.tap(); tab=t.id; showRow(); row.scrollLeft=0; row.scrollTop=0; say(tr(t.vi,t.en)); }; tabs.appendChild(b); });
  rndB.onclick=()=>{ sfx.whoosh(); for(const t of PR_TABS) for(const g of t.groups){ if(g.k==='skin') continue; const L=g.cols || g.opts.map(x=>x[0]); d[g.k]=pick(L); }
    paint(); save(); showRow(); animateOnce(cv,'pr-pop'); };
  doneB.onclick=()=>{ sfx.win(); burstAt(cv, 26); animateOnce(cv,'pr-twirl'); say(tr(pick(['Công chúa đẹp quá!','Ôi, lộng lẫy quá!','Công chúa xinh nhất vương quốc!']), pick(['What a beautiful princess!','So lovely!','The prettiest princess in the kingdom!']))); };
  let rt=0; const onResize=()=>{ clearTimeout(rt); rt=setTimeout(()=>{ if(!dead) fit(); }, 100); };
  window.addEventListener('resize', onResize);
  stage.__princess={state:()=>d, set:(k,v)=>set(k,v), tab:()=>tab};
  fit(); prDraw(cv, d); showRow(); requestAnimationFrame(fit);
  later(()=>say(tr('Bé trang điểm cho công chúa nhé!','Let\'s dress up the princess!')), 300);
  return ()=>{ dead=true; cancelAnimationFrame(raf); clearTimeout(rt); window.removeEventListener('resize', onResize); if(tSave){ clearTimeout(tSave); Mini.set('princess', d); } };
}
GAMES.princess = {ic:'👸', vi:'Trang điểm công chúa', en:'Princess make-up', bg:'#d9a3c0', start:startPrincess, mascot:false};
