# Bé Học Vui: tài liệu dự án (dành cho chủ dự án)

Tài liệu này giúp bạn tự làm chủ toàn bộ dự án: cài đặt, chạy thử, đưa lên web, giọng đọc, kiểm thử, xem số người dùng và đọc góp ý.
Hướng dẫn cách dùng app cho phụ huynh nằm ở `HUONG-DAN.md`.

---

## 1. Tổng quan

| | |
|---|---|
| App | Web app học tập song ngữ Việt / Anh cho trẻ mầm non đến lớp 12, chơi **offline** trên iPad/điện thoại, **không cần cài từ App Store** |
| Địa chỉ web | https://pjnjohn.github.io/LearnChildren/ |
| Mã nguồn | https://github.com/pjnjohn/LearnChildren (nhánh `main`) |
| Đưa lên web | Tự động: mỗi lần `git push` lên `main`, GitHub Actions đưa bản mới lên GitHub Pages (khoảng 1–2 phút) |
| Thống kê người dùng | https://trungnguyen.goatcounter.com |
| Góp ý | Google Form "Góp ý app Bé Học Vui". Câu trả lời nằm trong Google Sheets "Góp ý Bé Học Vui - câu trả lời" (Google Drive của bạn) |
| Công nghệ | HTML + CSS + JavaScript thuần, không framework, không cần build. Service worker để chơi offline. Âm thanh tự sinh bằng Web Audio. Giọng đọc tiếng Việt thu sẵn bằng Edge TTS |

---

## 2. Cài đặt máy để làm việc (làm 1 lần)

