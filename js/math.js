'use strict';
/* đáp án là dấu so sánh: đọc bằng chữ (giọng thu sẵn bỏ ký hiệu nên "Đáp án là >" và "=" trùng nhau) */
function mathAnswerSay(a){ return ({'>':tr('dấu lớn hơn','greater than'), '<':tr('dấu bé hơn','less than'), '=':tr('dấu bằng','equals')})[String(a)] || String(a); }
/* =========================================================
   TOÁN THEO LỚP 1 → 12 (bám chương trình GDPT 2018)
   Mỗi dạng bài là một hàm tự sinh đề + đáp án đúng + 3 phương án nhiễu.
   ========================================================= */
const gcd=(a,b)=>{ a=Math.abs(a); b=Math.abs(b); while(b){ [a,b]=[b,a%b]; } return a; };
const lcm=(a,b)=>a/gcd(a,b)*b;
const fr=(n,d)=>{ if(d<0){ n=-n; d=-d; } const g=gcd(n,d)||1; n/=g; d/=g; return d===1 ? String(n) : `${n}/${d}`; };
const dec=x=>{ const s=String(Math.round(x*1000)/1000); return LANG==='vi' ? s.replace('.',',') : s; };
const sgn=n=>n<0?`(${n})`:String(n);
/* tạo phương án nhiễu quanh đáp án số */
function numOpts(a, spread=3, fmt=String, allowNeg=false){
  const set=new Set([a]); let guard=0;
  while(set.size<4 && guard++<200){
    let v=a+pick([-1,1])*randInt(1,Math.max(3,spread));
    if(!Number.isInteger(a)) v=Math.round((a+pick([-1,1])*randInt(1,Math.max(1,spread))*(a<10?0.1:1))*100)/100;
    if(!allowNeg && v<0) continue;
    set.add(v);
  }
  return {a:fmt(a), opts:[...set].map(fmt)};
}
function strOpts(a, others){
  const set=new Set([a]); others.forEach(x=>{ if(set.size<4 && x!=null) set.add(String(x)); });
  // bù cho đủ 4 phương án: đổi một con số trong đáp án đúng
  const nums=(a.match(/-?\d+/g)||[]).length; let guard=0;
  while(set.size<4 && nums && guard++<60){
    let k=pick([-3,-2,-1,1,2,3]), idx=rnd(nums), j=0;
    set.add(a.replace(/-?\d+/g, m=> (j++===idx) ? String(+m+k) : m));
  }
  return {a, opts:[...set]};
}
const Q=(topic, q, ans, extra={})=>Object.assign({topic, q, a:ans.a, opts:ans.opts}, extra);

