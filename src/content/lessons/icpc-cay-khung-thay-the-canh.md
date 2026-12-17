---
title: "Tìm cây khung thay thế có trọng số nhỏ nhất"
summary: "Thêm một cạnh ngoài cây rồi bỏ cạnh đắt nhất trên chu trình vừa sinh."
grades: [12]
topic: "Tìm cây khung thay thế có trọng số nhỏ nhất"
keywords: ["lớp 12","HSG Tin học","ICPC","Đồ thị nâng cao","second MST","truy vấn max trên cây"]
---

## Sau bài này

Thêm một cạnh ngoài cây rồi bỏ cạnh đắt nhất trên chu trình vừa sinh.

## Ý tưởng và điều kiện áp dụng

Chọn một MST T. Cạnh ngoài cây (u,v,w) tạo chu trình cùng đường u–v trong T. Bỏ cạnh trọng số lớn nhất M trên đường đó cho ứng viên có giá T+w−M. Lấy min trên mọi cạnh ngoài cây để tìm cây khác T rẻ nhất, cho phép bằng giá MST. Dùng nâng nhị phân lưu max trên đường đi để truy vấn mỗi cạnh O(log V). Nếu đề đòi trọng số lớn hơn hẳn, phải xét cạnh lớn nhất có trọng số nhỏ hơn w khi M=w.

## Ví dụ có lời giải

Cây có a–b=1 và b–c=4, tổng 5. Cạnh a–c ngoài cây nặng 6. Bỏ b–c cho cây thay thế gồm a–b và a–c, tổng 7.

## Luyện tập

1. Nếu a–c đổi trọng số thành 4, có cây khác cùng giá không?
2. Nếu đồ thị gốc đã là cây thì có cây khác không?

## Đáp án

1. Có. Bỏ b–c và thêm a–c, giá vẫn 5.
2. Không, vì không có cạnh ngoài cây để thay.

Xem [phiếu tra nhanh](/cheatsheet/icpc-cay-khung-thay-the-canh/).
