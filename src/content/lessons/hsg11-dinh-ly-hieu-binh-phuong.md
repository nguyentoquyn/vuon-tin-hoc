---
title: "Phân tích hiệu hai bình phương để xét chia hết"
summary: "Dùng hiệu hai bình phương để chứng minh n²−1 chia hết cho 8 khi n lẻ."
grades: [11]
topic: "Số học HSG"
keywords: ['lớp 11', 'HSG', 'số học', 'ước số']
---

## Mục tiêu
Dùng hiệu hai bình phương để chứng minh n²−1 chia hết cho 8 khi n lẻ.

## Bài toán và giả định
Với n lẻ, n−1 và n+1 là hai số chẵn cách nhau 2. Một số chia hết cho 4, số kia chia hết cho 2.

## Thiết kế lập luận
Phân tích n²−1=(n−1)(n+1). Đặt n−1=2k,n+1=2k+2; trong k,k+1 có một số chẵn. Tích có ba thừa số 2.

## Ví dụ từng bước
Với n=7: 7²−1=(7−1)(7+1)=6·8=48, chia hết cho 8. Một thừa số chia hết 2, thừa số kia chia hết 4.

## Vì sao đúng
Hai số k,k+1 trái tính chẵn lẻ nên một số chia hết cho 2. Kết hợp hai thừa số 2 đã tách từ n−1,n+1 chứng minh tích chia hết 8.

## Độ phức tạp và biên
Kiểm tra một n mất O(1); kiểm tra đoạn dài N bằng vòng lặp O(N), còn chứng minh này bao phủ mọi n lẻ. Điều kiện n lẻ thiết yếu: nếu n chẵn thì n²−1 là số lẻ. Không suy diễn rằng tích hai số chẵn bất kỳ luôn chia hết 8; phải chỉ ra một thừa số chia hết 4.

## Bài tập
1. Với n=11, n²−1 có chia hết cho 8 không?
2. Nếu n=10, n²−1 có chia hết cho 8 không?

## Lời giải có giải thích
1. Có: 120=(11−1)(11+1)=10·12; một thừa số chia 2, số kia chia 4.
2. Không. 99 là số lẻ, còn mọi bội của 8 là chẵn.

Xem [cheatsheet](/cheatsheet/hsg11-dinh-ly-hieu-binh-phuong/).
