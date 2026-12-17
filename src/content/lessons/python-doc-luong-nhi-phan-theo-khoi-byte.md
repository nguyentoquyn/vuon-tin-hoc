---
title: "Python – Đọc luồng nhị phân theo từng khối byte"
summary: "Xử lý phần đọc được ở mỗi lượt và nhận biết mốc kết thúc từ khối rỗng."
grades: [10]
topic: "Đọc từng khối dữ liệu nhị phân"
keywords: ["lớp 10","Python","bytes","đọc khối","luồng nhị phân"]
---

## Mục tiêu

- Dùng kích thước khối dương và lấy độ dài thực đọc được.
- Phân biệt khối cuối còn dữ liệu với dấu hiệu hết luồng.

## Giải thích

Đọc luồng nhị phân bằng `.read(co_khoi)` để lấy tối đa `co_khoi` byte ở lượt đó. Với tệp nhị phân thông thường hoặc luồng trong bộ nhớ của bài, `b''` báo đã hết dữ liệu. Khối có độ dài từ 1 tới `co_khoi` vẫn phải xử lý. Cách đọc này dùng lượng bộ nhớ từng lượt nhỏ khi công việc có thể xử lý riêng từng khối.

Nếu định dạng cần các bản ghi nguyên vẹn, phải giữ phần bản ghi còn dở giữa các lượt.

## Ví dụ

~~~python
from io import BytesIO

with BytesIO(b'ABCDEF') as luong:
    while True:
        khoi = luong.read(4)
        if khoi == b'':
            break
        print(khoi, len(khoi))
~~~

Hai lượt có dữ liệu lần lượt là `b'ABCD'` dài 4 và `b'EF'` dài 2.

## Luyện tập

1. Luồng `b'WXYZ'` được đọc với kích thước khối 2. Các lượt có dữ liệu là gì?
2. Nếu vòng lặp dừng khi `len(khoi) < 4`, ví dụ trong bài có thể bỏ dữ liệu nào?

### Đáp án gợi ý

1. `b'WX'` và `b'YZ'` trước lượt trả `b''`.
2. Bỏ `b'EF'` vì nó ngắn hơn 4 nhưng vẫn là dữ liệu hợp lệ.

Xem [cheatsheet của bài](/cheatsheet/python-doc-luong-nhi-phan-theo-khoi-byte/).
