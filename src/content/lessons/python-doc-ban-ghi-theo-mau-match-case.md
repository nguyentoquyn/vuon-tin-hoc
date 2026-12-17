---
title: "Python – Đọc bản ghi theo mẫu bằng match case"
summary: "Nhận dạng hình dạng bản ghi và lấy trường cần xử lý trong cùng nhánh."
grades: [10]
topic: "Khớp mẫu bản ghi có thẻ trong Python"
keywords: ["lớp 10","Python","match","case","mẫu bản ghi"]
---

## Mục tiêu

- Chọn nhánh theo thẻ và số trường có trong bản ghi.
- Lấy một giá trị phía sau thẻ hoặc xử lý trường hợp mẫu chưa biết.

## Giải thích

`match` xét các mẫu `case` theo thứ tự. Một mẫu có thể ghép cùng lúc giá trị cố định, số thành phần và tên biến để nhận phần dữ liệu. Khi một mẫu khớp, Python thực hiện nhánh ấy. Mẫu `_` đặt cuối hỗ trợ xử lý những dữ liệu còn lại.

Chọn mô hình bản ghi rõ ràng trước. Ví dụ dùng tuple đặt một chuỗi làm thẻ đầu, sau đó đến trường dữ liệu của thẻ. [Hướng dẫn Python về match](https://docs.python.org/3/tutorial/controlflow.html#match-statements).

## Ví dụ

~~~python
def mo_ta(ban_ghi):
    match ban_ghi:
        case ('mau', gia_tri):
            return f'Màu {gia_tri}'
        case ('kich-thuoc', rong, cao):
            return f'{rong} × {cao}'
        case _:
            return 'Chưa biết kiểu bản ghi'

print(mo_ta(('kich-thuoc', 4, 6)))  # → 4 × 6
~~~

## Luyện tập

1. `mo_ta(('mau', 'cam'))` trả gì?
2. Vì sao `mo_ta(('kich-thuoc', 4))` chạy nhánh cuối?

### Đáp án gợi ý

1. `'Màu cam'`.
2. Mẫu `('kich-thuoc', rong, cao)` cần ba thành phần. Bản ghi chỉ có hai, nên đến `case _`.

Xem [cheatsheet của bài](/cheatsheet/python-doc-ban-ghi-theo-mau-match-case/).