| Cần | Để làm gì | Cài |
|---|---|---|
| **Git** | Lưu và đẩy code lên GitHub | https://git-scm.com (cài cả Git Bash) |
| **Google Chrome** | Chạy kiểm thử tự động, gom câu | có sẵn |
| **Node.js 22+** | Chạy kiểm thử, gom câu | https://nodejs.org (bản LTS) |
| **Python 3.10+** | Tạo giọng đọc, chạy máy chủ thử | https://python.org (tick "Add to PATH") |
| edge-tts, ffmpeg | Tạo giọng đọc | `pip install edge-tts` và ffmpeg (https://ffmpeg.org, thêm vào PATH) |

Lấy mã nguồn về máy mới:
```
git clone https://github.com/pjnjohn/LearnChildren.git
cd LearnChildren
```
Lần đầu push, Windows sẽ mở cửa sổ đăng nhập GitHub.

---

## 3. Cấu trúc thư mục

```
index.html            trang chính (nạp tất cả file js theo thứ tự)
manifest.json         thông tin để "Thêm vào màn hình chính"
sw.js                 service worker: lưu app để chơi offline. FILES = danh sách file phải lưu
css/app.css           giao diện chung + từng trò; css/report.css: báo cáo, truyện, trang bố mẹ
js/core.js            nền tảng: lưu trữ (nhiều bé), âm thanh, giọng đọc, sao, quiz chung, APP_VERSION
js/telemetry.js       thống kê GoatCounter + tự báo lỗi + nút góp ý (cấu hình ở đầu file)
js/main.js            màn hình chính, mở trò (ORDER, HOME_GROUPS), cập nhật bản mới
js/parent.js          trang bố mẹ (7 tab), báo cáo tuần, sao lưu/khôi phục
js/profiles.js        nhiều bé; js/stickers.js: sổ sticker; js/reward.js: rương cuối lượt (phát sticker)
js/formats.js         các kiểu câu mới trong lượt (kéo vào, ghép cặp, xếp thứ tự, tìm trong cảnh, phân nhóm)
js/<trò>.js           từng trò: math, viet, english, science, basic (đếm, chữ, ghép hình…), paint, numpaint,
                      songs*, stories*, lifeskills, clockmoney…
voice/hoaimy/         giọng nữ thu sẵn: *.mp3 + index.json {câu đã chuẩn hoá: tên file}
voice/namminh/        giọng nam thu sẵn
tools/make_voice.py         tạo giọng đọc
tools/collect_sentences.mjs gom mọi câu tiếng Việt app sẽ đọc → tools/sentences.json
tools/voice_commit.py       commit giọng đọc từng phần
tests/integration.mjs       kiểm thử tích hợp (chay-test.bat)
.github/workflows/deploy.yml  tự đưa lên GitHub Pages
HUONG-DAN.md          hướng dẫn cho phụ huynh;  TAI-LIEU-DU-AN.md: tài liệu này
```

---

## 4. Chạy thử trên máy

- **Trên máy tính:** nhấp đúp `chay-tren-may-tinh.bat`, rồi mở http://localhost:8000.
- **Trên iPad cùng Wi-Fi:** gõ địa chỉ `http://192.168.x.x:8000` mà cửa sổ bat hiện ra.
  Cách này không chơi offline được và không thu âm được (cần https).
- Khi chạy trên máy (localhost, mạng nội bộ), app **không gửi thống kê**, nên số liệu GoatCounter chỉ là người dùng thật.

---

## 5. Quy trình sửa app và đưa lên web

1. Sửa file trong `js/` hoặc `css/`.
2. **Thêm file js/css mới:** thêm thẻ `<script>` vào `index.html` **và** thêm tên file vào `FILES` trong `sw.js`. Nếu quên, iPad offline sẽ thiếu file; bộ test sẽ báo lỗi này.
3. **Tăng phiên bản:** `APP_VERSION` trong `js/core.js` (ví dụ `'2026-12-10 · 36'`) và `CACHE` trong `sw.js` (`be-hoc-vui-v39`).
   GitHub Actions cũng tự đổi `CACHE` khi deploy, nhưng nên tăng để dễ thấy bản mới trong *Cài đặt chung → Thông tin*.
4. Chạy kiểm thử: `chay-test.bat` (khoảng 3 phút, phải ✅ hết).
5. Đưa lên:
   ```
   git add -A
   git commit -m "mô tả thay đổi"
   git push
   ```
   Nếu `git push` treo lâu (mạng chậm, nhiều file mp3), dừng lại rồi đẩy từng commit:
   `git push origin <mã-commit>:main`.
6. Kiểm tra trên GitHub → tab **Actions**: thấy ✅ là xong. iPad tự nhận bản mới vào lần mở app kế tiếp khi có mạng.

---

## 6. Giọng đọc thu sẵn (HoaiMy nữ, NamMinh nam)

Mặc định app đọc bằng giọng của máy. Bố mẹ có thể chọn giọng thu sẵn trong tab **🗣️ Giọng đọc**.

**Từ bản 50, giọng thu sẵn chỉ có phần lõi** (`tools/core_voice.mjs` → `tools/core.json`, khoảng 1.800 câu, khoảng 18 MB mỗi giọng): số 0–1000, khung câu có số, lời khen và hướng dẫn chung, chữ cái, vần, và **trọn câu của các trò `packVoice`** (Đếm số, Chữ cái, Tập tô). Mỗi câu có chữ "bé" được thu cả bản "con".

**Một trò một giọng, chốt khi mở trò (bản 53):** trò có `packVoice:true` trong `GAMES` đọc giọng thu; mọi trò khác đọc giọng máy từ câu đầu tới hết. Lưới an toàn: trong trò giọng thu, câu nào không phát được (gọi bé bằng tên riêng, file tải chậm) thì từ đó tới hết trò đọc giọng máy, không đổi qua đổi lại. Test `voice-packgame` chơi thử 3 trò và báo câu nào chưa có trong lõi.

**Thêm câu cho trò giọng thu:** thêm mẫu câu vào mục 5 của `tools/core_voice.mjs`, rồi:
```
node tools/core_voice.mjs
python tools/make_voice.py tools/core.json hoaimy
python tools/make_voice.py tools/core.json namminh
```
(Trên Windows đặt `PYTHONIOENCODING=utf-8` trước khi chạy `make_voice.py`. Chạy lần lượt từng giọng, đừng chạy 2 lệnh cùng lúc.)

Phần dưới đây là cách làm cũ (thu toàn bộ câu), giữ để tham khảo.

**Tự tải khi mở app:** mỗi lần mở, app so các file của giọng đang chọn với bộ nhớ của máy. Thiếu file nào thì tải ngầm file đó (câu ngắn trước, 4 file một lúc), đủ rồi thì không tải gì. Mất mạng thì dừng, có mạng lại hoặc lần mở sau thì tải tiếp. Tab **🗣️ Giọng đọc** hiện "đã có X / Y câu". Một giọng khoảng 113 MB. Câu nào file chưa về sau 1,2 giây thì app đọc bằng giọng máy, không để bé chờ trong im lặng. Khi chạy thử trên máy tính (localhost), app không tự tải.

**Khi thêm câu nói mới vào app:**
```
node tools/collect_sentences.mjs                      # gom câu → tools/sentences.json (giữ câu cũ)
python tools/make_voice.py tools/sentences.json hoaimy
python tools/make_voice.py tools/sentences.json namminh
```
- `make_voice.py` chỉ tạo câu còn thiếu. Chạy lại được bất cứ lúc nào. Máy chủ Microsoft đôi khi từ chối vài câu ("FAIL"): chỉ cần chạy lại lệnh để tạo bù.
- Mỗi giọng mất vài giờ cho vài nghìn câu. Có thể commit dần trong lúc đang chạy:
  `python tools/voice_commit.py hoaimy "thêm câu mới"` (và `namminh`). Lệnh này tự dựng `index.json`, commit và push, thử lại 3 lần nếu mạng chậm.
- Lưu ý: `make_voice.py` **xoá các mp3 không còn trong danh sách câu**. Vì vậy luôn dùng `tools/sentences.json` (đã gộp câu cũ), đừng dùng một danh sách nhỏ hơn.

**Giọng ghép mảnh (bản 40):** câu có số ("37 cộng 21 bằng mấy?") không có file nguyên câu thì app ghép từ các mảnh đã thu: khung câu ("cộng", "bằng mấy") + số ("37", "21"). Chỉ dùng khi phủ hết câu; thiếu mảnh thì đọc cả câu bằng giọng máy (không trộn). Câu có ký hiệu (+ − × = % ☐) hoặc 2 số liền nhau thì không ghép.
- `node tools/collect_sentences.mjs` tự tách mảnh, **gộp mảnh vào `tools/sentences.json`** và ghi danh sách mảnh ra `tools/fragments.json` (chỉ để xem). Sau đó chạy `make_voice.py tools/sentences.json` như thường là có giọng cho mảnh.
- ⚠️ Đừng chạy `make_voice.py tools/fragments.json`: `make_voice.py` xoá mọi mp3 không có trong danh sách đưa vào. Hiện tại: 152 mảnh phủ khoảng 5.600 câu có số; câu mới có số sau này không cần thu thêm.

---

## 7. Kiểm thử tự động

```
chay-test.bat              (hoặc: node tests/integration.mjs)
node tests/integration.mjs games     # chỉ chạy bài có tên chứa "games"
```
Bộ test kiểm tra:
- Mọi trò mở được ở 4 cỡ màn hình (iPad ngang/dọc, điện thoại dọc/ngang): không lỗi, không trang trắng, không có nút bị cắt khỏi màn hình.
- Trả lời đúng/sai: cộng sao, có tiếng và hiệu ứng.
- Âm thanh tự chạy lại khi bị ngắt.
- Nhiều bé không lẫn dữ liệu.
- Trang bố mẹ hiện đủ, sao lưu/khôi phục chạy đúng.
- Truyện có câu hỏi; rương cuối lượt: 3 lượt = 1 sticker, tối đa 3/ngày, giữ sticker cũ.
- Học theo lượt: hết lượt mới có rương, không bật bảng giữa lượt; câu bí ẩn, gợi ý khi lưỡng lự, chạm để qua nhanh; không lặp câu sát nhau.
- Thống kê ẩn danh và tự báo lỗi hoạt động.
- Đủ file offline, giọng đọc không thiếu mp3.

Bài lỗi lưu ảnh màn hình vào `tests/out/`.

---

## 8. Thống kê người dùng: GoatCounter

**Trang xem số liệu:** https://trungnguyen.goatcounter.com (đăng nhập bằng tài khoản đã đăng ký).
Cấu hình nằm ở `js/telemetry.js`, dòng `goat: 'trungnguyen'`. Thống kê **luôn bật** và không có công tắc tắt trong app.

| Dòng trong GoatCounter | Ý nghĩa |
|---|---|
| `/` (Mở app) | Số lượt mở app. Mỗi máy được đếm **1 lần/ngày**. Cột *Visitors* ≈ số máy dùng app |
| `game/math`, `game/stories`… | Trò nào được mở bao nhiêu lần: biết bé thích gì để phát triển tiếp |
| `version/2026-12-10 · 35` | Máy đang chạy phiên bản nào: biết bao nhiêu máy chưa cập nhật |
| `device/ipad`, `device/iphone`, `device/android-phone`… | Loại máy |
| `installed` | Máy đã "Thêm vào màn hình chính" (dùng như app) |
| `feedback/form` | Số lần bố mẹ bấm nút góp ý |
| `error/…` | **Lỗi tự báo** (xem mục 9) |
| `back/fence/d1`, `back/creek/d2-3`… | **Bé có quay lại trò không** (bản 141): mở lại trò vào một ngày sau ngày đầu chơi. Đuôi là khoảng cách tới ngày đầu: `d1` hôm sau, `d2-3`, `d4-7`, `d8-30`, `d31+`. Mỗi trò đếm 1 lần/ngày/máy |
| `quit/creek/9`, `quit/fence/17`… | **Màn bị bỏ dở**: ở trong màn quá 20 giây rồi rời đi mà chưa xong. Màn nào lên nhiều là màn quá khó hoặc khó hiểu |
| `solve/nonogram/h0` … `h3+`, `solve/wordday/miss` | **Xong màn sau mấy lần gợi ý** (`h0` tự làm, `h3+` cần 3 gợi ý trở lên; `miss` là Ô chữ hết lượt). Tiêu đề ghi số màn |

Phần đo màn (`quit/`, `solve/`) gắn vào các trò có màn: dẫn nước, ghép bóng, tranh ô bí mật, vườn rào số, hai bạn qua suối, thắp đèn, ô chữ hôm nay, hũ gộp số. Mỗi máy gửi tối đa 40 sự kiện đo mỗi ngày. Cách đọc nhanh: so `back/<trò>` với `game/<trò>` để biết trò nào bé thật sự quay lại; trò nhiều `quit/` ở cùng một màn thì nên dễ hoá màn đó.

- Bấm vào từng dòng để xem biểu đồ theo ngày. Chọn khoảng thời gian ở góc trên.
- Mục *Sizes* là cỡ màn hình. *Locations* là quốc gia.
- Khi máy không có mạng, lượt đếm được giữ lại (tối đa 20 lượt, 3 ngày) và gửi khi có mạng. Số liệu có thể đến trễ.
- **Không gửi:** tên bé, ảnh, giọng thu, số sao, nội dung bé làm. GoatCounter không dùng cookie.

---

## 9. Tự báo lỗi (crash, lỗi code)

Khi app gặp lỗi trên máy người dùng, `js/telemetry.js` tự gửi một sự kiện `error/<tên lỗi>` lên GoatCounter.
Phần tiêu đề ghi `phiên bản · trò đang chơi · vị trí trong code · loại máy`. Mỗi loại lỗi chỉ gửi 1 lần mỗi lần mở app, tối đa 8 lỗi.

**Cách xử lý một lỗi:**
1. Trong GoatCounter, lọc các dòng bắt đầu bằng `error/`. Bấm vào để xem tiêu đề, ví dụ `2026-12-10 · 35 · clock · clockmoney.js:120 · ipad iOS 17.5`.
2. Mở file và dòng tương ứng, sửa lỗi, chạy `chay-test.bat`, rồi push.
3. Theo dõi: nếu sau khi lên bản mới, lỗi đó không còn xuất hiện với `version/` mới, thì lỗi đã được sửa.

Loại `error/load xxx.js` nghĩa là máy không tải được file. Thường do mạng chập chờn lúc cập nhật, hoặc quên thêm file vào `sw.js`.

---

## 10. Góp ý của phụ huynh: Google Form

- Trong app: **Trang bố mẹ → ⚙️ Cài đặt chung → 💬 Góp ý & báo lỗi**:
  - **Góp ý / Báo lỗi**: mở Google Form, ô *Thông tin máy* được điền sẵn (phiên bản, loại máy, iOS, ngôn ngữ, giọng đọc).
  - **Báo lỗi trên GitHub**: mở trang tạo issue, cần tài khoản GitHub, dành cho người rành công nghệ.
  - **Chép thông tin máy**: để dán khi nhắn tin hoặc gửi email.
- **Xem góp ý:** mở form tại https://forms.google.com, tab **Câu trả lời**, hoặc mở Google Sheets "Góp ý Bé Học Vui - câu trả lời" trong Google Drive.
  Mỗi góp ý là một dòng, gồm thời gian, nội dung, loại, thông tin máy và email (nếu có).
- **Nhận email khi có góp ý mới:** trong form, tab *Câu trả lời* → **⋮** → *Nhận thông báo qua email về câu trả lời mới*.
- **Đổi sang form khác:** tạo form có ô "Thông tin máy". Chọn ⋮ → *Lấy đường liên kết điền sẵn*, gõ `INFO` vào ô đó → *Lấy đường liên kết*.
  Dán link vào `form: '…'` trong `js/telemetry.js`, rồi push. App sẽ thay chữ `INFO` bằng thông tin máy.
  (Có thể dùng lại script `taoFormGopY` tại https://script.google.com để tạo form mới trong 1 phút.)
- **Issues trên GitHub:** https://github.com/pjnjohn/LearnChildren/issues

---

## 11. Dữ liệu của bé và sao lưu

- Mọi dữ liệu nằm **trên máy của bé** (localStorage + IndexedDB). Không có máy chủ, không có tài khoản.
- **Nhiều bé:** mỗi bé có sao, sticker, rương, tranh, truyện đã đọc, báo cáo, cấp độ và cách gọi riêng.
- **Lượt chơi & phần thưởng:** các mục học chia thành lượt ngắn (mầm non 5 câu, lớp 1–2 6 câu, lớp 3 trở lên 8 câu), có con đường tiến độ. Hết lượt bé mở rương: cứ **3 lượt = 1 sticker**, tối đa **3 sticker/ngày** mỗi bé (đủ trong ngày thì rương dừng ở mức đầy, hôm sau lượt đầu ra sticker ngay). Lật thẻ, Phân loại, Ghép hình: mỗi bàn = 1 lượt; Tập tô: 3 chữ = 1 lượt; Đồng hồ & tiền, Kỹ năng sống: theo số câu như trên; câu hỏi cuối truyện = 1 lượt. Vẽ, tô màu, tô theo số, nối điểm, âm nhạc chỉ cộng sao. Mỗi lượt có 1 câu bí ẩn ⭐ (đúng ngay được thêm 1 sao); bé lưỡng lự 8 giây thì linh vật nhắc; trả lời đúng rồi chạm màn hình là qua câu tiếp ngay.
- **Lật thẻ:** bé chọn số cặp (2, 3, 4, 6, 8) ở thanh trên bàn chơi; giữ đúng số đã chọn qua các bàn và lần mở sau (mỗi bé nhớ riêng, khoá `memPairs`). Mặc định mầm non 3 cặp, lớp 1+ 4 cặp. Lưới tự xếp cho thẻ to nhất trên từng màn hình.
- **Kiểu câu mới (trộn trong lượt):** ngoài câu chọn đáp án, lượt chơi xen các kiểu: **kéo vào** ô trống / vào giỏ, **ghép cặp**, **xếp thứ tự**, **tìm trong cảnh** (đồ vật chuyển động), **phân nhóm** (kéo vào giỏ). Có ở Toán, Tiếng Việt, Tiếng Anh, Khoa học (mầm non → lớp 5), Đếm số và Chữ cái. Mỗi lượt có ít nhất 2 kiểu, không có 3 câu liền cùng kiểu. Mỗi bài tính 1 câu (1 sao). Bài nằm ở bảng `MATH_TASKS`, `VIET_TASKS`, `ENG_TASKS`, `SCI_TASKS`, `COUNT_TASKS`, `LETTER_TASKS` trong file của từng môn; thêm bài thì viết hàm sinh bài theo mẫu có sẵn, test `formats-<môn>` sẽ kiểm bài hợp lệ.
  Bé đầu tiên dùng khoá gốc (`stars`); các bé sau dùng khoá có hậu tố (`stars@p1`).
- **Sao lưu:** *Trang bố mẹ → 💾 Sao lưu & chuyển máy*. Toàn bộ được lưu vào 1 file `.json` (gồm cả tranh, ảnh và giọng bố mẹ thu).
  Cất file vào iCloud Drive, Zalo hoặc AirDrop. Máy mới chỉ cần bấm **Khôi phục**.
- App nhắc sao lưu nếu quá 7 ngày chưa sao lưu.

---

## 12. Xử lý sự cố thường gặp

| Hiện tượng | Cách xử lý |
|---|---|
| iPad chưa nhận bản mới | Mở app lúc có mạng, đợi vài giây, đóng hẳn rồi mở lại. Xem phiên bản trong *Cài đặt chung → Thông tin* |
| Không có tiếng | Tăng âm lượng. Kiểm tra *Cài đặt chung → Hiệu ứng âm thanh*. Chạm vào màn hình một lần (iPad cần chạm để bật âm thanh) |
| Giọng đọc là giọng máy, không phải HoaiMy/NamMinh | Câu đó chưa có file thu sẵn, xem mục 6 để tạo bù. Hoặc máy chưa tải xong: *Giọng đọc → Tải về để chơi offline* |
| Màn trắng / "WebKit encountered an internal error" khi mở app trên iPad | Bộ nhớ đệm của iOS báo lỗi. Từ bản 53, `sw.js` gặp lỗi bộ nhớ thì lấy thẳng từ mạng thay vì làm hỏng trang, và file giọng chỉ ghi vào bộ nhớ 1 lần (test `sw:`). Nếu vẫn bị: xoá biểu tượng, mở lại bằng Safari rồi *Thêm vào MH chính* |
| `git push` treo | Mạng chậm hoặc quá nhiều mp3. Dừng (Ctrl+C), đẩy từng commit: `git push origin <mã>:main` |
| GitHub Actions ❌ | Mở tab Actions, xem bước lỗi. Thường do repo quá 1 GB: xoá bớt file thừa |
| Test báo lỗi | Xem ảnh trong `tests/out/` và dòng mô tả. Sửa rồi chạy lại |

---

## 13. Ghi nhớ quan trọng

- Repo phải để **Public** để GitHub Pages miễn phí hoạt động. Không đưa mật khẩu hay khoá bí mật vào code.
- GitHub Pages giới hạn **1 GB**. Thư mục `voice/` hiện khoảng 240 MB.
- App phải chạy được trên **Safari iPad, không cần cài đặt** (mở web rồi *Thêm vào MH chính*). Mọi tính năng mới cần thử trên cỡ iPad và điện thoại (bộ test đã làm việc này).
- Màu sắc dịu mắt, nút to cho bé. Tránh màu chói.
- Quy tắc làm trò chơi (giao diện, phần thưởng, chống chán, danh sách kiểm khi thêm trò, kiểm thử): xem **`QUY-TAC.md`**.

## 14. Bạn nhảy 3D trong Studio

Studio có bạn nhảy 3D thật đứng cạnh bé. Cách làm nhân vật 3D bằng AI, chép vào dự án và kiểm tra nằm ở `img/studio/3d/README.md`.

## 15. Nhạc nhảy trong Studio

Từ bản 164, 8 điệu trong khay 🎵 của Studio là nhạc nhảy sôi động dựng ngay trên máy (`DANCE` trong `js/music-worker.js`), không cần tải file nhạc. Mỗi bài dựng mất dưới nửa giây trên máy tính; trong lúc chờ, Studio phát đoạn nhạc ngắn cũ. Bố mẹ tắt nhạc thì Studio không dựng bài và clip quay ra không có nhạc.

## 16. Tranh biết nhảy và màn chính không phải kéo (bản 165)

- Trong Studio có thẻ 🎨 **Tranh của bé**: 12 tranh mới nhất bé vẽ ở Phòng vẽ. Bé chọn một tranh thì app cắt bỏ nền giấy trắng, thêm viền trắng như hình dán, rồi cho tranh uốn như thạch theo nhịp nhạc (chân đứng yên, thân lắc, đầu lúc lắc). Tranh có trong clip quay ra. Mã ở `js/studio-art.js`.
- Màn chính dạng bản đồ luôn thấy toàn cảnh: máy dọc (iPhone, iPad dọc) xếp các nơi thành 4 hàng, iPhone ngang 2 hàng, iPad ngang giữ bản đồ rộng. Thứ tự các nơi nằm ở `MAP.COL` và `MAP.ROW` trong `js/map.js`.

## 17. Camera AI trong Studio (bản 166)

Studio dùng MediaPipe Face Landmarker (chạy trên máy, không gửi hình đi) để đọc 478 điểm trên mặt. Từ bản 166 app đọc thêm mũi, môi, gò má, hướng quay đầu và nét mặt (há miệng, nháy mắt, cười) – `js/studio-face-calc.js`.

- Đồ mới vẽ bằng code trong thẻ 😎: mũi heo, mũi cún (há miệng thì thè lưỡi), ria mép. Mũi hề, râu mèo, má hồng bám đúng mũi và gò má. Quay đầu thì đồ hẹp lại như thật.
- ✨ Phép màu (cũng trong thẻ 😎): há miệng ra trái tim hoặc cầu vồng, nháy mắt ra lấp lánh, cười tươi ra pháo giấy. Có trong clip quay ra. Máy không nhận diện được mặt thì phép màu tự bắn nhẹ vài giây một lần.
- Thêm món hay phép màu: `STUDIO_ITEMS2`, `STUDIO_DRAWN` và `StudioFx` trong `js/studio-fx.js` (trường `at` là điểm bám: nose, lipTop, mouth, cheekL, cheekR, chin, top, eyeL, eyeR).

## 18. Thay phông nền trong Studio (bản 167)

- Thẻ 🖼️ có 5 phông vẽ bằng code: lâu đài, đáy biển, vũ trụ, vườn hoa, xứ tuyết, có hạt chuyển động nhẹ. Mã ở `js/studio-bg.js`.
- App tách bé khỏi nền bằng MediaPipe Selfie Segmenter (`vendor/mediapipe/selfie_segmenter.tflite`, 250 KB, chạy trong Worker của Studio, không gửi hình đi), rồi ghép bé lên phông. Trên máy tính mất khoảng 28 ms mỗi khung.
- Lúc chờ mặt nạ đầu tiên, hoặc máy quá chậm (trung bình trên 80 ms mỗi khung), bé đứng trong khung tròn giữa phông. Không có camera thì phông đã chọn thay cho phông vẽ sẵn cũ.

## 19. Phép tay trong Studio (bản 168)

- Thẻ mới ✨ **Phép màu** gồm phép màu theo nét mặt và ✋ **phép tay**. 🎨 Tranh của bé chuyển vào thẻ 👸 Bạn nhảy (khay vẫn 7 thẻ, vừa một hàng điện thoại).
- Phép tay: 👍 ra sao vàng, ✌️ ra hoa, 🤟 ra tim, ☝️ vệt lấp lánh theo đầu ngón, ✋ vẫy tay ra bong bóng, ✊ rồi ✋ ra pháo hoa. Cử chỉ phải giữ qua 2 lần đọc mới tính.
- Mô hình MediaPipe Gesture Recognizer (`vendor/mediapipe/gesture_recognizer.task`, 8,4 MB) chạy trong Worker của Studio, cách một khung đọc một lần, chỉ nạp khi bé chọn ✋. Mã ở `StudioHand` trong `js/studio-fx.js`.

## 20. Giờ đi ngủ kể nối nhiều truyện (bản 170)

- 🌙 Giờ đi ngủ kể liền nhiều truyện rồi mới sang nhạc ru. Bố mẹ chọn số truyện (1–5, mặc định 3) ở Cài đặt chung (`settings.bedStories`, `bedStoryCount()` trong `js/stories.js`).
- Bé chọn truyện đầu. Truyện sau app tự chọn: cùng nhóm, chưa kể tối đó, ưu tiên truyện bé ít nghe. Giữa hai truyện có thẻ "Truyện thứ 2/3": tự kể tiếp sau lời báo, bé chạm 🎵 thì sang nhạc ru luôn.

## 21. Màn chính "thế giới của bé" (bản 171)

Thiết kế: `docs/superpowers/specs/2026-12-17-the-gioi-cua-be-design.md`. Mã: `js/map-world.js` (tiền tố CSS `mw-`).

- **Hàng "Bé thích"** trên bản đồ có tối đa 5 thẻ, chạm là vào thẳng trò: 🎬 Studio (khi bố mẹ bật), 🎨 Phòng vẽ, 🧩 Ghép hình, ❤️ trò bé mở nhiều nhất trong 14 ngày, 🆕 trò mới hoặc trò bé chưa mở. Trên điện thoại ngang, hàng này thành cột bên trái.
- **Avatar của bé** (emoji trong hồ sơ) đứng cạnh nơi bé ghé lần trước (lưu ở `mapAt`). Chạm một nơi thì avatar đi tới rồi mới mở. Máy bật giảm chuyển động thì mở ngay.
- **Dải thế giới** ở dưới cùng gồm nhà bé đã xây (Ngôi làng), cá và đồ trang trí (Bể cá), tranh mới nhất bé vẽ. Chưa có gì thì hiện "🌱 Xây làng", "💧 Nuôi cá". Điện thoại ngang không có dải này.
- Màn dọc chọn bố cục 4 hàng khi khung cao hơn rộng (ngưỡng 1,0).

## 22. Quyền riêng tư của camera Studio (bản 172)

Theo 5 việc ưu tiên Cao trong `reports/Camera quay clip cho bé.md`:
- Xoá hồ sơ bé thì xoá luôn clip của bé (`StudioLib.delKid`, chạy ngầm). Hộp xác nhận ghi "Sao, sticker và clip của bé sẽ mất".
- Quay clip không chờ mỗi `onstop` (Safari có lúc không gọi, WebKit 232981). Clip được ghép một lần: khi có đoạn dữ liệu cuối, khi `onstop` đến, hoặc sau 1,5 giây.
- Bố mẹ bật Studio hay công tắc camera thì hiện dòng "Hình của bé chỉ nằm trong máy này…" kèm ngày bật (`settings.camConsentAt`).
- Cổng bố mẹ trước khi chia sẻ clip có lời nhắc cân nhắc trước khi đăng công khai (`parentGate(fn, {note})`), không thêm bước bấm.
- QUY-TAC mục 5b ghi các điều không bao giờ làm với camera.

## 23. Tốc độ đọc khi học chữ (bản 172)

- Các bài Tiếng Việt, Tiếng Anh, Chữ cái, Từ mỗi ngày, Vần, Tập tô (`LEARN_READ` trong `js/core.js`) đọc theo tốc độ riêng `settings.learnRate`, mặc định 0,7. Tốc độ này chậm hơn mức chung 0,85 của cả app.
- Bố mẹ chọn ở trang bố mẹ → Giọng đọc: Rất chậm 0,55 / Chậm 0,7 / Vừa 0,85 / Như cả app. Chọn xong thì app đọc thử một câu.
- Giọng thu sẵn (file) giữ tốc độ gốc. Chỉ giọng máy đổi tốc độ.

## 24. Studio bền và có ích hơn (bản 173)

Theo các việc ưu tiên Vừa 6, 7, 9, 11 trong `reports/Camera quay clip cho bé.md`:
- **Camera tự mở lại:** iOS có lúc tắt tiếng hoặc ngắt camera giữa chừng. Khi đó Studio hiện màn chờ "Camera nghỉ một chút…". Nếu camera tắt tiếng, app chờ 1,5 giây xem có tự trở lại không, không thì mở lại camera, tối đa 3 lần (chờ 1, 2, rồi 4 giây). Clip đang quay thì bỏ (`camWatch`, `camLost` trong `js/studio.js`).
- **Nét mặt theo từng bé** (`StudioExpr` trong `js/studio-fx.js`): bộ lọc One Euro làm mượt, trừ mức nền của chính bé, bật và tắt có khoảng đệm. Mức nền chỉ nằm trong bộ nhớ, không lưu.
- **Bộ nhớ:** trước khi giữ clip, app kiểm chỗ trống, chừa 20 MB. Lần đầu lưu thì xin trình duyệt giữ bộ nhớ (`storage.persist`, đánh dấu ở `bhvPersist`).
- **Xem lại có ích:** lời khen nỗ lực. Nếu có đoạn nhiều phép màu nhất thì video nhảy tới khoảng 1 giây trước đoạn đó.
- **🍿 Rạp phim nhà mình** trong thư viện clip: phát lần lượt các clip của bé, kèm câu gợi chuyện cho bố mẹ (`STUDIO_CINEMA_TIPS`).

## 25. Mặt nạ do mặt bé điều khiển, thẻ học, bản đồ điện thoại (bản 174)
- 🎭 `js/studio-mask.js`: 3 mặt nạ vẽ bằng code (mèo, gấu, rô-bốt) trong thẻ 😎, che kín mặt bé. Nét mặt lấy từ StudioExpr: bé nháy mắt thì nhân vật nhắm, há miệng thì há, cười thì cười. Không thấy mặt thì mặt nạ đứng ở chỗ bé kéo, tự chớp mắt.
- 📚 `js/studio-cards.js`: nút 📚 trong cột nút Studio. Thẻ Bé kể lại (3 tranh của truyện vừa nghe, `store lastStory`, tranh sáng theo thời gian quay), Bé nói tiếng Anh (câu theo cấp, IPA, đọc mẫu theo tốc độ học chữ), Bé đọc to (đọc 3 lần thì nút 🎧 nghe lần 1 và lần 3), Bé giới thiệu (lớp 4+, quay 30 giây). Clip giữ lại có `rec.card={id,key,n}`; số lần ở `store studioTries`.
- Màn chính dọc: ngoài bố cục 4 hàng có thêm bố cục 3 cột (`MAP.COL3`); app chọn bố cục cho hình to hơn, nên điện thoại có thanh Safari không còn hở hai bên.
- Test: `mini-studio-learn`, `home-world` (thêm cỡ phoneSafari, phoneSE, kiểm bản đồ rộng ≥90% bề ngang).

## 26. Thẻ học mầm non và khung thẻ chung (bản 175)
- `js/studio-plan.js` nối vào `StudioCards` (bản 174). Nút 📚 mở màn chọn 3 thẻ (tên vi + en + IPA, có giọng đọc); thẻ đầu là "Từ bài con vừa học" khi bé vừa nghe đồng dao/truyện trong 2 ngày (`store lastStory`, `lastStoryAt`). Bé chạm đủ số thẻ của buổi là vào luôn; thanh kế hoạch nằm trên thanh nhắc.
- Cài đặt chung: `settings.studioCards` (1–3 thẻ mỗi buổi, mặc định 2), `settings.mnAge` (`small` 3–4 tuổi / `big` 5–6 tuổi), nút 🍿 Rạp phim nhà mình.
- Thẻ mầm non: Bé kể lại (`MN_STORY`, bạn đồng hành kể mẫu, tranh sáng lần lượt, lúc quay có câu mở "Ngày xưa… / Rồi… / Cuối cùng…", 5–6 tuổi có 👤 ❗ 🎉), Bé nói tiếng Anh (3 từ có tranh từ EN_BODY / ANIMALS / EN_TOYS / EN_COLORS / EN_HELLO, 5–6 tuổi thêm chant; nghe mẫu tối đa 2 lần; xem lại có "Nghe mẫu rồi nghe con" theo mốc thời gian trong clip), Nói theo (đồng dao `grp:'rhyme'`, không chữ, tự sang dòng sau; lần sau xem hai clip cạnh nhau), Bé giới thiệu (2–3 câu hỏi, mỗi câu một đoạn quay ≤10 giây, lưu `rec.parts`, phát nối tiếp bằng `StudioCards.chain`).
- Clip thẻ học: `rec.card = {id, key, n, date, mn, first, marks}`. `studioEvict` bỏ qua clip có `card.first` khi `STUDIO_KEEP_FIRST`. 🎙️ Chỉ ghi âm: canvas vẽ khung tranh thay cho camera (`StudioCards.drawVoice`).
- Test: `mini-studio-cards`.

## 27. Nét mặt 16 kênh và góc quay đầu từ ma trận (bản 176)
- `js/studio-face-calc.js`: `ex` giữ `mouth/blink/smile` và thêm 16 kênh tên ARKit (`STUDIO_EX_CH`: jawOpen, eyeBlinkLeft/Right, mouthSmileLeft/Right, browInnerUp, browOuterUpLeft/Right, mouthPucker, cheekPuff, eyeLookUp/Down/Out Left/Right). Có nét mặt của MediaPipe thì lấy thẳng; không có thì ước lượng từ điểm mốc (con ngươi 468/473). Left/Right là theo bé.
- Worker bật `outputFacialTransformationMatrixes`; yaw/pitch lấy từ cột 3 của ma trận (`pose:'mat'`). Máy chậm (dưới 12 khung/giây, `F.fps`) gửi `mat:false` → worker tắt ma trận, góc ước lượng từ điểm như cũ (`pose:'pts'`).
- `StudioExpr` chạy mọi kênh qua mức nền từng bé, One Euro và khoảng đệm bật/tắt (không lưu). `StudioExpr.mirror(ex)` đổi chéo Left/Right để vẽ nhân vật soi gương; mặt nạ dùng cách này: từng mắt nhắm riêng, con ngươi nhìn theo, lông mày nhướn, mỗi khoé miệng cười riêng, chu môi.
- Test: `mini-studio-face-ch`.

## 28. 💃 Nhảy cùng bạn – bản đầu mầm non (bản 177)
- `js/studio-dance.js` (`StudioDance`): nút 💃 trong cột nút Studio. Màn nhắc an toàn (dựng iPad, lùi xa, dọn chỗ; chọn đứng hoặc ngồi) → 15 giây khởi động → 1–3 bài (`settings.danceSongs`, mặc định 2; điệu DANCE chậm snow/sea/forest/night 90–108 BPM, bố cục V C V C D …) → nghỉ 6 giây giữa bài → 15 giây thả lỏng → màn chào (tự về Studio sau 2,5 giây, không phát bài tiếp).
- Động tác mầm non (`DANCE_MOVES`, vi + en + IPA): vỗ tay, giơ tay, vẫy tay, nhún, xoay tay, dậm chân; ngồi thì thay nhún/dậm bằng lắc tay, vỗ đùi. Mỗi động tác 2 phách, câu 16 phách; V = 2 động tác × 8 phách, C = động tác đặc trưng, D = 8 phách Đứng hình (nhạc tạm dừng) rồi nhảy tiếp. Thẻ lớn/thẻ nhỏ, lời nhắc 2 phách trước.
- Đo cử động không AI: `js/studio-move-worker.js` thu khung xuống 64×48 xám, so khung trước, lưới 3×2. Luồng chính làm mượt bằng One Euro, mức nền từng bé, hai trạng thái có khoảng đệm. Đứng hình mà bé đứng yên ≥0,8 giây thì lấp lánh + lời khen; còn cử động thì không có gì. Đang nhảy càng hăng càng nhiều hiệu ứng. Mất dấu bé 8 giây thì mời nhẹ "Con ở đâu rồi?". Khi nhảy, Worker nhận diện mặt (mặt, tay, tách nền) dừng hẳn; rời chế độ nhảy thì bật lại.
- Bạn nhảy vẽ bằng code (đầu 🦊) bên trái khung, vào cả clip. Clip quay lúc nhảy có `rec.dance=true` (nhãn 💃). Rạp phim nhà mình có mục Nhảy cùng bạn và câu gợi chuyện.
- Test: `mini-studio-dance-move` (khung giả: đứng yên, cử động, đổi thẻ theo phách, chào kết, không camera, Face tắt).

## 29. 🎭 Giọng đóng vai khi xem lại (bản 178)
- `js/studio-voice.js` (`StudioVoice`, `buildVoiceGraph`). Lúc quay (micro đang bật), ghi thêm một tệp tiếng nhỏ 2 kênh bằng MediaRecorder thứ hai: kênh 1 chỉ micro, kênh 2 chỉ nhạc (ChannelMerger → MediaStreamDestination riêng). Lưu trong bản ghi clip: `voice` (hoặc `voices` cho Bé giới thiệu nhiều đoạn), `voiceFx:{id, v}`, `mask`. Tính chung hạn mức; xoá clip/hồ sơ thì mất theo. Clip gốc giữ nguyên, không lưu bản đã đổi giọng. Máy không ghi được rãnh tiếng thì clip vẫn quay, chỉ không có dải giọng.
- Chỉ đổi khi xem lại (màn xem lại, thư viện, Rạp phim của bé). Mặc định giọng thật. Chọn giọng vui: video tắt tiếng, tệp tiếng giải mã bằng decodeAudioData, kênh bé qua chuỗi hiệu ứng, kênh nhạc phát thẳng; đồng hồ âm thanh làm chuẩn, lệch >0,1 giây thì chỉnh video. Không dùng createMediaElementSource, không AudioWorklet. Giải mã lỗi: về giọng gốc, telemetry `voicefx/decode-fail` một lần.
- Giọng: mầm non 🐭 🐻 🤖; lớp 1–3 thêm 🐱 🎈 📣; lớp 4–9 thêm 👽 🗿 📻 🔁. Đổi cao độ = hai DelayNode + răng cưa đan chéo (cửa sổ 0,07 giây, không hạ quá −8 nửa cung); rô-bốt = ring modulator; radio/loa = BiquadFilter; tiếng vọng = vòng DelayNode. Cuối chuỗi gain ≤ 1 + DynamicsCompressor + fade-in 80 ms. Mặt nạ mèo/gấu/rô-bốt: giọng hợp đặt đầu dải, nổi lên, không tự bật.
- Không có dải giọng ở: thẻ Bé nói tiếng Anh, Bé đọc to / Nói theo, màn so lần 1 và lần 3. Bé kể lại, Bé giới thiệu: gợi ý "Thử kể bằng giọng nhân vật nhé!" sau khi đã nghe giọng thật một lần. Thư viện, Rạp phim: nhãn 🎭. Chia sẻ (cổng bố mẹ) luôn là clip gốc, có câu "Giọng vui chỉ có khi xem trong app, và không che được danh tính của con".
- Trang bố mẹ: công tắc 🎤 micro trong Studio (`settings.studioMic`, ngày bật `settings.micConsentAt`, câu "giọng vui không làm giọng bé ẩn danh"), công tắc 🎭 giọng đóng vai (`settings.studioVoiceFx`, mặc định bật).
- `kiem-may/`: nút 🎤 Đo âm thanh – ghi 5 giây micro, thử decodeAudioData, render offline 15 giây; mỗi dòng ghi được hay lỗi.
- Màn chính (cùng bản): màn dọc ưu tiên bố cục kín bề ngang (không hở hai bên); hàng "Bé thích" chừa chỗ trên đầu cho ❤️/NEW; bảng Học tiếp rộng hơn để 🐢🐰🦁 không lòi ra mép.
- Test: `mini-studio-voice`.

## 30. Bản đồ màn chính tự xếp (bản 179)
- `js/map.js`: bỏ các bố cục viết tay ROW/COL/COL3. Mỗi nơi trong `MAP.places` khai báo `rank` (thứ tự khi xếp hàng), `aw` (bề rộng mong muốn), `minPx` (bề rộng tối thiểu trên màn, mặc định `MAP.MIN_PX` = 96). `mapAuto()` thử 2–5 nơi mỗi hàng (chia đều), chọn cách: nơi nào cũng đủ rộng → kín bề ngang → hình to nhất; dải thế giới luôn là hàng cuối.
- Bản đồ rộng vẽ tay (iPad ngang) chỉ dùng khi mọi nơi đều có `x, y`. Thêm nơi mới chưa vẽ thì mọi màn tự xếp hàng, không vỡ giao diện. Muốn thêm nơi: thêm một dòng vào `MAP.places` (và cửa trong `DOORS`).
- Nhãn nơi (`.map-chip`) không rộng hơn nơi đó, chữ dài xuống 2 dòng; màn nhỏ chữ 12px.
- Test: `home-map-auto` (mọi cỡ màn: nhãn không chen nhau, không lòi ra ngoài, kín bề ngang; thêm 2 nơi giả vẫn vừa).

## 31. Giọng tiếng Anh AI, IPA theo giọng, tự đọc (bản 180)
- **Không thu sẵn từng câu tiếng Anh** (chủ dự án chốt 2026-12-17): nội dung mầm non → lớp 12 quá lớn. Tiếng Anh đọc bằng **giọng AI chạy trong máy**: Piper `en_US-kristin-medium` (dữ liệu LibriVox – công cộng), cùng bộ máy với giọng AI tiếng Việt (`js/aivoice-worker.js`), nhưng ở **luồng riêng thứ hai** (`AIVoiceEn` trong `js/aivoice.js`).
  - Tải ngầm một lần (~63,5 MB mô hình; thư viện ~20 MB dùng chung với giọng Việt) chỉ khi ở màn hình chính; lưu bộ đệm `be-hoc-vui-ai`, chạy offline.
  - Chỉ nạp mô hình vào bộ nhớ khi cần (mở trò Tiếng Anh, Thế giới tiếng Anh, Studio… hoặc câu tiếng Anh đầu tiên) – đỡ tốn RAM trên iPhone. Chưa nạp xong thì câu đó đọc giọng máy, không chờ.
  - Hook ở `speakRaw` (core.js): mọi câu tiếng Anh đi qua đây; chữ sáng theo giọng bằng cách báo từng chữ theo tỉ lệ độ dài (giống `onboundary`).
  - Xoá giọng AI tiếng Việt chỉ xoá mô hình tiếng Việt (worker `remove` theo `v`); không còn mô hình nào mới xoá thư viện.
  - Bố mẹ: chọn 🇺🇸 Anh-Mỹ / 🇬🇧 Anh-Anh (`settings.enAccent`), công tắc giọng AI tiếng Anh (`settings.enAI`). Anh-Anh chưa có giọng AI → giọng máy.
  - Đo thật (Chrome máy bàn): tải + nạp 13 giây, nạp vào bộ nhớ 3,4 giây; iPad cần đo lại.
- **IPA theo giọng**: `js/english-ipa-us.js` (tạo bằng `node tools/ipa_us.mjs` từ CMUdict, BSD – cần `tools/cache/cmudict*`, gitignored). `enIPA` / `biName` / thẻ Studio dùng `enD()` / `enIPAor()`: Anh-Mỹ lấy `EN_IPA_US`, Anh-Anh giữ IPA trong `EN_RAW`. Thêm từ mới vào EN_RAW thì chạy lại `tools/ipa_us.mjs` (từ CMUdict không có ghi vào `tools/ipa_us_missing.txt`, thêm vào bảng FIX).
- **Tự đọc**: `enAuto(g)` – mầm non → lớp 5 tự đọc câu hỏi và đáp án; lớp 6+ có nút 🔊 (`.enhear`) cạnh câu hỏi và đáp án. Bố mẹ tắt được (`settings.enAutoRead`).
- **Ghi công & giấy phép**: trang bố mẹ → Thông tin → 📜; thư mục `licenses/` (README + CMUdict-LICENSE), `tools/data/cefrj/` (CEFR-J + điều khoản).
- Test: `english-voice`.

## 32. 🌍 Thế giới tiếng Anh – mầm non (bản 181)
- `js/english-world.js`: kho chủ đề `EN_TOPICS` (Animals, Colors, Head to toes – mầm non). Mỗi từ: `[hình hoặc '#màu', từ, cụm cho câu "This is …", số nhiều, cử chỉ]` (cử chỉ = khoá `DANCE_MOVES` hoặc `[emoji, vi, en]`). Mỗi chủ đề có `story` (4–6 trang, `tips` = 1–2 câu gợi tiếng Việt cho bố mẹ ở giữa truyện, có một câu cố tình nói sai) và `chant` (4 dòng, mỗi dòng một động tác).
- Trên bản đồ là một **nơi riêng** (`MAP.places` id `enworld`, ảnh `img/map/globe.svg`), chạm là mở thẳng khu – không phải cửa thứ 6 (màn chính dạng cửa giữ 5 cửa; trò nằm trong cửa Khám phá).
- Ba cửa: 🎧 Nghe (truyện dùng lại `startStories(stage,{story, back})`, chữ sáng theo giọng AI, 🇻🇳 chạm mới hiện nghĩa; chant: bạn cáo + thẻ động tác + đếm 4 phách, nhạc chậm, không chấm điểm) · 🎮 Chơi (🌟 Gặp từ = vòng năm bước; 🙊 Bạn cáo nói nhầm; trò Tiếng Anh) · 🎤 Nói (`window.EN_WORLD_TOPIC` → Studio mở thẳng thẻ Bé nói tiếng Anh với từ của chủ đề).
- Vòng gặp từ năm bước: tranh + tiếng → cử chỉ → nói cùng (rồi khoảng lặng nói sau) → cáo nói nhầm, bé sửa → phút cuối "cáo quên tên", chờ 2,6 giây rồi cáo nói. 3 từ ít ngày gặp nhất.
- `EnSeen` (sổ từ, theo bé, `enSeen`): `{n, d, last, f:[đúng ngay, số lần hỏi], fd, fl}`; "quen rồi" = n ≥ 10 và d ≥ 3 (mầm non) / 4 (lớp 1+); khoảnh khắc khi đúng ngay ở ngày thứ 3 (`enMoments`). Trang bố mẹ → Bé học thế nào → 🌍 Con đã quen (theo chủ đề, khoảnh khắc, gợi ý tuần `EN_WEEK_TIPS`). Tiếng Anh mầm non – lớp 1 không hiện trong "Điểm yếu".
- `EnBed`: Giờ đi ngủ – sau chuỗi truyện tiếng Việt mở "🌙 Truyện tiếng Anh hôm nay" của chủ đề đang học, cùng truyện trong 4 tối (`enBed {id, days}`), rồi nhạc ru. Bố mẹ tắt ở Cài đặt chung (`settings.bedEn`).
- Tiếng Anh mầm non, lớp 1 (`gentle` trong `startEnglish` → `quiz` của core.js): chọn sai không âm báo sai, không `Mascot.oops` – lời "Ồ, mình cũng hay nhầm…" rồi nghe lại câu hỏi. Studio: "Cùng nói nào!" ở mọi từ mới (mầm non, lớp 1), lớp 1 không giới hạn Nghe lại.
- Thêm chủ đề: thêm mục vào `EN_TOPICS` (từ có trong EN_RAW; từ mới thì chạy `tools/ipa_us.mjs`), chạy `node tools/en_check.mjs` (CEFR-J trong `tools/data/cefrj/`), đưa chủ dự án duyệt truyện/chant. Không cần tạo file giọng.
- Test: `english-world`.

## 33. 🌍 Tiếng Anh lớp 1 – học kỳ 1 (bản 182)
- 5 chủ đề lớp 1 trong `EN_TOPICS` (`lvl:1, term:1`): 👋 Chào nhau nào · 🎒 Cặp sách của mình · 🌈 Cầu vồng · 👪 Người thân trong nhà · 🔢 Đếm cùng bé. Tên do app đặt; **màn của bé không bao giờ hiện tên/số Unit sách** – trường `ref` ({gs:[…], ss:[…]}) chỉ hiện ở Trang bố mẹ → 🌍 Con đã quen → 📚 bảng tra.
- Trường thêm của chủ đề lớp 1: `patterns` (≥ 2 mẫu câu), `frame` (khung câu một chỗ trống: câu hỏi `q`, câu `s` có `___`, các từ `fill`), `slip` (câu cáo nói nhầm), `recycle` (chủ đề trước để ôn), `fetch` (cảnh Nghe và đưa), `rhymes` (đồng dao đã có), `story.rep` (mẫu câu truyện lặp ≥ 3 lần). Mầm non `from` → chủ đề lớp 1 nối tiếp.
- Học kỳ: `enTerm()` – `settings.enTerm` 'auto' | 1 | 2 (tự động: tháng 9 – tháng 1 là học kỳ 1). Học kỳ 1: không câu chữ cái, chữ tiếng Anh nhỏ (lớp `en-quiet`); bố mẹ tắt chữ hẳn (`settings.enShowText=false` → `en-hide`).
- Trò Tiếng Anh lớp 1 (`ENG[1]`): `eg1Listen`, `eg1PicWord` (từ của chủ đề đã mở, ưu tiên từ ít gặp theo `EnSeen`), `eg1Frame` (mẫu câu), `eg1Class` (lời cô giáo, học kỳ 1 bỏ "Write your name"), `eg1Review` (ôn mầm non), `eg1Letter` (chữ cái chỉ học kỳ 2). `window.EN_FOCUS = id chủ đề` → chỉ chủ đề đó (bỏ khi rời trò). Ghép chữ 3 chữ cái chuyển sang lớp 2. `letterQ` chỉ lấy chữ khớp chữ đầu của từ (bỏ X – Fox).
- Chính tả theo giọng: `enSp(text)` – Anh-Mỹ đổi colour→color, favourite→favorite, mum→mom (dữ liệu lưu dạng Anh-Anh).
- Studio lớp 1: cửa 🎤 Nói đưa `EN_WORLD_TOPIC[3]` = một câu khung đã điền → thẻ có 3 từ + 1 mẫu câu.
- Nghe và đưa: `window.FE_FOCUS = {scene, words}` → mở thẳng cảnh, bạn nhờ đồ của chủ đề trước.
- `tools/en_check.mjs` lớp 1: được dùng từ của chủ đề ôn, từ mẫu câu, `EN_G1_FUNC` (từ chức năng A1 + tên nhân vật app); câu truyện ≤ 7 từ, một câu mỗi trang (cặp hỏi – đáp tính là một), `story.rep` lặp ≥ 3 lần.
- Sửa kèm: (1) Thế giới tiếng Anh theo chế độ sáng/tối – màu dùng biến `--ew-*` (`:root` sáng, `[data-mode=dark]` tối), không viết cứng màu sáng; (2) giọng AI tiếng Anh: `AIVoiceEn.synth` thêm dấu chấm cho câu/từ chưa có dấu kết thúc – Piper đọc "duck" trần ra ~2 giây, giật 5 đoạn, "duck." ~0,5 giây; worker nhận thêm `sc` (noise, length, noise_w) để thử; (3) Studio: chỉ lớp 1 được nghe mẫu quá 2 lần (bản 181 nới nhầm cả mầm non).
- Test: `english-g1`.

## 34. Tiếng Anh: đọc chậm rõ, sai không phạt tới lớp 5, câu nhiều đáp đúng (bản 183)
- 🌍 Thế giới tiếng Anh (và Studio mở từ đó) đọc chậm, rõ: `AIVoiceEn.slow()` → Piper `sc = AIVoiceEn.SLOW = [noise 0.5, length 1.3, noise_w 0.55]`, nghỉ 350 ms giữa câu; giọng máy dự phòng rate ≤ 0.7. Bố mẹ tắt: `settings.enSlow=false` (Cài đặt giọng). Đo thật: "What's this? It's a pencil." 2,31 → 3,01 giây, từ đơn ~+15%, không vỡ đoạn.
- `gentle` (không âm báo sai, không mặt buồn) cho mầm non – lớp 5.
- Câu hỏi nhiều đáp đúng: `q.alts` (đáp án khác cũng đúng, `same` của grade.js nhận), `q.replies` ({lựa chọn: câu cáo đáp}), `q.picked` (grade.js ghi theo nút bé chạm, `b.__it`). Dùng ở `likeQ` (F0), `tableQ`, `permitQ`.
- `pluralQ3` (lớp 3): chỉ số nhiều có quy tắc (`PLURALS_REG`), tranh một / nhiều, mọi phương án viết đúng; `pluralQ` bất quy tắc giữ cho lớp 4.
- Thế giới tiếng Anh theo đúng lớp: chủ đề của lớp bé trước (lớp 1 theo học kỳ), chủ đề lớp dưới để ôn (lớp gần nhất trước), không hiện lớp trên; chữ nhỏ (`en-quiet`) chỉ lớp 1 học kỳ 1.
- Test: `english-fix183`.

## 35. 🌍 Tiếng Anh lớp 1 – học kỳ 2 (bản 185)
- 7 chủ đề `term:2`: 🧸 Hộp đồ chơi · 🙂 Mắt mũi tay chân · 🐾 Bạn thú · 🍎 Món ngon · 🏃 Bé vận động, và 2 chủ đề nghe thêm (`extra:true`, chỉ truyện, không chant): 🏠 Nhà mình · 🌳 Ra ngoài chơi. Trường mới: `tpr` (lời làm theo cho "10 phút cùng con"), `minimal` (cặp âm một/nhiều). Đồng dao đã có gắn vào: Pat-a-Cake (Món ngon), Row Your Boat (Vận động), Twinkle + Rain (Ra ngoài chơi).
- `EN_G1_LETTERS`: 13 chữ theo thứ tự b m h t p n s l c g f w a, mỗi chữ có từ ví dụ bắt đầu đúng âm (c chỉ lấy /k/). Khung màu chàm riêng có nhãn 🌍 (`--ew-ind*`), không cùng màn với chữ tiếng Việt. Chỉ khi lớp 1 học kỳ 2 (hoặc lớp 2+). Trò: 👂 Nghe và tìm (cáo đọc 2 từ ví dụ, bé chọn tranh bắt đầu giống vậy), ✍️ Tô chữ (`traceView(area, 'en', ch)`). Trò Tiếng Anh lớp 1 học kỳ 2: `eg1Letter` dùng 13 chữ này.
- 🔁 Ôn vui (`EnFun`): hiện khi đã gặp ≥ 6 từ và lần trước ≥ 3 ngày (`enFun`); 5 lượt, từ ít ngày gặp nhất.
- Cặp âm: cửa "Một hay nhiều?" ở chủ đề có `minimal` (cat/cats…).
- Thế giới lớn dần: chủ đề "quen rồi" (`enwKnown`: ≥ 60% từ đã quen) → bạn nhỏ đi lại ở cuối màn chọn chủ đề (`.ewworld`).
- Khu bố mẹ: chọn bộ sách + Unit đang học (`settings.enBook {b:'gs'|'ss', u}`) → chủ đề tương ứng có 🏫 và lên đầu, không khoá chủ đề khác; "👨‍👩‍👧 10 phút cùng con" (5 bước, nút nghe truyện, nút phát lời làm theo).
- `en_check`: chủ đề không có chant vẫn kiểm được truyện.
- Test: `english-g1-term2`. Sửa test `bedtime-chain` (tắt truyện tiếng Anh, đã có test riêng).

## 36. 🎬 Hoạt cảnh có phụ đề, giọng AI Anh-Anh, "Một hay nhiều?" đổi cặp dễ/khó (bản 186 – Bản E)
- **Giọng Anh-Anh:** `en_GB-cori-medium` (giọng Cori Samuel, dữ liệu LibriVox công cộng; ghi ở `licenses/README.md`). `AIVoiceEn.ID` đổi theo `settings.enAccent`. Hai giọng cùng nằm trên máy (Cache API `be-hoc-vui-ai`), chỉ nạp vào bộ nhớ giọng đang dùng: worker nhả phiên cũ khi đổi giọng. Đổi giọng gọi `AIVoiceEn.switchAccent()`; giọng đã tải thì không tải lại. Trước khi tải giọng thứ hai, `roomFor` kiểm `navigator.storage.estimate` (cần ~90 MB). Thiếu chỗ thì `err='space'`, đọc giọng máy, không tự xoá gì. Khu bố mẹ liệt kê giọng đã tải, mỗi giọng một nút 🗑 (`removeVoice(v)`).
- **Bộ máy hoạt cảnh** `js/english-scene.js` (`EnScene`):
  - Nền vẽ bằng code (`BGS`), nhân vật emoji (`CAST`), động tác `ACTS`: hold, fly, hug, wave, run, jump, point, show, hide, happy, eat, dance, sleep, touch, give. Canvas sắc theo devicePixelRatio, dừng khi rời màn.
  - Kịch bản `js/en-scenes/mn.js`, `g1.js`, mỗi chủ đề một cảnh, chỉ nạp khi mở cửa 🎬 (không có trong index.html hay danh sách tải trước của sw.js).
  - Màn xem trước 3 từ khoá, phụ đề sáng theo giọng (`speakRaw.onword`). Chạm chữ thì cảnh dừng, nghe chữ, nghĩa tiếng Việt và IPA, rồi đọc lại câu. Điểm dừng `ask/tap/yes` chờ bé, chạm khác thì nhân vật nói nhẹ "That's …!" rồi hỏi lại. `together:true` hiện "🎤 Nói cùng mình nhé!" và đọc lại câu.
  - Cuối cảnh có 🔁 Xem lại. Số ngày đã xem lưu ở `enScn`, sổ từ được cộng.
  - Phụ đề theo tuổi: mầm non và lớp 1 học kỳ 1 chữ nhỏ, từ học kỳ 2 đầy đủ. Phụ đề tiếng Việt `settings.enSubVi` mặc định tắt. Gợi ý `tips` chỉ hiện ở khu bố mẹ (mục 10 phút cùng con).
- **Định dạng cảnh:** `{id, topic, keys:[3], cast, bg, props, beats:[{who, say, act, vi, together} | {who, ask, tap, yes, vi}], tips}`. `en_check` kiểm từ vượt cấp, câu ≤ 7 từ (mầm non ≤ 5), đủ 3 từ khoá, act/bg có trong bộ máy, 5–8 câu thoại, 2–4 điểm dừng, mẫu câu lặp ≥ 3 lần, mỗi cảnh ≤ 5 KB.
- **Một hay nhiều?:** cặp từ của mọi chủ đề đã tới có `minimal` (thêm ở Cặp sách, Hộp đồ chơi, Món ngon). Bắt đầu cặp -s /s/; đúng liền 3 lượt thì thêm cặp /z/; chọn khác 2 lần thì về cặp dễ. Đúng thì nghe "cat… cats!" (từ nhiều đọc chậm). Chỉ mở từ lớp 1 học kỳ 2.
- Test: `english-scenes`. Chưa làm: hoạt cảnh trong Giờ đi ngủ; thẻ nói "cats" so giọng mẫu; đo giọng Mỹ/Anh đọc rõ -s/-z trên máy thật.

## 37. Sửa dữ liệu tiếng Anh lớp 4–12 (bản 187 – J0, N0, L0, P0, R0)

- **Chỉ phương án có thật:** bỏ goed, winned, teached, hoter, expensiver, fastly, gooder, foots, her's, "using to", "needn't to", "am not I"… Hàm `comparative`/`superlative`/`vOpts` chỉ sinh dạng có thật. `tools/en_check.mjs` quét bộ câu lớp 6–12 và báo lỗi nếu còn.
- **Câu hỏi về bản thân** (Do you…?, Have you ever…?, What kind of… do you like?): nhận mọi đáp hợp lệ, cáo đáp theo lựa chọn (`dlg4` phần tử thứ 5 `{alts, replies, all, re}`).
- **Tên chủ đề lớp 6–12** là tên chủ đề của app (Tuần đầu cấp hai, Những cuộc đời truyền cảm hứng…). Tên Unit sách chỉ ở `EN_REF_GS` cho khu bố mẹ; điểm ngữ pháp chuyển sang `q.why`, hiện khi chọn chưa khớp.
- **Người thật:** bỏ tên người đương thời / thương hiệu (My Tam, Tom Hanks, VTV1…). Người thật đã mất từ lâu (Graham Bell, Edison, Marie Curie) có `{real:'năm–năm'}` và nhãn "👤 Người thật · Real person".
- **Không áp lực:** mọi lớp chọn sai không âm báo sai, không mặt buồn. Lớp 6–12: dòng nhẹ "Chưa khớp – xem gợi ý nhé." kèm 💡 điểm ngữ pháp, không gọi "bé". Màn rương bỏ "Bé đúng ngay X trên Y câu", thay "Xong Y câu – nghỉ tay rồi chơi tiếp nhé!". Bỏ câu "pass/fail the exam".
- **Phần Mở rộng** (`ENG_EXTRA`): cấu trúc ngoài sách của lớp (used to lớp 7–8, câu bị động/điều kiện/câu hỏi đuôi lớp 9, đồng nghĩa/trái nghĩa/đảo ngữ lớp 10–12) chỉ trộn khi bố mẹ bật "➕ Mở rộng" (`settings.enExtra`, mặc định tắt).
- Lớp 4–5 chưa có chủ đề 🌍 riêng: dòng nhẹ "🌱 Chủ đề lớp N đang được làm". Sổ từ `EnSeen` tăng lên 2500 từ, trần 150 KB.
- Test: `english-j0`, `english-n0`, `english-l0`.

## 38. 🎬 Studio: micro, nút bấm và trang 🔍 Kiểm tra Studio (bản 188)
- Micro đi cùng camera: mở Studio thì xin `{video, audio}` **một lần** (micro có lọc vọng, lọc ồn); track tiếng tắt (`enabled=false`) cho tới khi bé bấm 🎤. Nút 🎤 chỉ bật / tắt track, không xin quyền lần nữa. Chưa có track thì mở lại camera kèm micro trong chính cú bấm. Micro bị từ chối thì xin lại chỉ camera (camera vẫn chạy), bấm 🎤 thì hiện hướng dẫn cho PWA trên màn hình chính.
- Phiên âm thanh iOS (`navigator.audioSession`): đặt `play-and-record` trước khi xin micro và khi micro bật; tắt micro hoặc rời Studio thì trả `playback`. `mediaSession()` không đặt lại `playback` khi Studio đang giữ micro.
- AudioContext: mọi cú chạm trong Studio gọi `Studio.wake()` (context không 'running' thì resume, đã 'closed' thì tạo mới và nối lại micro). Âm thanh chưa chạy lúc quay thì đưa thẳng track micro vào clip (vẫn không ra loa); không có tiếng thì vẫn quay hình và báo nhẹ một lần.
- Nút: mọi nút của Studio (điều khiển, khay, thẻ học, nhảy, thư viện – bọc qua MutationObserver) chạy trong `Studio.safe()`: lỗi ghi vào sổ lỗi trên máy và báo nhẹ, không làm các nút khác "chết". `loop()` bọc try. `recBegin` bọc try: lỗi thì về 'idle' và chụp ảnh; chỉ coi là đang quay khi `start()` chạy được. Người gác `unstick()`: kẹt 'count' quá 5 giây hoặc 'saving' quá 6 giây thì tự gỡ, bấm nút lúc kẹt cũng gỡ.
- Khu bố mẹ: **🔍 Kiểm tra Studio** (phiên bản, CACHE, chế độ màn hình chính, isSecureContext, getUserMedia, MediaRecorder và định dạng, quyền camera/micro, xin thử `{video, audio}`, bật/tắt track, AudioContext trước/sau resume, audioSession, iOS, trạng thái Studio, 10 lỗi JS gần nhất), **🎤 Thử micro 3 giây** (so thu thẳng và thu qua Web Audio, chỉ đếm byte, không lưu), **Chế độ chẩn đoán Studio** (góc dưới hiện phần tử dưới ngón tay và nút đã chạy). Sổ lỗi `ErrLog` (telemetry.js) giữ 10 lỗi, có thêm promise bị từ chối.
- Chưa thử trên iPad thật; khi Studio còn lỗi, nhờ bố mẹ mở 🔍 và chụp màn hình.
- Test: `studio-controls` (iPad ngang/dọc, iPad mini, điện thoại); cập nhật `studio-fix186`, `mini-studio-rec`, `mini-studio-learn`.

## 39. 🔒 Cửa 🎤 Nói tôn trọng công tắc Studio của bố mẹ (bản 189 – TA0)
- Studio vẫn tắt sẵn (`settings.enabled.studio=false`). Khi bố mẹ chưa bật Studio hoặc đã tắt camera, cửa 🎤 Nói của Thế giới tiếng Anh **không mở camera, không hiện hộp hỏi quyền**: chạy vòng "Nói theo bạn cáo" (cáo đọc mẫu, chờ bé nói theo, cáo đọc lại; 5 từ ít gặp nhất; không ghi âm, không chấm) kèm dòng nhỏ cho bố mẹ.
- `startStudio` tự chặn mọi lối vào khác: chưa bật thì chỉ hiện "Studio đang nghỉ", không gọi getUserMedia.
- Nút chọn ở "Gặp từ" và "🙊 Bạn cáo nói nhầm" có tranh (bé chưa đọc được chữ). "Bạn cáo nói nhầm" dừng yên tĩnh sau 5 lượt rồi về các cửa.
- Test: `english-studio-gate`.

## 40. 🎬 Studio: 20 món đồ vẽ bằng code (bản 189 – SV)
- Trước đây `STUDIO_ART` rỗng nên 20 món đi qua `placeholder()` → bong bóng tròn có emoji (che mặt bé, sai nghĩa). Nay `js/studio-drawn.js` vẽ cả 20 món vào `STUDIO_DRAWN`: vương miện vàng/bạc, vòng hoa, mũ tiệc, mũ phù thuỷ, nơ; tai mèo/thỏ/gấu/cáo là **hai tai rời**, sừng kỳ lân; kính tim, kính sao **tròng trong** để lộ mắt; mũi hề, râu mèo, má hồng.
- Khung (`frame-*`) vẽ theo đúng W×H của canvas (`studioFrame`), chỉ giữ một cỡ mỗi khung, đổi hướng máy thì vẽ lại – lâu đài không còn dẹt khi iPad nằm ngang.
- Ô ✨ phép màu và rô-bốt 3D chưa tải: biểu tượng vẽ bằng code (`STUDIO_TRAY_ICON`). Hình AI sau này (`STUDIO_ART`) vẫn tự thay chỗ.
- Thanh thẻ học 📚 và thanh nhảy 💃 nằm ngay trên khay đồ (khay dọc bên cạnh thì sát đáy) – không che vùng trên đầu, không chồng nút quay. Người nhảy mẫu có đầu cáo vẽ bằng code. Đồ mặc định khi không thấy mặt nhỏ hơn, xếp gọn.
- Test: `studio-no-placeholder` (kèm ảnh `tests/out/studio-drawn-all.png`), `studio-frame-landscape`, `studio-bars-no-cover`; `mini-studio-items` thử ảnh AI thắng hình vẽ.

## 41. 🌱 V0a – bỏ phạt và bỏ sao hiện ra trên toàn app (bản 190)
- **Sai không phạt ở mọi môn, mọi lớp** (`gradeGame` mặc định `gentle`): mầm non – lớp 3 → bạn đồng hành tự nhận nhầm, cho nghe lại câu; lớp 4 trở lên (`g>=4`, phủ tới lớp 12) → `'teen'`: hiện `.whyhint` khi câu có `why` (hoặc môn có `hint`), không có thì "Chưa khớp – đọc lại câu hỏi rồi thử lần nữa nhé". Không `sfx.bad`, không `Mascot.oops`. Môn có thể truyền `hint:(q, grade)=>…` để gợi ý cách nghĩ theo loại câu (dùng từ V0b).
- **19 trò Đóng vai**: bỏ `sfx.bad()` và `Mascot.oops()` (giữ cú rung nhẹ của thẻ).
- **⭐ phương án B**: `addStar()` chỉ đếm ngầm (giữ cho sao lưu, hồ sơ bé), không `showStars`, không cổ vũ; `.starbox` ẩn.
- **🎓 chọn lớp qua khoá bố mẹ** (`parentGate`); lớp 4+ không gọi "bé" (cả lời nhắc sai).
- **Toán lớp 5–7**: hàm chung `decK(x, f, how)` làm tròn trên số nguyên (72,835 → 72,84; trước đây 72,83 vì 7283,4999…); `decP(k, p)` viết số chính xác; `dec()` dùng dấu trừ thật "−". Sửa `g5Round`, `g6Dec`, `g7Real` (làm tròn), `g5Mental` (12,34 : 100 = 0,1234, trước đây làm tròn còn 0,123), `g5Cmp` (3,0 ☐ 3,00 từng in thành "3 ☐ 30").
- **Kỹ năng sống**: thêm dấu phẩy thiếu ở thẻ "Biết điểm mạnh…" (hai thẻ từng bị JS đọc thành một chuỗi, mất thẻ lớp 4 "cảm ơn cô lao công").
- Test: `math-round-v0a` (10.000 câu mỗi dạng, so với cách tính số nguyên), `v0a-gentle`.

## 42. 🌱 V0b – Lớp 1 và mầm non (MN0) (bản 191)
- **Mọi màn đố mặc định dịu** (`core.js` onWrong): không khai báo `gentle` thì mầm non – lớp 3 coi như `true`, lớp 4+ `'teen'`. Không file nào ngoài lõi còn `sfx.bad` / `Mascot.oops`. Mầm non chọn sai: đọc to chữ trên thẻ vừa chạm (bé chưa biết đọc).
- **Gợi ý cách nghĩ theo loại câu** (`hint` của `gradeGame`): `mathHint`, `vietHint`, gợi ý Khoa học cho mầm non – lớp 3 (đếm tiếp bằng ngón tay, xếp hai bên cạnh nhau, nghe phần cuối của tiếng…), hiện ở `.whyhint`.
- Ô chọn lớp trong trò ẩn với mầm non – lớp 3 (đổi lớp qua 🎓 có khoá bố mẹ).
- **Toán lớp 1**: phương án nhiễu theo lỗi bé hay mắc (`errOpts`: lệch 1, lệch 1 chục, đảo chữ số, lẫn cộng – trừ), không số âm, cộng cm không nhớ, không 0 + 0; đồng hồ lớp 1 chỉ giờ đúng.
- **Tiếng Việt**: mầm non nghe âm đầu (bỏ hỏi chữ in hoa), lớp 1 bỏ "từ chỉ sự vật, hoạt động" (bài lớp 2), thêm vần oi; chữ Ư là "chim ưng".
- **Khoa học lớp 1**: bỏ câu biển báo trùng, thay câu hướng Mặt Trời lặn và "một ngày 24 giờ" (bài lớp 2–3).
- **Kỹ năng sống**: thời gian biểu, nhận lỗi mở cho lớp 1; lời nhắc thành gợi ý; **bài cảm xúc "bé thấy thế nào" nhận mọi lựa chọn** ("Con thấy … à, mình hiểu").
- **Truyện**: bỏ ⭐☆ theo số câu đúng; "Cậu bé chăn cừu" kết bằng việc cậu nói thật và được tin (không kết bằng lời răn hậu quả).
- **Cất bài lớp 1 khỏi mầm non**: tab Tô vần, Đồng hồ & tiền, Dẫn nước, Hai bạn qua suối (`minLevel:1`). Câu "số nào lớn nhất" đọc đủ các số; nhãn "Mầm non (3–6 tuổi)".
- Test: `grade1-v0`, `mn-v0`.

## 43. 🧹 Bản LINT – sửa lỗi lặp toàn app và test chung `content-lint` (bản 192)
- **Test chung** `node tests/content-lint.mjs` (≈1 phút, không cần trình duyệt; nạp app bằng `tests/lib/load-app.mjs`, 4 môn chạy song song, 1.500 câu mỗi hàm sinh, hàm làm tròn/phân số ×8). Kiểm: bảng dữ liệu thiếu dấu phẩy, câu ném lỗi, đáp án không nằm trong phương án, hai đáp án đúng / hai phương án cùng giá trị (cùng đơn vị), định dạng toán (gạch nối, "1x", "+ 0", "x¹", NaN, dấu chấm thập phân), lộ đáp án (dài nhất, luôn nằm giữa, một vị trí, dồn một giá trị – đo đúng cách `grade.js` hiện phương án), êm (sfx.bad, hàng sao, lõi mặc định dịu, đồng hồ), chữ "bé" ở lớp ≥ 4, thẻ Kỹ năng sống, danh sách đen câu thơ (`tests/data/blacklist.json`), kiến thức cũ (63 tỉnh, ADN, Hiến pháp 2013, người còn sống), câu lớp thấp lọt lên, Lồng đèn.
- **Chuẩn** `tests/data/lint-baseline.json`: lỗi đang có (đã chia cho các đợt V0 theo lớp). Test chỉ hỏng khi có lỗi mới hoặc lỗi cũ tệ hơn; sửa xong chạy `--update` để chuẩn teo lại. Kiểm "cứng" (dấu phẩy, âm báo sai, đáp án ∉ phương án, ném lỗi) luôn phải sạch. Test `content-lint` trong `tests/integration.mjs` chạy nó.
- **`pickOpts4`** (`grade.js`): đáp án số đứng nhỏ nhất / thứ 2 / thứ 3 / lớn nhất với xác suất ngang nhau (bên nào thiếu lấy đối xứng qua đáp án hoặc số liền kề; hiểu "16 000", đơn vị; bỏ qua nhiễu kiểu ×10). `numOpts` cũng chọn vị trí đều; `g5Mental` chọn vị trí đều.
- **`mathFmt`**: mọi câu Toán qua một bước chuẩn hoá phần chữ (không đụng HTML): dấu trừ "−", "1x" → "x", bỏ "+ 0"/"0 +", "x¹" → "x". `sgn()` in "(−5)".
- **`opt()`** bỏ phương án trùng giá trị (3/3 và 7/7, 1/2 và 6/12) và phương án nhiễu bằng giá trị đáp án.
- **Sao (phương án B)**: Logic hiện ✓ thay hàng sao, Nhảy đếm sao ngầm, hàng 1–3 sao cuối ván (Logic, Chạm nhanh, ghép hình) ẩn. **Chạm nhanh** bỏ đồng hồ 45 giây: chơi tới khi đủ số lần đúng (chủ dự án có thể chốt lại).
- **Kỹ năng sống** `dosFor`: lớp ≥ 4 không lấy thẻ gọi "bé"; lớp ≥ 6 thẻ của lớp < lv−2 tối đa 1/3.
- **Soát sự thật (mầm non – lớp 5)**: đèn vàng = dừng trước vạch, trừ khi đã qua vạch (Luật 36/2024 Đ.11; đèn vàng nhấp nháy mới là đi chậm); qua đường = nắm tay người lớn (Đ.30, trẻ dưới 7 tuổi); lạc ở siêu thị = đứng yên, nhờ nhân viên cửa hàng; hướng dương chỉ quay theo Mặt Trời khi còn non; nam châm không hút chìa khoá (đồng thau) – thay bằng đinh ghim; chim cánh cụt không sống cùng gấu, sói (Đội cứu hộ hồ băng đổi sang thiên nga); câu ổ cắm điện; `zQ` viết "35,5".

## 44. 🔤 EN-FIX a – tra nghĩa và IPA tiếng Anh (bản 193)
- **`enLookup`** (`js/english.js`): khớp nguyên từ trước; tách đuôi chỉ khi không có nguyên từ, không cắt về gốc ≤ 2 chữ (trừ go, do, be), thử gốc+e trước gốc (uses → use, notes → note), danh từ trong `EN_NOUN_ONLY` không suy ra -ing/-ed (ringing ≠ "chiếc nhẫn"). Giọng Mỹ đuôi -er là /ɚ/; young/strong/long + -er/-est có /ɡ/. "used to" đọc /juːst/ (`enCtx`). Thêm vào `EN_RAW`: as, uses, used, using, hates, notes, ones, fires, news, seconds, ringing, younger…
- **`tools/ipa_us.mjs`**: CMUdict có nhiều cách đọc thì chọn cách khớp IPA Anh-Anh của `EN_RAW` (khung phụ âm, vị trí nhấn; nguyên âm chỉ so ở từ đồng hình khác âm) → read /riːd/, live /lɪv/, close /kloʊz/, use /juːz/, bow /boʊ/, subject /ˈsʌbdʒɪkt/. Một từ chỉ một dấu nhấn chính (thirteen /ˌθɝːˈtiːn/). Từ đồng hình khác âm không có trong `EN_RAW` (không biết nghĩa) thì không ghi IPA. Sửa tay: thirty, kilometre, sometimes, email, giraffe, carousel, library, address.
- **`content-lint`** mục 12: IPA đúng một ˈ mỗi từ, ký hiệu đúng giọng, đồng hình khác âm, bảng tra từ mẫu.

## 45. 🔤 EN-FIX b – câu tiếng Anh đúng ngữ pháp, một đáp án đúng (bản 194)
- **Câu ghép tự động** (`presentSimple4`, `pastSimple5`, `presentCont5`, `presentSimple`, `presentCont`, `pastSimple`, `presentPerfect`): mỗi động từ có tân ngữ/bổ ngữ hợp nghĩa (`VOBJ`), "The dog" chỉ đi với việc chó làm được (`DOG_OK`, `DOGOBJ`), động từ trạng thái không chia tiếp diễn hay "has just" (`EN_STATE`), việc nghe vô lý với "every day" bị loại (`EN_DAILY_NO`). "My mum" qua `enSp` (giọng Mỹ thành "My mom"); `enSp` đổi cả grey → gray. Lớp 6 dùng trạng ngữ khác lớp 4 để không lặp câu.
- "Enjoy your bread!" (không "your some bread"), "How much are the noodles? – They're…", mầm non "strawberries, peaches, mangoes" (`enPl`), cáo nói "I can run!" / "It's red!" (không "This is run!").
- **Sự thật**: Hiệp định Paris "Adopted in 2015"; gấu trúc (đã xuống "Vulnerable") thay bằng sao la.
- **Một đáp án đúng**: 🅿️ → 🚫; bỏ nhiễu Should (May I open…), take (decision, exercise), from (tired of), studies/has (judo), under (bridge), slept (while), bought (suggested), (no article) (guitar), is/will/can ở câu tường thuật (dùng câu chỉ đúng lúc nói); SYN/ANT bỏ cặp gần nghĩa (enormous–huge, ancient–modern), open–closed; driver 🚕; gấu "catching fish"; lookQ đại từ theo tranh, bỏ friendly/round eyes; mũ bảo hiểm "ride a bike" (should). Lớp 1: bỏ 👧 sister, 👋 goodbye khỏi chữ cái, sách 📕, lọc để phương án không có hai tranh giống nhau (`eg1Letter`, trang chữ cái).
- **Lớp 11–12** dùng `WORDFORM_B2`, `GERUND_B2` (câu mới, khó hơn) thay bộ của lớp 8/10.
- **`content-lint`** mục 13: mẫu câu sai (your a/some, How much is + số nhiều, This is + động từ/màu, động từ trạng thái -ing, ngoại động từ thiếu tân ngữ, con chó làm việc của người), số nhiều sai chính tả (cả phương án nhiễu), tỉ lệ câu lớp g trùng lớp ≤ g−2 (`endup|g`, lớp 11 26,9%, lớp 12 47,8% – chỉ được giảm; xuống < 10% khi làm R0 có ngân hàng riêng cho PASSIVE, COND, RELATIVE, REPORTED, PHRASAL, ADJPREP, CONNECT).
- Còn lại (28 câu không tự nhiên, IPA lẻ, diều 🔷, emoji nước cam…) đi theo đợt tiếng Anh của từng lớp như kế hoạch.

## 46. 🦊 TA1 – Thế giới tiếng Anh: giữ bé trong thế giới, một giọng mỗi buổi (bản 195)
- **Bạn cáo nói nhầm**: biểu tượng 🦊 (không còn 🙊), 5 chấm tiến độ `ewdots`; xong 5 lượt cáo cảm ơn rồi **dừng yên tĩnh** với 3 lựa chọn (Chơi lại / Gặp từ / Trò khác), không tự chuyển trang.
- **Trò Tiếng Anh mở từ thế giới** (`window.EN_FROM_WORLD`): `#game.fromworld` ẩn ⭐ và ô chọn lớp, cáo 🦊 đi đường thay gấu, đích 🏡 thay 🎁; hết lượt không rương (`quiz` nhận `o.world`) mà cáo hỏi "Chơi tiếp / Về Thế giới tiếng Anh"; 🏠 (`window.BACK_TO`) về lại `enworld`. Mở thẳng trò từ bản đồ thì như cũ.
- **Truyện Thế giới tiếng Anh** bật nút 🎤 thu giọng bé (`KidRec`, `stories.js` điều kiện `own` có `enworld`).
- **Một giọng mỗi buổi**: mở trò lúc giọng AI tiếng Anh chưa sẵn sàng thì cả buổi đọc giọng máy (`AIVoiceEn.sessAI=false`), về màn chính rồi vào lại mới dùng giọng AI. Trang bố mẹ báo "⏳ Đang chuẩn bị giọng…".
- **Giọng AI tiếng Anh (~83 MB) chỉ tải khi bố mẹ bật** ở trang bố mẹ (`settings.enAIDl`: chưa chọn / `yes` / `no`). Chưa bật thì đọc giọng máy. Không hiện thẻ hỏi trên màn của bé (chủ dự án 2026-12-18: hạn chế hộp thoại khi bé đang chơi).
- **Lớp 4+**: không hiện chủ đề mầm non để ôn; mặc định đọc tốc độ thường (bố mẹ bật lại "đọc chậm" được).
- **Kỹ thuật**: hoạt cảnh dừng thì `cv.width=0` (trả bộ nhớ khung vẽ); `EnSeen.all()` giữ kết quả phân tích khi dữ liệu không đổi; `EnBed.pick` không lấy chủ đề học kỳ 2 khi đang học kỳ 1.
- Test `enworld-ta1`. Còn lại của TA1: dừng vẽ lại khi cảnh đứng yên (để chung với PHIM).

## 47. 🗣️ Bỏ giọng thu sẵn mp3 – chỉ còn giọng AI → giọng máy (bản 197)
- Chủ dự án chốt 2026-12-18: bỏ hai gói giọng thu sẵn **HoaiMy / NamMinh** (edge-tts, mp3; khoảng 46 MB, 3514 tệp). Xoá thư mục `voice/`, các công cụ `tools/make_voice.py`, `voice_commit.py`, `core_voice.mjs`, `fragments.mjs`, `collect_sentences.mjs` cùng dữ liệu `core.json`, `fragments.json`, `sentences.json`.
- `core.js`: bỏ `Pack`, `PACKS`, `VoiceSync`, `playClip`, `fragSafe`, `packable`; `speakText` chỉ còn giọng máy (`aivoice.js` bọc: giọng AI trước). Bỏ cờ `packVoice` của Đếm số, Chữ cái, Tập tô.
- Máy đang chọn HoaiMy/NamMinh tự chuyển sang **giọng AI** (`settings.voicePack='ai'`); bố mẹ đã chọn "Giọng của máy" thì giữ. `main.js` xoá bộ nhớ `be-hoc-vui-voice` cũ; `sw.js` không giữ bộ nhớ đó nữa, bỏ luật riêng cho `/voice/*.mp3`. Bước đưa lên GitHub Pages không chép `voice/` nữa.
- Trang bố mẹ: ô "Giọng đọc tiếng Việt" chỉ còn "✨ Giọng AI" (mặc định, tự tải ngầm) và "Giọng của máy".
- Giọng AI tiếng Anh **tự tải ngầm** khi chưa có (bỏ bước chờ bố mẹ bật ở bản 195–196); vẫn không có thẻ hỏi nào trên màn của bé.
- Test: bỏ các test chỉ dành cho giọng thu sẵn (voice-core, voice-frag, voice-lock, voice-preview, voice-packgame, voice-overlap, voice-name, voice-default, tự tải file giọng, index.json); `a2hs-voice` kiểm máy đang dùng HoaiMy chuyển sang giọng AI; `files` kiểm không còn `voice/`.

## 49. 🍿 PHIM0 – Bộ máy phim v2 và Rạp phim (bản 199)
- `js/english-scene.js` (kịch bản cũ chỉ có `beats` vẫn chạy):
  - Phim nhiều cảnh `scenes:[{bg, cast, beats}]`, chuyển cảnh mờ dần 0,6 giây.
  - Máy quay phóng nhẹ ≤ 1,12 vào người đang nói.
  - Nền mới: river, beach, shop, garden, street, bedroom.
- **Nhịp mới**:
  - `wait`: nói mẫu, 🎤 "Đến lượt con", chờ 7 giây, nói mẫu lại, chờ 4 giây, rồi tự nói tiếp thật vui. Có móc `window.EnVAD` cho TA4. Không chấm điểm.
  - `do`: cử chỉ `enGest`, nhân vật làm mẫu, chờ 6 giây.
  - `choose`: mọi lựa chọn đều đúng.
  - `narr`: lời kể 📖.
  - `sing`: chant cuối, dừng 3 giây sau mỗi dòng.
  - `ask`: 10 giây chưa chạm thì đáp án nhấp nháy, 20 giây thì nhân vật tự chỉ và đi tiếp.
- **Động tác mới**: `enter`, `exit`, `feel:sad|surprised|sleepy|think` (bong bóng 💧❗💤💭, mèo đổi mặt 😿🙀😺).
- **Theo tuổi** (`EnScene.phase`):
  - Phụ đề `settings.enCap` (auto/on/off): mầm non tắt, chạm tranh từ khoá để nghe nghĩa.
  - Câu Việt `settings.enSubVi` (auto/on/off; true/false cũ vẫn hiểu).
  - Tốc độ Piper `AIVoiceEn.filmScale` theo cấp phim, trả lại khi dừng; công tắc đọc chậm của bố mẹ vẫn được dùng.
- **Kỹ thuật**:
  - Cảnh đứng yên thì không vẽ lại; đang chờ bé thì vẽ 15 khung hình/giây.
  - Đồng hồ chờ dừng khi `document.hidden` hoặc khi đang giải nghĩa.
  - Dừng phim thì `cv.width=0`.
- **🍿 Rạp phim** (cửa 🎧 Nghe):
  - Kệ phim của cấp đang học và cấp trước, xếp theo bộ (`series`), ảnh bìa vẽ một lần.
  - 📅 Phim của tuần (chủ đề đang học) đứng đầu 5 ngày.
  - Xem lại thì cáo mời "Lần này con nói cùng cáo nhé!".
  - Hết phim: 🔁 / ✅ / ➡️ Phim tiếp (chỉ khi bé bấm).
  - Mầm non xem 3 phim liền thì cáo ngáp, gợi ý đi chơi, không khoá.
- **Trang bố mẹ**: phụ đề tiếng Anh, câu tiếng Việt (tự động / bật / tắt), số phim tối đa mỗi ngày, phim đã xem (`enFilmViews`).
- Test `english-film-v2`. 15 cảnh cũ đã viết lại theo chuẩn mới ở bản 201 (mục 51).

## 50. 🔎 PHIM1 – Công cụ kiểm phim `tools/en_film_check.mjs` (bản 200)
- Chạy: `node tools/en_film_check.mjs [--json] [--file a.js …]`. Mặc định đọc mọi tệp `js/en-scenes/*.js`. Có lỗi thì mã thoát 1. Đầu ra là bảng, mỗi phim một dòng.
- Kiểm theo bảng "Luật theo giai đoạn" (mầm non, lớp 1–3, 4–5, 6–9, 10–12):
  - số từ đích;
  - số lần nghe mỗi từ đích, gộp số nhiều; phim bộ lớp 4–9 cộng dồn theo `series` ≥ 7;
  - số lần hình lên màn (mầm non, lớp 1–3);
  - độ phủ từ đã biết: mầm non – lớp 3 như `en_check`, lớp 4+ theo CEFR-J A1/A2/B1, không tính từ đích;
  - số điểm dừng, câu dài nhất, thời lượng ước tính, dung lượng;
  - act/cast/bg có trong bộ máy; từ của nhịp `do` có cử chỉ; `tips` 1–3 câu.
- 15 cảnh cũ đã viết lại và đạt chuẩn ở bản 201 (mục 51).
- Nhịp `together`: mầm non – lớp 3 chờ 4 giây (bằng lần chờ thứ hai của `wait`), lớp 4+ giữ 2,2 giây.
- Test `en-film-check`: phim mẫu sạch; 3 kịch bản hỏng báo đúng luật (hear, len, cover).

## 51. 🎬 PHIM0 nội dung – 15 phim cũ viết lại (bản 201)
- 3 phim mầm non (4 từ) và 12 phim lớp 1 (5 từ): mỗi từ nghe 8–12 lần, hình ≥ 3 lần, 8 điểm dừng, 3 cảnh, hát ôn cuối, khoảng 4 phút. Giữ `id` cũ (sổ `enScn` không mất).
- `en_film_check` thêm luật vai: `speaker-self` (nhân vật tự gọi tên mình, nói "I'm <tên khác>"), `cast-ref` (gọi tên người không có trong cảnh), `kin-owner` ("my mother/father…" chỉ Nam, Mai nói); lớp 1–3: mẫu câu chủ đề (`story.rep`) lặp ≥ 3 lần.

## 52. 🍿 PHIM2 phần 1 – phim mầm non (bản 202)
- 3 chủ đề mầm non đang có, mỗi chủ đề 3 phim: phim 1 "Gặp bạn" (khoá = id chủ đề), phim 2 "Chuyện nhỏ" (`<chủ đề>-film2`), phim 3 "Hát cùng cáo" (`<chủ đề>-film3`, dạy các từ còn lại của chủ đề). Bộ `cao-mn`, ep 1–9.
- 15 phim còn lại (5 chủ đề Family, Toys, Food, Feelings, Shapes) làm cùng TA2, khi các chủ đề đó có trong `EN_TOPICS`.
- `EnScene.key(sc)`: phim 1 ghi sổ theo id chủ đề, phim khác theo id riêng; 🔁 và lời mời "nói cùng cáo" theo từng phim. Tên bộ trên kệ: `window.EN_SERIES` (`['Cáo và các bạn','Fox and Friends']`).
- Nguồn kịch bản: các tệp `js/en-scenes/*.js` là dữ liệu (sửa trực tiếp được); chạy `en_film_check` sau mỗi lần sửa.
- Test `english-film-mn`.

## 53. 🔬 DO1 – Đo hai nhóm từ (bản 203)
- Khu bố mẹ, tab tiến bộ: "🔬 Tiếng Anh: app có giúp con học từ không?". Chỉ bố mẹ mở, không nhắc.
- `js/en-probe.js` – `EnProbe.pick()`: nhóm A (6 từ, mầm non 4) bé chưa gặp, có trong nội dung 3 chủ đề tới (`upcoming`: chủ đề đang học + 2 chủ đề kế của cấp); nhóm B cùng cấp/cấp kế, cùng số âm tiết, không có trong nội dung đó và chủ đề ôn của chúng. Không lấy ô màu.
- Trò "👆 Chỉ tranh" (`GAMES.enprobe`, không có trên màn chính): nghe từ, 4 tranh; mỗi từ 2 lần ở 2 vị trí; chạm gì cũng "pop" + "Cảm ơn con!". Bỏ dở không lưu.
- `store.enProbe` (theo từng bé) = `{start, lvl, A, B, t0, t3, end}`. Từ ngày 21 khu bố mẹ hiện "Đến lúc đo lần 2".
- Khi đang đo, `EnProbe.hold(w)` giữ từ nhóm B khỏi Gặp từ, Bạn cáo nói nhầm, Ôn vui, Một hay nhiều, Nghe và đưa (`enwPool`) và Trò Tiếng Anh (`gradeGame` tuỳ chọn `skip` → `EnProbe.inQ`). Đo xong, từ nhóm B được dạy trước trong 21 ngày (`EnProbe.prio`).
- Kết quả dạng chữ, câu đọc định sẵn, "📋 Chép kết quả" (một dòng JSON chỉ có số), "🔁 Đo đợt mới".
- Test `do1-probe`.

## 54. 🏠 PHIM3 – Chuyện nhà Nam, lớp 1 (bản 204)
- 12 chủ đề lớp 1, mỗi chủ đề 2 phim: phim 1 là cảnh cũ đã viết lại (bản 201, bộ `cao-g1`); phim 2 "Chuyện nhà Nam" (`<chủ đề>-film2`, bộ `nha-nam`, ep 1–12).
- Rắc rối nhẹ kiểu hài nhầm lẫn: cảnh 1 Nam gọi nhầm, Mai sửa, bé nói giúp (`wait`/`do`); cảnh 2 Gấu hoặc Cáo ghé chơi, nói nhầm, Nam sửa, bé chạm tranh (`ask`); cảnh 3 Nam ôn lại, bé chọn (`choose`, mọi lựa chọn đều đúng), cả nhà hát mẫu câu. Từ đích là các từ của chủ đề chưa có trong phim 1 (cộng 1–2 từ ôn).
- Phụ đề bật, từ đích tô sáng (mặc định lớp 1–3). Test `english-film-g1`.

## 55. 🍿 EW1 – Rạp phim xếp lại, gộp Hoạt cảnh (bản 205)
- Rạp phim (`cinema()` trong `js/english-world.js`):
  - băng "Phim của tuần" là một thẻ ngang to, không lặp thành thẻ thứ hai; trong lưới, phim này chỉ có thêm dấu 📅;
  - dải chọn bộ (nhân vật chính và tên bộ), mặc định là bộ của cấp bé đang học; có hơn 4 bộ thì dải cuộn ngang, có mũi tên ‹ ›;
  - lưới cuộn dọc: iPad 3 cột, điện thoại 2 cột; bộ nào có chủ đề nhiều phim thì có tiêu đề chủ đề.
- Ảnh bìa riêng (`EnScene.cover`, 320×200), gồm nền cảnh 1, tối đa 2 nhân vật, 2–3 đồ vật và số tập. Màu là bóng bay hoặc bông hoa. Bìa vẽ sau khi lưới hiện (`coverLater`, mỗi lần một bìa), giữ tối đa 60 bìa. Nền dùng chung `EnScene.paintBg` với phim.
- Dấu trên thẻ: Mới (chưa xem), ✓ (đã xem), viền thở 4 giây cho phim nên xem tiếp (tắt khi máy bật giảm chuyển động).
- Màn 🎧 Nghe bỏ cửa Hoạt cảnh và Rạp phim, thay bằng hàng "🎬 Phim của chủ đề". Nút 🍿 Rạp phim chuyển lên màn chọn chủ đề.
- Test `ew1-cinema`, ảnh chụp ở `tests/out/ew1-cinema-*.png`. Khôi phục `CONTRAST_JS`/`INNER_JS` trong test (bản 197 xoá nhầm).

## 56. 🏠 PHIM3b – Chuyện nhà Nam viết lại (bản 206)
- 12 phim `<chủ đề>-film2` viết tay lại, mỗi phim một chuyện riêng:
  - school: tìm bút mực trong cặp;
  - colours: trộn màu (đỏ + vàng thành cam, đỏ + trắng thành hồng, thêm đen thì sẫm);
  - numbers: Gấu đếm cá nhảy;
  - toys: tìm xe đạp;
  - animals: nghe tiếng rồi đoán con vật;
  - food: bữa trưa;
  - move: "A bird can fly", "Walk with me";
  - home: Gấu ngủ quên trên giường;
  - park: đường tới công viên.
- Trò nói nhầm chỉ còn ở hello, family và face, tối đa 2 lần mỗi phim, bằng từ đã quen ngoài keys.
- `en_film_check` có luật `mix`: câu có vi chứa "nói nhầm" không được dùng từ đích chưa học ở phim trước cùng chủ đề; từ lớp 1 trở lên, tối đa 3 lần mỗi phim. Mầm non không giới hạn số lần.

## 57. 🎬 EW2 – Khung phim to (bản 207)
- Khung phim giãn hết chỗ còn lại. Phụ đề và dải tranh từ nằm sát dưới khung. Ô hỏi và nhãn "Đến lượt con" nằm đè lên phần trên của khung, nên khung không co lại khi chúng hiện ra.
- Người đang nói nhún 3% chiều cao, chu kỳ 0,5 giây; những người khác thở nhẹ. Khi chờ bé nói, nhân vật nghiêng đầu, tay để lên tai (bỏ 👂 bay).
- Màn xem trước: thẻ từ nằm trên nền cảnh 1 mờ 30%, nút ▶ Xem phim to ở giữa.
- Sửa lỗi cũ: từ đích trong phụ đề dùng lớp `.key`, trùng tên phím đàn piano, nên bị vẽ thành phím đàn (thanh xám, chữ nhỏ, xuống dòng). Nay đặt lại riêng cho phụ đề.
- Rạp phim:
  - dải "Mới" chỉ hiện khi bé đã xem ít nhất một phim của bộ, hoặc khi phim được thêm sau lần mở Rạp phim trước (`enCineIds`);
  - phim tuần ưu tiên phim của chủ đề đang học, đúng cấp của bé.
- Test `ew2-stage`. Test `perf-probe` đo đoạn chặn giao diện khi CPU chậm 6 lần: không có đoạn nào từ 300 ms trở lên.

## 58. 🐢 Chống đơ và nhật ký đơ (bản 208)
- `js/freezelog.js` (FreezeLog) là nhật ký đơ:
  - một đồng hồ 0,5 giây; hai lần cách nhau quá 2 giây trong lúc trang đang hiện thì ghi "đứng n giây";
  - luồng giọng AI quá giờ cũng ghi một dòng;
  - mỗi dòng có giờ, bản, màn đang mở, giọng Việt/Anh (sẵn, nạp, lỗi, tắt) và số luồng giọng;
  - giữ 30 dòng trong localStorage, không gửi đi đâu.
- Trang bố mẹ, tab Hệ thống, có mục "🐢 Nhật ký đơ" với nút 📋 Chép và 🧹 Xoá.
- Giọng AI (`js/aivoice.js`):
  - một câu chờ theo độ dài (2,5 giây + 120 ms mỗi ký tự, tối đa 8 giây; đọc chậm ×1,3), không còn 20 giây;
  - đang nạp giọng Việt thì câu chờ tối đa 5 giây (trước là 25 giây); đã lỗi trong buổi thì đọc giọng máy ngay;
  - không nạp hai mô hình cùng lúc (cờ `warming`);
  - rời khu tiếng Anh 2 phút thì tắt luồng giọng Anh để trả bộ nhớ (`AIVoiceEn.later/release`).
- Phim trên máy dọc: khung tối đa vuông. Nền vẽ kiểu cover, giữ 16:9 và canh đáy, không còn méo (`EnScene.paintCover`).
- Test `freeze-voice`. Test `perf-probe` đếm thêm số animation đang chạy ở mỗi màn: màn chính 10, các màn tiếng Anh 0–1.

## 59. 🧸 Nhân vật rối giấy trong phim tiếng Anh (bản 209, EW3)
- `js/en-figures.js` (EnFig) vẽ 16 nhân vật bằng code, không dùng tệp ảnh:
  - con vật: cáo, gấu, thỏ, mèo, chó, khỉ, ếch, vịt, chim;
  - nhà Nam: Nam, Mai, mẹ, bố, em bé, bà, ông.
- Mỗi nhân vật là một bộ khớp 2D: đầu, thân, hai tay, hai chân, cùng tai, đuôi, tóc, kính tuỳ nhân vật. Viền nâu sẫm, màu pastel, má hồng.
- Tư thế theo động tác của phim: idle (thở), wave, hold, show, point, hug, eat, jump, run, walk, dance, clap, sleep, listen, think, give, happy, fly, touch:<bộ phận>.
  - Tâm trạng: happy, sad, surprised, sleepy.
  - Đổi tư thế mượt khoảng 0,3 giây.
  - Nháy mắt ngẫu nhiên 3–6 giây một lần.
  - Miệng mở theo từng chữ (`speakRaw.onword`), khép khi im.
- Trong phim (`english-scene.js`):
  - Nhân vật có trong EnFig thì vẽ rối giấy; chưa có thì vẽ emoji như cũ. Kịch bản phim không phải sửa.
  - Đồ vật nằm ở bàn tay. Nếu đồ vật là một con vật có bản vẽ (mèo, chó, vịt…) thì vẽ con vật nhỏ trong tay; `show:cat` cũng vẽ con vật ở giữa màn.
  - Có nhân vật rối giấy thì vẽ lại 15 khung hình/giây lúc cảnh đứng yên, để nhân vật thở và nháy mắt.
  - Ảnh bìa phim cũng dùng nhân vật rối giấy.
- Điện thoại dọc: phụ đề 28 px, dải tranh từ 46 px.
- Test `ew3-figures`:
  - bảng 16 nhân vật × 21 tư thế (ảnh `tests/out/ew3-gallery.png`);
  - miệng > 0,3 ở mỗi chữ, bằng 0 khi im;
  - nháy mắt trong 8 giây;
  - phim mầm non chạy hết, không còn emoji nhân vật;
  - 4 nhân vật đạt 60 khung hình/giây trên máy test.

## 60. 🏞️ Nền tranh pastel nhiều lớp cho phim tiếng Anh (bản 210, EW4)
- `EnScene.paintLayer` vẽ lại 13 nền (room, park, kitchen, class, farm, night, home, river, beach, shop, garden, street, bedroom), mỗi nền 4 lớp: trời, xa, giữa, đất.
  - Nền trong nhà có giấy dán tường rất nhạt, cửa sổ nhìn ra trời và 2–3 đồ đạc to đặt ở mép, chừa chỗ cho nhân vật đứng.
  - Nền `night` dịu: xanh tím sẫm, trăng vàng nhạt, không có điểm trắng chói.
- Lớp tĩnh `far` (trời và cảnh xa) và `near` (cảnh giữa và đất) vẽ một lần vào canvas ẩn (OffscreenCanvas nếu máy có) theo cỡ khung (`EnScene.layers`). Giữ tối đa 3 nền; nền cũ thì trả bộ nhớ. `EnScene.bgPaints` đếm số lần vẽ.
- Mỗi nền có tối đa 2 vật động (`EnScene.BG_MOV`), chuyển động rất chậm: mây trôi 60 giây qua màn, cây và hoa đung đưa ±3° trong 4 giây, nước gợn, sao lấp lánh.
- Máy quay: lớp xa trôi bằng nửa lớp gần (thị sai). Dưới chân nhân vật có bóng nhẹ.
- Chỉnh EW3:
  - Cáo khác mèo: mõm nhọn, má trắng xuống cổ, chóp tai và tất chân nâu sẫm, đuôi to, mắt hơi xếch.
  - Lông mày lúc buồn nhướng ở đầu trong (trước đây vẽ ngược, trông như giận).
  - Con vật có bản vẽ khi show thì đứng trên đất cạnh người nói, cỡ 60%. Trên màn chỉ có một con: cầm hay đưa thì con vật chuyển vào tay; con vật đang đứng trong dàn diễn thì không vẽ thêm.
  - Ảnh bìa vẽ con vật bằng rối giấy. Bìa lưu dạng JPEG, giữ tối đa 24 bìa.
  - Emoji trên canvas không còn bị mờ theo màu bóng.
- Test `ew4-bgs`: 13 nền × 3 cỡ; mỗi nền ≤ 2 vật động; khung hình thường không vẽ lại lớp tĩnh; nền đêm không trắng chói; trên màn chỉ một con mèo. Ảnh `tests/out/ew4-bgs.png`.

## 61. 🌗 Sửa màu sáng/tối trong Thế giới tiếng Anh (bản 211)
- Màu nền gán cứng trong khối `.ew*` nay đổi thành biến có cặp màu sáng/tối:
  - `--ew-cine` (nút 🍿 Rạp phim, bộ phim đang chọn), `--ew-cine-b` và `--ew-cine-t` (nút ▶ của Phim của tuần);
  - `--ew-new` và `--ew-new-t` (nhãn Mới);
  - `--ew-mark` và `--ew-ok-t` (dấu ✓ trên bìa);
  - `--ew-key-o` (độ đậm của tranh từ chưa sáng: .45 khi sáng, .72 khi tối);
  - `--ew-scn-f` (khung phim, bìa, xem trước dịu lại lúc tối).
- Nút ▶ của Phim của tuần đổi lớp thành `.ewweekplay`. Lớp cũ `.ewplay` trùng với nút "▶️ Hát cùng nhau", làm nút này bị bóp thành hình tròn nhỏ.
- Thẻ chủ đề lúc tối không còn `filter` (trước đây làm emoji xỉn). Nền thẻ dùng `--tcd`, do `enwDark()` pha 30% màu chủ đề với #1b1a31. Chữ trên thẻ dùng màu sáng.
- Dải tranh từ dưới khung phim: mỗi tranh nằm trên một viên nền `--ew-card`.
- "Bạn cáo nói nhầm" vẽ tranh và nút ngay. Câu mở đầu đọc song song; cáo nói từ đầu tiên sau khi câu mở đầu xong (bé chưa bấm).
- Màn 🎤 Nói (không camera) bỏ dòng nhắn bố mẹ bật Studio. Công tắc nằm ở trang bố mẹ.
- Nền vườn có thêm cây và luống hoa ở mép.
- Test `ew-theme` đi qua 11 màn ở 3 chế độ (sáng, tối, tự động khi máy tối) và kiểm:
  - tương phản chữ (CONTRAST_JS);
  - không nút nào tràn chữ;
  - nút Hát cùng nhau đủ rộng;
  - "Bạn cáo nói nhầm" có tranh ngay cả khi câu mở đầu dài 6 giây;
  - màn Nói không có lời cho bố mẹ.
  - Ảnh: `tests/out/ew-theme-<chế độ>-<màn>.png`.

## 62. 🏝️ Đảo tiếng Anh (bản 212, EW5)
- Màn chọn chủ đề của Thế giới tiếng Anh là một hòn đảo. Nền là `img/en/island.svg`, kéo giãn theo cảnh. Mỗi chủ đề là một nơi, tranh 400×320 nền trong suốt trong `img/en/` (bảng tên file ở `img/en/README.md`).
  - Chủ đề chưa có tranh riêng thì dùng bảng gỗ `sign.svg`, có biểu tượng chủ đề trên bảng.
  - Rạp phim 🍿, Chữ cái 🔤 và Ôn vui 🔁 cũng là các nơi trên đảo.
- Xếp chỗ (`island()` trong `english-world.js`):
  - Số nơi mỗi hàng theo bề ngang: 2 nơi khi dưới 520 px, 3 khi dưới 820 px, 4 khi dưới 1150 px, còn lại 5.
  - Chủ đề để ôn ở các hàng trên (nửa đảo phía sau), tranh nhạt hơn. Chủ đề của lớp bé và các lối phụ ở các hàng dưới.
  - Cảnh giãn hết bề ngang và cuộn dọc khi dài.
- Xếp chỗ được tính trước khi gắn vào trang (bề ngang lấy từ khung `.ew`), và các nơi được thêm theo đợt 6 nơi mỗi khung hình.
  - Trước khi sửa, đọc `clientWidth` ngay lúc gắn bắt trình duyệt tính lại cả trang: đoạn chặn 426 ms ở CPU chậm 6 lần. Sau khi sửa còn 153 ms.
  - Ảnh SVG giải mã không đồng bộ (`decoding=async`).
- Thứ tự trong mã trang: chủ đề của lớp bé trước, rồi chủ đề ôn, rồi lối phụ.
- Bé (avatar) và cáo đứng ở bến cuối đảo. Chạm một nơi thì cả hai đi tới đó trong 0,9 giây rồi mới mở; máy bật giảm chuyển động thì mở ngay. Các bạn nhỏ đi lại (chủ đề "quen rồi") đi trên đường của đảo.
- Màn chủ đề là một cảnh:
  - Nền vẽ bằng bộ máy nền EW4, theo nơi: nông trại → farm, cầu vồng → garden, nhà → home, quầy bánh → kitchen, bến → beach, trường → class…
  - 3 cửa là 3 vật trong cảnh: 📻 Nghe, 🧸 Chơi, 🎤 Nói, mỗi vật có nhãn chữ to.
  - Từ của chủ đề là các thẻ trong cảnh. Từ nào có nhân vật rối giấy (cat, dog, duck, frog…) thì vẽ cả người. Chạm vào thì thẻ nhún và cáo đọc từ.
- Mặt cáo trong bong bóng lời vẽ bằng EnFig (`enwFox()`, `EnFig.icon`). Lần đầu hiện 🦊, rồi vẽ lúc máy rảnh và thay vào.
- Phụ đề phim cho mầm non và lớp 1 học kỳ 1 to hơn (20–24 px), chữ chưa đọc đậm .82. Dải tranh từ dưới phim xuống dòng khi nhiều từ (sửa lỗi tràn ngang trên điện thoại từ bản 211).
- Test `ew5-island`:
  - mầm non, lớp 1 học kỳ 1 và học kỳ 2, trên iPad, iPad dọc và điện thoại;
  - mỗi chủ đề một nơi, không đè nhau, vùng chạm từ 56 px trở lên;
  - chạm vào đúng chủ đề, có Rạp phim, vừa chiều ngang, điện thoại cuộn dọc;
  - cảnh chủ đề có 3 vật cửa, chạm từ thì thẻ nhún và cáo đọc.
- `perf-probe` in số đo đoạn chặn của từng màn.

## 63. 🧯 Sửa treo chạm, bớt popup, giờ đi ngủ 10 truyện (bản 213)
- Nhật ký đơ (`js/freezelog.js`) bắt thêm hai kiểu treo:
  - **App bị tắt khi đang hiện.**
    - Cứ 2 giây ghi nhịp tim `freezeHB` (màn, lớp phủ toàn màn đang hiện). Lúc pagehide hoặc khi trang ẩn thì ghi `clean`.
    - Mở lại app mà lần trước không clean thì thêm một dòng "app bị tắt khi đang hiện trên màn (có thể treo hẳn / máy thiếu bộ nhớ)". Gặp cả khi Safari tự giết tab vì thiếu RAM.
  - **Chạm không ăn.**
    - Trong 2,5 giây có ít nhất 4 cú chạm không trúng thứ gì chạm được (nút, ô nhập, canvas, phần tử có hàm chạm) thì ghi một dòng.
    - Dòng ghi chuỗi class chỗ chạm (5 cấp) và các lớp phủ toàn màn đang nhận chạm. Tối đa 1 dòng mỗi 30 giây.
  - Mỗi dòng ghi thêm số canvas đang sống, camera có bật không, và bộ nhớ JS nếu máy cho đo.
- Chặn "nhấc ảnh" khi giữ lâu trên iPad. Trong lúc ảnh nổi còn trên màn, mọi cú chạm khác bị nuốt nên trông như đơ.
  - CSS cho `img, video, canvas, svg, a`: `-webkit-user-drag:none` và `-webkit-touch-callout:none`.
  - `core.js` chặn `dragstart`, `contextmenu` và `selectstart` toàn app, chừa ô nhập và trang bố mẹ. App không dùng kéo-thả HTML5: `draggable()` dùng pointer.
- Đổi màn (`openGame`, `goHome`) thì `unstick()` gỡ mọi `.pop`, màn ngủ ngon và thẻ phóng to còn sót.
  - Giữ lại màn hết giờ chơi và màn mở đầu.
  - Có gỡ thì ghi một dòng "gỡ lớp phủ sót" để biết chỗ để sót.
- Vào Studio thì nhả luồng giọng Anh ngay (Studio không đọc tiếng Anh), để camera, nhận mặt và 3D đủ bộ nhớ.
- Bớt popup trên màn bé:
  - Thẻ học (chữ cái, con vật, màu, hình, cờ) dùng `zoomCard()`.
    - Thẻ phóng to nằm trong khu chơi và không nhận chạm, nên bé chạm thẻ khác là đổi ngay.
    - Đọc xong thì tự thu sau 2,5 giây. Không có nút ✕.
  - Bỏ dải mời 📲 "Đưa ra màn hình chính" khỏi màn bé. Hướng dẫn vẫn ở trang bố mẹ.
  - Câu hỏi sau truyện và "Hết truyện!" là trang của truyện, không phủ màn, không rương.
    - Trang cuối tự về giá truyện 2,5 giây sau lời "Hết truyện", trừ khi bé chạm vào trang hoặc có thẻ 💬 kể lại.
  - Nhắc nghỉ mắt là bong bóng nhỏ ở góc dưới trái.
    - Bé vẫn chơi được trong lúc bong bóng hiện.
    - Bong bóng tự ẩn sau 8 giây, coi như "chơi thêm", và nhắc lại sau nửa khoảng.
  - Rương cuối lượt vốn đã nằm trong khu chơi và tự mở khi sticker tắt (mặc định).
- Giờ đi ngủ:
  - Bố mẹ chọn từ 1 đến 10 truyện, mặc định 10.
  - Máy cũ còn lưu 3 (mặc định cũ) được chuyển thành 10 một lần, có cờ `bedStoriesV2`.
  - Truyện tiếp được chọn trong số truyện chưa kể tối nay, ưu tiên truyện bé ít nghe, hết thì lấy nhóm khác.
- Đảo tiếng Anh (góp ý EW5):
  - Chủ đề đang học và các lối phụ (Rạp phim…) ở hàng trên; bến của bé và cáo nằm ngay dưới; chủ đề ôn ở nửa dưới.
  - Colors có tranh riêng `img/en/paints.svg` (giá vẽ, bảng màu), khác cầu vồng của Rainbow colours.
  - Nhãn nơi trên điện thoại hẹp nhỏ lại, không bị cắt.
- Test `anti-freeze213` kiểm:
  - dòng app bị tắt và pagehide ghi clean; nhịp tim;
  - chạm chết vào lớp phủ trong suốt; chạm nút thật không bị tính;
  - thẻ phóng to: trong khu chơi, không nhận chạm, đổi ngay, tự thu;
  - gỡ lớp phủ sót;
  - ảnh và canvas ở Thế giới tiếng Anh và Studio không kéo được; Studio không còn luồng giọng Anh; rời Studio không còn canvas hay camera;
  - nhắc nghỉ là bong bóng góc;
  - giờ đi ngủ kể đủ 10 truyện khác nhau rồi sang nhạc ru.
- Test cũ đã cập nhật: truyện xong ra trang cuối thay vì rương; `a2hs-invite` (màn bé không có dải mời); `bedtime-chain` (mặc định 10, chuyển máy cũ); cờ (`.zoomcard`).

## 64. 📌 Thứ tự trò cố định và ✏️ xếp trò ngay trên màn chính (bản 214)
- Bé 3–7 tuổi tìm trò bằng vị trí ("ô hồng góc trên"), chưa đọc tên. Nghiên cứu menu thích nghi (Findlater & McGrenere) cho thấy menu tự xếp lại làm mất chỗ quen.
  - Vì vậy trò trong cửa giờ **đứng yên chỗ**. `doorGames()` trả đúng thứ tự cửa: mặc định, hoặc thứ tự bố mẹ / bé đã xếp.
  - Trò vừa chơi không nhảy lên đầu. Ô của trò đó có viền vàng mềm và nhãn "▶ Chơi tiếp" ở góc dưới (`.lastplayed`, `.lastlbl`).
  - Trò mới không chen lên đầu lưới nữa, chỉ có nhãn "Mới".
- Bộ trò hiện ngay khi cửa bị rút gọn theo tuổi (`doorSplit`) chỉ được chọn lại **mỗi tuần một lần** (tuần bắt đầu thứ Hai, `weekKey()`).
  - Cũng chọn lại khi đổi lớp, đổi bé, hoặc khi bộ trò của cửa đổi.
  - Lưu theo bé ở `doorShown` = `{week, lv, sig, ids}`.
  - Trò của nhiệm vụ hôm nay nằm sau "Thêm trò" vẫn mở được qua ô nhiệm vụ, không chen vào lưới.
- ✏️ Xếp trò ngay trong cửa. Nút ✏️ ở đầu cửa; không dùng giữ lâu, vì bé hay bấm giữ.
  - Trong chế độ xếp, các ô lắc nhẹ ±1,5° (tắt khi máy bật giảm chuyển động).
  - Bé kéo ô thả lên ô khác, hoặc chạm một ô rồi chạm chỗ mới. Các ô dịch chỗ mượt 150 ms.
  - Chạm ô không mở trò. Hiện cả các trò sau "Thêm trò" (mờ hơn) để kéo lên được.
  - Hai nút ở đầu cửa:
    - "✓ Xong";
    - "↩️ Như cũ": về thứ tự mặc định (`doorDefaultOrder`) và bỏ cờ custom.
  - Thứ tự được lưu như bố mẹ xếp (`setDoorOrder(door, order, custom)` → `saveHomeLayout`), nên trang bố mẹ thấy đúng thứ tự này. Chỉ đổi chỗ trong một cửa; chuyển trò sang cửa khác vẫn làm ở trang bố mẹ. Không popup, không câu hỏi phép cộng.
- Thẻ học phóng to (`zoomCard`) ra phía còn trống, không che ô bé vừa chạm.
  - Màn rộng: thẻ sang nửa kia màn.
  - Màn hẹp: thẻ lên trên hoặc xuống dưới.
  - Bé chạm tiếp thì thẻ mờ còn .35.
- Bong bóng lời của gấu nhảy lên thanh trên thì tên trò mờ đi (`body.bubtop`), không còn chữ đè chữ.
- Nút "Hát cùng nhau" (chant) bị vỡ trên điện thoại:
  - Bản 211 đổi lớp nút Phim của tuần thành `.ewweekplay` nhưng sót quy tắc `.ewplay{width:56px…}` trong khối `@media (max-width:560px)`. Quy tắc này ép nút chant còn 56 px, chữ xuống 3 dòng và tràn. Đã sửa.
  - Gấu đồng hành (`.mbody`) và nút công cụ Phòng vẽ (`.tool`) không còn xén emoji.
- Hộp hỏi phép cộng của bố mẹ trên điện thoại:
  - Trước đây hộp cao 776 px và phải cuộn, vì quy tắc "4 đáp án to" của trò áp cả vào cổng.
  - Giờ quy tắc đó bỏ qua `.gate`. Cổng là lưới 2×2 nút 72 px (máy ngang thấp: 1 hàng 4 nút 64 px).
- Test mới:
  - `btn-overflow`: 20 trò đầu, đảo, cảnh chủ đề, Nghe và chant trên iPad, điện thoại, iPad dọc. Không nút nào tràn hay bị xén chữ quá 3 px. Đã thử đặt lại lỗi cũ: test bắt được.
  - `gate-phone`: cổng bố mẹ trên điện thoại dọc, ngang và iPad không cuộn, ≤ 70% chiều cao màn, 4 nút trong khung nhìn. Chọn lớp, chọn bé, bảng nhanh nằm gọn trong màn.
  - `home-stable-order`: chơi 3 trò, thứ tự y hệt, trò mới không lên đầu, có ▶ Chơi tiếp; trong tuần bộ ô không đổi, sang tuần mới mới đổi.
  - `door-arrange`, trên iPad và điện thoại:
    - giữ lâu không vào chế độ xếp; ✏️ vào chế độ xếp; chạm ô không mở trò;
    - kéo ô 3 lên ô 1; chạm rồi chạm;
    - ✓ Xong lưu, về nhà vẫn đúng; ↩️ Như cũ về mặc định.
  - `anti-freeze213` thêm kiểm: thẻ phóng to không che ô vừa chạm.

## 65. 🍂 Giao diện theo mùa (bản 215, GD1)
- `js/season.js` (`Season`) chọn dịp theo ngày:
  - Tết: từ 14 ngày trước đến 7 ngày sau mùng 1.
  - Trung thu: từ 10 ngày trước đến 2 ngày sau rằm tháng 8.
  - Xuân: tháng 2–4. Hè: tháng 5–8. Thu: tháng 9–11.
  - Đông / Giáng sinh: tháng 12, tháng 1, và tháng 2 trước Tết.
  - Ngày Tết và Trung thu lấy từ bảng dương lịch 2026–2035 (`Season.TET`, `Season.MID`). Sau 2035 cần thêm năm vào bảng.
- `document.documentElement.dataset.season` đổi `--bg1/2/3`; mỗi dịp có cặp sáng / tối. **Không đổi vị trí ô trò, nút, cửa.**
- Đồ trang trí chỉ ở màn chính (`#seasonDeco` trong `#home`):
  - Dải hình nhỏ ở mép dưới: mờ, không nhận chạm.
  - Một món tròn 58 px ở góc dưới phải: cây thông, cành mai, bướm, vỏ sò, đèn ông sao hoặc chiếc lá. Chạm thì nhún và đọc tên Việt rồi Anh.
  - Tối đa 1 lớp động chậm: tuyết thưa (đông), một chiếc lá rơi (thu), đèn lồng đung đưa (Trung thu). Tắt khi máy bật giảm chuyển động.
  - Không popup báo mùa mới. App mở qua đêm thì mỗi giờ kiểm lại dịp một lần, đổi lặng lẽ.
- Trang bố mẹ, mục Cài đặt chung có "🍂 Trang trí theo mùa": Bật / Tắt (tối giản). Tắt thì vẫn giữ màu nền theo mùa.
- Thử ngày khác: `Season.at = new Date(2028, 0, 20); Season.apply()`.
- Test `look-season`:
  - 13 ngày mẫu ra đúng dịp, gồm mép Tết, Trung thu và tháng 2 trước / sau Tết;
  - 6 dịp × sáng / tối: món góc nằm trong màn và không che nút, vị trí mọi ô trò y hệt nhau, chữ đủ tương phản;
  - chạm món góc đọc Việt + Anh; ≤ 1 lớp động; bố mẹ tắt được.
- `home-stable-order`: chờ hết hiệu ứng hiện ô rồi kiểm mọi ô trong cửa cùng cỡ.

## 66. 🎄 Giao diện theo mùa rõ hơn (bản 216, GD1b)
- Bản 215 dịu quá, gần như không thấy khác giữa các dịp. Bản này làm cho bé thấy ngay là đã sang mùa mới, vẫn giữ dịu và giữ nguyên vị trí ô.
- **Dây trang trí ở mép trên** (`Season.garland(s, W)`, `.sdtop`):
  - SVG vẽ theo đúng bề ngang thanh trên, cao 64 px, vẽ lại khi đổi cỡ.
  - Nằm sau các nút (z-index 0), không nhận chạm.
  - Từng dịp:
    - đông / Noel: dây cành thông, quả châu và bông tuyết treo;
    - Tết: cành mai vàng từ góc trái, 2 đèn lồng đỏ nhạt bên phải;
    - Trung thu: dây đèn ông sao, trăng tròn mờ sau tên app;
    - xuân: dây hoa nhỏ;
    - hè: dây cờ đuôi nheo màu biển;
    - thu: cành lá vàng cam từ góc phải.
- **Nền đổi rõ hơn**:
  - đông: xanh băng → trắng ngà;
  - Tết: hồng đào → vàng kem;
  - Trung thu: tím chiều;
  - hè: xanh nước;
  - thu: cam be;
  - xuân: xanh non → hồng.
  - Mỗi dịp có cặp tối riêng.
  - Bỏ dải chấm mờ ở mép dưới.
- **Món góc**:
  - Màn rộng (≥ 700 px): nút tròn 76 px ở góc phải thanh trên, chỗ còn trống.
  - Màn hẹp: 64 px ở góc dưới phải.
  - Đè lên nút nào (điện thoại dọc: cửa kín tới đáy) thì tự ẩn. `Season.fit()` đo lại 0,8 giây sau mỗi lần màn chính vẽ lại.
- **Bản đồ và đảo tiếng Anh**: mỗi nơi có một lớp phủ tĩnh bằng CSS `::before` dùng SVG, không vật động, không nhận chạm.
  - Đông: tuyết đọng.
  - Tết: đèn lồng, xen cành mai trên bản đồ.
  - Trung thu: ngôi sao. Thu: lá. Xuân: hoa.
  - Bố mẹ tắt trang trí thì tắt cả lớp này (`[data-sdoff]`).
- Dải Góc của bé ở chế độ tối có nền tối (tạm, NB1 sẽ thay dải này).
- Test `look-season` thêm:
  - ảnh màn chính mùa đông và Tết khác nhau ≥ 8% điểm ảnh (đo được 37,7%);
  - bản đồ và đảo có lớp phủ theo mùa;
  - điện thoại dọc / ngang, iPad dọc: món góc không che nút.

## 67. Chỉnh trang trí theo mùa (bản 217)
- Vật treo trên dây (quả châu, bông tuyết, đèn ông sao, đèn lồng, hoa, cờ) chỉ đặt vào **khoảng trống thật** giữa các nút trên thanh trên, cách nhau ít nhất 84 px.
  - Vùng cấm là mọi nút, phần chữ thật của tên app (đo bằng Range, vì `h1` giãn hết thanh) và món góc, cộng 16 px mỗi bên.
  - Không còn quả châu đè chữ "Bé Học Vui", cũng không nấp sau nút.
- Hoa mai trên cành Tết chỉ tránh tên app, vì cành nằm sau các nút. Hai đèn lồng treo ở hai khoảng trống bên phải.
- Món góc "Hoa mai" vẽ trọn cành trong vòng tròn.
- Bản đồ mùa đông: tuyết bám đúng mép mái của từng nhà (Chữ và số, sân khấu, phố Đóng vai, Nhà của bé), có giọt rủ.
  - Lớp tuyết dùng cùng khung toạ độ với tranh của nhà đó.
  - Không đặt trên bảng, nhãn hay avatar. Bỏ các cụm tuyết trôi lơ lửng như mây.
- Đảo tiếng Anh mùa đông: vài mảng tuyết mỏng dưới chân mỗi nơi.
- Test `look-season` kiểm thêm: không vật treo nào đè lên chữ tên app.

## 68. Nhà của bé – căn phòng toàn màn hình (bản 218, NB1)
- File mới `js/home-room.js` (`HomeRoom.render()`): nhà trên bản đồ, và nút 🏠 "Vào nhà" ở dải Góc của bé, giờ mở một **căn phòng toàn màn hình** thay cho dải nhỏ.
- Cảnh vẽ bằng code **một lần** vào canvas: tường giấy dán chấm nhạt, sàn gỗ, cửa sổ có rèm (tối: trăng, sao), kệ, giường, đèn, bể cá, giá sách, thảm.
  - Chỉ vẽ lại khi đổi cỡ màn, sau khi thôi đổi 200 ms.
  - Khung toạ độ: ngang 1600×1000; máy hẹp (< 700 px) dùng một cột dọc 1000×1960.
- Món chạm được là **nút HTML** đặt theo %, mỗi nút ≥ 64 px, có aria-label song ngữ.
- Tường tranh 6 khung:
  - tranh bé tô lấy từ `Art.list` (ảnh nhỏ), tranh mới nhất ở khung 1;
  - khung trống có nét đứt và ➕, chạm vào mở Phòng vẽ;
  - chạm tranh: xem lớn ngay trong phòng (không hộp thoại), có 🖌️ Tô tiếp / ↩️;
  - kéo tranh sang khung khác để đổi chỗ, thứ tự lưu ở store `corner`.wall.
- Gấu rối giấy (EnFig) ngồi trên giường, nháy mắt 3–6 giây một lần (vẽ lại 2 khung, không chạy vòng lặp). Chạm gấu: gấu nói lời nhờ.
  - Món gấu nhờ hiện mờ đúng chỗ nó sẽ ở: nét tranh trong khung trống, hoặc ô công chúa / căn phòng trên kệ.
  - Lời nhờ và lời cảm ơn dùng lại `Corner` (corner.js).
- Kệ có 4 ô: công chúa, căn phòng bé thiết kế, màn bé dựng, lọ sticker. Món chưa có thì hiện hình mờ kèm ➕, chạm vào mở đúng trò.
- Rời phòng (về màn chính hoặc mở trò): thu hồi mọi URL ảnh và bỏ các canvas.
- Test `home-room`:
  - phòng hiện và nạp xong < 300 ms;
  - đủ 6 khung, ≥ 8 món chạm, ≥ 64 px, có ➕;
  - tranh mới vào khung 1, kéo đổi chỗ được lưu, xem lớn không dùng .pop;
  - rời phòng không còn URL và canvas;
  - chạy trên iPad sáng/tối và điện thoại một cột.

## 69. Nhà của bé – chạm là phản ứng, hộp 🎁 trang trí (bản 219, NB2)
- Món chạm được trong phòng: đèn, rèm (2 bên), gối, chậu cây ở góc phòng, đồng hồ treo tường, cửa sổ, bể cá, giá sách, giường, thảm.
  - Mỗi món có một phản ứng ngắn ≤ 600 ms bằng transform: lắc, rèm đung đưa, gối bẹp, loé sáng, hạt lấp lánh. Đèn bật / tắt quầng sáng.
  - Chạm món nào cũng đọc tên tiếng Việt rồi tiếng Anh. aria-label có dạng "Việt – Anh /IPA/".
  - Đồng hồ hiện giờ thật (kim cập nhật mỗi phút, không vòng lặp khung hình). Chạm đồng hồ thì đọc giờ, Việt rồi Anh.
- Cửa sổ theo giờ thật: 5–11 giờ buổi sáng, 11–17 giờ buổi chiều, 17–19 giờ hoàng hôn, còn lại là đêm (trăng, sao). Chế độ tối luôn là đêm.
- Gấu rối giấy ngồi trong giường (tư thế mới `sit` của EnFig), có chăn đắp ngang chân.
  - Trong phòng, gấu này là bạn đồng hành: `Mascot.alt` đưa lời nói vào bong bóng của gấu phòng; class `body.inroom` ẩn gấu góc màn và món góc theo mùa.
- Đồ theo dịp ngay trong phòng: mùa đông có cây thông nhỏ cạnh giá sách, Tết có bình mai, Trung thu có đèn ông sao ở cửa sổ.
- 🎁 Hộp trang trí (nút ở thanh tiêu đề phòng, mở ngay trong phòng, không hộp thoại) gồm 5 chỗ: giấy dán tường, thảm, đèn, góc phòng, rèm.
  - Mỗi chỗ có 3–4 mẫu. Chạm mẫu là đổi ngay và vẽ lại; lựa chọn lưu ở `corner`.deco.
- Mẫu mới chỉ mở từ việc bé đã làm (`ROOM_UNLOCK`). Mỗi mục là một hàm đọc dữ liệu sẵn có:
  - ≥ 10 sticker → giấy dán tường sticker;
  - chủ đề Colors (≥ nửa số từ đã nghe 3 lần) → thảm cầu vồng;
  - đã nghe truyện tiếng Anh giờ đi ngủ, hoặc ≥ 3 truyện → đèn mặt trăng;
  - Vườn đã gieo hạt → chậu hoa;
  - ≥ 3 tranh → giá vẽ;
  - ≥ 3 phim tiếng Anh đã xem → rèm rạp phim.
  - Mẫu chưa mở hiện mờ; chạm vào thì gấu nói bé làm gì để có.
  - Có mẫu mới: chấm nhỏ trên 🎁, mở hộp là tắt (`corner`.decoSeen). Không popup, không âm thanh khen.
- Màn cửa: bỏ dải Góc của bé. Nhà của bé thành một ô cửa cỡ thường (6 ô, xếp 3 × 2 trên iPad).
  - Hình của ô là tranh bé tô mới nhất (nạp sau, URL thu hồi khi rời màn).
  - Ô ẩn nếu bố mẹ tắt hết trò sáng tạo.
- Test:
  - `home-room-deco` (mới): phản ứng và đọc Việt / Anh từng món, trời theo giờ, đổi thảm lưu và vẽ lại, mẫu khoá không đổi được, 3 tranh mở giá vẽ, chấm mới tắt khi mở hộp, không .pop, cây thông mùa đông;
  - `corner` viết lại cho ô cửa và căn phòng;
  - `home-doors`, `home-map`, `home-compact`, `home-fix` đếm 5 cửa không tính ô Nhà của bé.

## 70. Đọc chậm khi học (bản 220)
- Chủ dự án chốt: nội dung đang dạy đọc ở **80% tốc độ** (Piper length_scale 1,25) cho bé mầm non – lớp 5. Từ lớp 6 trở lên mặc định 100%.
  - Áp cho cả giọng AI tiếng Việt, giọng AI tiếng Anh và giọng máy dự phòng (rate = tốc độ chung × 0,8).
  - Áp trong các trò `LEARN_SLOW`: viet, english, letters, wordday, rhyme, trace, enworld, phonics, fetch.
  - Lời khen (PRAISE) và mọi trò khác giữ tốc độ thường.
- Đọc lại lần 2: chữ cái, từ, cụm ≤ 4 từ (không phải câu hỏi) được đọc thêm một lần, cùng tốc độ 80%, sau khoảng nghỉ 600 ms.
  - Câu dài không đọc lại.
  - Mặc định bật cho mầm non – lớp 3.
- Trang bố mẹ, mục Giọng đọc, lưu riêng từng bé:
  - "Tốc độ đọc khi học": 100% / 90% / 80% / 70%, lưu ở store `readPct`. Mục này thay ô tốc độ cũ 0,55 / 0,7 / 0,85.
  - "Đọc lại lần 2", lưu ở store `readTwice`.
- Kỹ thuật:
  - `Learn.plan(text, lang)` trong core.js trả về `{sc, again}`.
  - Hàm bọc `speakText` (aivoice.js) đọc lần 1, rồi lần 2 nếu cần.
  - Worker nhận `sc` dạng số (nhân với length_scale gốc của giọng).
  - Khoá cache giọng gồm cả `sc`; predMs nhân theo `sc`.
  - Lần 2 dùng lại bản đã tạo ở lần 1 nên không có khoảng lặng.
- Nhạc nền:
  - tắt hẳn trong các bài dạy đọc (`Learn.quiet()`);
  - nhỏ xuống còn 20% âm lượng (≈ −14 dB) khi giọng đang nói (`Music.duck`).
  - iPhone / iPad không cho đổi âm lượng thẻ audio, nên phần nhỏ xuống chỉ có hiệu lực ở đó sau bản GC3 (nhạc chuyển sang Web Audio).
- Test:
  - `learn-slow` (mới): sc 1,25 cho Việt và Anh; đọc lại cách ≥ 500 ms; lời khen, câu dài, trò toán và lớp 6 đọc thường; tắt đọc lại thì đọc 1 lần; chọn 70% thì sc 1,429; khoá cache có tốc độ; nhạc tắt trong bài đọc và nhỏ xuống khi nói;
  - `speech-learn-rate` viết lại theo các mức mới.
- Sửa hiệu năng mở đảo tiếng Anh (perf-probe bắt được, từ bản 219, cùng tiết bản 220):
  - CPU profile cho thấy `EnFig.icon` mã hoá PNG chú cáo (`toDataURL`) chặn ~350 ms ở CPU chậm 6×.
  - Chú cáo giờ vẽ vào canvas (`EnFig.iconCanvas`: một bản gốc, mỗi chỗ chép lại bằng `drawImage`), không mã hoá ảnh.
  - Nút các nơi trên đảo dựng ngay trong đợt gắn vào trang (6 nơi mỗi khung hình), không dựng hết từ đầu.
  - Đảo: 370 ms → 236–270 ms.

## 71. Rạp phim không thao túng – GC1 phần 1 (bản 221)
- Màn kết phim (`js/english-scene.js`) có nghi thức cố định:
  - mọi nhân vật trên màn vẫy tay;
  - dòng "🎬 The End · tên phim" chạy nhanh trên khung phim (2,4 giây; giảm chuyển động thì đứng yên);
  - lời mời mềm, không ra lệnh: "Hẹn con tập sau nhé! Hay con muốn xem lại?" (không có tập sau: "Hay quá! Con muốn xem lại không?").
- 3 nút cùng cỡ, cùng màu, không nhấp nháy: 🔁 Xem lại · Tập sau (poster bìa tập sau, chỉ chạy khi bé chạm) · 🏠 Về nhà. Không tự phát tập sau.
- Phim dừng hỏi bé ít (chủ dự án: "hạn chế dừng liên tục"):
  - `EnScene.timeline(sc)` ước tính thời điểm từng nhịp (cùng công thức với `en_film_check`). `EnScene.askPlan(sc, mode, again)` chọn các nhịp thật sự dừng chờ bé:
    - tối đa 2 lần (tập ≤ 4 phút) hoặc 3 lần;
    - cách nhau ≥ 60 giây, không trong 30 giây đầu và 20 giây cuối;
    - ưu tiên ask, rồi choose, do, wait.
  - Nhịp dừng chờ tối đa 5 giây (`T.stop`), nửa chừng đáp án nhấp nháy nhẹ; bé chưa chạm thì nhân vật chỉ vào vật đúng, đọc câu yes, phim chạy tiếp.
  - Nhịp không dừng: ask hỏi xong 1,5 giây (`T.pass`) nhân vật tự trả lời; wait nói mẫu một lần; do làm động tác 1,5 giây; choose tự chọn sau 1,5 giây. Bé vẫn chạm được.
  - Bé bỏ qua 2 lần dừng liền nhau (ask / choose; wait chỉ tính khi có nghe giọng) thì các lần còn lại của tập tự tắt.
  - Xem lại tập đã xem: 1 lần, chờ 3 giây (`T.again`).
  - Trang bố mẹ "🎬 Phim dừng hỏi bé": Thường (mặc định) / Ít (1 lần) / Không dừng. Store `filmAsk`, lưu theo bé (KID_KEYS).
  - Chế độ tối (`data-mode=dark`) và `opt.bed` luôn không dừng.
  - Trên `.escn`: `data-ask` (mức), `data-stops` (số lần đã dừng), `data-skips`.
- `tools/companion_lint.mjs`: danh sách lời cấm cho bạn đồng hành, quét chuỗi (bỏ chú thích) của các file trong `FILES`: gấu, cáo, phim, phòng, nghỉ, thưởng, bài hát. Bắt:
  - nhân vật buồn / nhớ / cần bé khi bé rời đi;
  - "đừng đi", "bỏ cuộc", "cô đơn", "chỉ hôm nay", "mau lên", đếm ngược "còn N phút";
  - tiếng Anh tương ứng.
  - Truyện và câu hỏi bài học không quét. Dòng thật sự cần thì thêm chữ `lint-ok`.
  - Chạy: `node tools/companion_lint.mjs`.
- `tools/en_film_check.mjs` thêm luật `ask`: chọn chỗ dừng như `askPlan` (≤ 2/3 lần, cách ≥ 60 giây, tránh 30 giây đầu / 20 giây cuối); phim phải có ít nhất 1 chỗ dừng hợp lệ. 33 phim hiện có đều đạt.
- Rạp phim có hàng "🔁 Bé hay xem": phim đã xem ≥ 2 ngày, tối đa 4, nhiều nhất trước.
- Góp ý NB2:
  - Tường tranh chỉ giữ MỘT khung trống có ➕ (khung lời nhờ của gấu nếu có, không thì khung trống đầu tiên, mờ 70%). Các khung trống khác ẩn.
  - Trên màn chính, bong bóng gấu né ô cửa như trong trò chơi: đè ô thì lên giữa thanh trên (tên "Bé Học Vui" mờ đi). Không chỗ nào trống thì chỉ nói, không hiện chữ. Đo lại sau 500 ms vì ô cửa còn trượt vào.
- Test: `gc1-film`, `film-ask`, `home-bubble` (mới); `english-film-v2` sửa theo luật mới.
- Chưa làm (GC1 phần 2):
  - "Suất chiếu tối nay" (bé tự xếp 2–3 tập);
  - kệ phim xếp theo lộ trình học, cố định trong tuần;
  - luật từ mới mỗi tập (3–5 / 5–8 từ, nói 5–6 lần, quay lại 2–3 tập sau);
  - độ dài tập theo tuổi;
  - câu gợi ý trò chuyện và kệ poster ở trang bố mẹ.
- Lỗi chủ dự án báo: từ màn chính vào Tiếng Anh từng nhảy thẳng vào chủ đề bé chơi lần trước. Cách sửa:
  - Giờ luôn mở đảo. `enwTopic` vẫn lưu chủ đề gần nhất (en-probe, truyện giờ ngủ dùng) và nơi đó trên đảo có nhãn nhỏ "▶ Chơi tiếp" (`.ewlast`), không đổi chỗ.
  - Lối duy nhất đi thẳng vào chủ đề là `window.ENW_GO = id` (dùng một lần), dành cho Học tiếp / lộ trình.
  - Test `ew-entry`. Các test cũ đặt `enwTopic` rồi mong vào chủ đề nay đặt thêm `ENW_GO`.
- Sửa test sau bộ test đầy đủ bản 220:
  - `mini-studio-cards` và đồng dao: tốc độ đọc mẫu giờ là 0,68 (0,85 × 80%);
  - `games@*`: bỏ qua canvas chú cáo `.ewfoximg` khi đo khung vẽ.

## 72. Đọc chỉ chữ trong truyện – GC2 phần 1 (bản 222)
- Truyện có nút 👆 "Đọc chỉ chữ" (`js/stories.js`). Bật lên thì đọc từng tiếng/từ một (mỗi tiếng ở tốc độ tự nhiên), tiếng đang đọc sáng lên (`.swd.now`).
  - Tiếng Việt, lượt đầu của trang, mầm non – lớp 1: nghỉ 1,3 giây sau mỗi tiếng (~35 tiếng/phút).
  - Lượt sau và lớp 2–5 theo chuẩn của lớp: lớp 1 ≈ 50, 2 ≈ 65, 3 ≈ 75, 4 ≈ 85, 5 ≈ 95 tiếng/phút (`FOLLOW.vi`). Khoảng nghỉ = khung thời gian mỗi tiếng trừ thời gian đọc.
  - Tiếng Anh: mầm non 60, lớp 1 70, lớp 2 95, lớp 3+ 110 từ/phút (`FOLLOW.en`).
  - Lưu theo bé (`readFollow` trong KID_KEYS). Giờ đi ngủ không có nút này.
- Chạm một tiếng trong truyện thì đọc riêng tiếng đó chậm (`Learn.force` cho `Learn.plan` dùng tốc độ dạy đọc 80% kể cả ngoài trò dạy đọc).
- Góp ý bản 221:
  - Màn kết phim: còn ≥ 140 px dưới khung phim (điện thoại dọc) thì hàng 3 nút nằm ngang BÊN DƯỚI khung (`.escn-endrow`, `.escn-end.below`), lộ nhân vật vẫy tay. Không còn chỗ thì chồng lên khung như cũ.
  - Hàng "Bé hay xem": bìa đúng. Ảnh cũ mờ vì chụp lúc bìa đang nạp; test giờ chờ bìa nạp xong.
- Test: `story-follow` (mới), `gc1-film` thêm kiểm hàng nút dưới khung và bìa.
- Chưa làm (GC2 phần 2), lý do:
  - Đọc nghĩa tiếng Việt sau lần nhắc chậm của tiếng Anh: nhiều chỗ trong Thế giới tiếng Anh đã tự đọc nghĩa, cần rà từng chỗ để không đọc 2 lần.
  - Thử noise_scale (A/B, cần đo).
  - Trò nghe cặp tối thiểu, nhấn âm cuối: `js/en-phonics.js` đang do phiên khác làm, chưa có trên nhánh.

## 73. Rạp phim GC1 phần 2 (bản 223)
- 🎟️ "Suất chiếu của bé" (`js/english-world.js`): bé chạm nút rồi chọn 2–3 phim trên kệ (vé 🎟️1, 🎟️2, 🎟️3; chạm lại để bỏ), bấm ▶ Bắt đầu.
  - Phim phát lần lượt (`playFilm(x, back, q)`). Tập sau trong suất vẫn chỉ chạy khi bé chạm poster.
  - Hết suất thì màn kết không còn nút tập sau.
  - Biến trạng thái là `showQ` (đừng đặt tên `pick`: trùng hàm `pick()` chung của app).
- Kệ một bộ phim (bộ không chia chủ đề) xếp theo lộ trình: tập kế tiếp ở ô đầu, rồi theo tập. Thứ tự giữ nguyên cả tuần (`cineWeek`, theo quy tắc thứ tự cố định).
- Trang bố mẹ, mục Tiếng Anh: "🎬 Phim con đã xem – gợi ý trò chuyện". Mỗi phim có bìa và một câu gợi ý (`tips[0]` của phim, không có thì câu chung kèm từ đích). Không đếm, không chuỗi ngày. Kịch bản chỉ nạp khi bố mẹ mở mục.
- `en_film_check`:
  - độ dài tập mầm non 2–4 phút, lớp 1–3 là 4–7 phút;
  - cách chọn chỗ dừng dùng đúng tốc độ đọc (wpm) của từng cấp. `EnScene.timeline` dùng cùng các số đó: mầm non 75, lớp 1–3 90, lớp 4–5 100, lớp 6–9 120, lớp 10–12 150.
  - Phim `animals-film2` bớt 2 câu lặp cho vừa 4 phút.
- Lỗi do bộ test đầy đủ bản 220 tìm ra, đã sửa:
  - Màn chính iPad có hàng Học tiếp thì dư 4 px (từ khi Nhà của bé là ô thứ 6). Màn chính có hàng Học tiếp nay mang class `.htight`: ô cửa thấp hơn, biểu tượng nhỏ hơn một chút.
  - Test `kids`: bản 220 lỡ xoá dòng `LEVELS_ALL`, đã đặt lại.
  - `mini-studio-learn`: tốc độ đọc 0,68.
  - `ban79-84`: đo nút Học tiếp bằng `offsetHeight`, không đo lúc đang chạy hiệu ứng.
- Test: `gc1-show` (mới); `english-scenes` cho mọi nhịp đều dừng (luật chọn chỗ dừng đã kiểm ở `film-ask`).
