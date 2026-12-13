# 02 · Hợp đồng dữ liệu học liệu

**Phụ trách** · Sol Max. **Phụ thuộc** · [01](01-curriculum-map.md). **Trạng thái** · Hoàn tất, 10/12/2026.

## Đầu vào và vùng sửa

Đọc các mục tiêu, loại học liệu, khối lớp, chủ đề và quan hệ trong 01. Phạm vi sửa gồm `src/content.config.ts`, `src/lib/resources.ts` và bộ kiểm tra tương ứng. Khi đổi một trường đã có nội dung phụ thuộc, cập nhật những mục chịu tác động trong cùng thay đổi.

## Đầu ra

- Bài học và cheatsheet khai báo `title`, `summary`, `grades`, `topic` và `keywords` trong frontmatter Markdown. Tên tệp cung cấp slug. Mỗi mô phỏng và trò chơi khai báo bài liên quan trong danh mục hoạt động để dùng cùng khối lớp, chủ đề và từ khóa.
- Nêu rõ cách sinh các route `/bai-hoc/[slug]/`, `/mo-phong/[slug]/`, `/tro-choi/[slug]/` và `/cheatsheet/[slug]/`. Đường dẫn thư viện lấy từ cùng hợp đồng.
- Danh mục nhận `url`, `title`, `summary`, `kind`, `grades`, `topic`, `keywords`. Nhãn `kind` hiển thị là `Bài học`, `Mô phỏng`, `Trò chơi` hoặc `Cheatsheet`.
- 05, 06, 07 nhận được ví dụ tối thiểu để ghép hoạt động vào đúng mục, có mục tiêu, đầu vào và kết quả mong đợi.

## Nghiệm thu

Chạy `npm test` và `npm run build`. Dùng dữ liệu kiểm thử để xác nhận schema chấp nhận mục hợp lệ, phát hiện mục thiếu trường, slug trùng trong loại và liên kết nội bộ bị thiếu. Dữ liệu kiểm thử lỗi nằm trong fixture hoặc thay đổi tạm thời đã hoàn nguyên. Kiểm tra một mục thuộc mỗi loại được chuyển thành thẻ có đúng nhãn và liên kết.

## Quy ước thêm học liệu

Bài học và cheatsheet dùng năm trường bắt buộc `title`, `summary`, `grades`, `topic`, `keywords`. `grades` có ít nhất một số nguyên từ 3 đến 12. `keywords` là danh sách chuỗi. Tên tệp Markdown cung cấp slug gồm chữ ASCII viết thường hoặc số, ngăn cách bằng dấu gạch ngang, ví dụ `tim-kiem.md`. Dùng `title` làm tiêu đề trang và viết các đề mục nội dung từ `##`.

| Nguồn | Route chi tiết | Nhãn thẻ |
| --- | --- | --- |
| `src/content/lessons/*.md` | `/bai-hoc/[slug]/` | Bài học |
| Danh mục hoạt động với `kind: "mo-phong"` | `/mo-phong/[slug]/` | Mô phỏng |
| Danh mục hoạt động với `kind: "tro-choi"` | `/tro-choi/[slug]/` | Trò chơi |
| `src/content/sheets/*.md` | `/cheatsheet/[slug]/` | Cheatsheet |

Trong `src/lib/resources.ts`, mỗi hoạt động khai báo `kind`, `slug`, `title`, `summary` và `lesson`. `lesson` là slug bài đã có. Hoạt động dùng `grades`, `topic` và `keywords` của bài đó. Cheatsheet có thể khai báo `lesson` trong frontmatter để hiện liên kết hai chiều với bài học. Khi đăng ký hoạt động mới, gắn trình hiển thị tương ứng với loại và slug trong route chi tiết.

`getResourceEntries()` trả về danh mục dùng bởi `getStaticPaths()`. `resources()` lấy thẻ `url`, `title`, `summary`, `kind`, `grades`, `topic`, `keywords` từ cùng danh mục. Slug cần duy nhất trong từng loại và có thể dùng chung giữa các loại. Giữ dấu `/` cuối URL để đường dẫn chia sẻ và đánh dấu ổn định. Mã cheatsheet dự kiến trong ma trận hiện thành liên kết khi có tệp cùng slug.

## Mẫu cho 05, 06 và 07

Mô phỏng `mo-phong/tim-kiem` và trò chơi `tro-choi/doan-buoc` đều khai báo `lesson: "tim-kiem"`. Dùng dãy tăng `[3, 7, 12, 19, 25, 34, 46, 58]` và quy ước chỉ số bắt đầu từ 0.

| Phần việc | Mục tiêu và đầu vào | Kết quả mong đợi |
| --- | --- | --- |
| 05 · Mô phỏng | Tìm `25` bằng tìm kiếm tuần tự và nhị phân để so sánh số ô được xét. | Tuần tự xét `0, 1, 2, 3, 4`. Nhị phân xét `3, 5, 4`. Cả hai trả về `4`. |
| 06 · Trò chơi | Sau khi thấy `ds[3] = 19`, chọn ô tiếp theo khi tìm `25` bằng nhị phân. | Khoảng xét còn từ chỉ số `4` đến `7`. Ô tiếp theo là `5`, có giá trị `34`. |
| 07 · Bài và phiếu | Dùng cùng ví dụ để học sinh ghi lại các chỉ số và điều kiện dùng tìm kiếm nhị phân. | Học sinh tìm được `25` ở chỉ số `4` và giải thích vì sao cần dãy đã sắp xếp. |

Frontmatter mẫu cho `src/content/sheets/tim-kiem.md`.

```yaml
---
title: "Tra nhanh tìm kiếm trong dãy"
summary: "So sánh cách xét từng ô và cách thu hẹp khoảng tìm kiếm."
grades: [7]
topic: "Thuật toán tìm kiếm"
keywords: ["tìm kiếm tuần tự", "tìm kiếm nhị phân", "sắp xếp"]
lesson: "tim-kiem"
---
```

## Kết quả nghiệm thu

- `npm test` qua 7 ca. Năm ca mới kiểm tra frontmatter, tên tệp, thẻ bốn loại, slug trùng và tham chiếu bài bị thiếu. `npm run check` có 0 lỗi.
- Với dữ liệu hiện tại, Astro tạo 29 trang. Kiểm tra tiêu đề và liên kết trên các trang đã qua. `npm run build` dừng ở kiểm kê phát hành vì còn thiếu sáu cheatsheet.
- Bản sao tạm có sáu cheatsheet fixture tạo đủ 35 trang và qua kiểm kê. Thư viện sinh đúng bốn loại thẻ, bài thí điểm liên kết hai chiều với mô phỏng, trò chơi và cheatsheet. Kiểm tra đầu ra phát hiện một `href` nội bộ sai được chèn vào fixture. Fixture đã được dọn sau khi kiểm tra.
- Bổ sung `src/components/activity.css` cần cho build route tương tác. Bỏ tiêu đề trùng trong chín bài Markdown để mỗi trang có một tiêu đề chính từ frontmatter.
