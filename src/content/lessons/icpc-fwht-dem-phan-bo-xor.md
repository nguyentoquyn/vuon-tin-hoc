---
title: "Tính phân bố XOR bằng biến đổi Walsh–Hadamard"
summary: "Ghép tần suất theo XOR khi mọi giá trị dùng chung độ rộng bit."
grades: [12]
topic: "Tính phân bố XOR bằng biến đổi Walsh–Hadamard"
keywords: ["lớp 12","HSG Tin học","ICPC","Đa thức và biến đổi rời rạc","FWHT","XOR convolution"]
---

## Sau bài này

Ghép tần suất theo XOR khi mọi giá trị dùng chung độ rộng bit.

## Ý tưởng và điều kiện áp dụng

Với mảng dài 2^B, biến đổi mỗi cặp theo bit bằng (u,v)↦(u+v,u−v). Tích điểm hai mảng đã biến đổi tương ứng tích chập XOR C[k]=Σ A[i]B[i XOR k]. Chạy lại biến đổi và chia mọi phần tử cho 2^B để lấy kết quả. Nếu làm modulo, cần 2^B có nghịch đảo, chẳng hạn môđun lẻ. Thời gian O(B·2^B).

## Ví dụ có lời giải

B=1, A=[2,1], Barray=[1,3]. Biến đổi thành [3,1] và [4,−2]. Nhân điểm được [12,−2]. Biến đổi lại [10,14] rồi chia 2 được [5,7].

## Luyện tập

1. C[0]=5 trong ví dụ gồm những trường hợp nào?
2. Có dùng NTT thường để gom cặp theo XOR bằng cùng biểu diễn chỉ số không?

## Đáp án

1. Hai cặp giá trị (0,0) và ba cặp (1,1), vì hai giá trị bằng nhau cho XOR 0.
2. Không. NTT thường gom theo tổng chỉ số, còn ở đây chỉ số được ghép bằng XOR.

Xem [phiếu tra nhanh](/cheatsheet/icpc-fwht-dem-phan-bo-xor/).
