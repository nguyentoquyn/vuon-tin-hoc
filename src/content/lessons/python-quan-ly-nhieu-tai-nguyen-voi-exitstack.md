---
title: "Python – Quản lý số lượng tài nguyên thay đổi bằng ExitStack"
summary: "Đăng ký từng tài nguyên khi mở và bảo đảm các tài nguyên đã đăng ký được dọn khi thoát khối."
grades: [11]
topic: "Vòng đời tài nguyên trong Python"
keywords: ["lớp 11", "ExitStack", "contextlib", "context manager", "tệp"]
---

## Mục tiêu

- Nhận diện khi số lượng tài nguyên chỉ được biết lúc chạy.
- Đăng ký context manager bằng `enter_context` trong một `ExitStack`.
- Dự đoán tài nguyên nào được dọn khi lần mở kế tiếp thất bại.

## Giải thích

Một khối `with` giúp dọn tài nguyên khi bước ra khỏi khối. Khi danh sách tài nguyên thay đổi theo dữ liệu đầu vào, đặt một `ExitStack` trong `with` rồi gọi `enter_context` cho từng tài nguyên. `ExitStack` ghi các thao tác dọn tương ứng và chạy theo thứ tự ngược khi thoát.

Nếu lần mở sau phát sinh lỗi, các mục đã được ghi nhận từ trước vẫn được dọn khi rời `with`. Đặt thao tác đọc trong thời gian tài nguyên còn mở. [Tài liệu Python về ExitStack](https://docs.python.org/3/library/contextlib.html#contextlib.ExitStack).

## Ví dụ

Hàm sau mở số tệp đã chọn rồi đọc dòng ghi chú đầu mỗi tệp. Nếu `khu-a.txt` chứa dòng đầu `Đã duyệt` và `khu-b.txt` chứa `Chờ kiểm tra`, kết quả là hai chuỗi đó theo thứ tự đường dẫn.

```python
from contextlib import ExitStack
from pathlib import Path

def doc_dong_dau(duong_dan):
    with ExitStack() as stack:
        tep_mo = [
            stack.enter_context(Path(ten).open(encoding="utf-8"))
            for ten in duong_dan
        ]
        return [tep.readline().rstrip("\r\n") for tep in tep_mo]
```

## Luyện tập

1. Tệp thứ ba bị thiếu sau khi hai tệp đầu mở thành công. Hai tệp đầu có được đóng không?
2. Nếu đưa lệnh `readline()` ra sau khối `with`, có vấn đề gì với các tệp đã mở?

## Đáp án gợi ý

1. Có. Hai thao tác đóng đã được đăng ký và chạy khi lỗi làm chương trình thoát khối `with`.
2. Các tệp đã đóng khi `with` kết thúc, nên đọc sau đó sẽ phát sinh lỗi.

Xem [cheatsheet của bài](/cheatsheet/python-quan-ly-nhieu-tai-nguyen-voi-exitstack/).
