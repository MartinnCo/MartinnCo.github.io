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