const MATH = {
  1: [
    ()=>{ const a=randInt(0,10), b=randInt(0,10-a); return Q(tr('Cộng trong phạm vi 10','Adding within 10'), `${a} + ${b} = ?`, numOpts(a+b,3), {say:tr(`${a} cộng ${b} bằng mấy?`,`What is ${a} plus ${b}?`)}); },
    ()=>{ const a=randInt(1,10), b=randInt(0,a); return Q(tr('Trừ trong phạm vi 10','Subtracting within 10'), `${a} − ${b} = ?`, numOpts(a-b,3), {say:tr(`${a} trừ ${b} bằng mấy?`,`What is ${a} minus ${b}?`)}); },
    ()=>{ const t=randInt(1,8), u=randInt(0,8), v=randInt(0,9-u), w=randInt(0,9-t); const a=t*10+u, b=w*10+v; return Q(tr('Cộng không nhớ trong phạm vi 100','Adding within 100'), `${a} + ${b} = ?`, numOpts(a+b,10), {say:tr(`${a} cộng ${b} bằng mấy?`,`${a} plus ${b}?`)}); },
    ()=>{ const a=randInt(10,99), b=pick([a,randInt(10,99)]); const s=a>b?'>':a<b?'<':'='; return Q(tr('So sánh số','Comparing numbers'), `${a} ☐ ${b}`, {a:s, opts:['>','<','=']}, {say:tr(`So sánh ${a} và ${b}`,`Compare ${a} and ${b}`)}); }
  ],
  2: [
    ()=>{ let a,b; do{ a=randInt(11,89); b=randInt(2,99-a); }while((a%10)+(b%10)<10); return Q(tr('Cộng có nhớ trong phạm vi 100','Adding with regrouping'), `${a} + ${b} = ?`, numOpts(a+b,10), {say:tr(`${a} cộng ${b}`,`${a} plus ${b}`)}); },
    ()=>{ let a,b; do{ a=randInt(20,99); b=randInt(2,a-1); }while((a%10)>=(b%10)); return Q(tr('Trừ có nhớ trong phạm vi 100','Subtracting with regrouping'), `${a} − ${b} = ?`, numOpts(a-b,10), {say:tr(`${a} trừ ${b}`,`${a} minus ${b}`)}); },
    ()=>{ const m=pick([2,5]), k=randInt(1,10); return Q(tr(`Bảng nhân ${m}`,`Times table of ${m}`), `${m} × ${k} = ?`, numOpts(m*k,m), {say:tr(`${m} nhân ${k}`,`${m} times ${k}`)}); },
    ()=>{ const m=pick([2,5]), k=randInt(1,10); return Q(tr(`Bảng chia ${m}`,`Dividing by ${m}`), `${m*k} : ${m} = ?`, numOpts(k,3), {say:tr(`${m*k} chia ${m}`,`${m*k} divided by ${m}`)}); },
    ()=>{ const a=randInt(5,40), b=randInt(3,30); const t=tr(`Lan có ${a} quả táo, mẹ cho thêm ${b} quả. Lan có tất cả bao nhiêu quả táo?`,`Lan has ${a} apples. Mom gives her ${b} more. How many apples does Lan have?`); return Q(tr('Bài toán có lời văn','Word problem'), t, numOpts(a+b,5), {say:t}); }
  ],
  3: [
    ()=>{ const a=randInt(2,9), b=randInt(2,10); return Q(tr('Bảng nhân 2–9','Times tables 2–9'), `${a} × ${b} = ?`, numOpts(a*b,a)); },
    ()=>{ const a=randInt(2,9), b=randInt(2,10); return Q(tr('Bảng chia 2–9','Division tables 2–9'), `${a*b} : ${a} = ?`, numOpts(b,3)); },
    ()=>{ const a=randInt(12,250), b=randInt(2,9); return Q(tr('Nhân với số có một chữ số','Multiply by one digit'), `${a} × ${b} = ?`, numOpts(a*b,b*3)); },
    ()=>{ const a=randInt(100,800), b=randInt(10,999-a); return Q(tr('Cộng trong phạm vi 1000','Adding within 1000'), `${a} + ${b} = ?`, numOpts(a+b,20)); },
    ()=>{ const d=randInt(3,20), r=randInt(2,d); return Q(tr('Chu vi hình chữ nhật','Perimeter of a rectangle'), tr(`Hình chữ nhật dài ${d} cm, rộng ${r} cm. Chu vi = ? (cm)`,`A rectangle is ${d} cm long and ${r} cm wide. Perimeter = ? (cm)`), numOpts(2*(d+r),4), {ex:`P = (${d} + ${r}) × 2 = ${2*(d+r)}`}); }
  ],
  4: [
    ()=>{ const a=randInt(12,99), b=randInt(11,49); return Q(tr('Nhân với số có hai chữ số','Multiply by two digits'), `${a} × ${b} = ?`, numOpts(a*b,a)); },
    ()=>{ const b=randInt(2,9), k=randInt(120,1200); return Q(tr('Chia cho số có một chữ số','Divide by one digit'), `${b*k} : ${b} = ?`, numOpts(k,10)); },
    ()=>{ const d=randInt(3,12), a=randInt(1,d-1), b=randInt(1,d-1); const s=a>b?'>':a<b?'<':'='; return Q(tr('So sánh phân số cùng mẫu','Compare fractions'), `${a}/${d} ☐ ${b}/${d}`, {a:s,opts:['>','<','=']}); },
    ()=>{ const d=randInt(3,12), a=randInt(1,d-2), b=randInt(1,d-1-a); return Q(tr('Cộng phân số cùng mẫu','Add fractions'), `${a}/${d} + ${b}/${d} = ?`, strOpts(`${a+b}/${d}`,[`${a+b}/${d*2}`,`${a*b}/${d}`,`${a+b+1}/${d}`,`${Math.abs(a-b)}/${d}`])); },
    ()=>{ const avg=randInt(10,60), x=randInt(1,9), y=randInt(1,9); const n=[avg-x, avg+y, avg+x-y]; return Q(tr('Trung bình cộng','Average'), tr(`Trung bình cộng của ${n.join(', ')} là?`,`The average of ${n.join(', ')} is?`), numOpts(avg,4), {ex:`(${n.join(' + ')}) : 3 = ${avg}`}); }
  ],
  5: [
    ()=>{ const a=randInt(10,999)/10, b=randInt(10,999)/100; return Q(tr('Cộng số thập phân','Add decimals'), `${dec(a)} + ${dec(b)} = ?`, numOpts(Math.round((a+b)*100)/100,3,dec)); },
    ()=>{ const a=randInt(100,999)/10, b=randInt(10,Math.floor(a*10))/10; return Q(tr('Trừ số thập phân','Subtract decimals'), `${dec(a)} − ${dec(b)} = ?`, numOpts(Math.round((a-b)*100)/100,3,dec)); },
    ()=>{ const a=randInt(11,99)/10, b=randInt(2,9); return Q(tr('Nhân số thập phân với số tự nhiên','Multiply a decimal'), `${dec(a)} × ${b} = ?`, numOpts(Math.round(a*b*100)/100,3,dec)); },
    ()=>{ const p=pick([10,20,25,50,75,5,15,40]), n=pick([20,40,60,80,100,120,200,400]); return Q(tr('Tỉ số phần trăm','Percentages'), tr(`${p}% của ${n} là?`,`${p}% of ${n} is?`), numOpts(p*n/100,5,dec), {ex:`${n} × ${p} : 100 = ${dec(p*n/100)}`}); },
    ()=>{ const a=randInt(2,20)*2, h=randInt(2,15); return Q(tr('Diện tích hình tam giác','Area of a triangle'), tr(`Tam giác có đáy ${a} cm, chiều cao ${h} cm. Diện tích = ? (cm²)`,`A triangle has base ${a} cm and height ${h} cm. Area = ? (cm²)`), numOpts(a*h/2,6), {ex:`S = ${a} × ${h} : 2 = ${a*h/2}`}); },
    ()=>{ const a=randInt(3,15), b=randInt(3,15), h=randInt(1,10)*2; return Q(tr('Diện tích hình thang','Area of a trapezoid'), tr(`Hình thang có hai đáy ${a} cm và ${b} cm, cao ${h} cm. Diện tích = ? (cm²)`,`A trapezoid has bases ${a} cm and ${b} cm, height ${h} cm. Area = ? (cm²)`), numOpts((a+b)*h/2,6), {ex:`S = (${a} + ${b}) × ${h} : 2 = ${(a+b)*h/2}`}); }
  ],
  6: [
    ()=>{ const a=randInt(-20,20), b=randInt(-20,20); return Q(tr('Cộng số nguyên','Adding integers'), `${a} + ${sgn(b)} = ?`, numOpts(a+b,5,String,true)); },
    ()=>{ const a=randInt(-12,12), b=randInt(-12,12); return Q(tr('Nhân số nguyên','Multiplying integers'), `${sgn(a)} × ${sgn(b)} = ?`, strOpts(String(a*b),[String(-a*b),String(a*b+a),String(a+b),String(a*b-b)].filter(x=>x!==String(a*b)))); },
    ()=>{ const g=randInt(2,12), a=g*randInt(2,9), b=g*randInt(2,9); const G=gcd(a,b); return Q(tr('Ước chung lớn nhất','Greatest common divisor'), `ƯCLN(${a}, ${b}) = ?`.replace('ƯCLN',tr('ƯCLN','GCD')), strOpts(String(G),[String(G*2),String(Math.max(1,G/2|0)),String(a*b/G),'1',String(G+1)])); },
    ()=>{ const a=randInt(2,12), b=randInt(2,12); const L=lcm(a,b); return Q(tr('Bội chung nhỏ nhất','Least common multiple'), `${tr('BCNN','LCM')}(${a}, ${b}) = ?`, strOpts(String(L),[String(a*b===L?L*2:a*b),String(L+a),String(gcd(a,b)),String(L*3)])); },
    ()=>{ const b=randInt(2,9), d=randInt(2,9), a=randInt(1,b-1), c=randInt(1,d-1); const ans=fr(a*d+c*b,b*d); return Q(tr('Cộng phân số khác mẫu','Add unlike fractions'), `${a}/${b} + ${c}/${d} = ?`, strOpts(ans,[fr(a+c,b+d),fr(a*d+c*b+1,b*d),fr(a*c,b*d),fr(Math.abs(a*d-c*b)||1,b*d)]), {ex:`= ${a*d}/${b*d} + ${c*b}/${b*d} = ${ans}`}); },
    ()=>{ const a=randInt(2,20), b=randInt(2,9), c=randInt(2,9); return Q(tr('Thứ tự thực hiện phép tính','Order of operations'), `${a} + ${b} × ${c} = ?`, strOpts(String(a+b*c),[String((a+b)*c),String(a+b+c),String(a*b+c)])); }
  ],
  7: [
    ()=>{ const a=randInt(2,9), n=randInt(2,4); return Q(tr('Luỹ thừa','Powers'), `${a}<sup>${n}</sup> = ?`, strOpts(String(a**n),[String(a*n),String(a**(n-1)),String(a**n+a),String(n**a)])); },
    ()=>{ const b=randInt(2,9), c=randInt(2,9), k=randInt(1,9); const a=b*k; return Q(tr('Tỉ lệ thức','Proportions'), `x / ${a} = ${c} / ${b}  ⇒  x = ?`, numOpts(c*k,4), {ex:`x = ${a} × ${c} : ${b} = ${c*k}`}); },
    ()=>{ const r=randInt(2,20); return Q(tr('Căn bậc hai số học','Square roots'), `√${r*r} = ?`, numOpts(r,3)); },
    ()=>{ const A=randInt(30,90), B=randInt(20,150-A); return Q(tr('Tổng ba góc trong tam giác','Angles in a triangle'), tr(`Tam giác ABC có Â = ${A}°, B̂ = ${B}°. Ĉ = ?`,`Triangle ABC: A = ${A}°, B = ${B}°. C = ?`), numOpts(180-A-B,10,v=>v+'°'), {ex:`Ĉ = 180° − ${A}° − ${B}° = ${180-A-B}°`}); },
    ()=>{ const a=randInt(-9,9)||1, b=randInt(1,6), c=randInt(-9,9)||2, d=randInt(1,6); const ans=fr(a*d+c*b,b*d); return Q(tr('Cộng số hữu tỉ','Adding rational numbers'), `${a}/${b} + ${sgn(c)}/${d} = ?`.replace(/\((-?\d+)\)\/(\d+)/,'($1/$2)'), strOpts(ans,[fr(a+c,b+d),fr(a*d-c*b,b*d),fr(-(a*d+c*b),b*d),fr(a*c,b*d)])); }
  ],
  8: [
    ()=>{ const a=randInt(2,9)*pick([1,-1]), x=randInt(-10,10), b=randInt(-20,20); const c=a*x+b; return Q(tr('Phương trình bậc nhất','Linear equations'), `${a}x ${b<0?'−':'+'} ${Math.abs(b)} = ${c}  ⇒  x = ?`, numOpts(x,4,String,true), {ex:`x = (${c} ${b<0?'+':'−'} ${Math.abs(b)}) : ${sgn(a)} = ${x}`}); },
    ()=>{ const [p,q,h]=pick([[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15],[7,24,25]]); return Q(tr('Định lí Pythagore','Pythagorean theorem'), tr(`Tam giác vuông có hai cạnh góc vuông ${p} và ${q}. Cạnh huyền = ?`,`A right triangle has legs ${p} and ${q}. Hypotenuse = ?`), numOpts(h,3), {ex:`√(${p}² + ${q}²) = √${p*p+q*q} = ${h}`}); },
    ()=>{ const a=randInt(1,9); return Q(tr('Hằng đẳng thức','Algebraic identities'), `(x + ${a})² = ?`, strOpts(`x² + ${2*a}x + ${a*a}`,[`x² + ${a*a}`,`x² + ${a}x + ${a*a}`,`x² − ${2*a}x + ${a*a}`,`x² + ${2*a}x + ${2*a}`])); },
    ()=>{ const a=randInt(1,9); return Q(tr('Hằng đẳng thức','Algebraic identities'), `x² − ${a*a} = ?`, strOpts(`(x − ${a})(x + ${a})`,[`(x − ${a})²`,`(x + ${a})²`,`(x − ${a*a})(x + 1)`])); },
    ()=>{ const n=randInt(1,9); return Q(tr('Tính nhanh','Mental math'), `${100+n}² = ?`, strOpts(String((100+n)**2),[String(10000+n*n),String(10000+100*n+n*n),String((100+n)**2+100)]), {ex:`(100 + ${n})² = 10000 + ${200*n} + ${n*n}`}); }
  ],
  9: [
    ()=>{ const p=randInt(-9,9), q=randInt(-9,9); if(p===q) return MATH[9][0](); const s=p+q, m=p*q;
      const eq=`x² ${s>0?'−':'+'} ${Math.abs(s)}x ${m<0?'−':'+'} ${Math.abs(m)} = 0`.replace('+ 0x ','').replace('− 0x ','');
      const A=[Math.min(p,q),Math.max(p,q)].join('; ');
      return Q(tr('Phương trình bậc hai','Quadratic equations'), `${eq}`, strOpts(`x = ${A}`,[`x = ${-p}; ${-q}`.replace(/; (-?\d+)$/,(m0,v)=>'; '+v),`x = ${p+1}; ${q-1}`,`x = ${s}; ${m}`]), {ex:tr(`Δ = ${s*s-4*m}, hai nghiệm ${A}`,`Δ = ${s*s-4*m}, roots ${A}`)}); },
    ()=>{ const x=randInt(-9,9), y=randInt(-9,9); return Q(tr('Hệ hai phương trình','Systems of equations'), `x + y = ${x+y}<br>x − y = ${x-y}`, strOpts(`(${x}; ${y})`,[`(${y}; ${x})`,`(${x+1}; ${y-1})`,`(${-x}; ${y})`]), {ex:`2x = ${2*x} ⇒ x = ${x}, y = ${y}`}); },
    ()=>{ const a=randInt(2,9), b=pick([2,3,5,6,7]); return Q(tr('Căn thức bậc hai','Square roots'), `√${a*a*b} = ?`, strOpts(`${a}√${b}`,[`${b}√${a}`,`${a*a}√${b}`,`${a}√${a*b}`])); },
    ()=>{ const p=randInt(-8,8), q=randInt(-8,8), s=p+q, m=p*q; return Q(tr('Hệ thức Vi-ét','Vieta\'s formulas'), tr(`x² ${s>=0?'−':'+'} ${Math.abs(s)}x ${m<0?'−':'+'} ${Math.abs(m)} = 0 có x₁ + x₂ = ?`,`For x² ${s>=0?'−':'+'} ${Math.abs(s)}x ${m<0?'−':'+'} ${Math.abs(m)} = 0, x₁ + x₂ = ?`), numOpts(s,4,String,true)); }
  ],
  10: [
    ()=>{ const a=pick([1,2,-1,-2]), h=randInt(-5,5), k=randInt(-9,9); const b=-2*a*h, c=a*h*h+k;
      const f=`y = ${a===1?'':a===-1?'−':a}x² ${b<0?'−':'+'} ${Math.abs(b)}x ${c<0?'−':'+'} ${Math.abs(c)}`;
      return Q(tr('Hàm số bậc hai — đỉnh parabol','Quadratic function — vertex'), tr(`${f}. Toạ độ đỉnh?`,`${f}. Vertex?`), strOpts(`(${h}; ${k})`,[`(${-h}; ${k})`,`(${h}; ${-k})`,`(${k}; ${h})`]), {ex:`x = −b/2a = ${h}`}); },
    ()=>{ const n=randInt(4,10), k=randInt(2,Math.min(4,n-1)); let C=1; for(let i=0;i<k;i++) C=C*(n-i)/(i+1); return Q(tr('Tổ hợp','Combinations'), `C(${n}, ${k}) = ?`, strOpts(String(C),[String(C*k),String(n*k),String(C+n)])); },
    ()=>{ const n=randInt(4,9), k=randInt(2,3); let A=1; for(let i=0;i<k;i++) A*=n-i; return Q(tr('Chỉnh hợp','Permutations'), `A(${n}, ${k}) = ?`, strOpts(String(A),[String(A/(k===2?2:6)),String(n**k),String(A+n)])); },
    ()=>{ const T=pick([['sin 30°','1/2'],['cos 60°','1/2'],['sin 60°','√3/2'],['cos 30°','√3/2'],['sin 45°','√2/2'],['tan 45°','1'],['cos 90°','0'],['tan 60°','√3'],['sin 90°','1']]);
      return Q(tr('Giá trị lượng giác','Trig values'), `${T[0]} = ?`, strOpts(T[1],['1/2','√3/2','√2/2','1','0','√3'])); },
    ()=>{ const [p,q,h]=pick([[3,4,5],[6,8,10],[5,12,13],[8,6,10]]); const x1=randInt(-5,5), y1=randInt(-5,5); return Q(tr('Khoảng cách hai điểm','Distance between points'), `A(${x1}; ${y1}), B(${x1+p}; ${y1+q}). AB = ?`, numOpts(h,3)); }
  ],
  11: [
    ()=>{ const u=randInt(-5,10), d=randInt(-4,6)||2, n=randInt(5,15); return Q(tr('Cấp số cộng','Arithmetic sequences'), tr(`u₁ = ${u}, d = ${d}. u${n} = ?`,`u₁ = ${u}, d = ${d}. u${n} = ?`).replace(`u${n}`,`u<sub>${n}</sub>`), numOpts(u+(n-1)*d,Math.abs(d)||3,String,true), {ex:`u<sub>n</sub> = u₁ + (n − 1)d = ${u+(n-1)*d}`}); },
    ()=>{ const u=randInt(1,5), q=pick([2,3,-2]), n=randInt(3,6); return Q(tr('Cấp số nhân','Geometric sequences'), `u₁ = ${u}, q = ${q}. u<sub>${n}</sub> = ?`, strOpts(String(u*q**(n-1)),[String(u*q**n),String(u*q*(n-1)),String(u+q*(n-1))])); },
    ()=>{ const a=pick([2,3,5,10]), k=randInt(-2,4); const v=a**k; const vs = k<0 ? `1/${a**-k}` : String(v); return Q(tr('Lôgarit','Logarithms'), `log<sub>${a}</sub> ${vs} = ?`, numOpts(k,2,String,true)); },
    ()=>{ const a=randInt(-4,5)||1, b=randInt(-6,6), c=randInt(-9,9), x0=randInt(-3,4); return Q(tr('Đạo hàm','Derivatives'), `f(x) = ${a}x² ${b<0?'−':'+'} ${Math.abs(b)}x ${c<0?'−':'+'} ${Math.abs(c)}. f′(${x0}) = ?`, numOpts(2*a*x0+b,4,String,true), {ex:`f′(x) = ${2*a}x ${b<0?'−':'+'} ${Math.abs(b)}`}); },
    ()=>{ const T=pick([['sin x','cos x'],['cos x','−sin x'],['eˣ','eˣ'],['ln x','1/x'],['x³','3x²'],['√x','1/(2√x)']]); return Q(tr('Đạo hàm cơ bản','Basic derivatives'), `(${T[0]})′ = ?`, strOpts(T[1],['cos x','−sin x','eˣ','1/x','3x²','1/(2√x)','sin x'])); }
  ],
  12: [
    ()=>{ const a=randInt(1,6)*2, b=randInt(-5,8), k=randInt(1,4); return Q(tr('Tích phân','Integrals'), `∫<sub>0</sub><sup>${k}</sup> (${a}x ${b<0?'−':'+'} ${Math.abs(b)}) dx = ?`, numOpts(a*k*k/2+b*k,5,String,true), {ex:`[${a/2}x² ${b<0?'−':'+'} ${Math.abs(b)}x]₀^${k} = ${a*k*k/2+b*k}`}); },
    ()=>{ const T=pick([['x²','x³/3 + C'],['cos x','sin x + C'],['sin x','−cos x + C'],['eˣ','eˣ + C'],['1/x','ln|x| + C'],['x³','x⁴/4 + C']]); return Q(tr('Nguyên hàm','Antiderivatives'), `∫ ${T[0]} dx = ?`, strOpts(T[1],['x³/3 + C','sin x + C','−cos x + C','eˣ + C','ln|x| + C','x⁴/4 + C','2x + C','cos x + C'])); },
    ()=>{ const T=pick([[tr('Gieo một con xúc xắc. Xác suất ra mặt chẵn?','Roll a die. Probability of an even number?'),'1/2'],[tr('Gieo một con xúc xắc. Xác suất ra mặt 6?','Roll a die. Probability of a 6?'),'1/6'],
       [tr('Tung 2 đồng xu. Xác suất cả hai mặt ngửa?','Toss 2 coins. Probability of two heads?'),'1/4'],[tr('Gieo một con xúc xắc. Xác suất ra số lớn hơn 4?','Roll a die. Probability of more than 4?'),'1/3'],
       [tr('Rút 1 lá từ 52 lá bài. Xác suất ra lá Át?','Draw 1 card from 52. Probability of an ace?'),'1/13']]);
      return Q(tr('Xác suất','Probability'), T[0], strOpts(T[1],['1/2','1/6','1/4','1/3','1/13','2/3'])); },
    ()=>{ const [p,q,r,d]=pick([[1,2,2,3],[2,3,6,7],[1,4,8,9],[2,6,9,11],[4,4,7,9]]); const x=randInt(-3,3), y=randInt(-3,3), z=randInt(-3,3); return Q(tr('Khoảng cách trong không gian Oxyz','Distance in 3D'), `A(${x}; ${y}; ${z}), B(${x+p}; ${y+q}; ${z+r}). AB = ?`, numOpts(d,3)); },
    ()=>{ const a=pick([1,2,3]), h=randInt(-4,4), k=randInt(-9,9); const b=-2*a*h, c=a*h*h+k; return Q(tr('Giá trị nhỏ nhất của hàm số','Minimum value'), `f(x) = ${a===1?'':a}x² ${b<0?'−':'+'} ${Math.abs(b)}x ${c<0?'−':'+'} ${Math.abs(c)}. min f(x) = ?`, numOpts(k,4,String,true), {ex:`f′(x) = 0 ⇔ x = ${h}; f(${h}) = ${k}`}); }
  ]
};
const LEVELS = ['mn',1,2,3,4,5,6,7,8,9,10,11,12];
const levelName = l => l==='mn' ? tr('Mầm non (3–5 tuổi)','Preschool (3–5)') : tr(`Lớp ${l}`,`Grade ${l}`) + (l<=5?tr(' · Tiểu học',' · Primary'):l<=9?tr(' · THCS',' · Middle school'):tr(' · THPT',' · High school'));

