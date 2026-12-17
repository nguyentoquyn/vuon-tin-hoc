---
title: "Python – Đọc từng dòng văn bản với splitlines"
summary: "Tách văn bản có nhiều kiểu xuống dòng và kiểm tra dòng trống trong phần nội dung."
grades: [9]
topic: "Tách dòng theo nhiều quy ước xuống dòng"
keywords: ["lớp 9","Python","splitlines","xuống dòng","văn bản"]
---

## Mục tiêu

- Dự đoán danh sách thu được từ văn bản có dấu xuống dòng.
- Giữ hoặc bỏ dòng trống theo ý nghĩa của dữ liệu.

## Giải thích

`text.splitlines()` nhận diện nhiều dấu kết thúc dòng, trong đó có `\n` và `\r\n`. Kết quả mặc định bỏ ký hiệu kết thúc dòng. Giữa hai dấu kết thúc dòng liền nhau sẽ có một dòng rỗng. Một dấu kết thúc dòng ở cuối chỉ chốt dòng vừa có, nên kết quả không có thêm mục rỗng chỉ vì dấu đó.

Dùng `splitlines(keepends=True)` khi cần giữ nguyên dấu kết thúc trên từng dòng. Nếu dòng rỗng ngăn hai phần của một văn bản, lưu nó trong dữ liệu để giữ cấu trúc.

## Ví dụ

`'Mở\r\n\r\nĐóng\r\n'.splitlines()` trả `['Mở', '', 'Đóng']`. Mục rỗng nằm giữa hai dòng có chữ. Lần xuống dòng sau `Đóng` kết thúc dòng cuối.

## Luyện tập

1. Dự đoán kết quả của `'A\nB\n'.splitlines()`.
2. Cần sao chép từng dòng để ghép lại đúng các dấu xuống dòng đã dùng. Gọi `splitlines` với tham số nào?

### Đáp án gợi ý

1. `['A', 'B']`.
2. Dùng `splitlines(keepends=True)` để giữ dấu kết thúc ở từng dòng.

Xem [cheatsheet của bài](/cheatsheet/python-doc-dong-van-ban-bang-splitlines/).
