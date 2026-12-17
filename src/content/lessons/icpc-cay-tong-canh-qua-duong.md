---
title: "Cập nhật nhiều đường đi trên cây bằng mảng hiệu"
summary: "Tính số đường truy vấn băng qua từng cạnh bằng cộng dồn hậu thứ tự."
grades: [12]
topic: "Cập nhật nhiều đường đi trên cây bằng mảng hiệu"
keywords: ["lớp 12","HSG Tin học","ICPC","Cây và truy vấn ngoại tuyến","tree difference","LCA"]
---

## Sau bài này

Tính số đường truy vấn băng qua từng cạnh bằng cộng dồn hậu thứ tự.

## Ý tưởng và điều kiện áp dụng

Với mỗi đường u–v, cộng 1 tại u và v, trừ 2 tại l=LCA(u,v). Sau khi cộng hiệu từ con lên cha, tổng tại x khác gốc chính là số đường qua cạnh (cha[x],x). Một đường đóng góp 1 vào tổng của cây con khi duy nhất một đầu đường nằm trong đó. Khi cả hai đầu nằm trong cây con thì LCA cũng nằm trong đó và hiệu triệt tiêu.

## Ví dụ có lời giải

Gốc 1 có con 2,3 và 2 có con 4. Cập nhật đường 4–3 thì hiệu là +1 ở 4,3 và −2 ở 1. Tổng cây con 4,2,3 đều bằng 1, nên ba cạnh trên đường được đếm.

## Luyện tập

1. Cập nhật u=v=4 cho đóng góp nào?
2. Nếu thêm đường 2–4 vào ví dụ thì cạnh 1–2 tăng không?

## Đáp án

1. +1+1−2=0 ở 4. Đường không có cạnh.
2. Không. Hai đầu đều thuộc cây con gốc 2, tổng hiệu do đường này tại đó bằng 0.

Xem [phiếu tra nhanh](/cheatsheet/icpc-cay-tong-canh-qua-duong/).
