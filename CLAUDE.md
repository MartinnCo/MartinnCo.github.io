# Portfolio Website – quy ước cho Claude

Portfolio cá nhân của Huy Co (Business Analyst / Data, hướng Data Science – GIS). Phong cách hiện đại, techno. Site tĩnh, publish lên GitHub Pages. Site cũ để đối chiếu: https://martincdh.github.io/HuyCo_Final_Portfolio.github.io/

## Điều phối skill

- Trước mỗi việc code không nhỏ (nhiều hơn một file hoặc nhiều hơn một bước), dùng `skill-conductor` để lên kế hoạch.
- Ngay khi yêu cầu được chốt (spec duyệt, interview-me xong, hoặc tôi nói "chốt"), dùng `skill-conductor` đề xuất bảng lệnh cho các bước tiếp theo, rồi hỏi tôi trước khi chạy bước 1.
- Luôn dùng ponytail: không tắt, chỉ đổi mức (`ultra` khi bàn yêu cầu, `lite` khi dựng UI, `full` còn lại).
- Sau mỗi bước có sửa code và build đã xanh: dọn code (unslop khi đã cài; tạm thời dùng `/simplify`), rồi build lại.
- Bản đồ skill của dự án: `.claude/skill-map.md`.
- Mỗi lượt một pha, kết thúc bằng cổng kiểm tra (build, ảnh chụp, hoặc danh sách lỗi).

## Thiết kế

- Trước khi làm giao diện, đọc `docs/design-references.md`. Mục "Điều chỉnh đã chốt" ở đầu file ưu tiên hơn mọi mục bên dưới.

## Stack

- Astro + TypeScript (`strict`). Styling: Tailwind CSS, hoặc CSS thuần với design token nếu hướng thiết kế cần.
- Dùng bản ổn định mới nhất; kiểm tra tài liệu chính thức trước khi cài.
- Không thêm thư viện mới nếu chưa giải thích được vì sao cách có sẵn không đủ. Hỏi tôi trước khi thêm dependency chạy ở trình duyệt.

## Cấu trúc thư mục

```
src/
  components/
    ui/          # phần tử nhỏ dùng lại: Button, Tag, Card…
    sections/    # khối trang: Hero, Experience, Contact…
  layouts/       # BaseLayout, CaseStudyLayout
  pages/         # route; index.astro, experience/[slug].astro
  content/
    experience/     # mỗi mục kinh nghiệm 1 file .md (kebab-case)
    projects/       # dự án tự làm
    learning/       # khóa học, tutorial đã theo – luôn ghi nguồn, không trình bày như dự án tự làm
  content.config.ts # schema (zod) cho mọi collection
  lib/           # hàm TypeScript thuần, không phụ thuộc UI
  styles/        # global.css + design tokens (màu, font, spacing) – một nơi duy nhất
  assets/        # ảnh xử lý qua astro:assets
public/          # favicon, robots.txt, CV PDF đã ẩn danh
docs/adr/        # quyết định kiến trúc: 0001-chon-astro.md…
screenshots/     # ảnh playwright-cli chụp (không commit)
```

## Quy ước code

- Tên file: component `PascalCase.astro`; route, content, ảnh `kebab-case`; hàm và biến `camelCase`; hằng `UPPER_SNAKE_CASE`.
- Một component một việc. Component dài quá ~150 dòng thì tách.
- Không viết cứng nội dung trong component. Chữ, số liệu, link nằm trong `src/content/` và được kiểm bằng schema. Component chỉ giữ nhãn giao diện ngắn.
- Màu, font, khoảng cách chỉ lấy từ design token. Không rải mã màu trong component.
- Props có kiểu TypeScript rõ ràng. Không dùng `any`.
- Ảnh: dùng `astro:assets`, luôn có `alt` có nghĩa (ảnh trang trí: `alt=""`).
- HTML ngữ nghĩa trước, ARIA sau. Mọi phần tử bấm được dùng được bằng bàn phím.
- Hỗ trợ `prefers-reduced-motion` cho mọi hiệu ứng chuyển động.
- Không để code chết, comment thừa, `console.log` khi kết thúc một bước.

## Cổng chất lượng (phải xanh trước khi báo xong)

- `npm run build`
- `npm run check` (`astro check`)
- `npm run format` (Prettier)
- `deslop-please`: chạy sau mỗi lần viết code, theo `AGENTS.md`
- Mỗi bước giao diện: playwright-cli chụp 1440px và 390px vào `screenshots/`.
- Trước khi publish: không còn `[[TODO` trong `src/content/`; web-design-guidelines, `/a11y`, `/webperf` không còn lỗi mức cao.

## Git

- Conventional Commits: `feat:`, `fix:`, `refactor:`, `docs:`, `chore:`, `style:`. Mỗi commit một thay đổi có nghĩa.
- Không commit: `.env`, `screenshots/`, `.private/`, `node_modules/`, `dist/`, skill cài trong dự án (`.claude/skills/`, `.agents/`).
- Hỏi tôi trước khi push, trước khi tạo repo GitHub và trước khi bật GitHub Pages.
- README ghi cách chạy, build, deploy. Quyết định lớn ghi vào `docs/adr/`.

## Nội dung và ẩn danh (bắt buộc)

- Không bao giờ viết tên dự án, mã dự án, tên hệ thống nguồn, tên khách hàng hoặc đơn vị thật. Danh sách từ cấm nằm trong `.private/terms.txt` (không commit). Trước mỗi commit, tìm các từ trong file đó trong toàn repo; có kết quả thì dừng và báo tôi.
- Không bịa số liệu. Chỗ thiếu số để `[[TODO: …]]` cho tôi tự điền.
- Không đưa số điện thoại lên site. Liên hệ: email, LinkedIn, GitHub.
- Không đưa lên repo hay site bất kỳ dữ liệu, notebook, file model (`.joblib`, `.pkl`, `.h5`) hoặc ảnh output lấy từ dữ liệu của công ty cũ/hiện tại.
- Nội dung case study được soạn ở Chat (Project "Portfolio Website"); ở đây chỉ chỉnh định dạng, không đổi ý.

## Trao đổi với Chat

- Nội dung và quyết định định hướng được bàn ở Chat (Project "Portfolio Website"). Hai bên trao đổi qua file `.private/handoff.md`.
- Khi cần Chat hoặc tôi quyết một điều về nội dung hay định hướng, ghi câu hỏi vào mục "Câu hỏi cho Chat" trong file đó, rồi báo tôi một dòng.
- Khi tôi nói "xem handoff", đọc mục "Trả lời từ Chat" rồi làm tiếp.

## Hỏi tôi trước khi

- Push code, tạo repo, bật GitHub Pages.
- Chạy lệnh tải/cài từ mạng.
- Dùng 21st để tạo component mới (tốn credit).
- Thêm dependency mới.

## Quy tắc chung cho mọi agent

@AGENTS.md
