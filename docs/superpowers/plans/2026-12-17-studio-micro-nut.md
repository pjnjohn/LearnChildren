# Kế hoạch: Studio – micro và các nút không chạy trên iPad (mở từ màn hình chính)

Ngày: 2026-12-17

**Ưu tiên: làm trước L0/P0/R0 và mọi bản tiếng Anh có ghi âm bài nói** (N7, J6, L/M, P/Q, R/S).

## Chủ dự án báo

- Máy: iPad, app mở từ biểu tượng trên màn hình chính (PWA chạy riêng, không qua tab Safari). **Camera vẫn chạy.**
- Lỗi 1: nút micro 🎤 không chạy. Lỗi này vẫn còn sau Bản 186.
- Lỗi 2: các nút của Studio không chạy, gồm ⏺/📸, 📚, 💃, 🎤, 🎞️, có thể cả khay đồ.
- Bản 186 (31716ec6) đã sửa phần micro:
  - micro bật sau khi đọc mẫu (`micLater`);
  - vặn nhỏ nhạc khi giọng mẫu đọc (`duck`);
  - báo nhẹ khi micro không mở được (`micOn(user)`).

  Sau đó lỗi vẫn còn, nên **phải tìm nguyên nhân trên máy thật trước khi sửa tiếp**.

Một phần nghiên cứu (chỉ đọc mã, chạy thử trên máy tính) đang ghi vào `reports/Studio micro và nút không chạy.md`. Có báo cáo đó thì đọc kèm. Nếu báo cáo chỉ ra nguyên nhân khác kế hoạch này, làm theo báo cáo.

## Nguyên nhân nghi ngờ (đã thấy trong mã, chưa xác nhận trên iPad)

1. **Xin micro bằng một lần `getUserMedia({audio:true})` riêng, sau khi camera đã chạy** (`js/studio.js` khoảng dòng 38 và 454).
   - Trên iOS, nhất là PWA mở từ màn hình chính, lần xin thứ hai hay bị từ chối, treo, hoặc làm track cũ bị tắt tiếng.
   - Cách chắc chắn hơn: xin **một lần `{video, audio}`** khi mở camera (nếu bố mẹ cho micro). Track tiếng để `enabled=false` cho tới khi bé bật 🎤. Nút 🎤 chỉ bật/tắt `enabled`, không xin quyền lần nữa.
2. **`micOn` trả về im lặng khi `!this.live`.** Nó lấy stream xong lại tắt ngay mà không báo (dòng 455).
3. **AudioContext của Studio được tạo trong `tune()` khi mở Studio**, tức là chưa có cú chạm nào.
   - Trên iOS, context đó ở trạng thái `suspended`. `pointerdown` ở root có gọi `resume()`, nhưng nếu resume thất bại hoặc context bị đóng hay mở lại, thì nhạc, micro vào clip và quay clip đều câm.
   - Cần: tạo hoặc resume context **trong chính handler `click`/`pointerup` của nút**, rồi kiểm `ctx.state==='running'`.
4. **Nút không phản hồi.** Một trong các khả năng sau:
   - có lớp phủ che `.sd-ctl` (z-index 7): overlay thẻ học, finale, thư viện, dance, note, phần tử full-screen chưa bị gỡ;
   - handler ném lỗi trước khi làm gì;
   - một lỗi ở `loop()` hay `faceStart()` làm treo luồng chính;
   - `touch`/`pointer` bị `preventDefault` ở phần tử cha làm mất `click`.
5. **Service worker giữ JS cũ.** `CACHE` hiện là `be-hoc-vui-v187`. Cần kiểm iPad đã nhận bản mới chưa: khu bố mẹ có hiện số bản không.

## S1. Trang "🩺 Kiểm tra Studio" trong khu bố mẹ (làm đầu tiên)

Mục đích: chủ dự án chụp màn hình gửi lại, để biết đúng nguyên nhân trên iPad thật mà không cần máy Mac.

- Nút trong khu bố mẹ, chỉ người lớn thấy. Bấm thì chạy và hiện từng dòng chữ, chạy ngầm, không chặn giao diện:
  - số bản app, tên `CACHE` service worker đang dùng, chế độ `standalone` (`navigator.standalone`, `display-mode`);
  - `isSecureContext`, có `mediaDevices.getUserMedia`, có `MediaRecorder`, kết quả `recMime()`, `MediaRecorder.isTypeSupported` cho mp4/webm;
  - trạng thái quyền camera và micro (`navigator.permissions` nếu có);
  - thử xin `{video, audio}` một lần: thành công hay tên lỗi (`NotAllowedError`, `NotReadableError`…), số track; thử bật/tắt `enabled`; tắt stream ngay sau đó;
  - tạo AudioContext trong cú bấm: `state` trước và sau `resume()`;
  - 10 lỗi JS gần nhất (`window.onerror` và `unhandledrejection`), chỉ lưu trên máy, có giới hạn.
- Thêm **chế độ chẩn đoán Studio** (bố mẹ bật):
  - vào Studio thì mỗi lần chạm in nhỏ ở góc: phần tử nằm trên cùng tại điểm chạm (`elementFromPoint`), và handler nút có chạy không;
  - tắt chế độ thì hết.
- Không gửi gì ra ngoài. Ngoài lỗi, không gửi telemetry nào khác.

