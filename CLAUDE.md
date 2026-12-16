# Chân Võ Kiếm Wiki: ghi chú làm việc

Wiki không chính thức cho mod Minecraft "Chân Võ Kiếm". Site: https://chanvokiem.id.vn (SPA tĩnh, route kiểu `#/biomes`, ba ngôn ngữ VI/EN/中, theme sáng/tối).

## Cấu trúc
- `index.html`: khung trang, nạp CSS và JS kèm số phiên bản `?v=`.
- `assets/`: `style.css` (nền), `soft.css` (lớp "soft" đè lên), `soft-fx.css/js`, `app.js` (router, tìm kiếm), `content.js`, `gu.js`, `beasts.js`, `bestiary.js`, `formations.js`, `game.js`.
- `data/`: dữ liệu lấy từ mã nguồn mod. `img/`: ảnh.
- `tools/check.js`: kiểm tra cú pháp JS và ảnh thiếu.
- `tools/vi_style.js` + `tools/vi_overrides/`: viết lại cho tự nhiên phần chữ tiếng Việt của toàn mod. Mỗi lần dựng lại `data/game_vi.js` thì chạy `node tools/vi_style.js`.
- `CNAME`: tên miền tùy chỉnh.

## Deploy
GitHub Pages build từ nhánh `main`, thư mục gốc. Push vào `main` là lên trang thật ngay.

## Quy trình sửa an toàn
1. Làm trên nhánh riêng, không sửa thẳng `main`.
2. Chạy `node tools/check.js` trước khi push, phải báo 0 lỗi.
3. Sửa CSS hoặc JS thì tăng số `?v=` tương ứng trong `index.html` để phá cache.
4. Xem thử bản chạy thật trước khi merge vào `main`.

## Hướng thiết kế
Wiki đã có cá tính riêng: giấy mực ban ngày, ngọc dưới trăng ban đêm, con bọ đổi theme, ve sầu ở góc. Chỉ polish nhẹ, không đổi hướng khi chưa hỏi chủ repo. Tránh: gradient hue, glow, animation lặp vô hạn trên thứ không "live", emoji làm icon, copy hô hào.

## Việc còn để ngỏ
- Bớt neumorphism (bóng đôi, độ tương phản thấp, khó đọc).
- Làm lại hero và lối vào ở trang chủ.
- Rà chính tả và độ nhất quán nội dung giữa VI/EN/中.

Nhánh `polish/unslop-pass` đã làm: hero phẳng, bỏ glow và halo lặp, thêm meta description, theme-color, favicon.
