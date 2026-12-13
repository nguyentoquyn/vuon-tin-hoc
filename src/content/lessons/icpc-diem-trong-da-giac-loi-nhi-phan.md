---
title: "Kiểm tra điểm trong đa giác lồi bằng tìm kiếm nhị phân"
summary: "Chọn quạt tam giác từ một đỉnh rồi kiểm đúng một cạnh đối diện."
grades: [12]
topic: "Kiểm tra điểm trong đa giác lồi bằng tìm kiếm nhị phân"
keywords: ["lớp 12","HSG Tin học","ICPC","Hình học tính toán","convex polygon","fan triangulation"]
---

## Sau bài này

Chọn quạt tam giác từ một đỉnh rồi kiểm đúng một cạnh đối diện.

## Ý tưởng và điều kiện áp dụng

Cho đa giác lồi nghiêm ngặt có ít nhất ba đỉnh theo chiều ngược kim đồng hồ. Chọn p₀ làm gốc quạt. Nếu điểm ngoài góc từ p₀p₁ đến p₀p_{n−1}, trả ngoài. Xử lý tia biên bằng kiểm đoạn. Với điểm còn lại, tìm nhị phân hai tia p₀p_i, p₀p_{i+1} kẹp điểm theo dấu tích chéo. Kiểm phía trong của cạnh p_ip_{i+1}; dấu 0 trên đoạn đối diện là biên. Mỗi hỏi O(log n).

## Ví dụ có lời giải

Với hình vuông (0,0),(4,0),(4,4),(0,4), điểm (3,1) nằm trong nêm giữa tia (4,0) và (4,4). Nó ở trái cạnh (4,0)→(4,4), nên nằm trong.

## Luyện tập

1. Điểm (5,1) nằm trong nêm nào và phân loại gì?
2. Nếu điểm bằng p₀ thì xử lý thế nào?

## Đáp án

1. Cùng nêm, nhưng ở phải cạnh đứng x=4 nên ngoài.
2. Trả trên biên trực tiếp.

Xem [phiếu tra nhanh](/cheatsheet/icpc-diem-trong-da-giac-loi-nhi-phan/).
