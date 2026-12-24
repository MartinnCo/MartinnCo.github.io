# Design references

Cập nhật: 21/12/2026

Các trang dưới đây chỉ để **học ý tưởng**, không sao chép. Hướng A đã chốt (nền lưới, bản sáng/tối, nút chuyển, token `light-dark()` trong `global.css`) vẫn là nền tảng. Trang mẫu chỉ được ảnh hưởng đến phần ghi trong mục "Lấy".

Ảnh chụp màn hình để trong `docs/references/` (tên file ghi ở từng mục).

## ✅ Trang chủ v2 (24/12/2026): ưu tiên hơn mọi mục bên dưới

- Thứ tự: Hero → số liệu → About → What I do → Experience → Projects → Tools & skills → How I work → Certifications → Contact. Nhãn mục dạng `0X / Tên`.
- Tiêu đề trang chủ dùng Playfair Display, tên thương hiệu dùng Cinzel, nhãn và nút dùng JetBrains Mono viết hoa.
- Thẻ Experience có logo công ty trên nền trắng; thẻ Projects chỉ có ảnh bìa, tên và nhãn ngắn. Chi tiết nằm ở trang riêng.
- Learning không còn hiện trên trang chủ.

## ✅ Điều chỉnh đã chốt (21/12/2026)

1. **Bố cục giữ hai mục riêng:** Experience (3 thẻ, mỗi thẻ có trang `/experience/<slug>`; trước đây gọi là Case studies) và Projects (thẻ; dự án đã xong có trang chi tiết `/projects/<slug>`, kể cả Portfolio Risk Lab; dự án đang làm như GeoLakehouse link sang GitHub). Không gộp thành một lưới 01–06. Ý tưởng thẻ ở mục 4 (ảnh 16:10, số thứ tự, nhãn trạng thái, tối đa 2 nút) áp dụng cho cả hai mục.
2. **Ảnh minh họa chỉ dùng sơ đồ tự vẽ (SVG):** sơ đồ kiến trúc hoặc pipeline. Không dùng mockup dashboard dữ liệu giả cho SDI/Minth, không dùng biểu đồ so sánh mô hình cho forecast. Chưa có sơ đồ thì để ô giữ chỗ `TODO: ảnh`.
3. **Chat kiểu Toukoum (mục 1): làm sau** khi site 5 mục đã chạy và publish. Không đưa vào kế hoạch trang chủ lần này.
4. **Learning gộp vào About** (không làm mục riêng). Azure ghi là "Self-study project", không nêu nguồn video.

---

## 1. Toukoum Portfolio — https://www.aaabadcode.com/

- **Ảnh:** `docs/references/toukoum-home.png`, `docs/references/toukoum-chat.png`
- **Ghi chú:** dựng bằng Next.js + React, có thể không chạy ổn trên mọi trình duyệt (bản kiểm tra ngày 21/12 báo lỗi client-side). Xem bằng ảnh chụp, đừng dựa vào link.

**Lấy: khám phá portfolio như hỏi một chatbot**

- Trang chủ có lời chào ngắn và một ô hỏi đáp kiểu chat.
- Dưới ô chat có các nút câu hỏi gợi ý, ví dụ: "What do you do?", "Show me your projects", "What's your tech stack?", "How do I contact you?".
- Bấm một câu thì câu trả lời hiện ra như tin nhắn, có thể kèm thẻ nội dung (thẻ case study, danh sách kỹ năng, nút liên hệ) chứ không chỉ có chữ.
- Vẫn giữ menu thường (Me / Projects / Skills / Contact) cho người không muốn "chat".

**Cách làm cho site này (Astro, tĩnh):**

- **Giai đoạn 1 (làm trước): chat có kịch bản, không gọi AI.** Câu hỏi gợi ý cố định, câu trả lời viết sẵn, lấy từ `src/content/experience/` và file số liệu. Lý do:
  - Không tốn API, không cần backend, không lộ key.
  - AI thật có thể **bịa số liệu** hoặc **nêu tên dự án/khách hàng**, vi phạm quy tắc: số trên web phải trùng resume, không nêu tên dự án, mã dự án, khách hàng (danh sách từ cấm: `.private/terms.txt`).
  - Có hiệu ứng "đang gõ…" và chữ hiện dần để tạo cảm giác chat.
