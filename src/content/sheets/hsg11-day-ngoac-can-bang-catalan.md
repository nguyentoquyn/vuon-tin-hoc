---
title: "Tra nhanh – Đếm chuỗi ngoặc đúng bằng số Catalan"
summary: "Tra nhanh: Đếm chuỗi ngoặc đúng bằng truy hồi Catalan và điều kiện tiền tố."
grades: [11]
topic: "Tổ hợp HSG"
keywords: ['lớp 11', 'HSG', 'tổ hợp', 'đếm']
lesson: "hsg11-day-ngoac-can-bang-catalan"
---

## Tra nhanh
- Mô hình: Một chuỗi ngoặc gồm n dấu mở và n dấu đóng là hợp lệ nếu mọi tiền tố có số mở không nhỏ hơn số đóng. Gọi C[n] là số chuỗi hợp lệ; C[0]=1 cho chuỗi rỗng.
- Quy tắc: Phân nhóm theo vị trí dấu đóng đầu tiên khép cặp với dấu mở đầu. Bên trong cặp có i cặp ngoặc, bên phải có n−1−i cặp; suy ra C[n]=Σ C[i]·C[n−1−i]. Có thể tính công thức C[n]=binom(2n,n)/(n+1) khi phép chia chính xác.
- Trace: Với n=3: C[3]=C[0]C[2]+C[1]C[1]+C[2]C[0]=2+1+2=5. Năm chuỗi là ((())), (()()), (())(), ()(()), ()()(). Mỗi chuỗi được phân đúng một lần theo cặp khép dấu mở đầu.
- Lập luận: Dấu đóng đầu tiên ghép với dấu mở đầu ở một vị trí duy nhất. Phần ở trong và phần sau đều là chuỗi ngoặc hợp lệ; ngược lại, ghép hai phần như vậy tạo đúng một chuỗi hợp lệ. Các trường hợp i từ 0 đến n−1 rời nhau và phủ hết.
- Chi phí: Truy hồi trực tiếp cần O(n²) thời gian, O(n) bộ nhớ. Công thức tổ hợp cần tính binomial; nếu lấy modulo p, phép chia cho n+1 cần nghịch đảo khi p không chia hết n+1.
- Biên cần kiểm: C[0]=1 là quan trọng để truy hồi hoạt động. C[n] tăng nhanh nên kiểu số cố định dễ tràn. Nếu dùng modulo p, kiểm tra điều kiện tồn tại nghịch đảo hoặc dùng phương pháp khác.

Ôn [bài học](/bai-hoc/hsg11-day-ngoac-can-bang-catalan/).
