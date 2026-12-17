---
title: "Ghép cặp có tổng trọng số lớn nhất trên cây"
summary: "Tính chênh lệch nếu ghép cha với đúng một con."
grades: [12]
topic: "Ghép cặp có tổng trọng số lớn nhất trên cây"
keywords: ["lớp 12","HSG Tin học","ICPC","Cây và truy vấn ngoại tuyến","tree matching","hậu thứ tự"]
---

## Sau bài này

Tính chênh lệch nếu ghép cha với đúng một con.

## Ý tưởng và điều kiện áp dụng

Gọi Free[u] là tối ưu khi u không ghép với con, Best[u] là tối ưu không áp đặt thêm. Free[u]=ΣBest[v]. Khi ghép u với v, thay đóng góp Best[v] bằng Free[v]+w(u,v), nên Best[u] bằng Free[u] cộng chênh lệch dương lớn nhất trong các con. Công thức xét mỗi cạnh một lần và cho phép bỏ mọi cạnh có lợi âm.

## Ví dụ có lời giải

1 có con 2,3, và 2 có con 4. Các cạnh 1–2, 1–3, 2–4 lần lượt nặng 5,4,6. Tại 2 có Best=6, Free=0. Ghép 1 với 3 không ảnh hưởng 2–4, tổng được 10.

## Luyện tập

1. Nếu chỉ có đường 1–2–3 với hai cạnh giá 3 và 7, kết quả là bao nhiêu?
2. Có thể cộng hai chênh lệch dương tốt nhất tại u không?

## Đáp án

1. 7 vì hai cạnh có chung đỉnh 2, chỉ chọn được một.
2. Không. Ghép chỉ cho u xuất hiện trong một cạnh.

Xem [phiếu tra nhanh](/cheatsheet/icpc-cay-dp-ghep-canh/).
