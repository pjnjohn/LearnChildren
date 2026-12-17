# Kế hoạch: Mầm non các môn (MN0 → MN4)

Ngày: 2026-12-18
Báo cáo: `reports/Mầm non các môn trọng tâm.md`. Ghi chú có file:dòng: `research_notes/Mầm non các môn trọng tâm/`.
Chỉ ghi những việc mà V0, TG0, TA1 chưa có (xem `2026-12-17-lop-1-cac-mon.md`, `2026-12-17-the-gioi-mon-hoc.md`, `2026-12-18-the-gioi-tieng-anh-hap-dan.md`).

## Ý chính

- App đang đối xử với bé 3–5 tuổi như một học sinh nhỏ:
  - có menu chọn lớp;
  - đáp án bằng chữ;
  - sai thì có âm báo;
  - app tự chơi tiếp mãi.
- Phần hợp tuổi nhất là Đóng vai, nhưng 21/29 trò bị giấu sau "➕ Thêm trò".
- Văn bản mới nhất (CV 5385/2026) yêu cầu "không dạy trước chương trình lớp Một, không gây áp lực học tập". Chương trình thí điểm (QĐ 388/2026) lấy vui chơi và trải nghiệm làm chủ đạo, không xếp loại trẻ.

## Quyết định (phiên nghiên cứu chốt, chủ dự án đã giao quyền quyết)

| Việc | Quyết định |
|---|---|
| Studio | Vẫn tắt sẵn, có cổng bố mẹ. Khu bố mẹ có thẻ "🎬 Bật Studio" rõ ràng, chỉ thêm sau khi Bản 188 và bản SV xong. |
| Vận động | Có trò "🤸 Vận động cùng gấu" không cần camera: gấu làm động tác, bé làm theo, đếm nhịp chậm. |
| Mức tuổi | `settings.mnAge` chia ba mức: 3–4, 4–5, 5–6. Chưa chọn thì mặc định 4–5. Bố mẹ chọn ở khu bố mẹ. |
| Điểm dừng | **Điều chỉnh quyết định cũ "tự chơi tiếp sau 2,5 giây" (bản 114), chỉ áp dụng cho mầm non.** Giữa các lượt vẫn tự chơi tiếp như cũ. Cứ 2–3 lượt thì có một **màn nghỉ nhẹ không tự chạy**, với ba lựa chọn bằng hình: 🧩 trò khác / 🤸 vận động / 🏠 về. Không đếm ngược, không níu kéo, không quà. Báo cho chủ dự án biết điều chỉnh này khi xong bản. |

## MN0 – Sửa nhỏ (gộp vào bản V0)

1. **Nút 🎓 qua cổng bố mẹ.** Nút này trên màn chính đổi lớp cho cả app (`main.js:288-297`). Cho nó đi qua `parentGate` như nút bố mẹ ở dòng 286.
2. **Bỏ phạt ở mầm non:**
   - `gentle` khi `levelNum()===0` cho mọi màn đố (Toán, Tiếng Việt, Khoa học, Đếm số, Chữ cái, Kỹ năng sống);
   - **bỏ âm báo sai ở mọi trò Đóng vai cho mọi lớp**, ví dụ `mini.js:382`, `fetch.js:102`, `dance.js:79`, `sort.js:43` (tổng 29 file có `sfx.bad`; rà hết);
   - bỏ âm sai và ⭐/☆ cuối truyện (`stories.js:162`, `:170`).
3. **Bài cảm xúc nhận mọi đáp án** (`lifeskills.js:153-183`). Cảm xúc của bé không có đúng sai. Gấu nói lại: "Con thấy buồn à, mình hiểu".
4. **Đọc to lựa chọn bé vừa chạm** khi đáp án là chữ (`grade.js:68`). Lâu dài, đổi đáp án sang tranh.
5. **Cất nội dung lớp 1 khỏi mầm non:**
   - tab Tô vần (`trace.js:197`);
   - chữ in hoa ở `mnAmDau` (`viet.js:1126`): chuyển sang nghe âm đầu, chọn tranh;
   - Đồng hồ & tiền (`clockmoney.js`);
   - Dẫn nước (`pipes.js:3`, ghi 6–12);
   - Hai bạn qua suối.
6. **Câu so sánh chữ số** mà giọng đọc bỏ mất số (`math.js:63-65`): phải đọc đủ.
7. **Sửa nhãn tuổi** "3–5 tuổi" (`math.js:1876`) cho khớp chú thích.
8. **Test `mn-v0`:**
   - 🎓 cần cổng bố mẹ;
   - mầm non chọn sai không gọi `sfx.bad`;
   - không trò Đóng vai nào gọi `sfx.bad`;
   - bài cảm xúc không có đáp án sai;
   - mầm non không mở được Tô vần, Đồng hồ & tiền, Dẫn nước.

