---
title: "Python – Giữ số 0 khi xử lý kết quả có thể thiếu"
summary: "Dùng None cho giá trị chưa có và kiểm riêng để giữ được số đo 0 hợp lệ."
grades: [10]
topic: "Phân biệt dữ liệu thiếu với giá trị 0 trong Python"
keywords: ["lớp 10","Python","None","giá trị thiếu","số 0"]
---

## Mục tiêu

- Dùng `is None` khi chỉ muốn nhận diện một giá trị còn thiếu.
- Giải thích vì sao điều kiện có thể bỏ nhầm số 0.

## Giải thích

Quy ước `None` biểu thị chưa có số đo. Kiểm `gia_tri is None` để nhận ra đúng trường hợp này. `0` là số đo có thể dùng để tính. Trong điều kiện `if gia_tri:`, giá trị 0 và `None` đều không kích hoạt nhánh. Hãy dùng cùng một quy ước thiếu dữ liệu từ lúc đọc đến lúc trình bày.

Khi cần một giá trị thay thế, kiểm `is None` trước. Đối với báo cáo, có thể hiển thị riêng chữ `Chưa đo`.

## Ví dụ

~~~python
def hien_thi(so_do):
    if so_do is None:
        return 'Chưa đo'
    return f'{so_do} cm'

print(hien_thi(0))     # → 0 cm
print(hien_thi(None))  # → Chưa đo
~~~

## Luyện tập

1. `hien_thi(12)` và `hien_thi(None)` trả gì?
2. Đoạn `x = gia_tri or 50` cho gì khi `gia_tri = 0`? Viết một cách gán chỉ dùng 50 khi thiếu.

### Đáp án gợi ý

1. Lần lượt là `'12 cm'` và `'Chưa đo'`.
2. Đoạn đó gán 50 vì 0 được xem là sai trong điều kiện. Có thể dùng `x = 50 if gia_tri is None else gia_tri`.

Xem [cheatsheet của bài](/cheatsheet/python-giu-so-khong-khi-xu-ly-ket-qua-thieu/).
