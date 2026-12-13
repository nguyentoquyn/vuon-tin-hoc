---
title: "Xếp hạng tập con theo thứ tự đồng từ điển"
summary: "Dùng tổ hợp để đếm bao nhiêu tập có phần tử lớn nhất nhỏ hơn."
grades: [12]
topic: "Xếp hạng tập con theo thứ tự đồng từ điển"
keywords: ["lớp 12","HSG Tin học","ICPC","Tổ hợp và trò chơi","combinadic","colex order"]
---

## Sau bài này

Dùng tổ hợp để đếm bao nhiêu tập có phần tử lớn nhất nhỏ hơn.

## Ý tưởng và điều kiện áp dụng

Viết tập k phần tử bằng chỉ số 0-based c₁<...<c_k. Thứ tự colex so phần tử lớn nhất trước, sau đó lùi dần. Hạng của tập là Σ C(c_i,i), vì có C(c_k,k) tập k phần tử có cực đại nhỏ hơn c_k, rồi lặp cho phần tiền tố. Dựng ngược bằng chọn c_k lớn nhất có C(c_k,k)≤hạng, trừ đi rồi xử lý k−1.

## Ví dụ có lời giải

Tập {1,3} có hạng C(1,1)+C(3,2)=1+3=4. Thứ tự đầu là {0,1},{0,2},{1,2},{0,3},{1,3}.

## Luyện tập

1. Hạng của {0,1,2} là bao nhiêu?
2. Trong tập con của {0,...,n−1}, hạng tối đa là bao nhiêu?

## Đáp án

1. 0, vì mỗi c_i=i−1 cho C(c_i,i)=0.
2. C(n,k)−1.

Xem [phiếu tra nhanh](/cheatsheet/icpc-combinadic-xep-hang-to-hop/).
