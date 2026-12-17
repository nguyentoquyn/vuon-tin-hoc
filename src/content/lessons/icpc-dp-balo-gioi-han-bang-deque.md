---
title: "Tối ưu bài toán ba lô có giới hạn bằng deque"
summary: "Biến việc thử nhiều bản sao thành truy vấn cực đại trên cửa sổ."
grades: [12]
topic: "Tối ưu bài toán ba lô có giới hạn bằng deque"
keywords: ["lớp 12","HSG Tin học","ICPC","Tối ưu quy hoạch động","bounded knapsack","monotone deque"]
---

## Sau bài này

Biến việc thử nhiều bản sao thành truy vấn cực đại trên cửa sổ.

## Ý tưởng và điều kiện áp dụng

Một loại món cân nặng w>0, điểm v, có tối đa c bản. Với sức chứa r+kw ở lớp dư r, trạng thái mới bằng max của old[r+jw]+(k−j)v với j từ max(0,k−c) đến k. Đưa kv ra ngoài, deque giữ cực đại của old[r+jw]−jv trong cửa sổ. Mỗi j vào và ra tối đa một lần, nên xử lý một loại món mất O(W).

## Ví dụ có lời giải

w=2,v=3,c=2 và old toàn 0 vì chưa có món. Mức sức chứa 6 có k=3,r=0. Cửa sổ j=1..3, giá trị old−jv lớn nhất là −3. Cộng kv=9 cho 6 điểm.

## Luyện tập

1. Với sức chứa 3, món đó cho tối đa mấy điểm?
2. Tại sao dùng old từ lớp trước?

## Đáp án

1. 3. Chỉ lấy vừa một bản cân nặng 2.
2. Để lượng bản sao của loại đang xét chỉ do k−j kiểm soát, tránh dùng lại trạng thái đã cộng món.

Xem [phiếu tra nhanh](/cheatsheet/icpc-dp-balo-gioi-han-bang-deque/).
