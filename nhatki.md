# Nhật Ký Hệ Thống Ôn Tập Lớp 2 — Bé Mỡ (`v1.1`)

**Cập nhật:** 15/12/2026  
**Link học trực tuyến (GitHub Pages):** https://huydq269-sudo.github.io/mo-lop2/  
**Kho GitHub riêng:** https://github.com/huydq269-sudo/mo-lop2  
**Thư mục cục bộ:** `D:\Phong\Mỡ` (tách biệt hoàn toàn dữ liệu và `localStorage` với bản Lớp 3 của Phong)

---

## 1. Tổng hợp nội dung & bộ đề đã nạp

### A. Tiếng Anh Lớp 2 (`index.html`, `data.js`, `ioe-parent-guide.js`)
- **10 dạng bài · 150 câu** chuẩn Lớp 2: Từ vựng cơ bản, Mẫu câu giao tiếp, Điền 1 từ, Điền chữ cái thiếu (gợi ý emoji), Sắp xếp chữ cái (gợi ý emoji), Chọn từ khác loại, Nối từ với nghĩa tiếng Việt (`A–O`), Xếp từ thành câu, Đọc hiểu Đúng/Sai, Luyện nghe (`speechSynthesis` tiếng Anh).
- **Thi thử 15 phút (`20` câu)** đấu Boss Rồng Từ Vựng.
- **150/150 hướng dẫn cho Bố Mẹ** (`ioe-parent-guide.js`): hiện đủ `✅ Đáp án đúng`, `📘 Giải thích chi tiết`, `🗣️ Cách bố mẹ giảng cho con`.

### B. Toán & Tiếng Việt Lớp 2 (`luyen-de-hk1.html`, `exams-data.js`, `read-aloud-data.js`)
- **23 Đề Tiếng Việt Lớp 2 (`tv-1` đến `tv-23`):**
  - **Đề 1–3 (nhập nguyên văn từ PDF *3 Đề tự luyện Tiếng Việt Lớp 2 Cuối HK1 — Kết nối tri thức*):**
    - Đề 1: *Hộp bút của Nam* + điền dấu câu (`,`, `,`, `.`, `?`) + điền `s/x` + Nghe – viết *Buổi sáng của em* + Đoạn văn đồ dùng học tập.
    - Đề 2: *Hạt đậu của Lan* + điền dấu câu + điền `ch/tr` + Nghe – viết *Cây bàng trước lớp* + Đoạn văn về người thân.
    - Đề 3: *Chiếc ô màu xanh* + điền dấu câu + điền `ai/ay` + Nghe – viết *Giờ ra chơi* + Đoạn văn kể việc tốt.
  - **Đề 4–23:** `20` đề Tiếng Việt Lớp 2 mở rộng kèm đọc hiểu, luyện từ và câu, chính tả nghe-viết, tập làm văn 3–5 câu.
  - **20 phiếu Đọc thành tiếng** (`read-aloud-data.js`) có nút bốc thăm ngẫu nhiên, bấm giờ 60 giây, nghe đọc mẫu và tích 3 tiêu chí chấm điểm.
- **20 Đề Toán Học Kì 1 Lớp 2 (`toan-1` đến `toan-20`, nhập nguyên văn từ PDF *20 Đề thi HK1 Toán 2 — MATHX Kết nối tri thức*):**
  - Mỗi đề gồm **Phần I. Trắc nghiệm (6 câu, 3 điểm)** + **Phần II. Tự luận (5 bài, 7 điểm)**: Đặt tính rồi tính, Tính dãy cộng/trừ hoặc Điền dấu `>, <, =` hoặc Sơ đồ mũi tên (`flow-fill`), Toán có lời văn, Hình học / Đồng hồ / Đổi đơn vị `dm–cm`, và **Bài 5 phát triển tư duy** kèm phần *Phân tích* + *Đáp số* từ trang 42–48 PDF.
  - Đã xử lý đồng bộ lỗi đáp án in ở PDF Đề 20 Câu 3 (hình minh họa 3 điểm `A, B, C` thẳng hàng và lời giải đều xác nhận `A, B, C` nên chốt đáp án `A`).

### C. Tập gõ 10 ngón (`b_t_p_l_i_luy_n_g_10_ng_n.html`)
- Giữ nguyên bố cục vừa khít màn hình Desktop (`1366x768`, `scrollHeight <= 768`), bàn tay mờ SVG (`#hands-overlay`), Gara 6 Siêu Xe 3D và Bài 12 thơ Lớp 2 (*Cô giáo lớp em*).

---

