---
title: "Nối các nhóm chữ số để tạo số lớn nhất"
summary: "Chọn thứ tự mỗi cặp bằng cách thử hai chuỗi ghép trước khi xếp toàn bộ nhóm."
grades: [10]
topic: "Sắp xếp theo thứ tự ghép chuỗi chữ số"
keywords: ["lớp 10","thuật toán","sắp xếp","khóa so sánh","chuỗi chữ số"]
---

## Mục tiêu

- So hai thứ tự ghép của một cặp nhóm chữ số.
- Giải thích vì sao quy tắc khác với so giá trị mỗi nhóm riêng.

## Giải thích

Mỗi mục là một số nguyên không âm được viết thành chuỗi chữ số chuẩn. Muốn quyết định mục `a` đứng trước hay sau `b`, so `a+b` và `b+a`, trong đó dấu cộng ghép chuỗi. Hai kết quả có cùng độ dài nên so chữ số từ trái qua phải. Nếu `a+b` lớn hơn thì để `a` trước. Đổi một cặp kề sai quy tắc làm phần số ghép ở hai vị trí tăng lên và giữ phần còn lại.

Quy tắc so cặp nhất quán vì với giá trị nguyên `a` và độ dài `m`, hai cặp được xếp cùng thứ tự với tỉ số `a/(10^m-1)`. Có thể suy ra bằng cách khai triển hai chuỗi ghép dưới dạng số. Không cần tính tỉ số dưới dạng số thực.

## Ví dụ

Xét các nhóm `3`, `30` và `34`. So `330` với `303` thấy 3 đi trước 30. So `343` với `334` thấy 34 đi trước 3. Thứ tự cuối là `34, 3, 30` và số ghép là `34330`.

## Luyện tập

1. Hai mục `12` và `121` nên xếp theo thứ tự nào?
2. Nếu hai thứ tự ghép cho cùng chuỗi, đổi chỗ cặp này làm giá trị ghép ra sao?

### Đáp án gợi ý

1. So `12121` và `12112`. Đặt `12` trước `121` vì `12121` lớn hơn.
2. Giá trị ghép giữ nguyên.

Xem [cheatsheet của bài](/cheatsheet/noi-cac-nhom-chu-so-de-tao-so-lon-nhat/).
