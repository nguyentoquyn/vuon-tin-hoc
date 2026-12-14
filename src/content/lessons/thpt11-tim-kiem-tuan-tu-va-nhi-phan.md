---
title: Chọn tìm kiếm tuần tự hay tìm kiếm nhị phân
summary: Tìm kiếm tuần tự so từng phần tử, dùng được cả khi dãy chưa sắp xếp và
  có thể cần tới n phép so sánh.
grades:
  - 11
topic: Tin học 11 · Thuật toán tìm kiếm
keywords:
  - lớp 11
  - tìm kiếm
  - tuần tự
  - nhị phân
  - độ phức tạp
  - dãy đã sắp xếp
---

## Sau bài này

- Mô tả được tìm kiếm tuần tự trên một dãy.
- Nêu được điều kiện dãy đã sắp xếp khi dùng tìm kiếm nhị phân.
- So sánh được số bước và kết quả ở trường hợp không tìm thấy.

## Ý tưởng chính

Tìm kiếm tuần tự so từng phần tử, dùng được cả khi dãy chưa sắp xếp và có thể cần tới n phép so sánh. Tìm kiếm nhị phân loại bỏ một nửa phạm vi mỗi bước, nhưng chỉ đúng khi dãy được sắp xếp theo cùng quy tắc. Cần xác định rõ cách báo không tìm thấy.

## Ví dụ

Trong dãy 3, 5, 9, 12, 18, tìm 12 bằng tìm kiếm nhị phân: xét giữa là 9, chuyển sang nửa phải, rồi gặp 12. Nếu dãy đổi thành 3, 12, 5, 9, 18 thì cách này không còn bảo đảm.

## Thực hành

Chọn thuật toán cho danh sách mã thành viên chưa sắp xếp và cho danh sách điểm đã sắp xếp. Giải thích điều kiện kèm theo.

## Gợi ý kiểm tra

Dùng tuần tự cho mã chưa sắp xếp; dùng nhị phân cho danh sách điểm đã sắp xếp theo đúng chiều. Nếu tìm nhiều lần trên danh sách chưa sắp xếp, cân nhắc sắp xếp một bản sao trước.
