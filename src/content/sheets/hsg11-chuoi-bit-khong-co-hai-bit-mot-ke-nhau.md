---
title: "Tra nhanh – Đếm chuỗi nhị phân không chứa hai bit 1 liên tiếp"
summary: "Tra nhanh: Đếm xâu bit không có hai bit 1 liền nhau bằng quy hoạch động theo ký tự cuối."
grades: [11]
topic: "Tổ hợp HSG"
keywords: ['lớp 11', 'HSG', 'tổ hợp', 'đếm']
lesson: "hsg11-chuoi-bit-khong-co-hai-bit-mot-ke-nhau"
---

## Tra nhanh
- Mô hình: Gọi f[n] là số xâu nhị phân độ dài n không chứa hai bit 1 liên tiếp. Cho phép xâu rỗng nên f[0]=1; với n=1 có 0 và 1, do đó f[1]=2.
- Quy tắc: Chia theo bit cuối. Nếu xâu kết thúc bằng 0, n−1 bit đầu có f[n−1] cách. Nếu kết thúc bằng 1, bit trước bắt buộc là 0; phần đầu còn n−2 bit có f[n−2] cách. Vậy f[n]=f[n−1]+f[n−2] với n≥2.
- Trace: f[0]=1, f[1]=2. Khi n=2, f[2]=3: 00,01,10. Tiếp theo f[3]=5 và f[4]=8. Với n=4, các xâu được nhóm theo hậu tố 0 (5 cách) hoặc 10 (3 cách).
- Lập luận: Hai nhóm hậu tố 0 và 10 không giao nhau, và mọi xâu hợp lệ thuộc đúng một nhóm theo bit cuối. Phần tiền tố mỗi nhóm có độ dài đã nêu và vẫn hợp lệ; do đó truy hồi đếm đủ, không trùng.
- Chi phí: Tính mọi f[0..n] trong O(n) thời gian. Có thể giữ hai giá trị liên tiếp để dùng O(1) bộ nhớ; số lượng tăng như Fibonacci nên có thể cần số nguyên lớn hoặc modulo.
- Biên cần kiểm: n=0 phải trả 1 vì có đúng một xâu rỗng. Nếu đề yêu cầu xâu không rỗng thì loại trường hợp này. Không khởi tạo f[0]=0, nếu không truy hồi sẽ sai từ đầu.

Ôn [bài học](/bai-hoc/hsg11-chuoi-bit-khong-co-hai-bit-mot-ke-nhau/).
