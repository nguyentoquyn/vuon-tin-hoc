---
title: "Sắp xếp chọn: tìm số nhỏ nhất còn lại"
summary: "Mỗi lượt chọn phần tử nhỏ nhất của đoạn chưa xếp rồi đưa nó về đầu đoạn đó."
grades: [7]
topic: "Thuật toán sắp xếp"
keywords: ["lớp 7", "sắp xếp chọn", "selection sort", "đổi chỗ", "dãy số"]
---

## Sau bài này

- Mô phỏng được cách tìm phần tử nhỏ nhất trong đoạn chưa xếp.
- Giải thích được vì sao phần đầu dãy đã xếp dài thêm một vị trí sau mỗi lượt.
- So sánh được ý tưởng sắp xếp chọn với việc đổi chỗ các cặp kề nhau.

## Chọn đúng một phần tử mỗi lượt

Sắp xếp chọn chia dãy thành đoạn đầu đã xếp và đoạn còn lại chưa xếp. Mỗi lượt, tìm số nhỏ nhất trong đoạn chưa xếp rồi đổi chỗ nó với phần tử đầu tiên của đoạn đó.

Xếp `[6, 5, 4, 1]` tăng dần:

1. Đoạn chưa xếp là cả dãy. Số nhỏ nhất là `1`; đổi với số đầu `6` → `[1, 5, 4, 6]`.
2. Đoạn chưa xếp `[5, 4, 6]` có số nhỏ nhất `4`; đổi với `5` → `[1, 4, 5, 6]`.
3. Đoạn chưa xếp `[5, 6]` đã đúng thứ tự; dãy hoàn tất.

| Lượt | Đoạn đã xếp | Dãy sau lượt |
| ---: | --- | --- |
| Bắt đầu | Không có | `[6, 5, 4, 1]` |
| 1 | `[1]` | `[1, 5, 4, 6]` |
| 2 | `[1, 4]` | `[1, 4, 5, 6]` |
| 3 | `[1, 4, 5]` | `[1, 4, 5, 6]` |

## Mã giả và lượng việc

```text
với i từ 0 đến n - 2:
    vị trí_nhỏ_nhất ← i
    xét các vị trí j từ i + 1 đến n - 1
    nếu ds[j] < ds[vị_trí_nhỏ_nhất]: cập nhật vị trí nhỏ nhất
    đổi ds[i] với ds[vị_trí_nhỏ_nhất]
```

Sau lượt `i`, `ds[0..i]` đã được xếp và mỗi phần tử ở đó không lớn hơn các phần tử còn lại. Cách cơ bản vẫn phải tìm trong đoạn chưa xếp nhiều lần nên có khoảng `n²` lượt so sánh, dù số lần đổi chỗ thường ít hơn sắp xếp nổi bọt.

## Thực hành và tự kiểm tra

Mô phỏng `[8, 3, 6, 2, 5]`. Chỉ ghi vị trí nhỏ nhất trong mỗi đoạn chưa xếp và dãy sau khi đổi chỗ.

1. Ở lượt đầu, số nào được đưa về vị trí 0?
2. Sau lượt thứ hai, những vị trí nào đã thuộc đoạn xếp?
3. Mỗi lượt chọn nhỏ nhất trong toàn bộ dãy hay chỉ trong đoạn chưa xếp?

### Đáp án gợi ý

1. `2`.
2. Vị trí 0 và 1.
3. Chỉ trong đoạn chưa xếp.