- **Giai đoạn 2 (tùy chọn, làm sau):** ô nhập tự do gọi LLM qua một serverless function. Chỉ làm khi đã có system prompt khóa chặt vào nội dung portfolio, chặn từ cấm, giới hạn số lượt hỏi. Hỏi lại mình trước khi làm.
- Bàn phím dùng được với các nút gợi ý. Vùng câu trả lời có `aria-live="polite"` để trình đọc màn hình đọc được.
- Không có JavaScript thì hiện sẵn nội dung các câu trả lời dưới dạng các mục bình thường.

**Không lấy:** memoji/avatar hoạt hình, mục "Fun", banner quảng cáo template.

---

## 2. Redoyanul Haque — https://red1-for-hek.vercel.app/

- **Ảnh:** `docs/references/redoyanul-hero.png`, `docs/references/redoyanul-work.png`

**Lấy: màu sắc**

- Nền gần đen, hơi ngả tím (khoảng `#0b0a0f`). Chữ trắng ngà.
- Màu nhấn **tím** (khoảng tím violet, gần `#8b5cf6`), dùng tiết chế: lời chào nhỏ "Hello! I'm", chữ chức danh, và **quầng sáng tím mờ** (radial glow) ở mép màn hình.
- Các mã màu trên là ước lượng từ ảnh chụp. Lấy mã chính xác bằng DevTools nếu cần.

**Lấy: hiệu ứng**

- Chức danh trong hero đổi luân phiên ("AI Engineer" ↔ "Full-Stack Developer"), có chuyển động trượt.
- Link menu có hiệu ứng chữ trượt lên khi rê chuột (chữ nhân đôi: chữ cũ trượt đi, chữ mới trượt vào).
- Icon mạng xã hội xếp dọc ở mép trái, nút "Resume" ở góc dưới phải.
- Mục kinh nghiệm dạng timeline theo năm.

**Áp dụng cho site này:**

- Chức danh luân phiên: "Business Analyst" ↔ "Data Lakehouse" ↔ "Data & GIS".
- Hiệu ứng chữ trượt ở menu: lấy.
- Timeline kinh nghiệm: lấy cho mục Experience.
- Màn chờ "Loading 0% → 100%" của trang này: **không lấy, hoặc chỉ dưới 1 giây**. Nhà tuyển dụng không nên phải chờ mới thấy nội dung.
- Mọi chuyển động phải tắt khi người xem bật `prefers-reduced-motion`.

**✅ Đã chốt (21/12/2026): màu nhấn tím + xanh royal blue**
Thay màu xanh lime/ô liu của hướng A. Giữ nguyên bố cục, nền lưới, bản sáng/tối và nút chuyển của A. Chỉ đổi token màu trong `global.css`.

| Vai trò              | Bản tối (gợi ý)  | Bản sáng (gợi ý)   | Dùng cho                                                          |
| -------------------- | ---------------- | ------------------ | ----------------------------------------------------------------- |
| Nhấn chính: tím      | `#a78bfa`        | `#6d28d9`          | Link, nút chính, chữ được nhấn, chức danh luân phiên              |
| Nhấn phụ: royal blue | `#6b8cff`        | `#1d4ed8`          | Hover, nút phụ, nhãn, tag công nghệ                               |
| Gradient             | tím → royal blue | tím đậm → blue đậm | Số liệu lớn (mục 3), quầng sáng mép màn hình, tiêu đề lớn nếu cần |

- Tím là màu chính, royal blue là màu phụ. Không dùng hai màu ngang nhau ở mọi chỗ.
- Nền tối có thể ngả tím rất nhẹ (gần `#0b0a0f`). Lưới mờ có thể ánh tím rất nhẹ. Nền sáng giữ xám lạnh của A.
- Quầng sáng (glow): mờ, ở mép màn hình, không đặt sau chữ làm giảm độ đọc.
- Mã màu trên là gợi ý ban đầu. **Bắt buộc đo tương phản** cả hai bản (chữ thường ≥ 4.5:1, chữ lớn ≥ 3:1), chỉnh nếu chưa đạt, báo lại mã cuối cùng.

**Không lấy:** bố cục chữ tràn ra mép màn hình ở hero (bị cắt chữ), danh sách tech stack dài kèm logo.

---

## 3. Kenzy — https://kenzycodex.vercel.app/

- **Ảnh:** `docs/references/kenzy-stats.png`, `docs/references/kenzy-projects.png`

**Lấy: số liệu và thông tin phải TO, rõ ràng**

