# Portfolio Website

Portfolio cá nhân, site tĩnh dựng bằng Astro. Nội dung nằm trong `src/content/`, schema ở `src/content.config.ts`.

## Yêu cầu

Node ≥ 22.23.4 (máy dựng và GitHub Actions dùng Node 26.15.1). Xem [docs/adr/0001-chon-astro.md](docs/adr/0001-chon-astro.md).

## Lệnh

| Lệnh             | Việc                               |
| ---------------- | ---------------------------------- |
| `npm install`    | Cài gói                            |
| `npm run dev`    | Chạy thử tại http://localhost:4321 |
| `npm run build`  | Build ra `dist/`                   |
| `npm run check`  | Kiểm tra kiểu và schema nội dung   |
| `npm run format` | Định dạng code bằng Prettier       |

## Deploy

Mỗi lần push lên nhánh `main`, workflow `.github/workflows/deploy.yml` chạy `npm run check`, `npm run build` rồi đưa `dist/` lên GitHub Pages tại https://martinnco.github.io. Trong repo, Settings → Pages → Source phải chọn **GitHub Actions**.

## Form liên hệ (EmailJS)

Form gọi thẳng REST API của EmailJS, không cần cài gói. Thiếu một trong ba biến dưới đây thì form tự khóa và hiện link email.

1. Tạo tài khoản tại https://www.emailjs.com, vào **Email Services** → Add New Service, nối hộp thư nhận. Ghi lại **Service ID**.
2. Vào **Email Templates** → Create New Template, dùng các biến `{{from_name}}`, `{{reply_to}}`, `{{reason}}`, `{{message}}`. Ô **To Email** điền email của mình, ô **Reply To** điền `{{reply_to}}`. Ghi lại **Template ID**.
3. Vào **Account** → General, lấy **Public Key**. Không dùng Private Key ở site này.
4. Chạy ở máy: tạo file `.env` (không commit):

   ```
   PUBLIC_EMAILJS_SERVICE_ID=...
   PUBLIC_EMAILJS_TEMPLATE_ID=...
   PUBLIC_EMAILJS_PUBLIC_KEY=...
   ```

5. Trên GitHub: Settings → Secrets and variables → Actions → New repository secret, thêm ba biến cùng tên, rồi chạy lại workflow.
6. Giới hạn nơi được gửi: trong dashboard EmailJS, mục **Domains**, thêm `https://martinnco.github.io`. Nếu gói miễn phí không mở mục này thì bỏ qua, site đã có honeypot và giới hạn tần suất gửi.

## Portfolio assistant ("Ask about my work")

Nút góc dưới phải gọi backend riêng (repo `portfolio-assistant`) và hiện các trích đoạn tìm được. Thiếu biến `PUBLIC_ASSISTANT_URL` thì nút không xuất hiện.

- Chạy ở máy: bật backend với `ASSISTANT_DEV=1`, thêm `PUBLIC_ASSISTANT_URL=http://localhost:5000` vào `.env`.
- Trên GitHub: Settings → Secrets and variables → Actions → **New repository secret**, thêm `PUBLIC_ASSISTANT_URL`, rồi chạy lại workflow.
