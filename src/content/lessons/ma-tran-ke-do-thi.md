---
title: "Biểu diễn đồ thị bằng ma trận kề"
summary: "Chuyển danh sách các mối nối thành bảng hàng-cột và chọn cách biểu diễn phù hợp với đồ thị."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: đồ thị và cấu trúc dữ liệu"
keywords: ["lớp 12", "đồ thị", "ma trận kề", "cạnh", "danh sách kề"]
---

## Sau bài này

- Đọc được ma trận kề của đồ thị vô hướng nhỏ.
- Tự tạo ma trận từ danh sách cạnh.
- So sánh ưu/nhược điểm của ma trận kề và danh sách kề.

## Hàng và cột là các đỉnh

Xét đồ thị vô hướng có đỉnh theo thứ tự `A, B, C, D` và các cạnh `A–B`, `A–C`, `B–D`, `C–D`. Trong **ma trận kề**, `ma_tran[i][j]` bằng 1 nếu có cạnh giữa hai đỉnh tương ứng, bằng 0 nếu không có:

|  | A | B | C | D |
| --- | ---: | ---: | ---: | ---: |
| A | 0 | 1 | 1 | 0 |
| B | 1 | 0 | 0 | 1 |
| C | 1 | 0 | 0 | 1 |
| D | 0 | 1 | 1 | 0 |

Đồ thị vô hướng có ma trận đối xứng qua đường chéo chính: nếu A nối B thì B cũng nối A. Đường chéo là 0 vì ví dụ không có cạnh nối một đỉnh với chính nó.

```python
dinh = ["A", "B", "C", "D"]
ma_tran = [
    [0, 1, 1, 0],
    [1, 0, 0, 1],
    [1, 0, 0, 1],
    [0, 1, 1, 0],
]
vi_tri = {ten: i for i, ten in enumerate(dinh)}
assert ma_tran[vi_tri["A"]][vi_tri["B"]] == 1
assert ma_tran[vi_tri["A"]][vi_tri["D"]] == 0
```

## Chọn ma trận hay danh sách kề

Ma trận cho phép kiểm tra nhanh hai đỉnh có nối trực tiếp không, nhưng cần lưu `n × n` ô dù đồ thị có ít cạnh. Danh sách kề chỉ ghi các hàng xóm hiện có, thường tiết kiệm hơn với đồ thị thưa. Cả hai có thể biểu diễn cùng một đồ thị.

Với đồ thị có trọng số, ô có thể lưu trọng số cạnh; cần một quy ước riêng cho “không có cạnh” để phân biệt cạnh trọng số 0.

## Thực hành và tự kiểm tra

Thêm cạnh `A–D`; cập nhật hai ô tương ứng để ma trận vẫn đối xứng. Sau đó xóa cạnh `B–D` và kiểm tra hàng, cột liên quan.

1. Trong đồ thị vô hướng, vì sao ma trận đối xứng?
2. Ma trận 20 đỉnh cần bao nhiêu ô?
3. Cách nào thường tiết kiệm hơn khi có rất ít cạnh?

### Đáp án gợi ý

1. Vì mỗi cạnh nối hai chiều: nếu A kề B thì B kề A.
2. `20 × 20 = 400` ô.
3. Danh sách kề thường tiết kiệm hơn cho đồ thị thưa.