## 2. Bộ hình vẽ Toán SVG không watermark (`assets/exams/toan/`)
- **Tổng số:** `46` file `.svg` tự vẽ sạch, rõ chữ, không watermark:
  - `14` mặt đồng hồ analog (`clock_4_30.svg`, `clock_5_30.svg`, `clock_2_0.svg`, `clock_4_15.svg`, `clock_4_0.svg`, `clock_2_30.svg`, `clock_9_30.svg`, `clock_9_0.svg`, `clock_10_0.svg`, `clock_3_15.svg`, `clock_7_30.svg`, `clock_8_30.svg`, `clock_7_15.svg`, `clock_6_15.svg`) — đã căn kim phút dừng gọn bên trong vòng số `1–12`.
  - `18` hình đường gấp khúc `ABCD` / `ABCDE` (`poly_*.svg`).
  - `6` sơ đồ mũi tên (`flow_d12.svg`, `flow_d13.svg`, `flow_d15.svg`, `flow_d16.svg`, `flow_d17.svg`, `flow_d19.svg`).
  - `8` hình hình học đếm đoạn thẳng, 3 điểm thẳng hàng, tam giác, tứ giác (`seg_3.svg`, `seg_4.svg`, `pts_abcde.svg`, `tri_2.svg`, `tri_3.svg`, `quad_2.svg`, `quad_2x2.svg`, `quad3_and_tri2.svg`).

---

## 3. Tệp mã nguồn đã tạo / cập nhật trong đợt `v1.1`
- `exams-data.js`: cập nhật thành `23` Đề Tiếng Việt + `20` Đề Toán MATHX HK1 KNTT kèm `sampleAnswer`.
- `assets/exams/toan/*.svg`: tạo mới `46` hình vẽ SVG.
- `luyen-de-hk1.html`: đổi nhãn `23 Đề Tiếng Việt + 20 Đề Toán` (`0 / 43 đề`), sửa tiêu đề Toán `PHẦN I. TRẮC NGHIỆM (3 điểm)` & `PHẦN II. TỰ LUẬN (7 điểm)`, bỏ `inputMode='decimal'` ở ô điền dấu `>, <, =` để nhập thuận tiện trên điện thoại, nâng cache `?v=1.1`.
- `index.html`, `b_t_p_l_i_luy_n_g_10_ng_n.html`, `sw.js`: nâng `?v=1.1`, `CACHE_NAME = 'mo-lop2-v1.1'`, thêm `.svg` vào danh sách media cache của `sw.js`.
- `nhatki.md`: tệp nhật ký kiểm tra này.

---

## 4. Kết quả kiểm toán & kiểm thử tự động
- **Kiểm toán số học & ảnh SVG (`build_mo_pdf_exams.py`):** `23` đề TV, `20` đề Toán, `46` file SVG tồn tại đầy đủ trên đĩa, `0` sai lệch số học.
- **Kiểm tra cú pháp (`node --check`):** `exams-data.js` và `sw.js` đạt `0` lỗi.
- **Playwright (`1366x768` Desktop & `390x844` Mobile):**
  - Tiếng Việt Đề 1: hiển thị đúng *Hộp bút của Nam*, điền & chấm đúng `4/4 ý` ở Câu 8 (dấu câu) và Câu 10 (`s/x`), bật Chế độ Bố Mẹ hiển thị đủ đáp án + gợi ý giảng.
  - Toán Đề 1: tải đủ SVG đồng hồ `4:30` & đường gấp khúc `ABCDE`, chấm đúng `✓ Đúng` Câu 1, Bài 1 (`4/4 ý`), Bài 2 dấu `>, <, =` (`4/4 ý`).
  - Toán Đề 12 & Đề 16: tải đủ SVG sơ đồ mũi tên, tam giác, 3 điểm thẳng hàng, đồng hồ `7:15`; chấm đúng `3/3 ý` `flow-fill`.
  - Mobile (`mob-en`, `mob-hk1`, `mob-typing`): không tràn ngang (`overflowX === False`), không ảnh lỗi (`brokenImgs === []`).
  - `CONSOLE_ERRORS: []`, `HTTP_ERRORS: []`.

## 5. Rà soát 4 chốt kỹ thuật cuối (`15/12/2026`)
- Đã thêm `Mỡ/` vào `D:\Phong\.gitignore` để tách an toàn kho Git lồng nhau mà không chạm vào code của `D:\Phong`.
- Đã bổ sung `*.pdf`, `*.py`, `*.docx` vào `.gitignore` của `mo-lop2` và dùng `git rm --cached` gỡ 2 file `.pdf` gốc khỏi GitHub công khai (vẫn giữ bản gốc trên ổ đĩa).
- Kiểm tra `node --check` đạt `0` lỗi trên tất cả `9` tệp `.js`; xác nhận toàn bộ 5 key `localStorage` dùng tiền tố riêng `mo_` (`mo_hub_v3_state`, `mo_en_grade2_v1`, `mo_en_grade2_mock_draft_v1`, `mo_lop2_exams_v1`, `mo_tap_go_v1`).

