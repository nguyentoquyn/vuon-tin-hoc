---
title: "Đếm chuỗi ngoặc đúng bằng số Catalan"
summary: "Đếm chuỗi ngoặc đúng bằng truy hồi Catalan và điều kiện tiền tố."
grades: [11]
topic: "Tổ hợp HSG"
keywords: ['lớp 11', 'HSG', 'tổ hợp', 'đếm']
---

## Mục tiêu
Đếm chuỗi ngoặc đúng bằng truy hồi Catalan và điều kiện tiền tố.

## Bài toán và giả định
Một chuỗi ngoặc gồm n dấu mở và n dấu đóng là hợp lệ nếu mọi tiền tố có số mở không nhỏ hơn số đóng. Gọi C[n] là số chuỗi hợp lệ; C[0]=1 cho chuỗi rỗng.

## Thiết kế lập luận
Phân nhóm theo vị trí dấu đóng đầu tiên khép cặp với dấu mở đầu. Bên trong cặp có i cặp ngoặc, bên phải có n−1−i cặp; suy ra C[n]=Σ C[i]·C[n−1−i]. Có thể tính công thức C[n]=binom(2n,n)/(n+1) khi phép chia chính xác.

## Ví dụ từng bước
Với n=3: C[3]=C[0]C[2]+C[1]C[1]+C[2]C[0]=2+1+2=5. Năm chuỗi là ((())), (()()), (())(), ()(()), ()()(). Mỗi chuỗi được phân đúng một lần theo cặp khép dấu mở đầu.

## Vì sao đúng
Dấu đóng đầu tiên ghép với dấu mở đầu ở một vị trí duy nhất. Phần ở trong và phần sau đều là chuỗi ngoặc hợp lệ; ngược lại, ghép hai phần như vậy tạo đúng một chuỗi hợp lệ. Các trường hợp i từ 0 đến n−1 rời nhau và phủ hết.

## Độ phức tạp và biên
Truy hồi trực tiếp cần O(n²) thời gian, O(n) bộ nhớ. Công thức tổ hợp cần tính binomial; nếu lấy modulo p, phép chia cho n+1 cần nghịch đảo khi p không chia hết n+1. C[0]=1 là quan trọng để truy hồi hoạt động. C[n] tăng nhanh nên kiểu số cố định dễ tràn. Nếu dùng modulo p, kiểm tra điều kiện tồn tại nghịch đảo hoặc dùng phương pháp khác.

## Bài tập
1. Tính số chuỗi ngoặc đúng có 2 cặp.
2. Có bao nhiêu chuỗi ngoặc đúng với 4 cặp?

## Lời giải có giải thích
1. C[2]=C[0]C[1]+C[1]C[0]=1+1=2: (()) và ()().
2. C[4]=14 theo truy hồi Catalan (C[0..4]=1,1,2,5,14). Có thể kiểm bằng binom(8,4)/5=70/5=14.

Xem [cheatsheet](/cheatsheet/hsg11-day-ngoac-can-bang-catalan/).
