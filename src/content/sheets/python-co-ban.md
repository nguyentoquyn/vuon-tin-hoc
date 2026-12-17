---
title: "Tra nhanh – Python cơ bản"
summary: "Nhớ biến, kiểu dữ liệu, nhập/xuất, điều kiện, danh sách và vòng lặp Python."
grades: [10]
topic: "Lập trình cơ bản"
keywords: ["lớp 10", "Python", "biến", "kiểu dữ liệu", "điều kiện", "vòng lặp", "danh sách"]
lesson: "python-lap-trinh-co-ban"
---

## Ghi nhớ nhanh

- Gán giá trị: `so_ve = 4`.
- Số nguyên: `int`; số thập phân: `float`; chữ: `str`; đúng/sai: `bool`.
- `input()` trả về chữ; dùng `int(input(...))` khi cần nhập số nguyên.
- So sánh bằng viết `==`; gán giá trị viết `=`.
- Sau `if` và `for` có dấu `:`; thân khối phải thụt lề.
- `range(4)` tạo `0, 1, 2, 3`; điểm dừng `4` không được lấy.

## Ví dụ: cộng giá ba món

```python
gia_hang = [12000, 8000, 5000]
tong = 0

for gia in gia_hang:
    tong += gia

if tong >= 20000:
    print("Có thể hỏi quầy về ưu đãi nhóm")
else:
    print("Giá thông thường")

print("Tổng tiền:", tong)
```

Biến `gia` lần lượt nhận từng giá; `tong` chuyển từ `0` thành `12000`, `20000` rồi `25000`. Kết quả cuối là `Tổng tiền: 25000` và chương trình in lời nhắc ưu đãi.

## Khi chương trình báo lỗi

- `SyntaxError`: kiểm tra dấu ngoặc, dấu nháy và dấu `:`.
- `IndentationError`: kiểm tra các dòng trong `if` hoặc `for` có thụt đều không.
- Sai kết quả: lần theo giá trị biến sau từng lệnh.

Ôn [bài Python cơ bản](/bai-hoc/python-lap-trinh-co-ban/).
