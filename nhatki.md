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