## S2. Sửa micro (theo kết quả S1, mặc định làm cách chắc chắn)

- `camOn()`: khi `settings.studioMic!==false`, xin **`{video:{…}, audio:{echoCancellation:true, noiseSuppression:true}}` trong một lần**.
  - Track tiếng `enabled=false` cho tới khi bé bật micro.
  - Nếu xin chung thất bại vì micro, thử lại chỉ `{video}` để camera vẫn chạy, rồi báo nhẹ "Micro chưa được cho phép…".
- `micOn(user)`:
  - Nếu stream đã có track tiếng: `track.enabled=true`, nối `createMediaStreamSource` vào `A.dest` một lần (không ra loa), bật class `.on`.
  - Nếu chưa có track tiếng: **gỡ stream cũ và xin lại `{video, audio}`** trong cú bấm, không xin audio riêng.
  - Mọi nhánh thất bại đều báo nhẹ bằng `note`, không im lặng. Bỏ nhánh `!this.live` tắt stream mà không báo.
- `micOff`: `track.enabled=false`, giữ track để lần sau bật ngay.
- Thẻ tiếng Anh (`micLater`): sau khi đọc mẫu thì chỉ bật `enabled`, không xin quyền mới. Như vậy không còn bị iOS hạ loa giữa chừng.
- Nhắc bố mẹ khi quyền bị từ chối, viết đúng cho PWA màn hình chính: "Cài đặt → Quyền riêng tư → Micro / Camera, hoặc Cài đặt → Safari → Micro → Cho phép; nếu vẫn không được, xoá biểu tượng rồi thêm lại vào màn hình chính".

## S3. Âm thanh Studio luôn được đánh thức bằng cú chạm

- Không tạo AudioContext trong `startStudio`/`tune()` trước cú chạm đầu. Hoặc nếu tạo, thì trong handler của **mọi nút** gọi `A.ctx.resume()` trước khi làm việc chính, và đợi `running`.
- Nếu context đã `closed` (sau `audioOff`), tạo mới. Tham chiếu cũ (`_micSrc`, `dest`) phải nối lại.
- Quay clip: trước `MediaRecorder.start` kiểm có track tiếng hoặc track nhạc. Nếu không có, vẫn quay hình, báo nhẹ một lần.

## S4. Các nút luôn bấm được

- Mỗi handler nút bọc `try/catch`. Lỗi thì ghi vào danh sách lỗi của S1 và báo nhẹ, không để một nút hỏng kéo các nút khác.
- Rà mọi overlay của Studio:
  - thẻ học, finale, thư viện, dance, cine, `sd-note`, `sd-count`, `sd-pal`, khay;
  - overlay đã đóng phải `remove()` hoặc `pointer-events:none`;
  - không phần tử nào trùm lên `.sd-ctl` khi nó đang hiện;
  - khi thẻ học hay dance đang mở, các nút nào bị ẩn hay khoá thì phải hiện rõ là đang khoá, không phải "bấm không ăn".
- Dùng `click` (hoặc `pointerup`) cho nút. Không `preventDefault` ở `pointerdown`/`touchstart` của phần tử cha chứa nút. Canvas `onDown` chỉ xử lý khi điểm chạm nằm trên canvas.
- `loop()`, `faceStart()`, Worker: lỗi không được làm treo luồng chính. Nếu face worker lỗi thì tắt hiệu ứng mặt, Studio vẫn bấm được.

## S5. Test

- Test mới `studio-controls` (Playwright/WebKit có cờ fake media; mở rộng `tests/integration.mjs`), với khung iPad dọc và ngang, iPad mini và điện thoại:
  - tại tâm mỗi nút ⏺ 📚 💃 🎤 🎞️ và các tab khay: `elementFromPoint` phải là chính nút đó;
  - bấm từng nút: handler chạy, không có lỗi console;
  - lặp lại khi thẻ học đang mở, sau khi đóng thẻ học, sau dance, sau thư viện, sau finale;
  - 🎤: bật thì track tiếng `enabled=true` và class `.on`, tắt thì ngược lại, **không gọi `getUserMedia` lần thứ hai** khi stream đã có tiếng;
  - giả lập `getUserMedia` audio bị từ chối: camera vẫn chạy, có `note`, không ném lỗi;
  - AudioContext bị `suspended`: bấm nút thì `resume()` được gọi trong handler.
- Giữ test `studio-fix186` qua.
- **Thử tay trên iPad thật (mở từ màn hình chính) trước khi báo xong:**
  1. mở 🩺 Kiểm tra Studio, chụp màn hình;
  2. vào Studio, bấm lần lượt mọi nút;
  3. bật 🎤, quay 5 giây, xem lại có tiếng con;
  4. thẻ 📚 Bé nói tiếng Anh: nghe giọng mẫu rõ, sau đó micro bật;
  5. 💃 nhảy cùng bạn có nhạc;
  6. đóng mở Studio 3 lần liên tiếp.

## Quy tắc

- Không âm báo sai, không mặt buồn. Không chặn giao diện, việc nặng chạy ngầm.
- Tiếng micro chỉ vào clip, không ra loa (tránh hú). Bản ghi chỉ lưu trên máy.
- Không thêm tệp âm thanh.
- Một commit, chạy toàn bộ test một lần ở cuối, báo cáo tiếng Việt. Ghi rõ phần nào đã thử trên iPad thật, phần nào chưa.