- **Dải số liệu**: một hàng 4 ô, mỗi ô có **số cực lớn, chữ rất đậm** (kiểu `3+`, `50+`) và dòng nhãn nhỏ IN HOA, giãn chữ bên dưới. Ngăn cách các ô bằng đường kẻ dọc mảnh. Dải nằm trên nền hơi khác màu nền chính để tách khối.
- Số tô gradient nhẹ bằng màu nhấn (site này: tím → royal blue, xem mục 2).
- **Tiêu đề mục khổng lồ** ("EXPERTISE", "PROJECTS"), font đậm, rộng, chiếm gần hết chiều ngang.
- Danh sách năng lực đánh số **01, 02, 03…** với số rất to bên trái, tiêu đề và mô tả ngắn bên phải.
- Các khối xen kẽ nền tối và nền sáng, khối sáng bo tròn góc trên. Chỉ cân nhắc nếu hợp với bản sáng/tối của A.

**Áp dụng cho site này:**

- Dải số liệu dùng đúng các số trong mục 5 bên dưới, kèm hiệu ứng đếm lên (trang này cũng đếm từ 0 khi cuộn tới).
- Cỡ số trên máy tính khoảng 4–6rem, trên điện thoại vẫn phải đọc rõ, 2 ô mỗi hàng.
- Thông tin quan trọng (chức danh, số năm, công nghệ chính) đọc được trong 5 giây đầu, không cần cuộn.

**Không lấy:** chữ chào ở hero mờ gần như chìm vào nền (khó đọc), bảng chọn màu nhấn nổi, nút WhatsApp, dải logo/tech chạy vòng lặp.

---

## 4. Ralph Kevin — https://iglesiaskevinralphbusiness.github.io/

- **Ảnh:** `docs/references/ralph-projects.png`

**Lấy: project có hình ảnh rõ ràng, bấm vào xem chi tiết hoặc dùng thử**

- Mỗi project là một **thẻ có ảnh lớn** chiếm phần lớn diện tích thẻ, bên dưới là tên project, dòng phân loại nhỏ, và **nút viền** ("Visit website" / "Visit design").
- Lưới 2 cột trên máy tính, 1 cột trên điện thoại.
- Tiêu đề mục hai tông, font chữ đứng, đậm, hẹp: dòng trên màu chữ chính, dòng dưới màu xám ("HARDWORK. / TIMELINE.").

**Áp dụng cho site này: thẻ project**

- Ảnh: ảnh dashboard, sơ đồ kiến trúc hoặc ảnh demo. Tỉ lệ cố định 16:10, ảnh nét, có `alt` mô tả.
- Thẻ có: số thứ tự (01, 02… như Kenzy), tên project, loại (Case study / Personal project / Learning), 3–4 công nghệ chính, **nhãn trạng thái** (Done / In progress).
- Tối đa 2 nút mỗi thẻ:
  - **"View case"** → trang chi tiết `/projects/<slug>`: bối cảnh, vai trò của mình, cách làm, sơ đồ kiến trúc, kết quả.
  - **"Try it"** → bản demo chạy thật. **Chỉ hiện khi có demo thật**, không làm nút giả.
  - Có thể thêm "GitHub" nếu repo công khai.
- Project đang làm: thẻ có nhãn "In progress", không có nút Try it, ghi ngắn đang làm gì.

**Không lấy:** các đoạn văn tự sự dài, logo nhiều màu, màn chờ "Please wait..".

---

## 5. Số liệu đếm lên khi cuộn tới (scroll-triggered count-up)

Không phải "lazy load" (lazy load là tải ảnh muộn để trang nhanh hơn). Đây là: con số bắt đầu từ 0 và đếm lên khi khu vực số liệu cuộn vào màn hình. Trình bày to theo kiểu ở mục 3.

**Số liệu dùng (chỉ lấy số đã kiểm chứng, theo `content/so-lieu-portfolio-va-resume.md`):**

- **18** source systems
- **2,000+** KPI / report requirements
- **10** BA team members
- **Since 05/2025**: hiện dạng chữ, không đếm

Không đưa các số ước lượng (+25%, −10 giờ/tuần, +70%, +10%) vào khối đếm số.

**Cách làm:**

- Dùng `IntersectionObserver`, chỉ chạy một lần khi khối hiện ra khoảng 40%. Không cần thư viện.
- Thời gian đếm khoảng 1–1.5 giây, có easing chậm dần ở cuối.
- **Số cuối cùng phải có sẵn trong HTML.** JavaScript chỉ tạo hiệu ứng đếm. Như vậy trình đọc màn hình, công cụ tìm kiếm và trình duyệt tắt JS vẫn thấy đúng số.
- Có `prefers-reduced-motion` thì hiện số luôn, không đếm.
- Chữ số dùng `font-variant-numeric: tabular-nums` để khi đếm không bị nhảy độ rộng.