---

## 6. Nâng cấp `v1.2` (`15/12/2026`) — Sổ Lỗi Sai, Báo Cáo Bố Mẹ & Backup Cô Lập
- **Sổ lỗi sai & Ôn cách quãng 1–3–7 ngày (`assets/mastery.js`, khóa `mo_lop2_srs_v1`):**
  - Tự động gán `skillTag` cho 10 dạng Tiếng Anh Lớp 2 (`150` câu) và 43 đề Toán/Tiếng Việt Lớp 2.
  - Câu làm sai tự động vào Sổ lỗi ở `Mức 0` (hẹn sau `1` ngày); ôn đúng lên `Mức 1` (`3` ngày) → `Mức 2` (`7` ngày) → `⭐ Đã thuộc` (rời hàng chờ, giữ thống kê); ôn sai quay về `Mức 0`.
  - Gắn nút **📒 Sổ lỗi** kèm số câu đến hạn hôm nay trên thanh trên của `index.html` và `luyen-de-hk1.html`, hỗ trợ cả **🎯 Ôn câu đến hạn** và **⚡ Ôn ngay tất cả câu sai** (để bố mẹ kèm buổi tối không cần đợi qua ngày).
- **Báo cáo cho Bố Mẹ (1 màn hình):**
  - Mở từ Chế độ Bố Mẹ (`#parent-report-btn`), màn Tổng kết, hoặc menu `⚙ Tiện ích ▾` trên `index.html` & `luyen-de-hk1.html`.
  - Hiển thị tiến độ + tỷ lệ đúng Tiếng Anh, số đề Toán/TV đã nộp (`43` đề), điểm trung bình từng môn, tiến độ Tập gõ, thống kê Sổ lỗi sai, **Bảng Top dạng bài (`skillTag`) sai nhiều nhất** (kèm nút **🔥 Ôn ngay dạng này**) và **Lịch sử 10 lượt làm bài gần nhất**.
- **Xuất / Nhập gộp 1 file JSON cô lập (`be-mo-lop2-backup-YYYY-MM-DD.json`):**
  - Chữ ký `app: "mo-lop2"`, danh sách trắng chỉ đọc/ghi đúng `6` key của Bé Mỡ (`mo_hub_v3_state`, `mo_en_grade2_v1`, `mo_en_grade2_mock_draft_v1`, `mo_lop2_exams_v1`, `mo_tap_go_v1`, `mo_lop2_srs_v1`), xác nhận trước khi khôi phục và bỏ qua hoàn toàn key của Phong.
- **Đóng gói & kiểm thử `v1.2`:**
  - Nâng `?v=1.2` và `sw.js` `CACHE_NAME = 'mo-lop2-v1.2'` (thêm `./assets/mastery.js?v=1.2`).
  - `node --check` đạt `0` lỗi trên cả `10` tệp `.js`.
  - Playwright Chrome (`1366x768` & `390x844`): không tràn ngang, Gõ 10 ngón `scrollHeight = 768`, ôn đúng đẩy SRS lên `+3.00 ngày`, Xuất/Xóa/Nhập JSON khôi phục đủ `mo_*` giữ nguyên key Phong, `0` lỗi Console và `0` lỗi HTTP.

---

## 7. Nghe – viết từng câu v1.3 (15/12/2026)

- Mở 23 đề Tiếng Việt lớp 2 bằng ô luyện riêng cho từng câu. Bé nghe câu hiện tại, nghe lại, chỉnh tốc độ hoặc chuyển câu. Mẫu được ẩn khi nghe.
- Lưu chữ bé đã nhập và vị trí từng đề trong khóa `mo_lop2_exams_v1`. Bài viết cả đoạn từ bản trước vẫn đọc và sửa được ở phần **Bài viết cả đoạn đã lưu**.
- Nút **Đối chiếu câu này** hiện mẫu cùng phần khác biệt sau khi bé nhập. Sửa nội dung hoặc đổi câu sẽ ẩn kết quả cũ.
- Nâng cache riêng lên `mo-lop2-v1.3`. Cache cũ của Mỡ được dọn theo tiền tố riêng. Chrome/Playwright đã xác nhận cache và khóa thử của Phong giữ nguyên.
- Đã thử trên Chrome 158 ở localhost và mở tệp trực tiếp. Ca đúng và sai, nghe lại, đổi câu, khôi phục vị trí/bài đã gõ, giữ bài cả đoạn cũ và bố cục 390 px đều đạt. Lượt localhost có 0 lỗi Console/HTTP. Giọng cục bộ Microsoft An tiếng Việt đã chạy tới sự kiện kết thúc.

