---
title: "Python – Nhìn thấy khoảng trắng và ký tự điều khiển bằng repr"
summary: "Hiển thị dạng biểu diễn Python của chuỗi để phân biệt giá trị nhìn giống nhau khi in."
grades: [9]
topic: "Gỡ lỗi ký tự khó quan sát trong chuỗi"
keywords: ["lớp 9","Python","repr","khoảng trắng","gỡ lỗi chuỗi"]
---

## Mục tiêu

- Dùng `repr` để nhận biết khoảng trắng ở rìa và ký hiệu xuống dòng trong chuỗi.
- So hai chuỗi bằng cả giá trị và cách biểu diễn khi văn bản nhìn giống nhau.

## Giải thích

`print(text)` cho thấy văn bản đã được hiển thị. Nếu chuỗi có ký hiệu xuống dòng, đầu ra chuyển sang dòng kế. `print(repr(text))` cho thấy một biểu diễn có dấu nháy và ký hiệu như `\n`, giúp xác định nội dung thực sự được lưu. Với chuỗi ngắn, có thể xem thêm `len(text)` để đếm từng ký tự.

Dùng `repr` khi kiểm mã, đường dẫn giả lập hoặc dữ liệu mẫu mà hai giá trị trông giống nhau. Chỉ chuẩn hóa những phần quy ước cho phép bỏ sau khi biết khác biệt đến từ đâu.

## Ví dụ

~~~python
ma_a = 'T04'
ma_b = 'T04 '
print(repr(ma_a))  # → 'T04'
print(repr(ma_b))  # → 'T04 '
print(len(ma_b))   # → 4
~~~

Dấu cách đứng ngay trước nháy cuối của biểu diễn thứ hai, nên nó thuộc mã đã nhập.

## Luyện tập

1. `print(repr('A\nB'))` cho thấy hai dòng tách nhau hay thấy ký hiệu `\n` trong cùng một dòng?
2. Hai giá trị có `repr` là `'Q2'` và `'Q2\t'`. Giá trị thứ hai có thêm ký hiệu nào và dài bao nhiêu ký tự?

### Đáp án gợi ý

1. Hiện ký hiệu `\n` trên cùng dòng của biểu diễn.
2. Có thêm một ký tự tab ở cuối. Độ dài là 3.

Xem [cheatsheet của bài](/cheatsheet/python-nhin-thay-ky-tu-an-bang-repr/).