---

## 6. Danh sách project đưa lên portfolio

Nguồn: `content/so-lieu-portfolio-va-resume.md` và `src/content/experience/`. Tuân thủ quy tắc ở cuối file đó: không nêu tên dự án, mã dự án, khách hàng; không đưa số điện thoại; số phải trùng resume.

### Đã xong: đưa vào ngay

| #   | Project                                             | Loại                                                               | Trang chi tiết                                                                                                                                | Ảnh                                                                                                                 | Try it                                                    |
| --- | --------------------------------------------------- | ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| 01  | Enterprise Data Lakehouse (bộ ngành, không nêu tên) | Case study                                                         | `enterprise-lakehouse.md`                                                                                                                     | Sơ đồ kiến trúc tự vẽ: nguồn → Kafka/Debezium CDC → Bronze/Silver/Gold (Iceberg) → MDM → mart PostgreSQL → Superset | Không (hệ thống nội bộ)                                   |
| 02  | SDI Procurement Analytics                           | Case study                                                         | `sdi-procurement-analytics.md`                                                                                                                | Mockup dashboard với **dữ liệu giả**                                                                                | Không                                                     |
| 03  | Minth Manufacturing Analytics                       | Case study                                                         | `minth-manufacturing-analytics.md`                                                                                                            | Mockup dashboard với **dữ liệu giả**                                                                                | Không                                                     |
| 04  | Forecast Modeling (11/2024–02/2025)                 | Personal project, ghi "self-initiated, company data not published" | Cần tạo: bài toán dự báo chi tiêu theo ngày, pipeline scikit-learn, so sánh XGBoost / Random Forest / Gaussian Process / ARIMA / LSTM-GRU-RNN | Sơ đồ pipeline + biểu đồ so sánh mô hình **không có số thật**                                                       | Không. Không đưa notebook, dữ liệu, file model lên GitHub |

Mục **Learning** (không làm thẻ lớn, chỉ một dòng mỗi mục, không có Try it):

- Azure Data Integration: self-study project, dựng pipeline end-to-end (ADLS Gen2, Azure SQL Database, Data Factory, Synapse + Spark). Không nêu nguồn video.
- NLP: Twitter Sentiment Analysis: Coursera Guided Project (Naive Bayes).

### Đang làm: thẻ "In progress", bổ sung sau

| Project            | Ghi chú                                                                 | Try it sau này                          |
| ------------------ | ----------------------------------------------------------------------- | --------------------------------------- |
| Hanoi GeoLakehouse | Dự báo đô thị hóa Hà Nội: PostGIS, Iceberg, DuckDB/Sedona, H3, LightGBM | Bản đồ tương tác, khi xong              |
| Portfolio Risk Lab | Monte Carlo VaR/CVaR danh mục cổ phiếu, backtest VaR                    | Đã xong: trang chi tiết có link báo cáo |

### Quy tắc về ảnh và demo

- **Không dùng ảnh chụp màn hình hệ thống thật** của nơi làm việc hoặc khách hàng. Ảnh cho case study là sơ đồ tự vẽ (SVG) hoặc mockup dùng dữ liệu giả.
- Chưa có ảnh thì để ô giữ chỗ cùng tỉ lệ, ghi rõ trong code là `TODO: ảnh`, **không** dùng ảnh stock hay ảnh AI giả làm sản phẩm.
- Nút "Try it" chỉ xuất hiện khi trường `demoUrl` trong frontmatter có giá trị. Thêm project mới chỉ cần thêm một file vào `src/content/`, không phải sửa code.
- Frontmatter gợi ý cho mỗi project: `title`, `order`, `type` (case-study | personal | learning), `status` (done | in-progress), `stack` (mảng), `cover` (đường dẫn ảnh), `coverAlt`, `demoUrl` (tùy chọn), `repoUrl` (tùy chọn).

---

## Quy tắc chung khi dùng file này

1. Đề xuất trước, code sau: đọc file này, liệt kê sẽ áp dụng gì vào trang chủ, chờ mình đồng ý.
2. Mục nào ghi "Chưa chốt" thì hỏi mình, không tự quyết. Mục ghi "Đã chốt" thì làm theo, không hỏi lại.
3. Mọi hiệu ứng: dùng được bằng bàn phím, tôn trọng `prefers-reduced-motion`, không làm trang chậm khi tải.
4. Chữ và số phải đọc rõ: ưu tiên to, tương phản cao, hơn là hiệu ứng.
