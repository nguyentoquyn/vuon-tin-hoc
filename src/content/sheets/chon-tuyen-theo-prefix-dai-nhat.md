---
title: "Tra nhanh – Khớp tuyến dài nhất"
summary: "Chọn tuyến cụ thể nhất trong số các tiền tố khớp với địa chỉ đích."
grades: [9]
topic: "Thuật toán chọn tuyến mạng"
keywords: ["lớp 9","định tuyến","prefix","longest prefix match","thuật toán"]
lesson: "chon-tuyen-theo-prefix-dai-nhat"
---

## Tra nhanh

1. Địa chỉ đích có thể khớp nhiều quy tắc trong bảng tuyến.
2. Đếm số bit đầu khớp với tiền tố để so độ cụ thể.
3. /24 cụ thể hơn /16; /0 là tuyến mặc định.
4. Chọn tiền tố khớp dài nhất khi các quy tắc khác được xem như nhau.
5. Không nhầm chọn tuyến này với tìm đường có ít bước nhất.
6. Chỉ dùng tuyến mặc định khi không có tuyến cụ thể phù hợp hơn.

## Ví dụ

203.0.113.45 khớp /0, /16, /24; chọn tuyến 203.0.113.0/24.

Ôn [bài Bộ định tuyến chọn tuyến khớp dài nhất](/bai-hoc/chon-tuyen-theo-prefix-dai-nhat/).

