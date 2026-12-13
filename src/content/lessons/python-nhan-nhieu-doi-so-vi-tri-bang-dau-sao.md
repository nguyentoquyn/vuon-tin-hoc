---
title: "Nhận số đối số vị trí thay đổi bằng dấu sao"
summary: "Khai báo tham số gom đối số vị trí vào tuple và truyền một dãy qua một lần gọi hàm."
grades: [10]
topic: "Hàm Python nhận số đối số linh hoạt"
keywords: ["lớp 10","Python","đối số vị trí","dấu sao","tuple"]
---

## Mục tiêu

- Mô tả dữ liệu được gom vào `*cac_muc` bên trong hàm.
- Dùng dấu sao ở phía gọi để gửi từng mục trong một dãy.

## Giải thích

Trong định nghĩa `def ham(*cac_muc):`, các đối số vị trí được gom vào tuple `cac_muc`. Gọi không có đối số cho tuple rỗng. Nếu có tham số vị trí đứng trước cụm có dấu sao, đối số đầu sẽ đi vào tham số trước, còn các đối số sau mới vào tuple.

Trong lời gọi `ham(*ds)`, dấu sao có tác dụng mở dãy và gửi từng phần tử. Xác định cách xử lý tuple rỗng theo mục đích của hàm.

## Ví dụ

~~~python
def bang_diem(ten_nhom, *diem):
    return ten_nhom, sum(diem)

diem_mau = [4, 5, 3]
print(bang_diem('Sếu', *diem_mau))  # ('Sếu', 12)
~~~

Tên nhóm chiếm đối số đầu, tuple `diem` chứa `(4, 5, 3)`.

## Luyện tập

1. `bang_diem('Cáo', 2, 4)` gom tuple nào và trả gì?
2. Muốn gửi lần lượt các điểm `[7, 8]` của nhóm `Mây`, viết lời gọi thế nào?

### Đáp án gợi ý

1. Tuple là `(2, 4)`. Hàm trả `('Cáo', 6)`.
2. `bang_diem('Mây', *[7, 8])`.

Xem [cheatsheet của bài](/cheatsheet/python-nhan-nhieu-doi-so-vi-tri-bang-dau-sao/).
