# Kế hoạch: Thế giới tiếng Anh hấp dẫn hơn (TA0 → TA4)

Ngày: 2026-12-18
Báo cáo: `reports/Thế giới tiếng Anh hấp dẫn hơn.md`. Ghi chú có file:dòng: `research_notes/Thế giới tiếng Anh hấp dẫn hơn/`.
Liên quan: `docs/superpowers/plans/2026-12-17-the-gioi-mon-hoc.md` (⭐ ẩn toàn app theo phương án B).

## Ý chính

- Phần học đã đúng nghiên cứu. Còn thiếu những điều làm bé tự quay lại:
  - cáo chưa có đời sống riêng;
  - nội dung mầm non cạn sau 1–3 buổi;
  - thế giới "lớn dần" ở chỗ bé không thấy.
- Trẻ học từ lượt đáp qua lại đúng lúc (Roseberry 2014, Xu 2022), không học từ video quay sẵn.
- Hát và chant giúp nhớ từ ngang nhau, nên chant đọc bằng giọng Piper là đúng hướng.
- Nhịp nhanh làm trẻ 4 tuổi kém tập trung ngay sau khi xem (Lillard & Peterson 2011): giữ nhịp chậm.
- Máy nghe giọng trẻ nhỏ sai rất nhiều, nên chỉ dùng để biết "bé có nói", không bao giờ để chấm đúng sai.

## Thứ tự

1. TA0 đã gửi gấp, đi cùng Bản 188 hoặc ngay sau.
2. TA1 làm cùng V0, vì cùng ẩn ⭐ và bỏ phạt.
3. TA2 và TA3 làm sau TG1.
4. TA4 làm sau TA3 và sau khi đo trên iPad.
5. Nội dung từ lớp 2 trở lên vẫn theo các kế hoạch đã có (F/G, H/I…).

## TA0. Khẩn (đã gửi phiên làm mã)

- Cửa 🎤 Nói mở camera Studio dù bố mẹ chưa bật: `english-world.js` `talk()` gọi `openGame('studio')`, trong khi `core.js:32` mặc định tắt.
- Sửa:
  - Khi Studio tắt, cửa Nói chạy vòng nói không camera (cáo nói mẫu, chờ bé), hoặc ẩn cửa.
  - `openGame` từ chối trò đang bị tắt.
  - Test: công tắc tắt thì không gọi `getUserMedia`.
- Nút chỉ có chữ ở "nói nhầm" và "Gặp từ": thêm `enwPic(c)`.
- "Nói nhầm" có 5 lượt rồi kết thúc yên tĩnh.

## TA1. Sửa nhỏ, đổi trải nghiệm lớn

- Thêm `enwPic(c)` vào mọi nút chọn còn chỉ có chữ (`english-world.js:332`, `:603`, `:612`, `:645`).
- "Nói nhầm": chấm `ewdots`, kết thúc yên tĩnh với 2–3 lựa chọn, biểu tượng 🙊 đổi thành cáo.
- **Giữ bé trong thế giới.** Với mầm non và lớp 1, thay "Trò Tiếng Anh" bằng các vòng chọn tranh sẵn có (`fun()`, `pairs()`, `lfind()`). Hoặc mở `gradeGame` với cờ "từ thế giới":
  - ẩn `<select>`, ⭐, 🎁;
  - cáo thay gấu;
  - lọc theo chủ đề;
  - 🏠 thoát về `enworld`, không về bản đồ.
- Bật `KidRec` cho truyện `enworld` (`stories.js:206`, thêm vào điều kiện `own`).
- ⭐ ẩn theo phương án B: làm chung với V0, không làm hai lần.
- **Giọng:**
  - Mỗi buổi chỉ dùng một giọng: nếu giọng AI chưa nạp xong khi buổi bắt đầu thì cả buổi dùng giọng máy, buổi sau mới dùng giọng AI. Không đổi giọng giữa chừng.
  - Có chỉ báo nhỏ "đang chuẩn bị giọng" trong khu bố mẹ.
  - **Tải giọng AI (khoảng 83 MB) – chốt 2026-12-18 (chủ dự án giao phiên nghiên cứu quyết): hỏi bố mẹ trước.** Lần đầu mở, hiện một câu ngắn chỉ người lớn đọc: "Tải giọng đọc hay (83 MB, nên dùng Wi-Fi)" hoặc "Dùng giọng có sẵn của máy". Chưa chọn thì dùng giọng máy, không chặn bé chơi. Đổi lựa chọn được ở khu bố mẹ. Tải chạy nền, không chặn giao diện. Giữ cả hai giọng Mỹ và Anh khi đã tải.
- **Kỹ thuật:**
  - `cv.width=0` khi dừng hoạt cảnh; dừng vẽ lại khi cảnh đứng yên;
  - `EnSeen` đọc một lần mỗi màn rồi cache;
  - `EnBed.pick` xét học kỳ.
