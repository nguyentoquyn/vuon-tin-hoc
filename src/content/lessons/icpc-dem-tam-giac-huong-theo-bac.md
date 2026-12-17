---
title: "Đếm tam giác trong đồ thị bằng cách định hướng cạnh"
summary: "Chỉ đánh dấu hàng xóm đi ra để mỗi tam giác được đếm đúng một lần."
grades: [12]
topic: "Đếm tam giác trong đồ thị bằng cách định hướng cạnh"
keywords: ["lớp 12","HSG Tin học","ICPC","Bài tổng hợp HSG và ICPC","triangle enumeration","degree orientation"]
---

## Sau bài này

Chỉ đánh dấu hàng xóm đi ra để mỗi tam giác được đếm đúng một lần.

## Ý tưởng và điều kiện áp dụng

Với đồ thị vô hướng đơn, sắp thứ tự đỉnh theo (bậc, mã đỉnh). Hướng mọi cạnh từ thứ tự thấp sang cao. Với u, đánh dấu mọi hàng xóm ra. Với mỗi u→v, duyệt các hàng xóm ra w của v, đếm nếu w đang được đánh dấu. Mỗi tam giác có thứ tự u<v<w nên xuất hiện đúng một lần. Bậc ra tối đa O(√E): đỉnh bậc thấp có ít hàng xóm, đỉnh bậc cao chỉ nối ra cho các đỉnh bậc cao khác có tổng số ít. Tổng O(E√E+V).

## Ví dụ có lời giải

Đồ thị gồm tam giác 1,2,3 và thêm cạnh 3–4. Bậc 1,2,3,4 là 2,2,3,1. Tam giác đi theo 1→2,2→3 và 1→3 nên đếm tại u=1.

## Luyện tập

1. Một hình vuông không có đường chéo cho mấy tam giác?
2. Nếu đồ thị có cạnh song song thì cần làm gì?

## Đáp án

1. 0. Không có đường hai bước hướng nào cùng tạo với cạnh trực tiếp thành ba cạnh đủ.
2. Bỏ trùng nếu bài đếm tam giác theo bộ ba đỉnh.

Xem [phiếu tra nhanh](/cheatsheet/icpc-dem-tam-giac-huong-theo-bac/).
