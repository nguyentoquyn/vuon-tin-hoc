---
title: "Đếm số nguyên chia hết cho ít nhất một trong hai số"
summary: "Đếm bội của ít nhất một số bằng tổng hai tập trừ giao của chúng."
grades: [11]
topic: "Số học và tổ hợp HSG"
keywords: ['lớp 11', 'HSG', 'tổ hợp', 'đếm']
---

## Mục tiêu
Đếm bội của ít nhất một số bằng tổng hai tập trừ giao của chúng.

## Bài toán và giả định
Trong đoạn [1,N], gọi A là tập bội của a và B là tập bội của b. Cần đếm |A∪B|. Nguyên lý bao trừ cho |A∪B|=|A|+|B|−|A∩B|.

## Thiết kế lập luận
Số bội của a không vượt N là floor(N/a). Giao A∩B gồm các bội của lcm(a,b), nên đáp án là floor(N/a)+floor(N/b)−floor(N/lcm(a,b)).

## Ví dụ từng bước
Với N=30,a=4,b=6: có 7 bội của 4, 5 bội của 6, và 2 số là bội chung (12,24). Kết quả 7+5−2=10. Danh sách hợp là 4,6,8,12,16,18,20,24,28,30.

## Vì sao đúng
Phần tử thuộc đúng một tập được cộng một lần; phần tử thuộc cả hai ban đầu được cộng hai lần rồi trừ một, nên cũng còn đúng một lần. Không phần tử ngoài hợp nào được tính.

## Độ phức tạp và biên
Một vài phép gcd, lcm và chia nguyên: O(log min(a,b)) do thuật toán Euclid. Tính lcm bằng (a/gcd(a,b))*b để giảm nguy cơ tràn, vẫn cần kiểu đủ rộng. Giả sử N,a,b dương. Khi a=b, công thức vẫn cho đúng |A|. Cẩn thận tràn khi tính lcm; nếu lcm>N thì số bội chung là 0.

## Bài tập
1. Trong [1,50], có bao nhiêu số chia hết cho 3 hoặc 5?
2. Trong [1,20], có bao nhiêu số chia hết cho 4 hoặc 10?

## Lời giải có giải thích
1. Có floor(50/3)=16 bội 3, 10 bội 5, và floor(50/15)=3 bội chung; kết quả 16+10−3=23.
2. Có 5 bội 4, 2 bội 10, giao là bội của 20 nên có 1 số. Kết quả 5+2−1=6.

Xem [cheatsheet](/cheatsheet/hsg11-dem-bang-bo-tru-so-chia-het/).
