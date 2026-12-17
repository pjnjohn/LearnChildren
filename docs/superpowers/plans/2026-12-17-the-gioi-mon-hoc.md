# Kế hoạch: Thế giới cho các môn ngoài tiếng Anh (TG0 → TG6)

Ngày: 2026-12-17
Báo cáo gốc: `reports/Thế giới học thu hút bé.md`. Ghi chú: `research_notes/Thế giới học thu hút bé/` (có file:dòng).
Đi cùng kế hoạch lớp 1: `docs/superpowers/plans/2026-12-17-lop-1-cac-mon.md` (V0–V6). Không chen trước bản 188 (Studio).

## Ý chính

- Bé quay lại vì **bạn đồng hành quen mặt**, **được tự chọn**, và **thế giới đổi khác nhờ việc học, như một điều bất ngờ**. Sao, điểm hay chuỗi ngày thì không làm bé quay lại.
- Thế giới là **cửa vào**, kiểu Khan Kids, PBS KIDS, Pok Pok. Không làm thế giới thành **thước đo tiến độ** có khoá tuần tự và tiền ảo, kiểu Prodigy, ABCmouse.
- Toán, Tiếng Việt, Khoa học, Kỹ năng sống hiện là màn đố chung (`gradeGame` → `quiz`):
  - menu chọn 13 lớp (`grade.js:38`);
  - ⭐ mỗi câu đúng (`core.js` khoảng 856–860);
  - âm báo sai và gấu buồn.
- Ngôi làng và Bể cá đã dạy Toán theo lớp, nhưng chưa nối với ➗ Toán.

## Quyết định (theo báo cáo, không hỏi lại trừ mục ghi "chờ chủ dự án")

| Việc | Quyết định |
|---|---|
| Bộ máy | Viết **`js/subject-world.js` mới** theo khuôn `startEnWorld` (`english-world.js:392-666`), dùng tiền tố CSS riêng chưa dùng (tra QUY-TAC §6). **Không sửa `english*.js`**, để không va với các bản tiếng Anh. Chủ đề là dữ liệu `{id, ic, vi, en, lvl, term, order, items, story, scene, play, talk, pal}`. |
| Bản đồ | **Không thêm nơi mới.** Chạm 🏫 thì mở "sân trường" có hai khu lớn: 🏪 Chợ quê (Toán) và 🌳 Gốc đa sân đình (Tiếng Việt). Có góc "Tất cả trò" để không trò nào mất lối vào. Dạng 5 cửa giữ nguyên: hai thế giới là hai ô đứng đầu cửa 🔤, theo mẫu `enworld`. Test `home-map-auto` không phải đổi. |
| Dải thế giới | Thành quả Toán mọc trong ô Ngôi làng sẵn có (sạp chợ, công trình). Tiếng Việt thêm **đúng một ô** "tủ sách gốc đa". Tổng số ô ≤ 5. |
| Thế giới lớn dần | Chủ đề "quen rồi" thì thêm một vật liên quan, hiện ra lần sau bé vào. **Không báo trước "làm N bài để mở".** Không bao giờ héo, mất hay đói khi bé vắng. |
| Sổ "quen rồi" | Tổng quát `EnSeen` thành sổ theo môn và theo mục (vần, phép tính, khái niệm). Ngưỡng n ≥ 10 lần, d ≥ 3 ngày (mầm non) hoặc 4 ngày (lớp 1+). Chỉ bố mẹ xem. Chạy song song với `Review`/`Path`/`CanDo`. |
| Bạn đồng hành | Đề xuất, **chờ chủ dự án duyệt danh sách** trước khi xong TG1; trong lúc chờ dùng danh sách này: Toán 🐷 Heo đất · Tiếng Việt 🐦 Sáo · Khoa học/TNXH 🐃 Trâu · Kỹ năng sống 🐱 Mèo · Nghệ thuật 🦚 Công. Không dùng 🐢 🐰 vì trùng biểu tượng mức khó 🐢🐰🦁 của nút Học tiếp. Cáo 🦊 giữ ở tiếng Anh, gấu 🐻 vẫn là bạn chung. Bạn đồng hành có đời sống riêng (buổi tối buồn ngủ, có món thích) và **không bao giờ níu kéo** ("Đừng đi!", "Bạn buồn lắm"). |
| ⭐ | **Chờ chủ dự án chọn A/B/C.** Báo cáo khuyên B: `addStar()` (`core.js` khoảng 718) vẫn cộng ngầm nhưng không `showStars()`/`Mascot.cheer()`; ẩn bộ đếm ở `index.html:33`, `:40`. Sticker cũ không hỏng. Trong lúc chờ, TG0 chỉ làm phần A (môn học không gọi `addStar`). Khi chủ dự án chọn B thì thêm một commit nhỏ. |
| Tiền đồ chơi ở Chợ quê | Chỉ là nội dung học đếm và đổi chác. **Không bao giờ thưởng khi làm đúng**, không mua được gì ngoài trò chơi. |
| Hoạt cảnh | `EnScene` có tham số ngôn ngữ để làm cảnh tiếng Việt, kịch bản ≤ 5 KB nạp khi mở. Cảnh ngắn, có điểm dừng chờ bé, kết thúc yên tĩnh với 2–3 lựa chọn, **không tự phát cảnh tiếp**. Giọng dùng AIVoice tiếng Việt hoặc giọng máy; **không thêm tệp âm thanh**. |

