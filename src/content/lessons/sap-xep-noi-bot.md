---
title: "Sắp xếp nổi bọt (Bubble Sort)"
summary: "Mô phỏng cách sắp xếp nổi bọt bằng việc so sánh và đổi chỗ hai phần tử đứng cạnh nhau."
grades: [7]
topic: "Thuật toán sắp xếp"
keywords: ["lớp 7", "sắp xếp nổi bọt", "đổi chỗ", "dãy số", "thuật toán"]
---

## Sau bài này

- Theo dõi được một lượt so sánh các cặp phần tử kề nhau.
- Giải thích vì sao sau mỗi lượt, phần tử lớn nhất chưa xếp sẽ về cuối đoạn.
- Tự mô phỏng thuật toán trên một dãy ngắn.

## So sánh hai ô cạnh nhau

Sắp xếp nổi bọt đi qua dãy từ trái sang phải. Nếu hai số kề nhau sai thứ tự tăng dần, ta đổi chỗ chúng. Số lớn hơn dần di chuyển về cuối dãy qua các lần đổi chỗ.

Xếp `[5, 2, 4, 1]` tăng dần. Ở lượt đầu:

1. So `5` và `2`, đổi chỗ → `[2, 5, 4, 1]`.
2. So `5` và `4`, đổi chỗ → `[2, 4, 5, 1]`.
3. So `5` và `1`, đổi chỗ → `[2, 4, 1, 5]`.

Số `5` đã tới đúng vị trí cuối. Lượt kế tiếp chỉ cần xét phần chưa xếp: `[2, 4, 1]`.

| Sau lượt | Dãy |
| --- | --- |
| Ban đầu | `[5, 2, 4, 1]` |
| 1 | `[2, 4, 1, 5]` |
| 2 | `[2, 1, 4, 5]` |
| 3 | `[1, 2, 4, 5]` |

## Thuật toán tổng quát

```text
với mỗi lượt từ 0 đến n - 2:
    với i từ 0 đến n - 2 - lượt:
        nếu ds[i] > ds[i + 1] thì đổi chỗ hai phần tử
```

Sau lượt đầu, phần tử lớn nhất đã nằm cuối; sau lượt thứ hai, hai phần tử lớn nhất đã ở cuối. Vì vậy vùng chưa xếp ngắn đi một ô sau mỗi lượt. Với `n` phần tử, cách làm cơ bản có thể cần khoảng `n × (n - 1) / 2` lần so sánh; đây là thuật toán dễ mô phỏng trên dãy nhỏ, không phải lựa chọn nhanh cho dãy rất dài.

## Thực hành và tự kiểm tra

Tự làm lượt đầu với `[4, 1, 3, 2]`. Ghi lại dãy sau từng lần so sánh. Sau đó làm tiếp cho tới khi dãy tăng dần.

1. Trong lượt đầu của `[5, 2, 4, 1]`, cặp cuối nào được so sánh?
2. Sau lượt đầu, phần tử nào đã chắc chắn ở đúng vị trí cuối?
3. Nếu hai số bằng nhau, có cần đổi chỗ để xếp tăng dần không?

### Đáp án gợi ý

1. `5` và `1`.
2. `5`, là phần tử lớn nhất.
3. Không; chỉ đổi khi phần tử bên trái lớn hơn phần tử bên phải.
