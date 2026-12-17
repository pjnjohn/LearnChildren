# Studio của bé: micro và các nút không chạy trên iPad

Ngày 2026-12-17. Điều tra chỉ đọc mã và chạy thử. Không sửa file nào của dự án. Mã đã xem là commit 31716ec6 (Bản 186), cộng các thay đổi chưa commit của phiên khác. Các thay đổi đó (core.js, main.js, english.js, app.css, sw.js lên v187) **không đụng tới Studio**.

Tình huống chủ dự án báo:
- iPad mở app từ biểu tượng trên màn hình chính (chế độ app riêng, không có thanh Safari).
- Camera chạy, có hình.
- Nút 🎤 micro và các nút của Studio không phản hồi.

---

## 1. Tóm tắt dễ hiểu

- **Trên máy tính, Studio chạy đúng hết.** Tôi giả lập iPad ngang, iPad dọc, điện thoại dọc, điện thoại ngang và chạm thật vào từng nút. Mọi nút đều mở được: ⏺ quay (đếm 3-2-1 rồi quay), 📚 thẻ học, 💃 nhảy, 🎞️ thư viện, 🎤 micro (sáng viền đỏ), các thẻ và món đồ trong khay. Không có lỗi JS. Không có lớp nào che nút. Hai bài test Studio có sẵn (`studio-fix186`, `mini-studio-cam`) đều đạt. Vậy lỗi chỉ xảy ra trên iPad (Safari/WebKit), hoặc chỉ xảy ra sau một thao tác nào đó.
- **Camera chạy nghĩa là phần lớn Studio đã nạp đúng.** Không phải lỗi bản cũ hay lỗi nạp file.
- **Nghi vấn chính cho "các nút không chạy":** bốn nút ⏺ 📚 💃 🎞️ dùng chung một điều kiện. Máy quay của Studio phải đang ở trạng thái "rảnh". Nếu một lần bấm quay bị trục trặc giữa chừng trên iPad, trạng thái kẹt lại. Từ đó cả bốn nút **im lặng không làm gì** và không báo gì. Chỉ thoát Studio rồi vào lại mới hết.
- **Nghi vấn chính cho "micro không chạy":** có ba điểm cộng dồn.
  1. App luôn đặt âm thanh của iPad ở chế độ "chỉ phát nhạc" (để nghe được cả khi gạt nút im lặng). Theo chuẩn, ở chế độ này micro bị ngắt.
  2. Tiếng micro không vào clip trực tiếp mà đi vòng qua bộ trộn âm thanh (Web Audio). iPad hay làm bộ trộn này "ngủ" khi micro vừa bật. Studio chỉ đánh thức khi nó ở trạng thái "tạm dừng", không đánh thức khi ở trạng thái "bị ngắt", nên tiếng bé không vào clip.
  3. Camera và micro được xin riêng hai lần. iPad đôi khi làm camera khựng lại khi micro bật. Studio khi đó tự mở lại camera, và việc mở lại có thể làm mất micro.
- **Chưa tái hiện được trên iPad thật.** Ở đây không có iPad. Các nguyên nhân dưới đây dựa trên đọc mã, tài liệu chuẩn và báo lỗi WebKit. Việc nên làm trước tiên: thêm một màn **"🔧 Kiểm tra Studio"** trong khu bố mẹ. Màn này hiện trạng thái thật trên iPad, để biết chắc nguyên nhân nào đúng (mục 4).

---

## 2. Nguyên nhân, bằng chứng và cách sửa

### A. Bốn nút ⏺ 📚 💃 🎞️ thoát im lặng khi máy quay không "rảnh"
**Mức độ: cao. Khớp nhất với "các icon không chạy". Đã xác nhận bằng đọc mã. Chưa thấy trên Chrome.**

