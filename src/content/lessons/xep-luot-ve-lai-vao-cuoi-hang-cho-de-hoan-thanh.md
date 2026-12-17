---
title: "Đưa công việc chưa hoàn thành về cuối hàng đợi"
summary: "Mô phỏng khác biệt giữa yêu cầu hoàn thành và yêu cầu cần được xử lý thêm một lượt."
grades: [7]
topic: "Đưa lại phần việc chưa xong vào hàng chờ"
keywords: ["lớp 7","hàng đợi","lượt","mô phỏng"]
---

## Sau bài này

- Vẽ trạng thái hàng trước và sau khi lấy mục đầu.
- Đưa mục cần thêm lượt về cuối thay vì giữ chỗ ở đầu.

## Kiến thức

Một trạm làm mỗi mục một bước trong mỗi lượt. Lấy mục ở đầu hàng. Nếu sau bước đó mục đã xong, bỏ khỏi hàng. Nếu còn việc, cho mục vào cuối hàng để các mục phía trước nó có cơ hội được làm. Trong mô hình mỗi bước hoàn thành một phần việc nên số bước cần giảm sau mỗi lượt.

## Ví dụ

Hàng có A cần 2 bước, B cần 1 bước. Lượt đầu làm một bước A rồi chuyển A về cuối, hàng là B, A. Lượt hai B xong. Lượt ba A xong.

## Tự luyện

1. Hàng có P cần 2 bước và Q cần 2 bước. Thứ tự xử lý là gì?
2. Nếu giữ mục chưa xong ngay ở đầu, điều gì xảy ra với B trong ví dụ?

### Đáp án gợi ý

1. P, Q, P, Q. Sau lần đầu, mỗi mục còn một bước và trở lại cuối hàng.
2. B phải đợi hai lượt của A rồi mới đến lượt. Đây là quy tắc khác với bài.
