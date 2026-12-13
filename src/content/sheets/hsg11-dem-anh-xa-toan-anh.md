---
title: "Tra nhanh: Đếm mọi ánh xạ giữa hai tập hữu hạn"
summary: "Tra nhanh: Đếm mọi hàm từ tập n phần tử sang tập m phần tử bằng lựa chọn độc lập."
grades: [11]
topic: "Tổ hợp HSG"
keywords: ['lớp 11', 'HSG', 'tổ hợp', 'ánh xạ', 'quy tắc nhân']
lesson: "hsg11-dem-anh-xa-toan-anh"
---

## Tra nhanh
- Mô hình: Một hàm f:A→B gán mỗi phần tử của A đúng một ảnh trong B. Nếu |A|=n và |B|=m, chưa yêu cầu đơn ánh hay toàn ánh, mỗi phần tử nguồn có m lựa chọn độc lập.
- Quy tắc: Chọn ảnh cho từng phần tử của A theo thứ tự: m lựa chọn ở mỗi trong n bước, nên có m^n hàm. Với n=0, có đúng một hàm rỗng tới mọi B; nếu m=0 và n>0 thì không có hàm.
- Trace: Từ A={a,b,c} sang B={0,1}, mỗi nguồn chọn 0 hoặc 1. Có 2·2·2=8 hàm; chẳng hạn (0,0,0) và (0,1,0) là hai hàm khác nhau.
- Lập luận: Mọi hàm xác định duy nhất bởi bộ n ảnh (f(a1),…,f(an)); mỗi bộ thuộc B^n tạo đúng một hàm. Đây là song ánh giữa tập hàm và các bộ độ dài n, có m^n phần tử.
- Chi phí: Tính m^n bằng lũy thừa nhị phân trong O(log n) phép nhân; nếu cần số chính xác lớn, độ dài kết quả tăng theo n log m.
- Biên cần kiểm: Không nhầm số mọi hàm m^n với số đơn ánh hay toàn ánh. Quy ước 0^0 trong bài đếm là 1 vì có một hàm rỗng từ tập rỗng tới tập rỗng.

Ôn [bài học](/bai-hoc/hsg11-dem-anh-xa-toan-anh/).
