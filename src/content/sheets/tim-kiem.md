---
title: "Tra nhanh – Tìm kiếm trên dãy"
summary: "Chọn cách tìm phù hợp, theo dấu ô đang xét và kiểm tra chỉ số kết quả."
grades: [7]
topic: "Thuật toán tìm kiếm"
keywords: ["lớp 7", "tìm kiếm tuần tự", "tìm kiếm nhị phân", "dãy đã sắp xếp", "chỉ số"]
lesson: "tim-kiem"
---

## Chọn cách tìm

- **Tuần tự** — dùng được với dãy bất kỳ, kể cả dãy chưa sắp xếp. Xét từng ô từ trái sang phải.
- **Nhị phân** — chỉ dùng khi dãy đã sắp xếp theo chiều phù hợp. Xét ô giữa rồi bỏ nửa chắc chắn không chứa số cần tìm.

## Quy ước

- **Giá trị cần tìm** là số đang dò, ví dụ `25`.
- **Chỉ số** bắt đầu từ `0`. Ô thứ 5 có chỉ số `4`.
- **Ô giữa** có chỉ số `(trai + phai) // 2`.
- **Biên trái** `trai` và **biên phải** `phai` đều thuộc khoảng đang xét.
- Kết quả là chỉ số tìm thấy; `-1` nghĩa là không tìm thấy.

## Dãy mẫu

`ds = [3, 7, 12, 19, 25, 34, 46, 58]` · Tìm `25` · Ô số `4` chứa `25`.

### Tuần tự

Xét các chỉ số **`0 → 1 → 2 → 3 → 4`**. Có 5 lần so sánh; trả về **`4`**.

### Nhị phân

Khoảng đầu là **`0–7`**. Xét giữa, rồi cập nhật khoảng:

1. `giua = 3`: `ds[3] = 19 < 25` → còn `4–7`.
2. `giua = 5`: `ds[5] = 34 > 25` → còn `4–4`.
3. `giua = 4`: `ds[4] = 25` → tìm thấy, trả về **`4`**.

## Nhớ khi cập nhật biên

```text
Ô giữa nhỏ hơn số cần tìm  →  trai = giữa + 1
Ô giữa lớn hơn số cần tìm  →  phai = giữa - 1
Ô giữa bằng số cần tìm     →  trả về giữa
trai > phai                 →  hết khoảng · trả về -1
```

Tìm kiếm nhị phân không an toàn trên dãy xáo trộn. Hãy xác nhận thứ tự trước khi chia đôi. Trong [trò chơi Đoán bước tiếp theo](/tro-choi/doan-buoc/), sau khi thấy `19` tại chỉ số `3`, khoảng còn `4–7` nên ô kế là chỉ số `5`, giá trị `34`. Luyện thêm ở [bài học Tìm kiếm](/bai-hoc/tim-kiem/) và [mô phỏng trực tuyến](/mo-phong/tim-kiem/).