## TG0 – Bỏ phạt và điểm ở các môn (gộp vào V0)

- `gentle` cho `startMath`, `startViet`, `startScience` và Kỹ năng sống, từ mầm non đến lớp 3. Lớp 4+ dùng gợi ý nhẹ như bản 187.
- Ẩn `<select>` chọn lớp (`grade.js:38-44`) với mầm non đến lớp 3. Đổi lớp ở khu bố mẹ.
- ⭐: phần A ngay, phần B khi chủ dự án chốt.
- Sửa lời sai mang ý phán xét (`lifeskills.js:606`).

## TG1 – Bộ máy và hai thế giới mầm non (sau V1, trước V2)

- `js/subject-world.js`: màn chọn chủ đề hiện như những nơi, có ba cửa Nghe / Chơi / Nói-Đọc. Bạn đồng hành nói. Có bước "gặp" trước khi hỏi, bạn nói nhầm để bé sửa, thế giới lớn dần, lối sang Giờ đi ngủ.
- Sân trường thay trang cửa 🏫.
- **Chợ quê mầm non** (Heo đất): đếm, nhiều – ít, hình, vị trí.
  - Cửa Chơi dùng Đếm số, Bể cá mầm non, `gradeGame` theo chủ đề (`only`).
  - Chủ đề quen thì chợ có thêm sạp, làng có thêm công trình (`Mini.set('vl_…')`).
- **Gốc đa mầm non** (Sáo): nghe âm, đồng dao, truyện cổ.
  - Cửa Nghe dùng `startStories(stage,{story, noQuiz:true})`.
  - Cửa Nói mở thẻ 📢 "Bé đọc to" của Studio (theo mẫu biến `EN_WORLD_TOPIC`), kèm `KidRec`.
- Sổ "quen rồi" theo môn.
- Nhận xét: bé 4 tuổi ở nhà là người dùng thật duy nhất. Coi TG1 là thử nghiệm nhỏ: chủ dự án cho bé chơi rồi báo lại trước khi làm TG2.
- Test `subject-world`:
  - 🏫 mở sân trường có hai khu, mọi trò cũ vẫn có lối vào;
  - không có ⭐, không âm báo sai;
  - không có chữ "làm N bài để mở";
  - bạn đồng hành không có câu níu kéo;
  - dải thế giới ≤ 5 ô;
  - ảnh chụp iPad, điện thoại dọc và điện thoại ngang.

## TG2 – Thế giới Toán lớp 1 HK1 (cùng V2)

