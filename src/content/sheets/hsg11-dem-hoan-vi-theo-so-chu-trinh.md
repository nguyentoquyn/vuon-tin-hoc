---
title: "Tra nhanh – Đếm hoán vị theo số chu trình rời nhau"
summary: "Tra nhanh: Đếm hoán vị theo số chu trình bằng cách chèn phần tử lớn nhất."
grades: [11]
topic: "Tổ hợp HSG"
keywords: ['lớp 11', 'HSG', 'tổ hợp', 'đếm']
lesson: "hsg11-dem-hoan-vi-theo-so-chu-trinh"
---

## Tra nhanh
- Mô hình: Ký hiệu c(n,k) là số hoán vị của n phần tử phân biệt có đúng k chu trình rời nhau. Khi thêm phần tử n, nó hoặc đứng một mình thành chu trình mới, hoặc được chèn sau một trong n−1 phần tử vào chu trình cũ.
- Quy tắc: Nếu n tạo chu trình riêng, phần còn lại có c(n−1,k−1) cách. Nếu chèn vào chu trình cũ, bỏ n thu được hoán vị của n−1 phần tử có k chu trình; có n−1 vị trí chèn. Do đó c(n,k)=c(n−1,k−1)+(n−1)c(n−1,k).
- Trace: Cơ sở c(0,0)=1. Với n=2: c(2,1)=1, c(2,2)=1. Với n=3,k=2: c(3,2)=c(2,1)+2c(2,2)=1+2=3. Đó là ba hoán vị có dạng một chu trình 2 phần tử và một điểm cố định.
- Lập luận: Xóa phần tử n khỏi hoán vị cho đúng hai trường hợp rời nhau: xóa chu trình đơn hoặc nối hai cạnh kề nó để gỡ phần tử khỏi chu trình dài. Ngược lại, lựa chọn chu trình đơn hoặc một trong n−1 vị trí chèn dựng duy nhất hoán vị mới.
- Chi phí: Tính cả bảng c[0..n][0..n] cần O(n²) thời gian và bộ nhớ. Nếu chỉ cần hàng n, lưu hai hàng tốn O(n). Giá trị tăng nhanh nên có thể cần số nguyên lớn.
- Biên cần kiểm: c(n,0)=0 khi n>0; c(0,0)=1. Đây là số Stirling loại một không dấu. Không dùng nhầm với Stirling loại hai, vốn đếm phân hoạch tập thành nhóm không rỗng.

Ôn [bài học](/bai-hoc/hsg11-dem-hoan-vi-theo-so-chu-trinh/).