## MN1 – Ba mức tuổi và điểm dừng (trước TG1)

- `mnAge` ảnh hưởng tới nội dung:
  - **3–4 tuổi:** đếm đến 5; 4 hình; cảm xúc vui/buồn/sợ/giận; mỗi lượt 3–4 câu; chỉ chạm, không kéo.
  - **4–5 tuổi:** đếm đến 10; chữ số 1–5; trình tự trong ngày; thêm ngạc nhiên.
  - **5–6 tuổi:** đếm và tách gộp trong 10; khối; thứ trong tuần, mùa; làm quen chữ cái (nhận dạng, tô), không đánh vần.
- Studio coi mức 4–5 như mức 3–4 khi chưa chọn (giữ cách đang làm ở `parent.js:163`).
- Màn nghỉ nhẹ sau 2–3 lượt, như mục Quyết định.
- **Test `mn-age`:** 3–4 không ra số > 5; màn nghỉ không tự chạy; vẫn có đủ 3 lựa chọn.

## MN2 – Đóng vai lên trước, Đua xe kiểu bàn cờ số

- **Đóng vai:** với mầm non, đưa các trò Đóng vai hợp tuổi lên 8 ô đầu của cửa, và chen vào ▶️ Học tiếp. Không còn trò hợp tuổi nào nằm sau "➕ Thêm trò".
- **Đua xe** (`race.js:8`): theo đúng thiết kế Ramani & Siegler.
  - Bàn 1–10 xếp **thẳng hàng**, ô có số, đều nhau.
  - Bé đọc số nơi xe dừng; gấu đếm cùng từng bước.
  - Mỗi ván khoảng 3 phút.
- **Vùng chạm ≥ 76 px** (khoảng 2 cm) ở mọi trò mầm non. Tránh kéo xa; dùng chạm hoặc kéo ngắn.

## MN3 – Thể chất, an toàn, bố mẹ

- **Tập tô nét cơ bản** trước chữ: thẳng, ngang, xiên, cong, móc, vòng.
- **"🤸 Vận động cùng gấu"**, không camera:
  - 6–8 động tác (nhảy, vỗ tay, giơ tay, ngồi xuống, bước tại chỗ, xoay);
  - nhịp chậm, 2–3 phút;
  - dùng lại `DANCE_MOVES`.
- **An toàn cơ thể cho mầm non:** vùng riêng tư theo khung "người lớn tin cậy" (như V1, viết cho 3–5 tuổi). Không âm báo sai. Có thẻ đọc cùng bố mẹ.
- **An toàn nước:** thông điệp gửi tới bố mẹ (luôn có người lớn trông). Bé chỉ học "ao hồ là chỗ nguy hiểm, gọi người lớn".
- **Thẻ "🎬 Bật Studio"** trong khu bố mẹ (sau Bản 188 và SV).
- Nội dung an toàn đưa chủ dự án xem trước khi commit.

## MN4 – Ngôn ngữ, ngoài màn hình, tập phim

- Trò âm và thanh điệu đặt trong Gốc đa (TG1):
  - nghe vần, vỗ tay theo tiếng;
  - âm đầu;
  - thanh điệu dùng ngang/huyền/sắc/nặng trước, hỏi/ngã để sau.
- Đọc truyện kiểu hỏi đáp: gấu dừng hỏi một câu mở. Không chèn mini game giữa truyện.
- Thẻ "chơi cùng bố mẹ" cho việc ngoài màn hình: đo, gieo hạt, cắt dán, đếm đồ trong nhà.
- Thêm bài hát, đồng dao tiếng Việt (giọng có sẵn hoặc giọng máy; **không thêm tệp âm thanh**).
- **"Tập phim của bé":** sau một trò Đóng vai, mở Studio (khi bố mẹ đã bật) để bé quay một đoạn ngắn đóng vai đúng vai vừa chơi.

## Quy tắc

- Đọc `QUY-TAC.md` trước.
- Không âm báo sai, không mặt buồn, không ⭐, không đếm ngược.
- Không dạy đánh vần hay ghép vần ở mầm non. Không chặn giao diện. Emoji Unicode ≤ 12.
- Nhịp chậm (Lillard & Peterson). Không quảng cáo "giúp thông minh" cho nhạc và vẽ.
- Mỗi bản một commit. Chạy toàn bộ test một lần ở cuối đợt. Báo cáo tiếng Việt.

## Còn phải kiểm

- Toàn văn QĐ 388 và QĐ 4222.
- Đối chiếu bảng theo tuổi với văn bản gốc 01/VBHN (hiện lấy từ nguồn thứ cấp).
- Thử trên iPad với bé thật.
- Số test phải sửa khi bỏ âm sai ở 29 file.
