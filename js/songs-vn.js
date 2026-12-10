'use strict';
/* Thêm bài hát: vn — chỉ đồng dao / ru con dân gian (giai điệu truyền thống, không bản quyền).
   Đồng dao và ru con vốn không có bản nhạc cố định: người ta hát nương theo thanh điệu tiếng Việt.
   Hàm chant() làm đúng như vậy: mỗi tiếng lấy một nốt theo dấu thanh (ngũ cung),
   cuối mỗi câu ngân cho tròn ô nhịp.
   Cú pháp lời: các câu cách nhau bằng "/"; "tiếng=NỐT" để chỉnh nốt riêng; câu bắt đầu bằng "!" là nốt nhạc thô. */
(()=>{
  const TONE={'̀':'h','́':'s','̃':'n','̉':'k','̣':'j'};   // huyền, sắc, ngã, hỏi, nặng
  const toneOf=w=>{ for(const c of w.normalize('NFD')) if(TONE[c]) return TONE[c]; return 'g'; };
  const chant=(text,o={})=>{
    const map=Object.assign({g:'G',h:'E',s:'B',n:'A',k:'E',j:'D'}, o.map), u=o.u||.5, M=o.meter||2, minL=o.minLast||u;
    const lines=text.split('/').map(l=>l.trim()).filter(Boolean), out=[]; let t=0;
    lines.forEach((ln,li)=>{
      if(ln[0]==='!'){ ln.slice(1).trim().split(/\s+/).forEach(tok=>{ out.push(tok); t+=parseFloat(tok.split(':')[1]||1); }); return; }
      const ws=ln.split(/\s+/);
      ws.forEach((w,i)=>{
        const [syl,force]=w.split('='); let p=force||map[toneOf(syl)], d=u;
        if(i===ws.length-1){
          if(li===lines.length-1 && o.end && !force) p=o.end;
          d=Math.max(u,minL); const e=t+d; d+=Math.ceil(e/M-1e-9)*M-e;
        }
        out.push(p+':'+d); t+=d;
      });
    });
    return out.join(' ');
  };
  const add=(s,lyr,o)=>SONG_LIB.push(Object.assign({cat:'vn', meter:2}, s, {n:chant(lyr, Object.assign({meter:s.meter||2}, o))}));

  SONG_CATS.splice(0,0,{id:'vn', ic:'🇻🇳', vi:'Dân ca Việt Nam', en:'Vietnamese folk'});

  /* ---- đồng dao ---- */
  add({ic:'🤚', vi:'Chi chi chành chành', en:'Chi chi chanh chanh (finger game)', key:'G', bpm:104, inst:'marimba'},
    'Chi chi chành chành / cái đanh thổi lửa / con ngựa chết trương / ba vương ngũ đế / bắt dế đi tìm / ù à ù ập=G3 / !r:2');
  add({ic:'✊', vi:'Tập tầm vông', en:'Which hand? (guessing game)', key:'G', bpm:100, inst:'piano'},
    'Tập tầm vông / tay không tay có / tập tầm vó / tay có tay không / tay nào có / tay nào không / tay nào không / tay nào có / tập tầm vông');
  add({ic:'🔨', vi:'Kéo cưa lừa xẻ', en:'Saw the wood (rocking game)', key:'G', bpm:96, inst:'marimba'},
    'Kéo cưa lừa xẻ / ông thợ nào khỏe / về ăn cơm vua / ông thợ nào thua / về bú tí mẹ / !r:2', {end:'G'});
  add({ic:'🚶', vi:'Dung dăng dung dẻ', en:'Swinging hands, off we go', key:'G', bpm:108, inst:'flute'},
    'Dung dăng dung dẻ / dắt trẻ đi chơi / đến cổng nhà trời / lạy cậu lạy mợ / cho cháu về quê / cho dê đi học / cho cóc ở nhà / cho gà bới bếp / ngồi xệp xuống đây / !r:2');
  add({ic:'🦶', vi:'Nu na nu nống', en:'Nu na nu nong (counting legs)', key:'G', bpm:104, inst:'marimba'},
    'Nu na nu nống / cái cống nằm trong / con ong nằm ngoài / củ khoai chấm mật / bụt ngồi bụt khóc / con cóc nhảy ra / con gà ú ụ / nhà mụ thổi xôi / nhà tôi nấu chè / tay tiên chân thọt / rút chân nào', {end:'G'});
  add({ic:'🌈', vi:'Lộn cầu vồng', en:'Turn the rainbow', key:'G', bpm:100, inst:'flute'},
    'Lộn cầu vồng / nước trong nước chảy / có cô mười bảy / có chị mười ba / hai chị em ta / cùng lộn cầu vồng', {end:'G'});
  add({ic:'🐘', vi:'Con vỏi con voi', en:'The elephant', key:'G', bpm:108, inst:'piano'},
    'Con vỏi con voi / cái vòi đi trước / hai chân trước đi trước / hai chân sau đi sau / còn cái đuôi đi sau rốt / tôi xin kể nốt / cái chuyện con voi');
  add({ic:'🌕', vi:'Ông giẳng ông giăng', en:'Mister Moon, come down', key:'G', bpm:96, inst:'flute'},
    'Ông giẳng ông giăng / xuống chơi với tôi / có bầu có bạn / có ván cơm xôi / có nồi cơm nếp / có nệp bánh chưng / !r:2');
  add({ic:'🥁', vi:'Bắc kim thang', en:'Bac kim thang (southern chant)', key:'G', bpm:112, inst:'marimba', drums:true},
    'Bắc kim thang / cà lang bí rợ / cột qua kèo / là kèo cột qua / chú bán dầu / qua cầu mà té / chú bán ếch / ở lại làm chi / con le le / đánh trống thổi kèn / con bìm bịp / thổi tò te tí te');
  add({ic:'🐔', vi:'Con gà cục tác lá chanh', en:'The hen clucks for lime leaves', key:'G', bpm:96, inst:'flute'},
    'Con gà cục tác lá chanh / con lợn ủn ỉn mua hành cho tôi / con chó khóc đứng khóc ngồi / mẹ ơi đi chợ mua tôi đồng riềng', {minLast:1, end:'G'});

  /* ---- ru con ---- */
  add({ic:'🌙', vi:'Ru con Bắc Bộ (À ơi)', en:'Northern lullaby (A oi)', key:'G', bpm:80, inst:'box'},
    '!E:1 D:1 G:2 / Con cò mà đi ăn đêm / đậu phải cành mềm lộn cổ xuống ao / !E:1 D:1 G:2 / ông ơi ông vớt tôi nao / tôi có lòng nào ông hãy xáo măng / !E:1 D:1 G:2',
    {u:1, minLast:2, map:{s:'A', n:'A'}});
  add({ic:'🛏️', vi:'Ru con Nam Bộ (Ầu ơ ví dầu)', en:'Southern lullaby (Au o vi dau)', key:'C', bpm:80, inst:'box'},
    '!G:2 C5:1 A:1 G:4 / Ví dầu cầu ván đóng đinh / cầu tre lắc lẻo gập ghềnh khó đi / !G:2 C5:1 A:1 G:4 / khó đi mẹ dắt con đi / con đi trường học mẹ đi trường đời',
    {u:1, minLast:2, map:{g:'C5', h:'G', s:'D5', n:'D5', k:'A', j:'E'}, end:'C'});
})();
