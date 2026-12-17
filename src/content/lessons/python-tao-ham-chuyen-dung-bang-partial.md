---
title: "Python – Tạo hàm mới bằng cách cố định đối số với functools.partial"
summary: "Dùng partial để giữ một cấu hình đối số thường dùng rồi gọi hàm với dữ liệu thay đổi."
grades: [10]
topic: "Điền sẵn tham số bằng functools.partial"
keywords: ["lớp 10","Python","functools","partial","điền sẵn tham số"]
---

## Mục tiêu

- Tạo một hàm gọi lại phù hợp với một cấu hình cố định.
- Diễn giải lời gọi partial thành lời gọi hàm gốc.

## Giải thích

`functools.partial` tạo một đối tượng gọi được. Nó nhớ các đối số đã cung cấp và chuyển chúng vào hàm gốc mỗi khi được gọi. Cách cơ bản điền trước các đối số vị trí đầu hoặc tham số theo tên. Những dữ liệu còn lại được truyền trong lời gọi sau.

Khi điền tham số theo tên trong `partial`, lời gọi sau có thể đặt lại cùng tên. Đặt tên biến rõ để người đọc biết cấu hình nào đang dùng. [Tài liệu Python về partial](https://docs.python.org/3/library/functools.html#functools.partial).

## Ví dụ

~~~python
from functools import partial

def dat_nhan(ma, *, tien_to):
    return f'{tien_to}-{ma}'

nhan_hinh = partial(dat_nhan, tien_to='HINH')
print(nhan_hinh('07'))  # → HINH-07
~~~

## Luyện tập

1. `nhan_hinh('12')` gọi tương đương hàm gốc thế nào?
2. `nhan_hinh('07', tien_to='THU')` trả về chuỗi gì?

### Đáp án gợi ý

1. Gọi `dat_nhan('12', tien_to='HINH')`.
2. `'THU-07'` vì lời gọi sau đặt lại tham số theo tên.

Xem [cheatsheet của bài](/cheatsheet/python-tao-ham-chuyen-dung-bang-partial/).
