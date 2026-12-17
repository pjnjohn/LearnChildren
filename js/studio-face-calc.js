'use strict';
/* =========================================================
   🎬 STUDIO – đọc khuôn mặt từ 478 điểm của MediaPipe (bản 166)
   Dùng ở js/studio-face-worker.js (Worker) và nạp thường trên trang (để test).
   Vào: L = mảng điểm {x,y} 0–1 của khung camera CHƯA lật; W, H = cỡ khung; bs = {tên: điểm 0–1} nét mặt của MediaPipe (có thể thiếu).
   Ra (toạ độ 0–1 đã lật gương):
     x, y = giữa hai mắt; w = bề rộng mặt / W; rot = góc nghiêng;
     yaw = quay trái/phải (radian, dương = mũi sang phải màn hình); pitch = ngẩng/cúi (dương = cúi);
     pts = {nose, lipTop, mouth, cheekL, cheekR, chin, top, eyeL, eyeR};
     ex = {mouth, blink, smile}: mức há miệng, nhắm mắt, cười (0–1). Có nét mặt của MediaPipe thì dùng, không thì tính từ điểm.
   ========================================================= */
function studioFaceCalc(L, W, H, bs){
  const P=i=>({x:1-L[i].x, y:L[i].y}), D=(a,b)=>Math.hypot((a.x-b.x)*W, (a.y-b.y)*H), cl=(v,a,b)=>Math.max(a, Math.min(b, v)), mid=(a,b)=>({x:(a.x+b.x)/2, y:(a.y+b.y)/2});
  let a=P(33), b=P(263); if(a.x>b.x){ const t=a; a=b; b=t; }   // a: mắt bên trái màn hình
  let c1=P(234), c2=P(454); if(c1.x>c2.x){ const t=c1; c1=c2; c2=t; }
  const fw=D(c1, c2), eye=mid(a, b), nose=P(1), chin=P(152);
  let cL=P(205), cR=P(425); if(cL.x>cR.x){ const t=cL; cL=cR; cR=t; }
  const t=(nose.x-c1.x)/Math.max(1e-6, c2.x-c1.x), yaw=Math.asin(cl((t-0.5)*2, -0.95, 0.95));
  const r=(nose.y-eye.y)/Math.max(1e-6, chin.y-eye.y), pitch=cl((r-0.45)*2.2, -1, 1);
  // nét mặt
  const g=k=>bs && typeof bs[k]==='number' ? bs[k] : null;
  const open=D(P(13), P(14))/fw, ear=(D(P(159), P(145))/Math.max(1e-6, D(P(33), P(133))) + D(P(386), P(374))/Math.max(1e-6, D(P(263), P(362))))/2;
  const mouth = g('jawOpen')!=null ? cl((g('jawOpen')-0.05)/0.45, 0, 1) : cl((open-0.03)/0.13, 0, 1);
  const blink = g('eyeBlinkLeft')!=null ? cl(((g('eyeBlinkLeft')+g('eyeBlinkRight'))/2-0.25)/0.45, 0, 1) : cl((0.24-ear)/0.14, 0, 1);
  const smile = g('mouthSmileLeft')!=null ? cl(((g('mouthSmileLeft')+g('mouthSmileRight'))/2-0.2)/0.5, 0, 1) : cl((D(P(61), P(291))/fw-0.42)/0.1, 0, 1);
  return {x:eye.x, y:eye.y, w:fw/W, rot:Math.atan2((b.y-a.y)*H, (b.x-a.x)*W), yaw, pitch,
    pts:{nose, lipTop:P(0), mouth:mid(P(13), P(14)), cheekL:cL, cheekR:cR, chin, top:P(10), eyeL:a, eyeR:b},
    ex:{mouth, blink, smile}};
}
if(typeof self!=='undefined') self.studioFaceCalc=studioFaceCalc;
