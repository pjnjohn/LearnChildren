'use strict';
/* =========================================================
   🧼 BÉ SẠCH SẼ – đánh răng, rửa tay, tắm cún, rửa xe…
   Bé di ngón tay lên vết bẩn (dụng cụ chạy theo tay): bẩn mờ dần → nổi bọt → xả nước hết bọt → lau khô.
   Bước: give (kéo đồ vào chỗ) · tap (bấm) · scrub (chà bẩn, foam:true thì nổi bọt) · rinse (xả bọt) · dry (lau giọt nước)
   ========================================================= */
const CL_BRUSH = '<span class="cl-brushi"><i></i></span>';   // bàn chải đánh răng vẽ bằng CSS (iPad cũ không có emoji bàn chải)
const CL_SCENES = [
  {id:'teeth', ic:'🦷', vi:'Đánh răng', en:'Brush teeth', bg:'cl-bg-pink',
    build(b){ const m=el('div','mg-shape cl-mouth'); m.style.cssText='left:6%;top:14%;width:74%;height:74%';
      const t1=el('div','cl-teeth top'), t2=el('div','cl-teeth bot'); for(let i=0;i<6;i++){ t1.appendChild(el('i')); t2.appendChild(el('i')); } m.append(t1, t2); b.appendChild(m);
      const br=Mini.put(el('div','mg-deco cl-brush', CL_BRUSH), 90, 80, 13); b.appendChild(br); return {brush:br}; },
    zones:[[16,30,70,46],[16,57,70,73]],
    steps:[{k:'give', a:'🧴', to:'brush', vi:'Bóp kem đánh răng lên bàn chải nhé!', en:'Put toothpaste on the brush!'},
           {k:'scrub', tool:'brush', dirt:'germ', n:6, foam:true, vi:'Chải răng nào! Bé di bàn chải lên các bạn vi khuẩn nhé!', en:'Brush away the germs!'},
           {k:'rinse', tool:'🥛', vi:'Súc miệng cho sạch bọt nào!', en:'Rinse out the foam!'}],
    done:['Răng trắng tinh rồi! Bé nhớ đánh răng sáng và tối nhé!','Sparkly clean teeth! Brush morning and night!']},
  {id:'hands', ic:'🙌', vi:'Rửa tay', en:'Wash hands', bg:'cl-bg-blue',
    build(b){ b.append(Mini.put(el('div','mg-deco cl-flip','🤚'), 30, 54, 40), Mini.put(el('div','mg-deco','🤚'), 70, 54, 40));
      const tap=Mini.put(el('div','mg-deco','🚰'), 50, 10, 13); b.appendChild(tap); return {tap}; },
    zones:[[16,30,44,80],[56,30,84,80]],
    steps:[{k:'tap', e:'🚰', fx:'water', vi:'Mở vòi nước, làm ướt tay nào!', en:'Turn on the tap and wet your hands!'},
           {k:'scrub', tool:'🧼', dirt:'mud', n:6, foam:true, vi:'Xoa xà phòng thật kĩ cho hết bẩn nhé!', en:'Scrub with soap until it\'s clean!'},
           {k:'rinse', tool:'💧', vi:'Rửa sạch bọt xà phòng nào!', en:'Rinse off the soap!'},
           {k:'dry', tool:'towel', vi:'Lau khô tay bằng khăn nhé!', en:'Dry your hands with the towel!'}],
    done:['Tay sạch thơm rồi! Rửa tay trước khi ăn bé nhé!','Clean hands! Wash before you eat!']},
  {id:'dog', ic:'🐶', vi:'Tắm cho cún', en:'Bath the puppy', bg:'cl-bg-mint',
    build(b){ const tub=el('div','mg-shape cl-tub'); tub.style.cssText='left:14%;top:64%;width:72%;height:30%'; const d=Mini.put(el('div','mg-deco','🐕'), 50, 44, 46); b.append(d, tub); return {dog:d}; },
    zones:[[30,30,70,58]],
    steps:[{k:'scrub', tool:'🧽', dirt:'mud', n:6, foam:true, vi:'Cún nghịch bùn rồi! Bé kì cho cún nhé!', en:'Muddy puppy! Scrub it clean!'},
           {k:'rinse', tool:'🚿', vi:'Xả nước cho sạch bọt nào!', en:'Rinse off the bubbles!'},
           {k:'dry', tool:'towel', vi:'Lau khô cho cún kẻo lạnh nhé!', en:'Dry the puppy!'},
           {k:'give', a:'🎀', to:'dog', vi:'Thắt nơ cho cún thật xinh nào!', en:'Give the puppy a bow!'}],
    done:['Cún thơm tho quá! Gâu gâu!','What a clean puppy! Woof!']},
  {id:'car', ic:'🚗', vi:'Rửa xe', en:'Car wash', bg:'cl-bg-blue',
    build(b){ const g=el('div','mg-shape cl-ground'); g.style.cssText='left:0;top:78%;width:100%;height:22%'; b.append(g, Mini.put(el('div','mg-deco','🚙'), 50, 56, 60)); return {}; },
    zones:[[24,42,78,70]],
    steps:[{k:'scrub', tool:'🧽', dirt:'mud', n:7, foam:true, vi:'Xe bẩn quá! Bé cọ sạch bùn nhé!', en:'So muddy! Scrub the car!'},
           {k:'rinse', tool:'🚿', vi:'Xịt nước cho sạch bọt nào!', en:'Spray off the bubbles!'},
           {k:'dry', tool:'towel', vi:'Lau khô cho xe bóng loáng nhé!', en:'Dry it until it shines!'}],
    done:['Xe sạch bóng rồi! Bin bin!','Shiny clean car! Beep beep!']},
  {id:'dishes', ic:'🍽️', vi:'Rửa bát đĩa', en:'Wash the dishes', bg:'cl-bg-mint',
    build(b){ [26,74].forEach(x=>{ const p=el('div','mg-shape cl-plate'); p.style.cssText=`left:${x-21}%;top:24%;width:42%;height:56%`; b.appendChild(p); }); return {}; },
    zones:[[12,34,40,70],[60,34,88,70]],
    steps:[{k:'scrub', tool:'🧽', dirt:'food', n:6, foam:true, vi:'Ăn xong rồi, mình rửa bát nhé! Bé cọ sạch thức ăn nào!', en:'Scrub off the food!'},
           {k:'rinse', tool:'💧', vi:'Tráng nước cho sạch bọt nào!', en:'Rinse the dishes!'}],
    done:['Bát đĩa sạch bong! Bé giúp mẹ giỏi quá!','Sparkling dishes! What a great helper!']},
  {id:'window', ic:'🌤️', vi:'Lau cửa kính', en:'Clean the window', bg:'cl-bg-cream',
    build(b){ const w=el('div','mg-shape cl-window'); w.style.cssText='left:14%;top:6%;width:72%;height:88%'; for(let i=0;i<4;i++) w.appendChild(el('i')); b.appendChild(w); return {}; },
    zones:[[20,12,80,88]],
    steps:[{k:'tap', e:'🧴', fx:'spray', vi:'Xịt nước lau kính nào!', en:'Spray the window!'},
           {k:'scrub', tool:'🧽', dirt:'dust', n:8, vi:'Lau sạch bụi trên kính nhé!', en:'Wipe off the dust!'}],
    done:['Cửa kính sáng bóng, nhìn rõ cả bầu trời!','A shiny window!']},
  {id:'bath', ic:'🛁', vi:'Bé tắm', en:'Bath time', bg:'cl-bg-blue',
    build(b){ b.appendChild(Mini.put(el('div','mg-deco','🧒'), 50, 44, 34)); const tub=el('div','mg-shape cl-tub'); tub.style.cssText='left:12%;top:56%;width:76%;height:38%'; b.appendChild(tub);
      b.appendChild(Mini.put(el('div','mg-deco cl-bob','🦆'), 76, 62, 10)); return {}; },
    zones:[[38,26,62,54]],
    steps:[{k:'scrub', tool:'🧽', dirt:'mud', n:5, foam:true, vi:'Đi chơi về lấm lem rồi! Bé kì cho sạch nhé!', en:'Scrub off the mud!'},
           {k:'rinse', tool:'🚿', vi:'Tắm tráng cho hết bọt nào!', en:'Rinse off the bubbles!'},
           {k:'dry', tool:'towel', vi:'Lau khô người kẻo cảm lạnh nhé!', en:'Dry off so you don\'t catch a cold!'}],
    done:['Thơm phức rồi!','All fresh and clean!']},
  {id:'shoes', ic:'👟', vi:'Đánh giày', en:'Clean the shoes', bg:'cl-bg-cream',
    build(b){ b.append(Mini.put(el('div','mg-deco','👟'), 32, 56, 40), Mini.put(el('div','mg-deco','👟'), 70, 60, 40)); return {}; },
    zones:[[16,46,48,68],[54,50,86,72]],
    steps:[{k:'scrub', tool:'brush', dirt:'mud', n:6, foam:true, vi:'Giày dính bùn rồi! Bé chải sạch nhé!', en:'Brush off the mud!'},
           {k:'rinse', tool:'💧', vi:'Rửa sạch bọt nào!', en:'Rinse off the foam!'},
           {k:'dry', tool:'towel', vi:'Lau khô giày nhé!', en:'Dry the shoes!'}],
    done:['Giày sạch tinh tươm!','Clean as new!']},
  {id:'table', ic:'🧽', vi:'Lau bàn', en:'Wipe the table', bg:'cl-bg-cream',
    build(b){ const t=el('div','mg-shape pf-table'); t.style.cssText='left:6%;top:24%;width:88%;height:64%'; b.appendChild(t); return {}; },
    zones:[[14,32,86,80]],
    steps:[{k:'scrub', tool:'🧽', dirt:'food', n:7, vi:'Ăn xong, bé lau bàn cho sạch nhé!', en:'Wipe up the crumbs!'}],
    done:['Bàn sạch tinh rồi!','A clean table!']}
];
function startClean(stage){
  return Mini.run(stage, 'clean', CL_SCENES, ctx=>{
    const sc=ctx.sc, lv=Mini.lv(), s0=session, alive=()=>session===s0 && stage.isConnected;
    const root=el('div','mg mg-clean'), wrap=el('div','mg-wrap'), board=el('div','mg-board cl-board '+sc.bg), tray=el('div','mg-tray');
    const bar=el('div','ck-prog cl-prog'), barIn=el('i'); bar.appendChild(barIn);
    root.append(Mini.head(ctx, `${sc.ic} ${tr(sc.vi, sc.en)}`), wrap, tray); wrap.appendChild(board); stage.appendChild(root);
    ctx.off.push(Mini.fit(wrap, board));
    const T=sc.build(board)||{};
    const tool=el('div','cl-tool'); board.append(tool, bar);
    let spots=[], mode=null, hp0=3;
    // điểm ngẫu nhiên trong các vùng, cách nhau đủ xa
    const points=n=>{ const out=[]; for(let t=0; out.length<n && t<400; t++){ const z=sc.zones[out.length % sc.zones.length];
      const x=z[0]+Math.random()*(z[2]-z[0]), y=z[1]+Math.random()*(z[3]-z[1]); if(out.every(p=>Math.hypot(p[0]-x, (p[1]-y)*0.75)>9) || t>300) out.push([x,y]); } return out; };
    const spot=(kind, x, y, hp)=>{ const s=el('div','cl-spot k-'+kind, kind==='germ' ? '🦠' : kind==='drop' ? '💧' : '');
      s.x=x; s.y=y; s.hp=s.hp0=hp; s.kind=kind; s.style.left=x+'%'; s.style.top=y+'%'; if(kind==='germ') s.style.animationDelay=(Math.random()*0.8)+'s';
      board.appendChild(s); spots.push(s); return s; };
    const toolHTML=t=>t==='towel' ? '<span class="cl-towel"></span>' : t==='brush' ? CL_BRUSH : t;
    const setTool=t=>{ tool.innerHTML=toolHTML(t); };
    const progress=()=>{ const tot=spots.reduce((a,s)=>a+s.hp0,0), left=spots.reduce((a,s)=>a+Math.max(0,s.hp),0); barIn.style.width=(tot ? (1-left/tot)*100 : 0)+'%'; };
    let finishStep=null, lastP=null, down=false;
    const hitAt=(cx, cy)=>{
      const r=board.getBoundingClientRect(), x=(cx-r.left)/r.width*100, y=(cy-r.top)/r.height*100;
      tool.style.left=x+'%'; tool.style.top=y+'%';
      if(!mode) return;
      if(lastP && Math.hypot(cx-lastP.x, cy-lastP.y) < 4) return; lastP={x:cx, y:cy};
      if(Math.random()<0.35) noise(0.06,'bandpass', mode==='scrub' ? 2600 : 1400, 0.05);
      let hit=false;
      spots.forEach(s=>{ if(s.hp<=0) return; if(Math.hypot(s.x-x, (s.y-y)*0.75) > 9) return; hit=true;
        s.hp--; s.style.opacity=0.15+0.85*s.hp/s.hp0; s.style.scale=0.7+0.3*s.hp/s.hp0;
        if(s.hp<=0){ s.classList.add('gone'); setTimeout(()=>s.remove(), 400); s.kind==='germ' ? slide(900,1400,0.1,'sine',0,0.08) : tone(900+rnd(500),0.06,'sine',0,0.07);
          // chà xong vết bẩn thì nổi bọt (chưa tính vào bước này – bước xả nước mới gom bọt lại)
          if(mode==='scrub' && cur.foam){ const f=el('div','cl-spot k-foam'); f.x=s.x+rnd(5)-2; f.y=s.y+rnd(5)-2; f.kind='foam'; f.style.left=f.x+'%'; f.style.top=f.y+'%'; board.appendChild(f); } } });
      if(hit) progress();
      if(spots.length && spots.every(s=>s.hp<=0)){ const f=finishStep; finishStep=null; f && f(); }
    };
    let cur={};
    board.addEventListener('pointerdown', e=>{ if(!mode) return; e.preventDefault(); down=true; lastP=null; board.classList.add('scrubbing'); try{ board.setPointerCapture(e.pointerId); }catch(_){} hitAt(e.clientX, e.clientY); board.querySelector('.cl-hint')?.remove(); });
    board.addEventListener('pointermove', e=>{ if(down) hitAt(e.clientX, e.clientY); });
    const up=()=>{ down=false; board.classList.remove('scrubbing'); };
    board.addEventListener('pointerup', up); board.addEventListener('pointercancel', up);
    const hint=()=>{ const s=spots.find(s=>s.hp>0); if(!s) return; const h=el('div','cl-hint','👆'); h.style.left=s.x+'%'; h.style.top=s.y+'%'; board.appendChild(h); };
    const autoScrub=async()=>{ for(let g=0; g<12 && mode; g++){ for(const s of spots.filter(s=>s.hp>0)){ const r=board.getBoundingClientRect(), cx=r.left+s.x/100*r.width, cy=r.top+s.y/100*r.height;
      Mini.fire(board,'pointerdown',cx,cy); for(let k=0;k<6;k++) Mini.fire(board,'pointermove',cx+(k%2?7:-7),cy+(k%3)*3); Mini.fire(board,'pointerup',cx,cy); } await mwait(200); } };

    function stepScrub(st){ return new Promise(done=>{
      cur=st; spots=[]; mode=st.k; setTool(st.tool); tray.innerHTML=''; tray.appendChild(el('div','mg-item cl-toolicon', toolHTML(st.tool)));
      hp0 = lv===0 ? 3 : 4;
      if(st.k==='scrub') points(lv===0 ? Math.max(4, st.n-2) : st.n).forEach(([x,y])=>spot(st.dirt, x, y, hp0));
      if(st.k==='rinse'){ const old=[...board.querySelectorAll('.cl-spot.k-foam')]; old.forEach(o=>{ spots.push(o); o.hp=o.hp0=2; }); if(!old.length) points(5).forEach(([x,y])=>spot('foam', x, y, 2)); }
      if(st.k==='dry') points(lv===0 ? 4 : 6).forEach(([x,y])=>spot('drop', x, y, 2));
      bar.classList.add('on'); progress(); say(tr(st.vi, st.en)); later(hint, 2600);
      finishStep=()=>{ mode=null; bar.classList.remove('on'); sfx.sparkle(); board.querySelector('.cl-hint')?.remove();
        // bước chà có bọt: chờ bọt cuối nổi lên rồi mới sang bước xả
        later(done, st.foam ? 700 : 500); };
      stage.__step=autoScrub;
    }); }
    function stepGive(st){ return new Promise(done=>{
      tray.innerHTML=''; const it=el('div','mg-item', st.a); tray.appendChild(it); const to=T[st.to];
      say(tr(st.vi, st.en));
      const ok=()=>{ if(it.locked) return; it.locked=true; it.remove(); sfx.drop(); to.classList.add('has'); to.appendChild(el('span','cl-on', st.a)); burstAt(to, 8); later(done, 700); };
      Mini.drag(it, {targets:()=>[to], onOk:ok, onMiss:()=>{}}); it.onclick=ok;
      stage.__step=async()=>Mini.autoDrag(it, to);
    }); }
    function stepTap(st){ return new Promise(done=>{
      tray.innerHTML=''; const b=el('button','mg-item cl-tapbtn', st.e); tray.appendChild(b); say(tr(st.vi, st.en));
      b.onclick=()=>{ if(b.disabled) return; b.disabled=true; sfx.whoosh(); const fx=el('div','cl-fx '+st.fx); board.appendChild(fx);
        if(st.fx==='spray') for(let i=0;i<10;i++){ const d=el('span','cl-mist'); d.style.left=(20+rnd(60))+'%'; d.style.top=(15+rnd(70))+'%'; d.style.animationDelay=(i*0.05)+'s'; fx.appendChild(d); }
        later(()=>{ fx.classList.add('off'); later(()=>fx.remove(), 600); done(); }, 1400); };
      stage.__step=async()=>b.click();
    }); }
    const RUN={scrub:stepScrub, rinse:stepScrub, dry:stepScrub, give:stepGive, tap:stepTap};
    const from = ctx.prog && ctx.prog.step ? Math.min(ctx.prog.step, sc.steps.length) : 0;
    (async()=>{
      await mwait(350);
      for(let i=from;i<sc.steps.length;i++){
        if(!alive()) return;
        await RUN[sc.steps[i].k](sc.steps[i]);
        if(!alive()) return;
        ctx.save({step:i+1});
      }
      tray.innerHTML=''; stage.__step=null; board.classList.add('cl-shine');
      for(let i=0;i<6;i++){ const s=el('span','cl-sparkle','✨'); s.style.left=(15+rnd(70))+'%'; s.style.top=(15+rnd(70))+'%'; s.style.animationDelay=(i*0.12)+'s'; board.appendChild(s); }
      ctx.done(tr(sc.done[0], sc.done[1]));
    })();
    stage.__auto=async n=>{ let k=0; for(let g=0; g<80 && !stage.querySelector('.mg-done'); g++){ if(n!=null && k>=n) break; if(stage.__step){ const f=stage.__step; stage.__step=null; await f(); k++; } await mwait(300); } };
  });
}
GAMES.clean = {ic:'🧼', vi:'Bé sạch sẽ', en:'Squeaky clean', bg:'#86b6c9', start:startClean, mascot:false};