- Bé lớp 4–5: ẩn chủ đề mầm non, không đọc chậm mặc định.
- Test `enworld-ta1`:
  - mọi nút chọn trong thế giới đều có tranh;
  - "nói nhầm" dừng sau 5 lượt;
  - từ thế giới, 🏠 về `enworld`;
  - không đổi giọng giữa buổi;
  - không có ⭐.

## TA2. Nội dung mầm non và thế giới lớn dần

- **5 chủ đề mầm non mới** từ kho từ có sẵn `ENG_MN_X`: Family, Toys, Food, Feelings, Shapes. Mỗi chủ đề có:
  - truyện;
  - chant đọc theo nhịp, gọi–đáp, dừng 3–4 giây chờ bé;
  - một hoạt cảnh.

  Danh sách chủ đề đã chốt 2026-12-18. Truyện, chant, cảnh vẫn qua `en_check` và **chủ dự án duyệt nội dung trước khi commit**.
- Gắn 10 đồng dao tiếng Anh sẵn có vào các chủ đề hợp.
- **Thế giới lớn dần ở chỗ bé thấy:**
  - đưa các bạn nhỏ lên màn 3 cửa, dùng con vật hay nhân vật `CAST` thay biểu tượng chủ đề;
  - thêm một ô tiếng Anh trên dải màn chính (tổng ≤ 5 ô, xem kế hoạch thế giới môn học);
  - khi có bạn mới, cáo nói một câu như một điều bất ngờ, không báo trước.
- Phản hồi cụ thể ("Con chỉ đúng con mèo đang ngủ rồi") thay cho lời khen chung.

## TA3. Đời sống của cáo, sổ sưu tầm, giờ ngủ

- **Lời chào theo giờ:** tối thì cáo ngáp, nền `night`, động tác `sleep`, gợi ý nghỉ.
- **Gọi tên bé:** dùng `settings.callName`.
- **Nhắc lại:** nhắc một từ hôm qua, lấy từ `EnSeen`.
- **Khách lạ theo mùa:** dịp Noel và Tết có khách lạ, dùng `CAST`/`BGS`, không thông báo.
- **"Bạn tiếng Anh":** một người bạn chỉ nói tiếng Anh, có tranh đi kèm. Cáo vẫn nói hai thứ tiếng để hướng dẫn và an ủi.
- **"Vườn của cáo":** cảnh lưu bằng `Mini.set` như làng và bể cá. Mỗi từ quen thêm một vật vào vườn. Không phần trăm, không ô trống, không bao giờ héo.
- **Giờ đi ngủ:** đưa hoạt cảnh vào Giờ đi ngủ (Bản E còn ghi chưa làm, `TAI-LIEU-DU-AN.md` khoảng dòng 425).
- Không bao giờ: cáo níu kéo ("Đừng đi!"), đếm ngược, chuỗi ngày, tự phát cảnh tiếp.

## TA4. "Nói cùng Cáo" bậc 1

- **Cách chạy:** Silero VAD (khoảng 0,6–2 MB ONNX) chạy trong Worker, dùng chung onnxruntime-web của Piper. Âm thanh vào qua AudioWorklet.
- **Vòng nói:** cáo nói mẫu, dựng tai chờ khoảng 5 giây.
  - Nghe thấy bé nói thì cáo đáp một câu ấm áp.
  - Bé im lặng thì cáo vui vẻ nói mẫu lại.
  - Bé luôn chạm được để đi tiếp.
- **Quyền riêng tư:** tắt sẵn, bố mẹ bật. Không lưu âm thanh, không gửi đi đâu. Có dấu hiệu rõ "cáo đang nghe".
- **Micro trên iOS:** giữ một luồng micro suốt phiên nói. Đặt `audioSession` `play-and-record` như Bản 188. iPad có thể hỏi lại quyền mỗi lần mở app, việc này là bình thường.
- **Không bao giờ:** chấm phát âm, nói "Try again!", dùng `webkitSpeechRecognition`, dùng Whisper nghe trọn câu, gửi âm thanh lên máy chủ.
- **Trước khi bật cho bé:** đo độ trễ và RAM trên iPad A12–A14.
- **Bậc sau:**
  - Bậc 2 "Tiếng vọng": phát lại giọng bé ngay sau giọng mẫu, không lưu.
  - Bậc 3 chọn bằng từ khoá: chỉ làm khi số đo cho phép.
- Test: giả lập sự kiện VAD.

## Quy tắc chung

- Đọc `QUY-TAC.md` trước.
- Không tạo hay tải tệp âm thanh (.mp3/.wav…): Piper đọc trong máy, giữ cả hai giọng Mỹ và Anh.
- Emoji Unicode ≤ 12. Không chặn giao diện.
- Mỗi bản một commit. Chạy toàn bộ test một lần ở cuối đợt. Báo cáo tiếng Việt.

## Đã chốt 2026-12-18

1. ~~Hỏi bố mẹ trước khi tải giọng AI 83 MB.~~ **Chủ dự án thay (Bản 197):** giọng AI chưa có thì tự tải ngầm, `settings.enAIDl` đã bỏ.
2. 5 chủ đề mầm non: Family, Toys, Food, Feelings, Shapes.
