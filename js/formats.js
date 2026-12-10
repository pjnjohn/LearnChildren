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
