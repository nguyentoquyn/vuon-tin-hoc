---
title: "Truy vấn ngưỡng nhỏ nhất để đi giữa hai đỉnh"
summary: "Dùng cạnh lớn nhất trên đường trong MST để trả lời bài tối ưu nút thắt."
grades: [12]
topic: "Truy vấn ngưỡng nhỏ nhất để đi giữa hai đỉnh"
keywords: ["lớp 12","HSG Tin học","ICPC","Bài tổng hợp HSG và ICPC","bottleneck path","MST"]
---

## Sau bài này

Dùng cạnh lớn nhất trên đường trong MST để trả lời bài tối ưu nút thắt.

## Ý tưởng và điều kiện áp dụng

Với đồ thị vô hướng liên thông có trọng số, đường đi trong một MST tối thiểu hóa trọng số cạnh lớn nhất giữa hai đỉnh. Nếu bỏ cạnh lớn nhất e trên đường cây, hai đầu truy vấn tách ra hai phía. Mọi đường khác phải vượt lát cắt. Nếu có cạnh qua cắt nhẹ hơn e, thay vào sẽ giảm tổng của MST, mâu thuẫn. Dùng nâng nhị phân giữ max cạnh để trả mỗi hỏi O(log V).

## Ví dụ có lời giải

Cạnh a–b nặng 4, b–c nặng 5, a–c nặng 8. MST đi a→b→c, cạnh lớn nhất 5. Đường trực tiếp ngắn số bước hơn nhưng ngưỡng 8, nên không tối ưu nút thắt.

## Luyện tập

1. Hỏi từ a tới b có ngưỡng gì?
2. Nếu đồ thị có hướng, có thể dùng chứng minh thay cạnh này không?

## Đáp án

1. 4, theo cạnh a–b trong MST.
2. Không. Tính chất thay cạnh của MST ở đây chỉ áp dụng cho đồ thị vô hướng.

Xem [phiếu tra nhanh](/cheatsheet/icpc-nguong-duong-di-minimax-mst/).
