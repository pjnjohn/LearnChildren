'use strict';
/* =========================================================
   TRÒ PHẢN XẠ (cửa Trò chơi) – khung trò × chủ đề, dùng bộ hình chung ở data.js
   🎈 Chạm nhanh: bóng bay mang hình bay lên; nghe "Chạm vào con mèo!" rồi chạm đúng bóng.
   👨‍🍳 Đầu bếp nhí: đồ ăn được tung lên; nghe "Cắt quả táo!" rồi vuốt ngang qua đúng món.
   Lớp 1+: mỗi ván 45 giây. Mầm non: không đồng hồ, bay chậm, đủ 8 lần đúng là xong. Nhầm không bị trừ (gấu đọc tên hình vừa chạm). Hết giờ: 1–3 sao, rồi rương như các trò khác.
   Hình động chạy bằng requestAnimationFrame, dừng hẳn khi thoát trò; tab ẩn thì đứng yên.
   ========================================================= */
const RX_KIND = {
  tap:  {cats:()=>CATS, verb:['Chạm vào','Tap the'], intro:['Bé nghe rồi chạm đúng quả bóng nhé!','Listen, then tap the right balloon!'], done:['Bé chạm đúng','You tapped']},
  chef: {cats:()=>CATS.filter(c=>['fruits','veggies','foods'].includes(c.id)), verb:['Cắt','Slice the'], intro:['Bé nghe rồi vuốt ngang để cắt đúng món nhé!','Listen, then swipe to slice the right food!'], done:['Bé cắt đúng','You sliced']}
};
const RX_BAL = ['#f4b6c2','#b5d8f0','#c8e6c0','#f9dba5','#d7c4ee','#f7c9a8'];   // màu bóng dịu

