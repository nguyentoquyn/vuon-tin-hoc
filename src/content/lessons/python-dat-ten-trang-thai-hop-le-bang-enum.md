---
title: "Python – Đặt tên các trạng thái hợp lệ bằng Enum"
summary: "Tổ chức một nhóm trạng thái có tên ổn định, đọc giá trị để lưu và khôi phục thành viên từ mã."
grades: [10]
topic: "Kiểu liệt kê trạng thái trong Python"
keywords: ["lớp 10","Python","Enum","trạng thái","mã lưu"]
---

## Mục tiêu

- Khai báo các thành viên Enum có giá trị rõ.
- Chuyển hai chiều giữa một thành viên và mã chuỗi đã lưu.

## Giải thích

Dùng lớp kế thừa `Enum` để gom các lựa chọn có tên. Mỗi thành viên có `.name` là tên viết trong lớp, và `.value` là giá trị đã gán. Dùng `Kieu(gia_tri)` khi cần lấy thành viên theo giá trị. Giá trị chưa được khai báo sẽ làm phép chuyển này báo `ValueError`.

Khi cần lưu sang tệp, quy định rõ giữ mã nào và xử lý thế nào khi một bản ghi đưa mã lạ. [Tài liệu Python về Enum](https://docs.python.org/3/library/enum.html).

## Ví dụ

~~~python
from enum import Enum

class TinhTrang(Enum):
    CHO = 'cho'
    XONG = 'xong'

trang_thai = TinhTrang.XONG
print(trang_thai.name)    # XONG
print(trang_thai.value)   # xong
print(TinhTrang('xong'))  # TinhTrang.XONG
~~~

## Luyện tập

1. `TinhTrang.CHO.name` và `TinhTrang.CHO.value` lần lượt là gì?
2. Đọc mã `'dang-lam'` trong ví dụ trên thì phép `TinhTrang('dang-lam')` có kết quả gì?

### Đáp án gợi ý

1. `'CHO'` và `'cho'`.
2. Nó báo `ValueError` vì mã ấy chưa được định nghĩa.

Xem [cheatsheet của bài](/cheatsheet/python-dat-ten-trang-thai-hop-le-bang-enum/).
