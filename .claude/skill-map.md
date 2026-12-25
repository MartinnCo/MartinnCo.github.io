# Bản đồ skill của dự án

Dự án: Portfolio Website (Astro, GitHub Pages)
Cập nhật: 21/12/2026

## Công cụ đang cài trong dự án này

| Công cụ | Loại | Phạm vi | Pha | Chính/Phụ | Ghi chú |
|---|---|---|---|---|---|
| ponytail | plugin (hook) | máy | 0 | Nền | Không tắt. `ultra` bàn yêu cầu, `lite` dựng UI, `full` còn lại |
| claude-mem | plugin (hook) | máy | 1 | Nền | Luôn bật |
| agent-skills | plugin | máy | 3, 4, 8, 10, 11, 13 | Chính | `interview-me` đã dùng ở pha 3; review gọi `/agent-skills:review` |
| design-taste-frontend | skill | dự án (`.claude/skills/`) | 5, 6 | Chính | Vừa định hướng vừa dựng UI (xem ghi đè) |
| frontend-design | skill | dự án (`.agents/skills/`) | 6 | — | Phiên Claude Code không nạp được từ `.agents/`, nên không dùng |
| 21st | MCP | dự án (`.mcp.json`) | 7 | Phụ | Chỉ `find`/`show`; `create` tốn credit, phải hỏi trước |
| playwright-cli | CLI + skill | máy + dự án | 9 | Chính | Chụp 1440px và 390px vào `screenshots/` |
| web-design-guidelines | plugin | máy | 10 | Chính | Cần mạng |
| /simplify | lệnh có sẵn | máy | 11 | Chính (bước dọn) | Tạm thay unslop (chưa cài) |
| graphify | CLI + skill | máy | 2 | — | Không cần: dự án nhỏ, quen |
| deslop-please | CLI (Rust) | chỉ ở Chat | 11 | Phụ | Không cài trên máy Huy. Chat chạy khi duyệt; Code ghi "chưa chạy deslop-please" trong báo cáo |

## Ghi đè so với mặc định

- Pha 6 dùng **design-taste-frontend**, không dùng frontend-design (không nạp được). Phụ: `agent-skills:frontend-ui-engineering` khi cần a11y/responsive sâu.
- Pha 11 bước dọn: `/simplify` thay unslop cho tới khi unslop được cài.
- Nội dung (pha 12) soạn ở Chat, trao đổi qua `.private/handoff.md`. Ở đây chỉ chỉnh định dạng.

## Luật riêng của dự án

- Mỗi lượt UI kết thúc bằng ảnh chụp 1440px và 390px.
- Hướng thiết kế đã chốt: A (console, lưới mảnh), màu nhấn tím + royal blue, bản sáng/tối bằng `light-dark()`. Trước khi làm giao diện, đọc `docs/design-references.md`.
- Trước mỗi commit: tìm các từ trong `.private/terms.txt` trong mọi file git theo dõi (kể cả `package-lock.json`), không phân biệt hoa thường. Từ ngắn hơn 4 ký tự chỉ tính khi đứng riêng (ranh giới từ hai bên); từ dài hơn so khớp chuỗi con. Trước lần push đầu: file phải có ít nhất một dòng không phải chú thích, nếu không thì dừng và nhắc Huy.
- Không đưa dữ liệu, notebook, file model hay ảnh output từ dữ liệu công ty lên repo/site.

## Lịch sử thay đổi bản đồ

- 21/12/2026: tạo bản đồ sau interview-me.
