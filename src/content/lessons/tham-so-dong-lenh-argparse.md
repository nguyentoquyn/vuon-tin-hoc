---
title: "Nhận dữ liệu người dùng từ dòng lệnh"
summary: "Dùng argparse để định nghĩa tham số bắt buộc, tùy chọn và thông báo trợ giúp cho chương trình."
grades: [10]
topic: "Lập trình cơ bản"
keywords: ["lớp 10", "Python", "argparse", "dòng lệnh", "tham số"]
---

## Sau bài này

- Phân biệt tham số bắt buộc với tham số tùy chọn.
- Dùng `argparse` để đọc giá trị và chuyển đổi kiểu.
- Tạo phần trợ giúp tự động cho chương trình.

## Chương trình có đầu vào linh hoạt

Một chương trình có thể nhận tên tệp hoặc số lần lặp từ dòng lệnh. Thay vì sửa code mỗi lần, ta mô tả các tham số bằng `argparse`.

```python
import argparse

def main():
    parser = argparse.ArgumentParser(description="Chào một người")
    parser.add_argument("ten", help="tên người cần chào")
    parser.add_argument("--so-lan", type=int, default=1,
                        help="số lần chào (mặc định 1)")
    args = parser.parse_args()

    if args.so_lan < 1:
        parser.error("--so-lan phải từ 1 trở lên")
    for _ in range(args.so_lan):
        print(f"Xin chào, {args.ten}!")


if __name__ == "__main__":
    main()
```

Chạy `python chao.py An --so-lan 2` sẽ in lời chào hai lần. Chạy `python chao.py --help` để xem trợ giúp được tạo từ mô tả tham số.

`type=int` chuyển chuỗi đầu vào thành số nguyên; nếu không chuyển đổi được, `argparse` báo cách dùng và dừng. `default=1` là giá trị dùng khi người gọi bỏ qua tùy chọn.

## Tự kiểm tra

1. Trong ví dụ, tham số nào bắt buộc?
2. Điều gì xảy ra nếu không truyền `--so-lan`?
3. Vì sao cần kiểm tra `so_lan >= 1` dù đã khai báo `type=int`?

### Đáp án gợi ý

1. `ten`.
2. Chương trình dùng giá trị mặc định 1.
3. `type=int` chỉ kiểm tra kiểu; quy tắc nghiệp vụ về số lần phải được kiểm tra riêng.
