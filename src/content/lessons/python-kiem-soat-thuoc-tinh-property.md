---
title: "Python – Kiểm soát thay đổi thuộc tính bằng property"
summary: "Dùng getter và setter để đọc giá trị như thuộc tính, đồng thời kiểm tra khi gán."
grades: [10]
topic: "Lập trình hướng đối tượng bằng Python"
keywords: ["lớp 10","Python","property","getter","setter","kiểm tra giá trị"]
---

## Mục tiêu

- Nhận biết getter được gọi khi đọc thuộc tính.
- Dùng setter để kiểm tra dữ liệu trước khi lưu.
- Giải thích cách giữ giá trị cũ khi lệnh gán bị từ chối.

## Một chỗ kiểm tra giá trị

`@property` cho phép đọc qua tên thuộc tính nhưng chạy mã của getter. Setter khai báo bằng `@ten_thuoc_tinh.setter` xử lý phép gán cùng tên. Giá trị có thể được lưu ở một biến nội bộ như `_muc` sau khi qua kiểm tra. Đặt kiểm tra trước thao tác ghi để đối tượng giữ trạng thái cũ nếu gặp lỗi.

## Ví dụ mức sáng từ 1 đến 5

```python
class Den:
    def __init__(self, muc):
        self.muc = muc

    @property
    def muc(self):
        return self._muc

    @muc.setter
    def muc(self, gia_tri):
        if type(gia_tri) is not int or not 1 <= gia_tri <= 5:
            raise ValueError("Mức sáng phải là số nguyên từ 1 tới 5")
        self._muc = gia_tri


den = Den(3)
den.muc = 5
print(den.muc)
```

Gán ở `__init__` cũng đi qua setter, nên mức ban đầu và lần cập nhật theo cùng quy tắc. Trong setter, gán vào `_muc` để cập nhật nơi lưu dữ liệu.

## Thực hành

1. Sau ví dụ trên, `den.muc = 0` gây chuyện gì? Đọc lại `den.muc` sau khi bắt lỗi được giá trị nào?
2. Nếu setter gọi `self.muc = gia_tri` ở dòng cuối, vì sao sẽ lỗi?
3. `Den(3.0)` có được chấp nhận theo quy tắc đã viết không?

### Đáp án gợi ý

1. Phát sinh `ValueError` trước khi ghi vào `_muc`. Giá trị vẫn là 5.
2. Nó gọi lại chính setter đó và tiếp tục lặp cho đến khi Python báo lỗi đệ quy.
3. Không. `3.0` có kiểu `float`, còn setter yêu cầu đúng kiểu `int`.

Xem [cheatsheet của bài](/cheatsheet/python-kiem-soat-thuoc-tinh-property/).
