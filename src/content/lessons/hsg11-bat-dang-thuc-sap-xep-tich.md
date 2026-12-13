---
title: "Ghép hai dãy cùng chiều hay ngược chiều để tối ưu tổng tích"
summary: "Chứng minh ghép hai dãy tăng cùng chiều tối đa tổng tích."
grades: [11]
topic: "Tổ hợp và tham lam HSG"
keywords: ['lớp 11', 'HSG', 'tham lam', 'tối ưu']
---

## Mục tiêu
Chứng minh ghép hai dãy tăng cùng chiều tối đa tổng tích.

## Mô hình
Với a≤b,x≤y, hiệu (ax+by)−(ay+bx)=(b−a)(y−x)≥0.

## Cách làm
Đổi từng cặp đang ghép chéo thành cùng chiều không giảm tổng; lặp đến khi cả hai thứ tự thẳng hàng.

## Theo dấu
A=(1,4),B=(2,5): cùng chiều 1×2+4×5=22; ngược chiều 1×5+4×2=13.

## Vì sao đúng
Phép đổi dùng tích hai hiệu không âm, nên đúng cả khi giá trị âm. Mọi hoán vị sắp được bằng các đổi chỗ cặp nghịch.

## Độ phức tạp và điều kiện
Sắp xếp O(n log n), ghép O(n); mọi cặp phải được phép. Không áp dụng kết luận nếu có ràng buộc cặp riêng hoặc số lượng hai dãy khác nhau.

## Luyện tập
1. A=(2,7),B=(3,6). Tổng tích cùng chiều?
2. A=(1,3),B=(4,9). Tổng tích ngược chiều?

## Đáp án có giải thích
1. 2×3+7×6=48.
2. 1×9+3×4=21.

Xem [cheatsheet](/cheatsheet/hsg11-bat-dang-thuc-sap-xep-tich/).