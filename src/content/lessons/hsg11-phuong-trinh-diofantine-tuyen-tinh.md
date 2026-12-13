---
title: "Kiểm tra nghiệm nguyên của ax+by=c"
summary: "Điều kiện gcd(a,b)|c là tiêu chuẩn tồn tại nghiệm nguyên, còn ràng buộc không âm cần kiểm tra riêng."
grades: [11]
topic: "Số học và phương trình Diophantine HSG"
keywords: ["lớp 11", "HSG", "số học", "Diophantine"]
---

## Mục tiêu
Kiểm tra khả năng có nghiệm nguyên của ax+by=c bằng UCLN, tìm một nghiệm khi tồn tại, và phân biệt nghiệm nguyên với nghiệm nguyên không âm.

## Định lý
Đặt d=gcd(a,b), không âm. Phương trình có nghiệm nguyên khi và chỉ khi d chia c. Mọi tổ hợp ax+by đều chia hết cho d nên điều kiện là cần. Thuật toán Euclid mở rộng tìm u,v sao cho au+bv=d; nếu d|c, nhân cả hai vế với c/d để có một nghiệm. Các nghiệm khác tạo thành họ cách nhau theo b/d và a/d khi a,b khác 0.

## Ví dụ có lời giải
6x+9y=3 có d=3. Euclid mở rộng cho 6*2+9*(-1)=3, nên (x,y)=(2,-1) là nghiệm. Với vế phải 6, d không chia 6? Có chia vì 3|6; nhân nghiệm trên với 2 cho (4,-2).

## Bài tập và lời giải
1. 8x+12y=6 có nghiệm nguyên không? Lời giải: gcd=4 không chia 6, nên không thể.
2. 7x+14y=21 có nghiệm nguyên không âm nào? Lời giải: chia 7 được x+2y=3; chọn y=0,x=3 hoặc y=1,x=1, cả hai không âm.

Xem [cheatsheet](/cheatsheet/hsg11-phuong-trinh-diofantine-tuyen-tinh/).
