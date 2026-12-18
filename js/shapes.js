'use strict';
/* =========================================================
   6. MÀU SẮC & HÌNH KHỐI
   ========================================================= */
/* bố cục 2026-12-14 (1c): lưới học màu/hình lấp vùng – ô vuông to nhất vừa một màn (Mini.cardGrid), không cuộn */
function fitLearnGrid(area, g){ area.classList.remove('scroll'); area.classList.add('lg-fit'); g.classList.add('fitg'); Mini.cardGrid(area, g); }
function learnColors(area){
  area.classList.add('scroll');
  const g=el('div','grid pics');
  SCOLORS.forEach((c,i)=>{
    const b=el('button','cell',`<span class="blob a-jelly" style="background:${c[0]};animation-delay:${-i*0.17}s"></span><span class="pn">${colorName(c)}</span>`);
    b.style.animationDelay=(i*0.04)+'s';
    b.onclick=()=>{
      animateOnce(b,'tapjump');
      zoomCard(`<div class="em a-jelly" style="color:${c[0]}">⬤</div><div class="word" style="color:${c[0]}">${colorName(c)}</div><div class="em ${animOf(c[3])}" style="font-size:min(12vh,90px)">${c[3]}</div>`,
        tr(`Màu ${c[1]}. Màu ${c[1]} như ${c[4]}.`, `${c[2]}. ${c[2]} like ${c[5]}.`));
    };
    g.appendChild(b);
  });
  area.appendChild(g); fitLearnGrid(area, g);
}
function learnShapes(area){
  area.classList.add('scroll');
  const g=el('div','grid pics');
  SHAPES.forEach((s,i)=>{
    const col=SCOLORS[i%SCOLORS.length][0];
    const b=el('button','cell',`<span class="a-jelly" style="display:block;width:62%;height:62%;animation-delay:${-i*0.2}s">${shapeSVG(s[0],col)}</span><span class="pn">${shapeName(s)}</span>`);
    b.style.animationDelay=(i*0.04)+'s';
    b.onclick=()=>{
      animateOnce(b,'tapjump');
      zoomCard(`<div class="a-spin" style="display:inline-block">${shapeSVG(s[0],col)}</div><div class="word">${shapeName(s)}</div><div class="em ${animOf(s[3])}" style="font-size:min(12vh,90px)">${s[3]}</div>`,
        tr(`${s[1]}. Giống ${s[4]}.`, `A ${s[2]}. Like ${s[5]}.`));
    };
    g.appendChild(b);
  });
  area.appendChild(g); fitLearnGrid(area, g);
}
function quizShapes(area){
  const colorOf=id=>SCOLORS.find(c=>c[0]===id);
  const shapeOf=id=>SHAPES.find(s=>s[0]===id);
  quiz(area, {
    pickTarget: r => ({mode: r<4 ? 'color' : r<8 ? 'shape' : 'both', s:pick(SHAPES)[0], c:pick(SCOLORS)[0]}),
    key: t => t.mode==='color' ? t.c : t.mode==='shape' ? t.s : t.s+t.c,
    label: t => t.mode==='color' ? tr('Màu ','Color ')+colorName(colorOf(t.c)) : shapeName(shapeOf(t.s)),
    options: (t, r) => {
      const n = r<10 ? 3 : 4, out=[{s:t.s,c:t.c}];
      const oc=shuffle(SCOLORS.map(c=>c[0]).filter(c=>c!==t.c)), os=shuffle(SHAPES.map(s=>s[0]).filter(s=>s!==t.s));
      for(let i=0;out.length<n;i++){
        if(t.mode==='color') out.push({s:pick(SHAPES)[0], c:oc[i]});
        else if(t.mode==='shape') out.push({s:os[i], c:pick(SCOLORS)[0]});
        else out.push(i===0?{s:t.s,c:oc[0]} : i===1?{s:os[0],c:t.c} : {s:os[i],c:oc[i]});
      }
      return shuffle(out);
    },
    same: (o,t) => t.mode==='color' ? o.c===t.c : t.mode==='shape' ? o.s===t.s : (o.s===t.s && o.c===t.c),
    renderChoice: o => shapeSVG(o.s, o.c),
    renderPrompt: (box,t) => {
      box.append(el('div','hint', t.mode==='shape' ? '🔷' : '🎨'));
      box.append(el('div','ask', t.mode==='color' ? tr('Tìm màu','Find the color') : tr('Tìm hình','Find the shape')));
    },
    onRight: (box,t,b) => { box.innerHTML=''; const d=el('div','hint a-spin'); d.style.width=d.style.height='min(16vh,130px)'; d.innerHTML=shapeSVG(t.s,t.c); box.appendChild(d); },
    askText: t => {
      const c=colorName(colorOf(t.c)), s=shapeName(shapeOf(t.s));
      if(t.mode==='color') return tr(`Bé tìm màu ${c}`, `Find something ${c}`);
      if(t.mode==='shape') return tr(`Bé tìm ${s}`, `Find the ${s}`);
      return tr(`Bé tìm ${s} màu ${c}`, `Find the ${c} ${s}`);
    },
    rightText: t => {
      const c=colorName(colorOf(t.c)), s=shapeName(shapeOf(t.s));
      return tr(`${praise()} ${s} màu ${c}.`, `${praise()} A ${c} ${s}.`);
    },
    wrongText: o => tr(`Đây là ${shapeName(shapeOf(o.s))} màu ${colorName(colorOf(o.c))}. Bé thử lại nhé!`, `That is a ${colorName(colorOf(o.c))} ${shapeName(shapeOf(o.s))}. Try again!`)
  });
}
GAMES.shapes = {ic:'🔷', vi:'Màu & hình', en:'Colors & Shapes', bg:'#4db6ac', maxLevel:2,
  start:s=>tabbed(s,[[tr('🎨 Màu sắc','🎨 Colors'),learnColors],[tr('🔷 Hình khối','🔷 Shapes'),learnShapes],[tr('🎯 Đố bé','🎯 Quiz'),quizShapes]])};
