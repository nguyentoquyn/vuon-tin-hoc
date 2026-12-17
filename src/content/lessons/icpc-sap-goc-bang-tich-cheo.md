---
title: "Sắp xếp vectơ theo góc cực bằng tích có hướng"
summary: "Phân nửa mặt phẳng rồi dùng dấu tích chéo làm khóa so sánh."
grades: [12]
topic: "Sắp xếp vectơ theo góc cực bằng tích có hướng"
keywords: ["lớp 12","HSG Tin học","ICPC","Hình học tính toán","polar sort","comparator"]
---

## Sau bài này

Phân nửa mặt phẳng rồi dùng dấu tích chéo làm khóa so sánh.

## Ý tưởng và điều kiện áp dụng

Với vectơ khác 0, đặt nhóm 0 nếu y>0 hoặc y=0 và x>0, nhóm 1 cho nửa còn lại. Nhóm 0 đứng trước. Trong cùng nhóm, a trước b nếu cross(a,b)>0. Nếu cùng hướng, dùng bình phương độ dài hoặc chỉ số để xử lý hòa theo yêu cầu. Quy tắc nửa mặt phẳng làm thứ tự bắt đầu từ trục x dương và tránh nghịch lý khi so vòng tròn bằng dấu tích chéo đơn lẻ.

## Ví dụ có lời giải

Các vectơ (0,1),(−1,0),(1,0),(0,−1) xếp thành (1,0),(0,1),(−1,0),(0,−1). Hai đầu trục x nằm ở hai nhóm khác nhau.

## Luyện tập

1. So (1,1) và (2,2) theo góc có phân biệt được không?
2. Vectơ (0,0) có đặt vào thứ tự góc như mọi vectơ không?

## Đáp án

1. Không. Chúng cùng hướng, có thể phá hòa bằng độ dài.
2. Không có góc xác định. Tách riêng hoặc quy ước vị trí riêng.

Xem [phiếu tra nhanh](/cheatsheet/icpc-sap-goc-bang-tich-cheo/).
