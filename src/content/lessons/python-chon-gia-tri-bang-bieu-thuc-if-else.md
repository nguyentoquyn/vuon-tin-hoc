---
title: "Python – Chọn một giá trị bằng biểu thức if else"
summary: "Dùng một điều kiện để tạo giá trị cho biến và theo dõi nhánh được tính."
grades: [9]
topic: "Biểu thức điều kiện trả giá trị"
keywords: ["lớp 9","Python","biểu thức điều kiện","if else","chọn giá trị"]
---

## Mục tiêu

- Đọc đúng vị trí điều kiện và hai giá trị trong một biểu thức điều kiện.
- Giải thích nhánh nào được tính trong một ví dụ có phép chia.

## Giải thích

Cú pháp `gia_tri_dung if dieu_kien else gia_tri_sai` cho một giá trị. Python tính điều kiện trước, rồi thực hiện biểu thức ở đúng một nhánh. Kết quả có thể gán cho biến, trả khỏi hàm hoặc đưa vào một câu hiển thị.

Biểu thức hợp với câu chọn ngắn. Khi mỗi nhánh cần nhiều thao tác, tách thành các câu lệnh `if` và `else` giúp nhìn rõ thứ tự thực hiện.

## Ví dụ

Đo số sản phẩm hoàn thành theo thời lượng dương. `toc_do = so_sp / so_phut if so_phut > 0 else None`. Với `so_sp = 12` và `so_phut = 4` kết quả là `3.0`. Với `so_phut = 0` biểu thức nhận `None` và phép chia không chạy.

## Luyện tập

1. Điền biểu thức để `mau` nhận `'cam'` khi `nhiet_do >= 30` và `'xanh'` ở các trường hợp khác.
2. Với `diem = 5`, kết quả của `'Mở' if diem > 5 else 'Chờ'` là gì? Đổi điều kiện thế nào để điểm 5 mở được?

### Đáp án gợi ý

1. `'cam' if nhiet_do >= 30 else 'xanh'`.
2. Kết quả là `'Chờ'`. Dùng `diem >= 5` để mở cả ở điểm 5.

Xem [cheatsheet của bài](/cheatsheet/python-chon-gia-tri-bang-bieu-thuc-if-else/).
