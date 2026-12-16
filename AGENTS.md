# Bé Mỡ lớp 2

- Bản chính nằm trong thư mục này. Đọc `nhatki.md` trước khi sửa.
- `index.html` là trang chủ "Hôm nay học gì?" (4 thẻ môn, tiến độ, nhiệm vụ ngày). Thanh chọn môn dùng chung ở `assets/core.js` (`buildNavMarkup`).
- Tiếng Anh là `ioe.html` (logic `app.js`, ngân hàng câu `data.js`, 10 dạng · 150 câu).
- Toán là `toan.html`, Tiếng Việt là `tieng-viet.html`: cùng dùng `assets/hk1.js` + `assets/hk1.css`, khóa môn bằng `<body data-subject="toan|tv">`, chung khóa lưu `mo_lop2_exams_v1`. `luyen-de-hk1.html` là trang chuyển hướng cho link cũ.
- Tập gõ 10 ngón là `b_t_p_l_i_luy_n_g_10_ng_n.html` (Bài 12 *Cô giáo lớp em*).
- Đổi phiên bản: thay chuỗi `4.0.0` ở `sw.js` (`CACHE_NAME`) và mọi `?v=` trong các trang HTML cùng lúc.
- Giữ tiền tố dữ liệu `mo_` (6 khóa: `mo_hub_v3_state`, `mo_en_grade2_v1`, `mo_en_grade2_mock_draft_v1`, `mo_lop2_exams_v1`, `mo_tap_go_v1`, `mo_lop2_srs_v1`) và cache `mo-lop2-` để tách hoàn toàn khỏi bản Phong.

## Trạng thái

- V1.3 đã có nghe – viết từng câu, nghe lại và đối chiếu, lưu tiến độ mỗi đề (`mo_lop2_exams_v1`). Bài viết cả đoạn cũ tiếp tục mở được.
- V4.0.0 (16/12/2026): tách trang chủ `index.html` (4 môn), tách `ioe.html`, `toan.html`, `tieng-viet.html`, `assets/hk1.js` + `assets/hk1.css`, thanh chọn 4 môn + nút Trang chủ, gộp menu 👪 Bố mẹ, thu gọn tên bé thành chip `👧`, nút `Làm luôn` trong Nhiệm vụ ngày, Boss V4 (3 trạng thái + video hạ gục), icon môn học & huy hiệu V4, 4 clip Anh Phong chào/cổ vũ/khen/gáy, và đồng bộ cache `mo-lop2-v4.0.0`.