---

## 8. Nâng cấp `v4.0.0` (16/12/2026) — Trang chủ 4 môn, Tách Toán/Tiếng Việt, Đồ họa V4 & Anh Phong đồng hành
- **Cấu trúc trang mới (`index.html`, `ioe.html`, `toan.html`, `tieng-viet.html`, `luyen-de-hk1.html`, `assets/hk1.css`, `assets/hk1.js`):**
  - `index.html` trở thành trang chủ **Hôm nay học gì?** tông hồng phấn với 4 thẻ môn cân đối (`Tiếng Anh`, `Toán`, `Tiếng Việt`, `Gõ 10 ngón`), hiển thị avatar đang dùng, nút **🎯 Nhiệm vụ hôm nay**, nút **📒 Ôn lại X câu sai** (khi có câu đến hạn SRS), và hàng **Dành cho bố mẹ**.
  - Tiếng Anh chuyển sang `ioe.html` (`app.js`): cột trái chia nhóm *Ôn tập* và *10 dạng bài*, mỗi dạng bài đều có **Rồng Từ Vựng V4** (đúng `>= 80%` hạ gục Rồng).
  - Tách riêng `toan.html` (`<body data-subject="toan">`, 20 đề Toán) và `tieng-viet.html` (`<body data-subject="tv">`, 23 đề Tiếng Việt) dùng chung `assets/hk1.js` + `assets/hk1.css` (giữ nguyên toàn bộ **Nghe – viết từng câu v1.3**, *Bài viết cả đoạn đã lưu*, và 46 hình SVG Toán Lớp 2); `luyen-de-hk1.html` trở thành trang chuyển hướng.
- **Tiện ích & Game hóa V4 (`assets/core.js`, `assets/core.css`, `assets/mastery.js`, `assets/v4/`, `assets/v3/media/`):**
  - Thanh chọn môn dùng chung gồm nút `🏠` + 4 môn của Bé Mỡ; gộp nút Bố mẹ, Báo cáo, Sổ lỗi, In, Sao lưu/Khôi phục và Xóa bài làm thành một menu **👪 Bố mẹ ▾**; ô tên học sinh thu gọn thành chip `👧 Mỡ · 2A`.
  - Cửa sổ **Nhiệm vụ hôm nay** gắn icon V4 và nút **Làm luôn →** / **Toán →** / **Tiếng Việt →**; **Báo cáo Bố Mẹ** dùng icon V4 và bổ sung nút **Luyện tối đa 5 câu dạng hay sai nhất** (`#report-weakest-five`).
  - Bộ **Quái V4** (`dragon`, `math`, `letter`) 3 trạng thái khỏe/bị đánh/gục kèm video hạ gục (`dragon-defeat.mp4`, `math-defeat.mp4`) và 5 huy hiệu danh hiệu `assets/v4/badges/rank-1..5.png`.
  - Tích hợp 4 clip Anh Phong (`phong-welcome.mp4`, `phong-cheer.mp4`, `phong-tease.mp4`, `phong-praise.mp4`): thẻ chào góc dưới ở lần đầu mở trang, nút nghe lại trong Nhiệm vụ ngày, và dock phản ứng theo điểm số (`< 7,0` thách đấu / `>= 7,0` khen ngợi).
- **Cache & Cô lập dữ liệu:**
  - Nâng đồng bộ `?v=4.0.0` trên toàn bộ HTML và `CACHE_NAME = 'mo-lop2-v4.0.0'` trong `sw.js` (giữ `.svg` trong `isMediaAsset`, pre-cache đầy đủ 46 SVG Toán + ảnh UI/V4, và dọn cache cũ theo tiền tố `mo-lop2-`).
  - Giữ nguyên 6 khóa `localStorage` của Mỡ (`mo_*`, `app: 'mo-lop2'`), không chạm khóa hoặc file của Phong.
- **Kết quả kiểm thử:**
  - `node --check` 11 tệp `.js` của Mỡ: `0` lỗi; không còn `?v=1.`.
  - Chrome `159.0.8154.59` qua máy chủ cục bộ: PASS cả 5 trang (`index.html`, `ioe.html`, `toan.html`, `tieng-viet.html`, `b_t_p_l_i_luy_n_g_10_ng_n.html`) trên Desktop `1366x768` (`scrollHeight <= 768` ở Gõ 10 ngón) & Mobile `390x844`, chuyển hướng `luyen-de-hk1.html`, Boss V4, Nghe – viết từng câu v1.3, Báo cáo Bố Mẹ `#report-weakest-five`, Export/Import JSON cô lập Phong/Mỡ, và Service Worker `mo-lop2-v4.0.0` offline (`Console errors: 0`, `HTTP >= 400: 0`).
