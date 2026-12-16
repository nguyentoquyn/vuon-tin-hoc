---
title: "Bài tập: Tách nội dung HTML khỏi quy tắc CSS"
summary: "Tin học 12 · CSS: CSS mô tả cách trình bày; bộ chọn chỉ ra phần tử áp
  dụng quy tắc. Tách nội dung khỏi phong cách giúp trang nhất quán và dễ đổi
  giao diện."
grades:
  - 12
topic: Tin học 12 · CSS
keywords:
  - lớp 12
  - Tin học 12 · CSS
  - thực hành
  - bài luyện
  - Kết nối tri thức
---

## Mục tiêu học tập

- Giải thích được trọng tâm của Tin học 12 · CSS.
- Áp dụng kiến thức vào tình huống mới bằng lập luận có thể kiểm tra.
- Tạo được bằng chứng học tập và nêu giới hạn của kết luận.

## Kiến thức trọng tâm

CSS mô tả cách trình bày; bộ chọn chỉ ra phần tử áp dụng quy tắc. Tách nội dung khỏi phong cách giúp trang nhất quán và dễ đổi giao diện.

## Ví dụ có hướng giải

Một class `.notice` có thể định dạng nhiều thông báo. Gán id riêng cho một phần tử chỉ khi cần định danh duy nhất; tránh lặp kiểu inline trên mọi đoạn.

## Nhiệm vụ luyện tập

Lập quy tắc để mọi thẻ h2 trong main cùng kiểu, còn cảnh báo dùng class riêng. Viết bộ chọn và giải thích phạm vi.

### Gợi ý đáp án

`main h2 { ... }` tác động h2 bên trong main; `.notice { ... }` dùng cho phần tử được gán class. Tên class mô tả vai trò, không mô tả màu cụ thể.

## Tự rà soát

- Selector giới hạn đúng phạm vi mong muốn và không làm đổi nội dung.
- HTML/CSS tối thiểu với bảng phần tử được chọn.
- Bộ chọn nâng cao có thể khác mức yêu cầu của bài; giữ ví dụ cơ bản.
