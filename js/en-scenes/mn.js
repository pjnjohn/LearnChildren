'use strict';
/* 🎬 Hoạt cảnh mầm non (bản 186) – chỉ nạp khi bé mở cửa 🎬. Câu ≤ 5 từ, chỉ từ của chủ đề + từ chức năng mầm non (kiểm bằng tools/en_check.mjs). */
window.EN_SCENES = window.EN_SCENES || {};
Object.assign(window.EN_SCENES, {
  animals:{ id:'animals-scene', topic:'animals', keys:['cat','dog','duck'], cast:['fox','bear'], bg:'farm',
    beats:[
      {who:'fox', say:'Hello! Look at me!', act:'wave', vi:'Xin chào! Nhìn mình nè!'},
      {who:'bear', say:'I see a cat. Meow!', act:'hold:cat', vi:'Mình thấy một con mèo. Meo!'},
      {who:'fox', ask:'Where is the dog?', tap:'dog', yes:'Yes! The dog. Woof!', vi:'Con chó đâu?'},
      {who:'fox', say:'I see a duck. Quack!', act:'show:duck', together:true, vi:'Mình thấy một con vịt. Quạc!'},
      {who:'fox', ask:'Where is the duck?', tap:'duck', yes:'Yes! Quack, quack!', vi:'Con vịt đâu?'},
      {who:'bear', say:'I love my cat!', act:'hug:cat', vi:'Mình thương con mèo của mình!'} ],
    tips:['Hỏi con: Gấu ôm con gì? Con vịt kêu thế nào?', 'Bố mẹ chỉ con mèo và nói nhầm "Woof!" để con sửa thành "Meow!".'] },
  colors:{ id:'colors-scene', topic:'colors', keys:['red','blue','yellow'], cast:['fox','bunny'], bg:'park',
    beats:[
      {who:'fox', say:'Hello! Look at me!', act:'wave', vi:'Xin chào! Nhìn mình nè!'},
      {who:'bunny', say:'I see red.', act:'show:red', vi:'Mình thấy màu đỏ.'},
      {who:'fox', ask:'Where is blue?', tap:'blue', yes:'Yes! Blue!', vi:'Màu xanh dương đâu?'},
      {who:'fox', say:'I see yellow, too.', act:'hold:yellow', together:true, vi:'Mình cũng thấy màu vàng.'},
      {who:'fox', ask:'Where is red?', tap:'red', yes:'Yes! Red!', vi:'Màu đỏ đâu?'},
      {who:'bunny', say:'I love yellow!', act:'happy', vi:'Mình thích màu vàng!'} ],
    tips:['Hỏi con: Thỏ thích màu gì? Trong nhà mình có gì màu đỏ?', 'Bố mẹ chỉ đồ màu xanh mà nói "red" để con sửa.'] },
  body:{ id:'body-scene', topic:'body', keys:['head','nose','hands'], cast:['fox','bear'], bg:'room',
    beats:[
      {who:'fox', say:'Hello! Clap your hands!', act:'wave', vi:'Xin chào! Vỗ tay nào!'},
      {who:'bear', say:'Pat my head.', act:'touch:head', vi:'Vỗ nhẹ đầu mình.'},
      {who:'fox', ask:'Where is the nose?', tap:'nose', yes:'Yes! My nose!', vi:'Cái mũi đâu?'},
      {who:'fox', say:'Clap, clap! My hands!', act:'jump', together:true, vi:'Vỗ, vỗ! Tay của mình!'},
      {who:'fox', ask:'Where are the hands?', tap:'hands', yes:'Yes! Clap your hands!', vi:'Đôi tay đâu?'},
      {who:'bear', say:'Shake, shake! Shake my hands!', act:'dance', vi:'Lắc, lắc! Lắc tay nào!'} ],
    tips:['Làm động tác cùng con khi nghe "clap", "pat", "shake".', 'Bố mẹ chỉ mũi mà nói "head" để con sửa.'] }
});
