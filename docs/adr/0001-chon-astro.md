# 0001 – Chọn Astro, khóa phiên bản và cách viết CSS

- Ngày: 21/12/2026
- Trạng thái: Đã chấp nhận

## Bối cảnh

Portfolio là site tĩnh, publish lên GitHub Pages. Nội dung (case study, dự án, phần tự học) viết bằng Markdown và cần được kiểm bằng schema. Gần như không có tương tác phía trình duyệt.

## Quyết định

1. **Astro + TypeScript `strict`.** Astro xuất HTML tĩnh, mặc định không gửi JavaScript xuống trình duyệt, và có content collections kiểm frontmatter bằng zod.
2. **Astro 7.3.8, không dùng 7.5.2 (bản mới nhất).** Từ Astro 7.4.2 trở đi cần Node ≥ 22.23.4; máy đang dùng Node 22.14.0. Giữ Node hiện tại để không đổi môi trường dùng chung cho các dự án khác. GitHub Actions khóa `node-version: 22`.
3. **TypeScript 6.0.3, không dùng 7.x.** `@astrojs/check` 0.9.12 chỉ hỗ trợ TypeScript `^5 || ^6`.
4. **CSS thuần với design token, không dùng Tailwind.** Hướng thiết kế dựa trên một bộ token (màu, font, khoảng cách) có chế độ tối; biến CSS làm được việc này mà không cần thêm dependency.
5. Mọi phiên bản được khóa chính xác (`--save-exact`).

## Hệ quả

- `npm audit` báo 4 lỗ hổng mức trung bình trong chuỗi `svgo` → `css-select` → `css-what`, chỉ chạy lúc build, không đi vào site. Bản sửa yêu cầu Astro 7.5.2.
- **Khi nâng Node lên ≥ 22.23.4:** chạy `npm i -E astro@latest`, chạy lại `npm audit`, cập nhật ADR này.
- Khi `@astrojs/check` hỗ trợ TypeScript 7: có thể nâng TypeScript.

## Cập nhật 23/12/2026

Đã nâng Node lên 26.15.1 và Astro lên 7.5.3 (cần Node ≥ 22.23.4). `engines` trong `package.json` là `>=22.23.4`; GitHub Actions ghim `node-version: "26.15.1"` cho khớp máy dựng. `npm audit` còn cảnh báo ở `svgo` → `css-select` → `domutils`/`css-what` trong Astro: chỉ chạy lúc build trên SVG của chính site, không gửi xuống trình duyệt; bản sửa duy nhất npm đề xuất là hạ Astro xuống 5, nên chưa xử lý.