- Kho chủ đề V2 viết thẳng theo dạng thế giới môn (`term`/`order`):
  - khung mười bằng rổ trứng, que tính bó chục, tách – gộp;
  - Ngôi làng nhận công trình theo chủ đề;
  - 3–5 hoạt cảnh Toán tiếng Việt, ví dụ "Heo đất có 3 quả cam, Sáo cho thêm 2…", dừng chờ bé chạm;
  - "10 phút cùng con" cho Toán (đếm đồ trong bếp, khung mười bằng hộp trứng, đi chợ thật).

## TG3 – Thế giới Tiếng Việt lớp 1 HK1 (cùng V3)

- Vần theo `term`.
- Sách nhỏ tự đọc (qua `tools/vi_check.mjs`) ở cửa Nghe/Đọc.
- Studio "Bé đọc to" ở cửa Nói.
- Ô tủ sách trên dải thế giới: nhóm vần quen thì tủ có thêm một cuốn.
- "10 phút cùng con" cho Tiếng Việt.

## TG4 – Ruộng lúa và Nhà bà (cùng V4)

- 🌾 **Ruộng lúa – bến sông** (Trâu), cho Khoa học/TNXH: vườn, an toàn nước, Tết quê hương. Ruộng đổi mùa; mở qua 🦁 Khám phá giống cách làm với 🏫.
- 🏠 **Nhà bà** (Mèo), cho Kỹ năng sống: hoạt cảnh tình huống có hai cách làm tốt.
- Bất ngờ theo mùa: Tết (bánh chưng để đếm, mâm ngũ quả để phân loại), Trung thu (rước đèn học hình, màu). Chỉ hiện thêm trong thế giới, không thông báo, không đếm ngày.

## TG5 – HK2 vào cùng thế giới (cùng V5)

- Chợ quê: trục số 0–100, thước cm, lịch.
- Gốc đa: vần âm đệm, đọc lại 3 lần.

## TG6 – Phố lồng đèn (cùng V6)

- 🏮 (Công): "Đề vẽ hôm nay" theo chủ đề vừa học, đàn bài dân gian, tranh treo dọc phố.

## Sau đó

- Mỗi lớp thêm chủ đề vào cùng các thế giới.
- Lớp 4+ chuyển sang kiểu bé lớn: ít lời, trò nhiều màn, xây làng.
- Chuyển tiếng Anh sang bộ máy chung chỉ khi hai bên đã ổn định.

## 12 điều nên làm và những điều không bao giờ làm

Xem bảng trong báo cáo, mục "Mười hai điều nên làm". Không bao giờ:
- nhân vật níu kéo hay làm bé áy náy;
- đếm ngược, "chỉ hôm nay";
- giấu nút thoát;
- mồi lấp lánh kéo bé sang việc khác giữa chừng;
- thưởng ngẫu nhiên;
- chuỗi ngày; thú hay vườn héo, đói khi bé vắng;
- thông báo kéo bé quay lại;
- bảng xếp hạng;
- tiền ảo đổi đồ;
- khoá tuần tự bắt bé "lê" qua bài đã biết;
- gửi dữ liệu hay ghi âm lên mạng.

## Quy tắc chung

- Đọc `QUY-TAC.md` trước.
- Danh sách kiểm QUY-TAC §6: đăng ký 5 chỗ, tăng `APP_VERSION` và `CACHE`, `NEW_GAMES`, test riêng, ảnh chụp trên iPad, điện thoại dọc và điện thoại ngang.
- Emoji Unicode ≤ 12. Mọi chữ có cả tiếng Việt và tiếng Anh. Không chặn giao diện.
- Không thêm tệp âm thanh. Nội dung tự viết, AI viết thì qua chủ dự án duyệt.
- Mỗi bản một commit, chạy toàn bộ test một lần ở cuối đợt, báo cáo tiếng Việt.

## Còn phải kiểm

- Chưa có nghiên cứu đo trực tiếp việc thế giới môn học làm trẻ tự quay lại. Khung văn hoá Việt là đề xuất thiết kế.
- Hoạt cảnh tiếng Việt: phụ đề sáng theo giọng AIVoice tiếng Việt.
- Bản đồ và sân trường trên iPhone ngang.
- Danh sách bạn đồng hành (chủ dự án duyệt).
- Số dòng trong `core.js` có thể lệch vài dòng do phiên khác đang sửa.