/* =========================================================
   KIỂU CÂU MỚI CHO TOÁN 1–5 (js/formats.js): kéo vào, ghép cặp, xếp thứ tự, tìm, phân nhóm
   ========================================================= */
const distinct=(n, gen)=>{ const s=new Set(); let g=0; while(s.size<n && g++<500) s.add(gen()); return [...s]; };
const nearTiles=(ans, cand)=>{ const s=new Set([String(ans)]); for(const c of shuffle(cand.map(String))){ if(s.size>=3) break; s.add(c); } return [...s]; };
const asc=a=>a.slice().sort((x,y)=>x-y);
const tOrder=(nums, show=String, topic=tr('Xếp thứ tự','Ordering'))=>({fmt:'order', topic, key:'order:'+nums.join(','), items:asc(nums).map(show),
  ask:tr('Bé chạm các số theo thứ tự từ bé đến lớn nhé!','Tap the numbers from smallest to biggest!')});
const tMatch=(pairs, topic)=>({fmt:'match', topic, key:'match:'+pairs.map(p=>p[0]).sort().join(','), pairs,
  ask:tr('Bé nối mỗi phép tính với kết quả đúng nhé!','Match each sum with its answer!')});
const tBlank=(q, ans, others, topic, ask)=>({fmt:'drag', topic, key:'drag:'+q, q, answer:[String(ans)], tiles:nearTiles(ans, others), ask});
const MATH_TASKS = {
  1: [
    ()=>{ const n=randInt(11,50); return {fmt:'sticks', topic:tr('Que tính','Counting sticks'), key:'sticks:'+n, n, start:[0,0],
      ask:tr(`Bé lấy que tính làm số ${n} nhé! Mỗi bó là một chục.`, `Make ${n} with sticks! Each bundle is ten.`),
      rightSay:tr(`${n} gồm ${Math.floor(n/10)} chục và ${n%10} đơn vị`, `${n} is ${Math.floor(n/10)} tens and ${n%10} ones`)}; },
    ()=>{ const a=randInt(0,9), b=randInt(0,10-a), c=a+b; return tBlank(`${a} + ☐ = ${c}`, b, [b+1,b-1,b+2].filter(x=>x>=0&&x<=10), tr('Điền số còn thiếu','Missing number'),
      tr(`${a} cộng mấy bằng ${c}? Bé kéo số vào ô trống nhé!`,`${a} plus what makes ${c}? Drag the number into the box!`)); },
    ()=>tMatch(distinct(4,()=>randInt(2,10)).map(s=>{ const a=randInt(1,s-1); return [`${a} + ${s-a}`, String(s)]; }), tr('Cộng trong phạm vi 10','Adding within 10')),
    ()=>tOrder(distinct(4,()=>randInt(0,20))),
    ()=>{ const N=randInt(3,6); let ns; do{ ns=distinct(6,()=>randInt(0,10)); }while(ns.filter(x=>x>N).length<1 || ns.filter(x=>x<=N).length<2);
      return {fmt:'find', topic:tr('So sánh số','Comparing numbers'), key:`find:>${N}:`+asc(ns).join(','), move:'float',
        scene:ns.map(x=>({e:`<span class="fball">${x}</span>`, ok:x>N, say:num(x)})),
        ask:tr(`Bé chạm vào các quả bóng có số lớn hơn ${N} nhé!`,`Tap the balloons with numbers bigger than ${N}!`)}; }
  ],
  2: [
    ()=>{ const a=randInt(1,8)*10+randInt(5,9), b=randInt(10-a%10, 9), n=a+b;
      return {fmt:'sticks', topic:tr('Cộng có nhớ với que tính','Carrying with sticks'), key:'sticks:'+a+'+'+b, n, start:[Math.floor(a/10), a%10], carry:true,
        ask:tr(`Có ${a} que tính. Bé thêm ${b} que nữa nhé! Đủ mười que lẻ thì bó thành một chục.`, `There are ${a} sticks. Add ${b} more! Ten loose sticks make one bundle.`),
        rightSay:tr(`${a} cộng ${b} bằng ${n}`, `${a} plus ${b} is ${n}`)}; },
    ()=>{ const n=randInt(51,99); return {fmt:'sticks', topic:tr('Que tính','Counting sticks'), key:'sticks:'+n, n, start:[0,0],
      ask:tr(`Bé lấy que tính làm số ${n} nhé!`, `Make ${n} with sticks!`), rightSay:tr(`${n} gồm ${Math.floor(n/10)} chục và ${n%10} đơn vị`, `${n} is ${Math.floor(n/10)} tens and ${n%10} ones`)}; },
    ()=>{ let a,b; do{ a=randInt(11,79); b=randInt(2,99-a); }while((a%10)+(b%10)<10); const c=a+b;
      return tBlank(`${a} + ☐ = ${c}`, b, [b+10,b-10,b+1,b-1].filter(x=>x>0), tr('Điền số còn thiếu','Missing number'),
        tr(`${a} cộng mấy bằng ${c}? Bé kéo số vào ô trống nhé!`,`${a} plus what makes ${c}?`)); },
    ()=>{ const m=pick([2,5]); return tMatch(distinct(4,()=>randInt(1,10)).map(k=>[`${m} × ${k}`, String(m*k)]), tr(`Bảng nhân ${m}`,`Times table of ${m}`)); },
    ()=>{ let ns; do{ ns=distinct(6,()=>randInt(1,50)); }while(!ns.some(x=>x%2===0) || !ns.some(x=>x%2)); 
      return {fmt:'group', topic:tr('Số chẵn, số lẻ','Even and odd'), key:'group:chanle:'+asc(ns).join(','),
        groups:[{name:tr('Số chẵn','Even'),ic:'🟦'},{name:tr('Số lẻ','Odd'),ic:'🟧'}], items:ns.map(x=>({e:String(x), g:x%2})),
        ask:tr('Bé kéo số chẵn vào giỏ số chẵn, số lẻ vào giỏ số lẻ nhé!','Drag even numbers to Even and odd numbers to Odd!')}; },
    ()=>tOrder(distinct(4,()=>randInt(0,100)))
  ],
  3: [
    ()=>{ const b=randInt(2,9), a=randInt(2,10); return tBlank(`☐ × ${b} = ${a*b}`, a, [a+1,a-1,a+2].filter(x=>x>0), tr('Tìm thừa số','Missing factor'),
      tr(`Số nào nhân ${b} bằng ${a*b}? Bé kéo vào ô trống nhé!`,`What times ${b} makes ${a*b}?`)); },
    ()=>{ const ps=[]; const used=new Set(); let g=0; while(ps.length<4 && g++<200){ const a=randInt(2,9), b=randInt(2,9), div=Math.random()<0.4;
        const L=div?`${a*b} : ${a}`:`${a} × ${b}`, R=String(div?b:a*b); if(used.has(R)||ps.some(p=>p[0]===L)) continue; used.add(R); ps.push([L,R]); }
      return tMatch(ps, tr('Nhân, chia trong bảng','Times and division tables')); },
    ()=>tOrder(distinct(4,()=>randInt(100,999)))
  ],
  4: [
    ()=>{ const d=randInt(5,12), ns=asc(distinct(4,()=>randInt(1,d-1))); return {...tOrder(ns, n=>`${n}/${d}`, tr('So sánh phân số','Comparing fractions')), key:`order:frac${d}:`+ns.join(','),
      ask:tr('Bé chạm các phân số theo thứ tự từ bé đến lớn nhé!','Tap the fractions from smallest to biggest!')}; },
    ()=>{ const ps=[]; const used=new Set(); let g=0; while(ps.length<4 && g++<200){ const a=randInt(2,99), f=pick([10,100,1000]); const R=String(a*f); if(used.has(R)) continue; used.add(R); ps.push([`${a} × ${f}`, R]); }
      return tMatch(ps, tr('Nhân với 10, 100, 1000','Multiplying by 10, 100, 1000')); },
    ()=>{ let ns; do{ ns=distinct(6,()=>randInt(10,200)); }while(!ns.some(x=>x%3===0) || !ns.some(x=>x%3)); 
      return {fmt:'group', topic:tr('Dấu hiệu chia hết cho 3','Divisible by 3'), key:'group:chia3:'+asc(ns).join(','),
        groups:[{name:tr('Chia hết cho 3','Divisible by 3'),ic:'✅'},{name:tr('Không chia hết cho 3','Not divisible by 3'),ic:'❌'}], items:ns.map(x=>({e:String(x), g:x%3===0?0:1})),
        ask:tr('Bé kéo mỗi số vào đúng giỏ: chia hết cho 3 hay không chia hết cho 3.','Sort the numbers: divisible by 3 or not.')}; }
  ],
  5: [
    ()=>{ const ns=distinct(4,()=>randInt(1,999)/100); return {...tOrder(ns, dec, tr('So sánh số thập phân','Comparing decimals')),
      ask:tr('Bé chạm các số thập phân theo thứ tự từ bé đến lớn nhé!','Tap the decimals from smallest to biggest!')}; },
    ()=>{ const ps=[]; const used=new Set(); let g=0; while(ps.length<4 && g++<200){ const p=pick([10,20,25,50,75,5,40]), n=pick([20,40,60,80,100,200,400]);
        const R=dec(p*n/100); if(used.has(R)||ps.some(x=>x[0]===`${p}% ${tr('của','of')} ${n}`)) continue; used.add(R); ps.push([`${p}% ${tr('của','of')} ${n}`, R]); }
      return tMatch(ps, tr('Tỉ số phần trăm','Percentages')); },
    ()=>{ const a=randInt(10,99)/10, b=randInt(1,99)/10, c=Math.round((a+b)*10)/10;
      return tBlank(`${dec(a)} + ☐ = ${dec(c)}`, dec(b), [dec(Math.round((b+0.1)*10)/10), dec(Math.round((b+1)*10)/10), dec(Math.round(Math.abs(b-1)*10)/10)], tr('Cộng số thập phân','Adding decimals'),
        tr('Bé kéo số thích hợp vào ô trống nhé!','Drag the right number into the box!')); }
  ]
};

function startMath(stage){
  gradeGame(stage, {bank:MATH, tasks:MATH_TASKS, grades:[1,2,3,4,5,6,7,8,9,10,11,12],
    say: (q,g) => g<=2 ? (q.say||'') : '',
    sayRight: (q,g) => g<=2 ? [tr(`Đáp án là ${mathAnswerSay(q.a)}`,`The answer is ${mathAnswerSay(q.a)}`)] : ''});
}
GAMES.math = {ic:'➗', vi:'Toán theo lớp', en:'Math by grade', bg:'#26a69a', start:startMath, minLevel:1};
