---
title: "Tuple và giải nén trong Python"
summary: "Gom một nhóm giá trị cố định, đọc các phần tử bằng giải nén và nhận nhiều kết quả từ hàm."
grades: [10]
topic: "Lập trình cơ bản bằng ngôn ngữ bậc cao"
keywords: ["lớp 10", "Python", "tuple", "giải nén", "giá trị trả về"]
---

## Sau bài này

- Nhận biết tuple và tạo tuple một phần tử đúng cú pháp.
- Gán từng phần tử của tuple vào các biến bằng phép giải nén.
- Dùng tuple để trả về một nhóm kết quả có liên quan.

## Tuple gom các giá trị cố định

Tuple là một dãy có thứ tự. Có thể truy cập phần tử bằng chỉ số như danh sách, nhưng không thể gán lại một phần tử của tuple sau khi tạo. Tuple hợp với nhóm giá trị thường đi cùng nhau, chẳng hạn tọa độ `(x, y)`.

Dấu phẩy tạo tuple; ngoặc tròn giúp biểu thức dễ đọc. Với đúng một phần tử, phải có dấu phẩy:

```python
toa_do = (3, 5)
chi_co_mot = (5,)
assert toa_do[0] == 3
```

Nếu viết `(5)` thì đó chỉ là số nguyên `5`, không phải tuple.

## Giải nén để đặt tên cho từng phần

Khi số biến ở bên trái khớp số phần tử, Python gán lần lượt theo thứ tự:

```python
toa_do = (3, 5)
x, y = toa_do
assert x == 3 and y == 5

x, y = y, x  # đổi chỗ hai biến
assert (x, y) == (5, 3)
```

Nếu hai bên không khớp số lượng, Python báo lỗi thay vì tự bỏ qua giá trị. Hãy chọn tên biến nói rõ ý nghĩa để tránh nhầm thứ tự.

## Hàm trả về một cặp kết quả

Python cho phép viết `return a, b`; thực chất hàm trả về một tuple gồm hai kết quả. Ví dụ dưới đây chỉ xét số nguyên dương và số chia khác 0:

```python
def thuong_va_du(a, b):
    return a // b, a % b

thuong, du = thuong_va_du(17, 5)
assert thuong == 3
assert du == 2
assert thuong * 5 + du == 17
```

Cách này tiện khi một phép tính tự nhiên có vài kết quả liên quan. Đặt tên biến khi giải nén làm các giá trị dễ đọc hơn so với truy cập bằng chỉ số.

## Thực hành và tự kiểm tra

Tạo tuple lưu hàng và cột của một ô trên bảng. Giải nén vào hai biến; viết hàm trả về tổng và hiệu của hai số.

1. Vì sao `(9,)` là tuple nhưng `(9)` không phải?
2. Nếu giải nén tuple ba phần tử vào hai biến, điều gì xảy ra?
3. Giá trị `du` trong ví dụ bằng bao nhiêu?

### Đáp án gợi ý

1. Dấu phẩy mới quyết định tuple một phần tử.
2. Python báo lỗi do số biến và số giá trị không khớp.
3. `2`.

