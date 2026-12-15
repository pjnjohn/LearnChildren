'use strict';
/* =========================================================
   MÀN HÌNH CHÍNH 5 CỬA: cách chia trò mặc định + cách xếp riêng từng bé
   (bố mẹ sắp xếp ở trang bố mẹ; lưu ở store 'homeLayout', riêng từng bé)
   ========================================================= */
const DOORS = [
  {id:'words',   ic:'🔤', vi:'Chữ và số',    en:'Letters & numbers', c:'#5c9bd5', quest:'learn',  ids:['math','viet','rhyme','wordday','count','letters','trace','clock']},
  {id:'explore', ic:'🌍', vi:'Khám phá',     en:'Discover',          c:'#5aa17a', quest:'learn',  ids:['english','science','circuit','animals','flags','life']},
  {id:'create',  ic:'🎨', vi:'Vẽ và truyện', en:'Art & stories',     c:'#a77bc0', quest:'create', ids:['color','numpaint','dots','studio','music','stories','bedtime']},
  {id:'play',    ic:'🧩', vi:'Trò chơi',     en:'Games',             c:'#d9925b', quest:'play',   ids:['tapfast','chef','logic','pipes','shadow','nonogram','fence','creek','memory','puzzle','sort','shapes','compare']},
  {id:'mini',    ic:'🎪', vi:'Đóng vai',     en:'Pretend play',      c:'#b48fb4', quest:null,     ids:['place','fetch','stack','hide','garden','treasure','race','rescue','clinic','post','pizza','balance','train','float','band','tiles','village','aquarium','magic','robot','lantern','numline','jar','dressup','princess','cook','clean','dance','design']}   // chơi tự do: không vào nhiệm vụ hôm nay
];
// cửa mặc định của một trò (trò mới chưa xếp vào đâu thì vào "Trò chơi")
const homeDefaultDoor = id => (DOORS.find(d=>d.ids.includes(id)) || DOORS.find(d=>d.id==='play')).id;

function homeLayout(){
  const saved = store.get('homeLayout', null) || {};
  const ok = id => ORDER.includes(id) && !!GAMES[id];
  const doorIds = DOORS.map(d=>d.id);
  // thứ tự cửa: theo bản lưu (bỏ id lạ), cửa còn thiếu nối vào cuối
  const order = [...new Set([...(Array.isArray(saved.doors)?saved.doors:[]).filter(id=>doorIds.includes(id)), ...doorIds])];
  // trò thuộc cửa nào: bản lưu (cửa ghi sau thắng), trò chưa có thì về cửa mặc định
  const at = {}, list = {};
  const sIds = saved.ids && typeof saved.ids==='object' ? saved.ids : {};
  Object.keys(sIds).filter(d=>doorIds.includes(d)).forEach(d=>{ (Array.isArray(sIds[d])?sIds[d]:[]).filter(ok).forEach(id=>{ at[id]=d; }); });
  ORDER.filter(ok).forEach(id=>{ if(!at[id]) at[id]=homeDefaultDoor(id); });
  const rank = id => { const d=DOORS.find(x=>x.id===at[id]), i=d ? d.ids.indexOf(id) : -1; return i>=0 ? i : 100+ORDER.indexOf(id); };
  doorIds.forEach(d=>{
    const mine = ORDER.filter(id=>ok(id) && at[id]===d);
    const kept = [...new Set((Array.isArray(sIds[d])?sIds[d]:[]).filter(id=>mine.includes(id)))];
    list[d] = [...kept, ...mine.filter(id=>!kept.includes(id)).sort((a,b)=>rank(a)-rank(b))];
  });
  const custom = Array.isArray(saved.custom) ? saved.custom : [];
  return order.map(id=>{ const D=DOORS.find(d=>d.id===id); return {...D, ids:list[id], custom:custom.includes(id)}; });
}
function saveHomeLayout(L){ store.set('homeLayout', L ? {doors:L.doors, ids:L.ids, custom:L.custom} : null); }
function doorOf(id){ const d=homeLayout().find(d=>d.ids.includes(id)); return d ? d.id : homeDefaultDoor(id); }
// trò hiện cho bé trong một cửa; cửa bố mẹ chưa tự xếp thì đưa trò vừa chơi gần nhất lên đầu
function doorGames(doorId){
  const d = homeLayout().find(x=>x.id===doorId); if(!d) return [];
  const avail = availGames(), ids = d.ids.filter(id=>avail.includes(id));
  if(d.custom) return ids;
  const lp = homeLastPlayed();
  const last = ids.filter(id=>lp[id]).sort((a,b)=>lp[b]-lp[a])[0];
  return last ? [last, ...ids.filter(id=>id!==last)] : ids;
}
function homeLastPlayed(){ const lp=store.get('lastPlayed', {}); return lp && typeof lp==='object' && !Array.isArray(lp) ? lp : {}; }
function markPlayed(id){ const lp = homeLastPlayed(); lp[id]=Date.now(); store.set('lastPlayed', lp); noteOpen(id); }
/* đếm số lần bé mở từng trò theo ngày (chỉ nằm trên máy, cho bảng "Bé hay mở gì nhất" ở trang bố mẹ); giữ 35 ngày gần nhất, kể cả số phút chơi theo trò */
const USAGE_KEEP_DAYS = 35;
function noteOpen(id){ try{
  const k=todayKey(); stats.open=stats.open||{}; const d=stats.open[k]||(stats.open[k]={}); d[id]=(d[id]||0)+1;
  const old=new Date(); old.setDate(old.getDate()-USAGE_KEEP_DAYS); const cut=todayKey(old);
  for(const o of [stats.open, stats.play]) if(o && typeof o==='object') for(const day of Object.keys(o)) if(day<cut) delete o[day];
  saveStats(); }catch(e){} }
