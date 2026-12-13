---
title: "Huấn luyện hồi quy bằng gradient descent"
summary: "Cập nhật hệ số của đường thẳng theo hướng làm giảm sai số bình phương trên dữ liệu huấn luyện."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: khoa học dữ liệu và học máy"
keywords: ["lớp 12", "học máy", "gradient descent", "hồi quy tuyến tính", "MSE"]
---

## Sau bài này

- Nhận ra hệ số của hồi quy được điều chỉnh trong quá trình huấn luyện.
- Giải thích ý nghĩa của một bước cập nhật giảm sai số.
- Nêu được ảnh hưởng của tốc độ học và dữ liệu huấn luyện.

## Sai số và hệ số

Với một đầu vào `x`, mô hình dự đoán `a*x + b`. Trên `n` ví dụ, sai số bình phương trung bình là:

```text
MSE = trung bình của (a*x + b - y)²
```

**Gradient descent** thay đổi `a` và `b` từng bước để làm MSE giảm. Đạo hàm cho biết hướng tăng nhanh; ta trừ một lượng tỷ lệ với nó để đi về hướng giảm. Với dữ liệu một đặc trưng, hai gradient là:

```text
grad_a = 2/n × tổng((a*x + b - y) × x)
grad_b = 2/n × tổng(a*x + b - y)
```

```python
def cap_nhat(a, b, xs, ys, toc_do):
    n = len(xs)
    sai_so = [a * x + b - y for x, y in zip(xs, ys)]
    grad_a = 2 * sum(e * x for e, x in zip(sai_so, xs)) / n
    grad_b = 2 * sum(sai_so) / n
    return a - toc_do * grad_a, b - toc_do * grad_b


xs = [0.0, 1.0]
ys = [1.0, 3.0]
a_moi, b_moi = cap_nhat(0.0, 0.0, xs, ys, toc_do=0.1)
assert abs(a_moi - 0.3) < 1e-9 and abs(b_moi - 0.4) < 1e-9
```

Trong ví dụ, dự đoán ban đầu đều bằng 0; gradient lần lượt là `-3` và `-4`, nên một bước với tốc độ `0.1` đưa hệ số tới `(0.3, 0.4)`. Mô hình chưa khớp hoàn toàn; nhiều bước lặp có thể tiếp tục điều chỉnh. Số thực được lưu gần đúng nên ví dụ kiểm tra với một sai số nhỏ.

## Đọc quá trình huấn luyện

- Tốc độ học quá lớn có thể làm sai số dao động hoặc tăng.
- Tốc độ quá nhỏ khiến mỗi bước thay đổi rất ít.
- Theo dõi sai số trên dữ liệu riêng giúp phát hiện mô hình chỉ phù hợp dữ liệu huấn luyện.
- Chuẩn hóa thang đo đặc trưng có thể giúp lựa chọn tốc độ học dễ hơn.

Gradient descent là một cách huấn luyện; không phải mọi mô hình đều cần thuật toán này.

## Tự kiểm tra

1. Vì sao ta trừ gradient thay vì cộng nó?
2. Tốc độ học rất lớn có thể gây ra điều gì?
3. Dữ liệu nào giúp xem mô hình có khái quát tốt không?

### Đáp án gợi ý

1. Gradient chỉ hướng tăng nhanh nhất; trừ gradient hướng về phía giảm cục bộ.
2. Sai số có thể vượt qua điểm tốt và dao động hoặc tăng.
3. Tập kiểm tra không dùng để cập nhật hệ số.