Bằng chứng:
- `js/studio.js:465`: `recPress()` có `if(r.state!=='idle') return;`. Chỉ `'rec'` (đang quay, để dừng) là được xử lý riêng.
- `js/studio.js:557`: `libOpen()` có `if(!this.root || (this.rec && this.rec.state!=='idle')) return;`
- `js/studio-plan.js:48`: `StudioCards.pick()` có `if(!S.root || (S.rec && S.rec.state!=='idle') || ...) return;`
- `js/studio-dance.js:36`: `StudioDance.open()` có `if(this.live || !S.root || (S.rec && S.rec.state!=='idle')) return;`. Hơn nữa, nếu `StudioDance.live` kẹt `true` thì 💃 cũng chết.
- Nút 🎤 không phụ thuộc trạng thái này. Đó là lý do mục B và C tách riêng.

Các đường làm trạng thái kẹt, không bao giờ về `'idle'`:
1. `js/studio.js:475-476` trong `recBegin()`: `st.canvas.captureStream(30)` và `stream.addTrack(t.clone())` nằm **ngoài** try. Nếu iPad ném lỗi ở đây, `rec.state` đứng mãi ở `'count'`. Khi đó ⏺ 📚 💃 🎞️ chết hết. Số 3-2-1 đã ẩn nên bé không thấy gì.
2. `js/studio.js:490-493`: `state` được đặt `'rec'` **trước** khi gọi `mr.start(500)`, và lệnh này cũng không có try. Nếu `start` ném lỗi (MediaRecorder của iOS với luồng canvas + tiếng Web Audio), hẹn giờ dừng `r.stop` không được tạo. Nút đỏ hiện "đang quay" mãi. 📚 💃 🎞️ chết cho tới khi bé bấm ⏺ lần nữa.
3. `review()`, `StudioVoice.attach()`, `StudioCards.onClip()` ném lỗi trong `finish` thì trạng thái đứng ở `'saving'`.
4. `StudioDance.close()` không chạy hết thì `StudioDance.live` kẹt `true`.

Mọi lỗi trên đều im lặng, vì app không có nơi ghi lỗi trên máy.

Cách sửa (đề xuất cho phiên làm):
- Bọc toàn bộ `recBegin()` trong try/catch. Lỗi thì dừng mọi track, `r.big=false; this.size();`, đặt `this.rec={state:'idle', mime:''}` và chuyển sang chụp ảnh (`snap()`), kèm một dòng `note` nhẹ: "Máy này chưa quay được clip, mình chụp ảnh nhé!". Không âm báo sai.
- Đặt `state='rec'` **sau** khi `mr.start()` chạy được. Bọc `mr.start` trong try.
- Thêm "người gác": nếu `rec.state` ở `'count'` quá 5 giây, hoặc ở `'saving'` quá 6 giây mà không có lớp xem lại, thì tự `recCancel()` và về `'idle'`. Kiểm trong `loop()` là đủ, không tốn gì.
- Khi bấm một nút mà trạng thái không rảnh: đừng `return` im lặng. Nếu đang xem lại thì bỏ qua. Nếu đang kẹt thì gọi người gác rồi làm tiếp.
- Ghi mọi lỗi bắt được vào nhật ký trên máy (mục 4).

### B. App đặt âm thanh iPad ở chế độ "playback", trong khi micro cần "play-and-record"
**Mức độ: cao với iPad iOS 16.4 trở lên. Xác nhận bằng đọc mã và chuẩn W3C. Cần kiểm trên máy.**

Bằng chứng:
- `js/core.js:96`: `mediaSession()` đặt `navigator.audioSession.type='playback'`. Hàm này chạy ở cú chạm đầu tiên (`unlockAudio`, `core.js:116`) và mỗi lần quay lại app (`reviveAudio`, `core.js:126`).
- `js/studio.js:454`: `micOn()` gọi `getUserMedia({audio:true})` mà **không** đổi kiểu phiên âm thanh.
- Chuẩn Audio Session (W3C) ghi với track micro: "If audioSession.[[type]] is not play-and-record or auto, end track". Nghĩa là ở kiểu `playback`, micro có thể bị ngắt.
- Một kỹ sư WebKit (Youenn Fablet) cho biết đặt `playback` không giúp gì khi đang thu micro. MDN và các ví dụ trong chuẩn đều đặt `play-and-record` trước khi gọi `getUserMedia`.
- Đây cũng là lý do giọng AI bị nhỏ đi khi micro mở (bản 186 đã phải "nâng giọng AI").