function startReflex(stage, kind){
  const K=RX_KIND[kind], id = kind==='tap' ? 'tapfast' : 'chef';
  let raf=0, live=false, objs=[], lastCat=null, endRound=()=>{};
  const stop=()=>{ live=false; cancelAnimationFrame(raf); raf=0; objs.forEach(o=>o.n.remove()); objs=[]; };

  function build(){
    stop(); stage.innerHTML='';
    // mầm non: chơi thong thả – không đồng hồ, hình bay chậm, đủ GOAL lần đúng là xong (trẻ dưới 5 tuổi khó phản xạ nhanh)
    const mn=levelNum()===0, TIMED=false, DUR=45*1000,   /* LINT: không đồng hồ đếm ngược – chơi tới khi đủ số lần đúng (chủ dự án có thể chốt lại) */ GOAL=mn?8:12, MAXO=mn?3:6, EVERY = kind==='tap' ? (mn?1700:820) : (mn?1600:760);
    const RISE = mn ? 9.5 : 4.6, GRAV = mn ? 0.4 : 1.05;   // 🎈 số giây bay hết sân · 👨‍🍳 trọng lực (phần chiều cao sân / giây²)
    const cat=pick(K.cats().filter(c=>c!==lastCat)); lastCat=cat;
    const pool=shuffle(cat.items.slice()).slice(0, mn?5:7);
    let hits=0, miss=0, onWant=0, want=null, wantAt=0, hinted=false, t0=0, prev=0, spawnAt=0, ended=false, W=1, H=1, S=80;

    const root=el('div','rx rx-'+kind), hud=el('div','rx-hud'), ask=el('button','rx-ask',''), hint=el('span','rx-hint',''), score=el('div','rx-score','✔️ 0');
    const time=el('div','rx-time','<i></i>'), field=el('div','rx-field'), goal=el('div','rx-goal', '<i></i>'.repeat(GOAL));
    hud.append(ask, score); root.append(hud, TIMED ? time : goal, field); stage.appendChild(root);
    const drawGoal=()=>[...goal.children].forEach((d,i)=>d.classList.toggle('on', i<hits));
    const bar=time.firstChild;
    const size=()=>{ W=field.clientWidth||1; H=field.clientHeight||1; S=Math.max(60, Math.min(124, Math.min(W,H)*0.19)); field.style.setProperty('--s', S+'px'); };
    size();

    const askLine=()=>[tr(K.verb[0], K.verb[1]), rec(want)];
    const sayAsk=()=>{ if(!ended) say(askLine()); };
    const drawAsk=()=>{ ask.textContent=`${tr(K.verb[0], K.verb[1])} ${nm(want)}!`; hint.innerHTML = hinted ? pic(want[0]) : ''; ask.appendChild(hint); };
    const newWant=now=>{ want=pick(pool.filter(a=>a!==want)); wantAt=now; onWant=0; hinted=false; drawAsk(); animateOnce(ask,'pulse1'); sayAsk(); };
    ask.onclick=sayAsk;

    /* một hình bay: x,y là tâm (px trong sân) */
    function spawn(now, item, fixed){
      const a = item || ((Math.random()<0.42 || !objs.some(o=>o.a===want)) ? want : pick(pool));
      const n=el('div','rx-obj', kind==='tap' ? `<i class="rx-bal"></i><span class="rx-e">${pic(a[0])}</span>` : `<span class="rx-e">${pic(a[0])}</span>`);
      const o={n, a, x:0, y:0, vx:0, vy:0, r:0, vr:0, t:now, sway:Math.random()*6.28, dead:false, cool:0};
      if(kind==='tap'){
        n.firstChild.style.background=pick(RX_BAL);
        // chọn cột ít bị trùng với bóng vừa thả
        let x=0; for(let i=0;i<6;i++){ x=S*0.7+Math.random()*(W-S*1.4); if(!objs.some(p=>Math.abs(p.x-x)<S*0.9 && p.y>H-S*1.6)) break; }
        o.x=x; o.y=H+S*0.7; o.vy=-(H+S*1.6)/RISE;
      } else {
        const fromLeft=Math.random()<0.5; o.x = fromLeft ? S*0.8+Math.random()*W*0.3 : W-S*0.8-Math.random()*W*0.3; o.y=H+S*0.6;
        const top=H*(0.16+Math.random()*0.26), g=H*GRAV; o.g=g;            // đỉnh đường bay cách mép trên 16–42%
        o.vy=-Math.sqrt(2*g*(o.y-top)); const tUp=-o.vy/g; o.vx=((fromLeft?1:-1)*(W*0.18+Math.random()*W*0.22))/(tUp*2);
        o.vr=(Math.random()-0.5)*220;
      }
      if(fixed){ o.x=fixed.x; o.y=fixed.y; o.vx=0; o.vy=0; o.g=0; o.vr=0; o.hold=true; }
      objs.push(o); field.appendChild(n); place(o); return o;
    }
    const place=o=>{ o.n.style.transform=`translate3d(${o.x-S/2}px,${o.y-S/2}px,0) rotate(${o.r}deg)`; };
    const drop=o=>{ o.dead=true; o.n.remove(); };

    function good(o, now){
      hits++; onWant++; score.textContent='✔️ '+hits; animateOnce(score,'pulse1'); sfx.pop(); track(true, id+':'+o.a[0], nm(o.a), o.a[0]);
      const r=field.getBoundingClientRect(); burst(r.left+o.x, r.top+o.y, 8);
      if(kind==='chef'){ // tách đôi rơi xuống
        [-1,1].forEach(d=>{ const h=el('div','rx-half '+(d<0?'l':'r'), `<span class="rx-e">${pic(o.a[0])}</span>`); h.style.left=(o.x-S/2)+'px'; h.style.top=(o.y-S/2)+'px'; h.style.setProperty('--d', d); field.appendChild(h); setTimeout(()=>h.remove(), 650); });
      }
      drop(o); drawGoal();
      if(!TIMED && hits>=GOAL){ later(finish, 350); return; }
      if(onWant>=3) newWant(now); else if(Math.random()<0.3) say(praise());
    }
    function bad(o, now){
      if(now<o.cool) return; o.cool=now+700;
      miss++; sfx.tap(); animateOnce(o.n,'rx-no'); track(false, null); say([rec(o.a)]);
      if(!hinted){ hinted=true; drawAsk(); }
    }
    const touch=(o, now)=>{ if(ended || o.dead) return; (o.a===want ? good : bad)(o, now); };

    /* chạm (🎈): lấy hình gần ngón tay nhất, vùng chạm rộng hơn hình một chút cho tay bé */
    const P=ev=>{ const r=field.getBoundingClientRect(); return {x:ev.clientX-r.left, y:ev.clientY-r.top}; };
    let last=null;
    const down=ev=>{ if(ended) return; ev.preventDefault(); Hand.clear(); const p=P(ev), now=performance.now();
      if(kind==='tap'){ let best=null, bd=S*0.72; objs.forEach(o=>{ const d=Math.hypot(o.x-p.x, o.y-p.y); if(d<bd){ bd=d; best=o; } }); if(best) touch(best, now); }
      else last=p; };
    /* vuốt (👨‍🍳): đoạn vuốt đi ngang qua hình thì cắt */
    const move=ev=>{ if(ended || kind!=='chef' || !last) return; const p=P(ev), now=performance.now(), dx=p.x-last.x, dy=p.y-last.y, L=dx*dx+dy*dy;
      if(L<16) return;
      const dot=el('i','rx-trail'); dot.style.left=p.x+'px'; dot.style.top=p.y+'px'; field.appendChild(dot); setTimeout(()=>dot.remove(), 260);
      objs.slice().forEach(o=>{ const t=Math.max(0, Math.min(1, ((o.x-last.x)*dx+(o.y-last.y)*dy)/L)); if(Math.hypot(o.x-(last.x+dx*t), o.y-(last.y+dy*t))<S*0.6) touch(o, now); });
      last=p; };
    const up=()=>{ last=null; };
    field.addEventListener('pointerdown', down); field.addEventListener('pointermove', move); field.addEventListener('pointerup', up); field.addEventListener('pointercancel', up);

    function frame(ts){
      if(!live) return; raf=requestAnimationFrame(frame);
      if(document.hidden){ prev=ts; return; }
      const dt=Math.min(50, ts-prev)/1000; prev=ts; t0+=dt*1000;                 // t0 = thời gian đã chơi (không tính lúc tab ẩn)
      size();
      if(ts>=spawnAt && objs.length<MAXO){ spawn(ts); spawnAt=ts+EVERY*(0.8+Math.random()*0.4); }
      for(const o of objs){
        if(o.hold) continue;
        if(kind==='tap'){ o.y+=o.vy*dt; o.sway+=dt*2; o.x+=Math.sin(o.sway)*S*0.25*dt; if(o.y<-S*0.8) drop(o); }
        else { o.vy+=o.g*dt; o.x+=o.vx*dt; o.y+=o.vy*dt; o.r+=o.vr*dt; if(o.vy>0 && o.y>H+S) drop(o); }
        if(!o.dead) place(o);
      }
      objs=objs.filter(o=>!o.dead);
      if(ts-wantAt>(mn?16000:10000)) newWant(ts);
      else if(!hinted && ts-wantAt>4000){ hinted=true; drawAsk(); }
      if(TIMED){ bar.style.width=Math.max(0, 100-t0/DUR*100)+'%'; if(t0>=DUR) finish(); }
    }
    function finish(){
      if(ended) return; ended=true; stop(); stopSpeech();
      field.querySelectorAll('.rx-half,.rx-trail').forEach(n=>n.remove());
      const s = !TIMED ? (hits<GOAL ? 1 : miss<=3 ? 3 : 2)                    // thong thả: xong ván là ít nhất 2 sao
        : hits>=GOAL && miss<=2 ? 3 : hits>=Math.ceil(GOAL*0.6) ? 2 : 1;
      const best=store.get('reflexBest', {}), B = best && typeof best==='object' && !Array.isArray(best) ? best : {};
      const isBest = s>(+B[id]||0); if(isBest){ B[id]=s; store.set('reflexBest', B); }
      const HB=store.get('reflexHits', {}), hb = HB && typeof HB==='object' && !Array.isArray(HB) ? HB : {}, oldH=+hb[id]||0;   // kỷ lục số lần đúng của chính bé (không so với ai)
      if(TIMED && hits>oldH){ hb[id]=hits; store.set('reflexHits', hb); }
      addStar(); sfx.win();
      const line=tr(`${K.done[0]} ${hits} lần!`, `${K.done[1]} ${hits} right!`);
      const res=el('div','rx-result'), card=el('div','rx-card'), row=el('div','rx-stars');
      for(let i=0;i<3;i++){ const st=el('span','rx-star'+(i<s?' on':''),'⭐'); st.style.animationDelay=(0.25+i*0.3)+'s'; row.appendChild(st); }
      card.append(row, el('div','rx-line', line)); if(!recordsOn()){} else if(TIMED && oldH) card.appendChild(el('div','rx-best'+(hits>oldH?' rec':''), hits>oldH ? tr(`🏅 Kỷ lục mới của bé! Lần trước ${oldH} lần.`, `🏅 Your new best! Last time ${oldH}.`) : tr(`🏅 Kỷ lục của bé: ${oldH} lần`, `🏅 Your best: ${oldH}`)));
      else if(isBest && s>1) card.appendChild(el('div','rx-best', tr('🏅 Kỷ lục mới!','🏅 New best!')));
      res.appendChild(card); field.appendChild(res);
      say([praise(), line]);
      later(()=>Reward.showChest(stage, {again: build, home: goHome}), 2400);
    }
    endRound=finish;
    // kiểm thử: chạm / vuốt thật vào một hình đúng (ok) hoặc sai, đặt đứng yên giữa sân
    stage.__reflex={ timed:()=>TIMED, speed:()=> kind==='tap' ? 1/RISE : GRAV, want:()=>want && want[0], score:()=>({hits, miss}), objs:()=>objs.length, end:()=>finish(),
      hit:async ok=>{ const now=performance.now(), a = ok ? want : pool.find(x=>x!==want); size();
        const o=spawn(now, a, {x:W*0.5, y:H*0.5}); objs.forEach(p=>{ if(p!==o && Math.hypot(p.x-o.x,p.y-o.y)<S*1.6){ p.dead=true; p.n.remove(); } }); objs=objs.filter(p=>!p.dead);
        const r=field.getBoundingClientRect(), cx=r.left+o.x, cy=r.top+o.y, F=(t,x,y)=>field.dispatchEvent(new PointerEvent(t,{bubbles:true,cancelable:true,pointerId:1,isPrimary:true,clientX:x,clientY:y}));
        if(kind==='tap'){ F('pointerdown',cx,cy); F('pointerup',cx,cy); } else { F('pointerdown',cx-S,cy); F('pointermove',cx,cy); F('pointermove',cx+S,cy); F('pointerup',cx+S,cy); }
        if(!o.dead){ o.dead=true; o.n.remove(); objs=objs.filter(p=>!p.dead); }
        await new Promise(r2=>setTimeout(r2, 30)); } };

    // lời dẫn ngắn rồi bắt đầu
    want=pick(pool); drawAsk();
    say(tr(K.intro[0], K.intro[1]));
    // bàn tay làm mẫu thao tác trong lúc đọc lời dẫn: 🎈 chạm tại chỗ · 👨‍🍳 vuốt ngang
    if(kind==='tap') Hand.tap(field, {ms:1600}); else { const a=el('i','rx-mark'), b=el('i','rx-mark'); a.style.left='22%'; b.style.left='78%'; field.append(a,b); Hand.drag(a, b, {loops:1, dur:1000}); setTimeout(()=>{ a.remove(); b.remove(); }, 1700); }
    later(()=>{ if(ended) return; live=true; prev=performance.now(); wantAt=prev; spawnAt=prev; sayAsk(); raf=requestAnimationFrame(frame); }, 1700);
  }
  requestAnimationFrame(build);
  return ()=>{ stop(); endRound=()=>{}; };
}
GAMES.tapfast = {ic:'🎈', vi:'Chạm nhanh', en:'Quick tap', bg:'#7fb8c9', mascot:false, start:s=>startReflex(s,'tap')};
GAMES.chef    = {ic:'👨‍🍳', vi:'Đầu bếp nhí', en:'Little chef', bg:'#d9a57b', mascot:false, start:s=>startReflex(s,'chef')};
