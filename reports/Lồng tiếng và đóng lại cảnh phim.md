# Bé lồng tiếng và đóng lại cảnh phim tiếng Anh

Ngày: 2026-12-18.
- Ghi chép: `research_notes/Lồng tiếng và đóng lại cảnh phim/notes.md`.
- Kế hoạch: `docs/superpowers/plans/2026-12-18-long-tieng-canh-phim.md`.

## Tóm tắt

Các bé ở nhà thích quay clip hơn chơi trò học. Studio đã có thẻ "Bé nói tiếng Anh" (nghe câu mẫu rồi nói trước camera), và nghiên cứu cũ đã bàn kỹ chuyện tự quay video. Lần này tôi xem một hướng mới: **lồng tiếng cho chính các phim trong Rạp phim**.

Lồng tiếng hợp với app vì ba lý do:

1. **Bằng chứng tốt nhất nằm ở việc nói lại cùng một bài.**
   - Tốc độ nói tăng mạnh nhất qua 3 lần đầu và còn tăng đến lần 5 (Lambert 2017).
   - Trẻ em cũng tiến bộ đến lần kể thứ 3 (Sun & Révész 2021).
   - Lồng tiếng tự nhiên là "làm lại nhiều lần", nên bé tự soát được mình.
2. **Lồng tiếng clip khoảng 1 phút giúp nói nhanh và tự tin hơn.** Tốc độ nói tự do tăng 22 từ/phút sau 6 tuần (Sánchez-Requena 2016), nhưng đây là người lớn.
3. **Riêng tư hơn quay mặt.**
   - Lồng tiếng chỉ cần giọng, không cần camera. Một số em còn lo hơn khi đứng trước camera.
   - Phim là dữ liệu do app vẽ, nên app phát lại cảnh và chèn giọng bé vào đúng câu thoại. Không cần quay hay dựng gì.

**Đọc diễn theo vai** (Readers' Theatre) giúp em lớp 5–6 đọc trôi chảy và tự tin hơn, nhất là em yếu (Myrset & Drew 2016). Cách này hợp cho cả nhà cùng đọc, mỗi người một vai.

## Điều nghiên cứu nói và cách áp dụng

| Điều | Nguồn | Áp dụng |
|---|---|---|
| Quy trình xem → nghe theo → tập → thu | Burston 2005 | Bốn bước của "🎙️ Lồng tiếng" |
| Clip khoảng 1 phút | Sánchez-Requena 2016 | Một đoạn 2–4 câu của một nhân vật, 20–60 giây |
| 3 lần là đủ, lần 4–5 tuỳ thích | Lambert 2017; Sun & Révész 2021 | Gợi ý 3 lần, không bắt |
| Lặp lại sau 1 tuần giúp câu phong phú hơn | Bui 2019 | Sau khoảng 7 ngày, mời "lồng tiếng lại cảnh tuần trước" |
| Không ép thời gian | Ahmadian & Tavakoli 2011 | Không đếm ngược. Lúc thu, câu chỉ chạy khi bé sẵn sàng |
| Lặp lại không làm chính xác hơn | Bygate 2001 | Không chấm, không đánh giá đúng sai |
| So lần đầu với lần cuối | Pinter 2007 | Phát lần 1 và lần cuối liền nhau: "Nghe xem lần này khác gì?" |
| Lặp lại dễ nhàm | Róg 2025 | Mỗi lần thu lại đổi nền hoặc đổi trang phục nhân vật, giữ nguyên lời |
| Bộ lọc làm thon mặt có hại | Schroeder & Behm-Morawitz 2025 | Studio không có bộ lọc làm đẹp. Lồng tiếng không dùng camera |
| Luật dữ liệu trẻ em | Luật Bảo vệ dữ liệu cá nhân, Nghị định 356/2025 (thay Nghị định 13/2023 từ 01/01/2026) | Chỉ lưu trên máy. Chỉ chia sẻ khi bố mẹ tự bấm. Không tải lên, không lượt thích |

## Quyết định (phiên nghiên cứu chốt)

1. **Lồng tiếng từ lớp 1.**
   - Chỉ chạy khi bố mẹ đã bật ghi âm.
   - Bé mầm non vẫn dùng nhịp "nói cùng" có sẵn trong phim, không ghi âm.
2. **Chỉ thu giọng, không camera.** Bé lớp 4 trở lên muốn xuất hiện trong clip thì dùng Studio như hiện nay.
3. **Gợi ý 3 lần, tối đa lưu 5 lần mỗi đoạn.** Mỗi đoạn chỉ giữ lần đầu và lần mới nhất. Tổng dung lượng chung với giới hạn ghi âm của L6 và PA3 (20 bản hoặc 15 MB).
4. **Đọc diễn theo vai từ lớp 3.**
   - 2–4 vai. Ai không đọc vai nào thì app đọc vai đó.
   - Dùng lời thoại của phim và truyện có sẵn.
5. **Bố mẹ xuất clip.**
   - Khu bố mẹ có nút "Lưu thành video". App ghép hình phim với giọng bé bằng `MediaRecorder` trên canvas.
   - Chỉ bố mẹ bấm được. Không tự chia sẻ.

## Điều chưa chắc
- Bằng chứng về lồng tiếng phần lớn ở người lớn. Ở trẻ Việt Nam có một nghiên cứu (Phan 2025) nhưng chưa đọc được kết quả.
- Lặp lại ở trẻ tiểu học cho kết quả lẫn lộn. Con số 3 lần lấy chủ yếu từ nghiên cứu người lớn.
- Cần đo xem bé có tự quay lại đoạn tuần trước không. Dùng sổ `enDub`.