Cách sửa:
- Trong `micOn()`: trước `getUserMedia` thì `try{ if(navigator.audioSession) navigator.audioSession.type='play-and-record'; }catch(e){}`.
- Trong `micOff()` và lúc rời Studio: trả về `'playback'`.
- Trong `mediaSession()` (core.js): **không** đặt lại `'playback'` khi `Studio.mic` đang mở (kiểm `typeof Studio==='object' && Studio.mic`). Nếu không, mỗi cú chạm lại tắt micro.
- Đo lại xem nhạc Studio còn nghe đủ to không. Nếu không, giữ cách "giọng AI nhỏ thì nâng lên" của bản 186.

### C. Tiếng micro đi vòng qua Web Audio. AudioContext của Studio bị "interrupted" thì không được đánh thức
**Mức độ: trung bình–cao, ứng với "micro bật nhưng clip không có tiếng bé". Xác nhận bằng đọc mã và báo lỗi WebKit.**

Bằng chứng:
- `js/studio.js:456`: micro nối vào `A.dest` (`createMediaStreamSource(s).connect(A.dest)`). `js/studio.js:476`: clip lấy tiếng từ `A.dest`. Nếu AudioContext của Studio không chạy, clip câm, thanh âm lượng 👂 đứng yên, và nhạc nền cũng tắt.
- `js/studio.js:631`: chỉ đánh thức khi `A.ctx.state==='suspended'`. Safari còn có trạng thái riêng `'interrupted'`, rất hay gặp khi micro vừa bật vì iOS đổi phiên âm thanh. core.js đã biết chuyện này (`core.js:100-102, 109`) nhưng AudioContext của Studio thì không có `onstatechange`.
- `js/studio.js:299`: chỉ có `tune()` gọi `resume()`.
- Báo lỗi WebKit liên quan: [172261](https://bugs.webkit.org/show_bug.cgi?id=172261) (createMediaStreamSource gọi trễ thì ra nút câm), [239996](https://bugs.webkit.org/show_bug.cgi?id=239996) (iOS 15.4–15.5: AudioContext tạo trước thì vào/ra đều câm), [244203](https://bugs.webkit.org/show_bug.cgi?id=244203) (lệch 44,1/48 kHz làm hỏng bản thu).

Cách sửa:
- Ở `audioOn()`: gắn `ctx.onstatechange=()=>{ if(ctx.state!=='running' && ctx.state!=='closed') ctx.resume().catch(()=>{}); }`.
- Ở `js/studio.js:631`: đổi `==='suspended'` thành `!=='running'`.
- Trong `micOn()`: ngay sau `getUserMedia` thì `await A.ctx.resume()` rồi mới `createMediaStreamSource`, gọi ngay, không để trễ.
- Đường dự phòng: lúc bắt đầu quay, nếu AudioContext không ở `'running'` hoặc 👂 không thấy tiếng trong 2 giây đầu, thêm **thẳng** track micro (`this.mic.getAudioTracks()[0].clone()`) vào `stream` của MediaRecorder thay cho tiếng từ `A.dest`. Clip vẫn có tiếng bé (có thể mất nhạc), và tiếng micro vẫn không phát ra loa.
- Không nối micro vào `ctx.destination` (tránh hú). Giữ nguyên quy tắc này.

### D. Xin camera và micro riêng hai lần, rồi camera tự mở lại làm mất micro
**Mức độ: trung bình. Đọc mã cộng hành vi đã biết của iOS. Cần kiểm trên máy.**

Bằng chứng:
- `js/studio.js:38` xin camera với `audio:false`. `js/studio.js:454` xin micro bằng một lần gọi riêng.
- iOS dùng một phiên chụp chung. Thêm micro có thể làm track video phát `mute` một lúc.
- `js/studio.js:56`: `onmute` dẫn tới `camLost`. `js/studio.js:67`: sau 1,5 giây vẫn mute thì `camOff()` + `camOn()`, tức là gọi `getUserMedia` video lần nữa. Lần gọi mới có thể làm mute hoặc ngắt track micro. Micro không có `onended`/`onmute` nên nút 🎤 vẫn sáng đỏ mà không thu gì.
- Nếu đang quay, `camLost` còn huỷ clip (`studio.js:61`).

Cách sửa:
- Khi bật micro: gọi **một lần** `getUserMedia({video:{facingMode:'user',…}, audio:true})`. Thay `state.stream` và `this.mic` bằng hai track của luồng mới, rồi dừng luồng video cũ. Khi tắt micro thì chỉ `stop()` track audio.
- Hoặc: trong 3 giây sau khi bật micro thì bỏ qua `mute` của camera.
- Gắn `onended`/`onmute` cho track micro. Mất micro thì bỏ viền đỏ và hiện `note` nhẹ "Micro nghỉ rồi, con bấm 🎤 lần nữa nhé".

### E. Phản hồi của nút 🎤 dễ gây hiểu nhầm
**Mức độ: thấp, nhưng làm chủ dự án khó biết micro có chạy hay không.**
- `js/studio.js:453`: câu gợi ý "🎤 Micro bật…" hiện **trước** khi biết có xin được quyền. Nếu iPad từ chối hoặc treo, bé vẫn thấy "Micro bật".
  Sửa: chỉ hiện câu này sau khi `getUserMedia` thành công.
- Ngoài thẻ học thì không có gì cho biết micro "nghe thấy".
  Sửa: hiện thanh 👂 nhỏ cạnh nút 🎤 khi micro mở (dùng lại `StudioCards.frame` / analyser).

### F. Đã loại trừ hoặc ít khả năng
- **Lớp phủ che nút:** đo `elementFromPoint` tại tâm từng nút ở 4 kích thước màn hình đều trúng nút. Theo `css/studio.css`, `.sd-ctl` có `z-index:7`. Các lớp nằm trên nó đều nhìn thấy được (`.sd-review`/`.sd-libv` 10, `.sdd-safe` 11, `.sdk-fin` 12) hoặc có `pointer-events:none` (`.sd-count`, `.sd-flash`, `.sd-pal`, `.sd-wait`). Lớp toàn màn hình của app (`#fx`, `#mascot`, `.hand`…) đều `pointer-events:none`.
- **Chạm bị chặn:** cả app chỉ chặn `gesturestart` (`js/main.js:308`). Không có `touchend` nào `preventDefault`.
- **Cú pháp mới mà Safari cũ chưa hiểu** (lookbehind, `??=`, `.at()`…): không có trong `js/studio*.js`.
- **Service worker giữ JS cũ:** ít khả năng. `sw.js` đổi tên bộ nhớ mỗi bản (v186 đã commit), và camera chạy là phần mới đã nạp. Bố mẹ vẫn nên xem số bản trong khu bố mẹ (`APP_VERSION`, phải là "2026-12-17 · 186" hoặc mới hơn).
- **Quyền camera/micro trong app trên màn hình chính:** iOS 13.4+ cho phép, và camera đã chạy. Nhưng iOS hỏi quyền micro **riêng**, và trong chế độ app riêng thường hỏi lại mỗi lần mở app. Nếu lỡ bấm "Không cho phép" thì phải đóng hẳn app rồi mở lại.

---

## 3. Đã kiểm những gì

| Kiểm | Kết quả |
|---|---|
| Script giả lập (Chrome headless, camera/micro giả, chạm thật bằng touch) ở iPad ngang 1024×768, iPad dọc 768×1024, điện thoại 390×844, điện thoại ngang 844×390 | Mọi nút chạy, không lỗi JS, `elementFromPoint` trúng mọi nút, 🎤 → `Studio.mic` live, có viền đỏ |
| Chạy không có cờ tự phát âm thanh (gần với giới hạn của iOS) | Vẫn chạy (cú chạm ▶ đầu đã mở khoá âm thanh) |
| `node tests/integration.mjs studio-fix186` | ✅ đạt |
| `node tests/integration.mjs mini-studio-cam` | ✅ đạt |

Script và ảnh chụp nằm trong thư mục tạm, không thuộc repo: `C:\Users\admin\AppData\Local\Temp\claude\s\078687912416\scratchpad\repro.mjs` và `studio-*.png`.

Không tái hiện được trên Chrome. Vậy cần thông tin từ chính iPad (mục 4 và 5).

---

## 4. Đề xuất làm trước: màn "🔧 Kiểm tra Studio" trong khu bố mẹ

Không phải mở Web Inspector trên Mac. Bố mẹ chụp màn hình gửi lại là đủ. Màn này hiện:
- Số bản (`APP_VERSION`), có đang ở chế độ app riêng không (`navigator.standalone`), phiên bản iOS (từ UA).
- `navigator.audioSession.type`, `actx.state` (core) và `Studio.audio.ctx.state`.
- `Studio.rec.state`, `StudioDance.live`, có `Studio.mic` không và trạng thái từng track (`readyState`/`muted`).
- `Studio.recMime()`, `MediaRecorder.isTypeSupported('video/mp4')`, có `captureStream` không.
- **10 lỗi gần nhất của Studio:** bọc `window.onerror` / `unhandledrejection` cùng các `catch` trong `micOn`, `recBegin`, `finish`, `keep`, ghi vào `localStorage` (giới hạn 10 dòng, mỗi dòng ≤ 200 ký tự). Chỉ lưu trên máy, không gửi đi đâu.
- Nút "Thử micro 3 giây": xin micro, hiện thanh âm lượng, ghi 3 giây rồi phát lại qua `<audio>`. Có hai lựa chọn: đi thẳng (giống KidRec) và qua Web Audio (giống Studio), để so hai đường.

Việc này không chặn giao diện, không phát âm báo, chỉ có ở khu bố mẹ.

---

## 5. Chủ dự án tự kiểm trên iPad (5 phút)

1. **Số bản:** vào khu bố mẹ, xem dòng phiên bản có phải "2026-12-17 · 186" (hoặc mới hơn) không. Nếu cũ hơn: mở app khi có mạng, đợi 10 giây, đóng hẳn app (vuốt lên khỏi danh sách đa nhiệm) rồi mở lại.
2. **Quyền:** Cài đặt → Quyền riêng tư & Bảo mật → Micro. Với app trên màn hình chính, quyền nằm theo Safari: Cài đặt → Safari → Micro (và Camera) → chọn "Hỏi" hoặc "Cho phép". Sau đó đóng hẳn app rồi mở lại. Khi bấm 🎤, iPad phải hỏi quyền micro (khác với lần hỏi quyền camera).
3. **So với chỗ thu âm khác:** mở **Truyện cười** hoặc **Đồng dao** → chạm 🎤 thu giọng → nghe lại. Hoặc khu bố mẹ → thu giọng bố mẹ.
   - Ở đó thu được mà Studio không → lỗi nằm ở đường Web Audio của Studio (mục C/D).
   - Ở đó cũng không thu được → do quyền hoặc chế độ âm thanh (mục B), hoặc do iPad.
4. **Xác định nút nào chết, lúc nào:** mở Studio mới (thoát ra vào lại). Chưa bấm gì, thử ngay 📚 rồi 🎞️.
   - Nếu chạy được, rồi chỉ chết **sau khi bấm ⏺ quay** → đúng mục A (máy quay kẹt).
   - Nếu chết ngay từ đầu → báo lại kèm ảnh chụp màn hình.
   - Chạm thử một món trong khay (mũ, tai): món đó có hiện lên không?
5. **Thử trong Safari thường** (không qua biểu tượng màn hình chính), cùng địa chỉ. Nếu Safari thường chạy mà app riêng không → lỗi riêng của chế độ app trên màn hình chính.
6. Thử cả khi **gạt nút im lặng** và khi không gạt.

---

## 6. Danh sách test cho phiên làm

Test tự động mới, chạy được trên Chrome:
- `studio-stuck`:
  - Giả `HTMLCanvasElement.prototype.captureStream` ném lỗi → bấm ⏺ → sau ≤ 5 giây `rec.state==='idle'`, chuyển sang chụp ảnh hoặc có `note` nhẹ, 📚/🎞️/💃 vẫn mở được, không có lỗi JS chưa bắt.
  - Giả `MediaRecorder.prototype.start` ném lỗi → như trên.
  - Đặt `rec.state='count'` rồi chờ người gác → về `'idle'`.
- `studio-mic-session`:
  - Giả `navigator.audioSession={type:'playback'}` → `micOn(true)` → `type==='play-and-record'` trước khi gọi `getUserMedia`.
  - `micOff()` → `'playback'`.
  - Gọi `unlockAudio()` lúc micro đang mở không đặt lại `'playback'`.
- `studio-ac-interrupted`: giả `Studio.audio.ctx.state='interrupted'` → pointerdown trong Studio gọi `resume()`. Có `onstatechange`.
- `studio-mic-direct`: AudioContext không `'running'` lúc quay → luồng MediaRecorder có track audio lấy thẳng từ micro. Micro không nối vào `ctx.destination`.
- `studio-mic-lost`: phát `ended` trên track micro → nút 🎤 bỏ `on`, có `note` nhẹ, không âm báo sai.
- `studio-mic-hint`: câu "Micro bật" chỉ hiện sau khi `getUserMedia` thành công.
- Chạy lại `studio-fix186`, `mini-studio-cam`, `mini-studio-*`.

Kiểm tay trên iPad (bắt buộc, vì Chrome không giả được WebKit):
- Cả hai cách mở: app trên màn hình chính và Safari thường.
- Bật 🎤 → quay 10 giây có nói → xem lại phải nghe tiếng bé và nhạc.
- Bật 🎤 khi camera đang chạy → hình không đứng, không hiện "Camera nghỉ một chút" quá 2 giây.
- Bấm ⏺ → quay xong → Giữ lại → 📚 💃 🎞️ vẫn mở được.
- Gạt im lặng → bật lại → vẫn đúng.
- Đưa app ra nền rồi quay lại → 🎤 vẫn chạy (hoặc báo nhẹ để bé bấm lại).

---

## 7. Điều chưa chắc

- Mục B dựa trên chuẩn W3C và lời kỹ sư WebKit. Cách WebKit làm thật (ngắt hẳn track hay chỉ đổi kiểu phiên âm thanh) cần đo trên iPad. Màn kiểm tra ở mục 4 sẽ cho biết.
- Chưa có tài liệu xác nhận đúng chỗ nào trong `recBegin` làm iOS ném lỗi (mục A). Mới biết chắc là **nếu** ném thì các nút chết im lặng. Sửa theo mục A thì an toàn dù nguyên nhân gốc là gì.
- Chưa biết phiên bản iOS của iPad nhà mình. `navigator.audioSession` chỉ có từ iOS 16.4. Máy cũ hơn thì mục B không áp dụng.

Nguồn:
- [W3C Audio Session (bản nháp)](https://w3c.github.io/audio-session/)
- [MDN – AudioSession.type](https://developer.mozilla.org/docs/Web/API/AudioSession/type)
- [WebKit bug 264473](https://bugs.webkit.org/show_bug.cgi?id=264473), [WebKit bug 282939](https://bugs.webkit.org/show_bug.cgi?id=282939)
- [WebKit bug 172261](https://bugs.webkit.org/show_bug.cgi?id=172261), [WebKit bug 239996](https://bugs.webkit.org/show_bug.cgi?id=239996), [WebKit bug 244203](https://bugs.webkit.org/show_bug.cgi?id=244203)
- [webkit-unassigned, 3/2024](https://lists.webkit.org/pipermail/webkit-unassigned/2024-March/1153986.html)
