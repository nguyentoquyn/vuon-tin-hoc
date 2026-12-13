---
title: "Giới hạn số lần thay văn bản trong Python"
summary: "Thay một số lần khớp đầu tiên bằng tham số đếm của str.replace."
grades: [9]
topic: "Thay có giới hạn trong chuỗi Python"
keywords: ["lớp 9","Python","replace","chuỗi","số lần thay"]
---

## Mục tiêu

- Đọc đúng tham số thứ ba của `str.replace`.
- Chọn số lần thay để cập nhật một phần văn bản có quy ước rõ.

## Giải thích

Cú pháp `text.replace(cu, moi, so_lan)` tìm các lần khớp của `cu` từ trái sang phải. Tham số `so_lan` không âm đặt số lần thay tối đa. Bỏ tham số này sẽ thay mọi lần khớp theo quy tắc của phương thức. Chuỗi gốc là bất biến, vì vậy kết quả thay đổi đi qua giá trị trả về.

`replace` tìm theo chuỗi ký tự. Một từ ngắn có thể nằm trong một từ dài hơn, nên dùng dấu phân cách hoặc tách từ trước nếu yêu cầu nói đến từ độc lập.

## Ví dụ

Mẫu `"[NHÃN] / [NHÃN] / chờ"` dành chỗ cho hai người nhập. Người đầu thay đúng chỗ đầu bằng `mau.replace('[NHÃN]', 'Nhóm Mây', 1)`. Kết quả là `Nhóm Mây / [NHÃN] / chờ`. Sau lần thay, mẫu vẫn còn một chỗ nhập.

## Luyện tập

1. Tính kết quả của `'A-A-A-A'.replace('A', 'B', 2)`.
2. Cần thay từ riêng `in` trong câu `in nhanh bản tin`. Vì sao gọi `.replace('in', 'xuất')` có thể sửa cả một từ cần giữ?

### Đáp án gợi ý

1. `'B-B-A-A'` vì chỉ hai chữ `A` đầu được thay.
2. `in` cũng nằm ở cuối `tin`, nên toàn bộ lần khớp sẽ đổi cả `tin`. Có thể xác định từ qua tách mục hoặc quy ước dấu phân cách rồi chỉ sửa mục khớp nguyên từ.

Xem [cheatsheet của bài](/cheatsheet/python-gioi-han-so-lan-thay-chuoi/).
