---
title: "Tìm hệ số khi tổng số mũ bị khóa"
summary: "Lập phương trình số mũ để tính hệ số của một đơn thức trong tích các đa thức mà không khai triển hết."
grades: [11]
topic: "Hệ số đa thức và truy hồi HSG"
keywords: ["lớp 11", "HSG", "đại số", "hệ số"]
---

## Mục tiêu
Tính hệ số của một hạng tử bằng cách liệt kê lựa chọn số mũ phù hợp hoặc dùng một bảng tích chập nhỏ.

## Giả thiết và phương pháp
Xét tích P(x)=∏Pi(x), trong đó Pi có hệ số ci,e cho số hạng x^e. Muốn lấy hệ số bậc T, ở mỗi nhân tử chọn một số mũ ei sao cho tổng ei=T; lựa chọn đó đóng góp tích các hệ số đã chọn. Do đó hệ số cần tìm là tổng trên mọi vectơ e thỏa tổng bậc T. Nếu các nhân tử cùng là 1+x+...+x^d, mỗi vectơ hợp lệ đóng góp 1.
Có thể tính tuần tự: sau mỗi nhân tử, cập nhật dp mới[s+e]+=dp cũ[s]*ci,e. Đây là phép nhân đa thức theo bậc; không cần giữ bậc lớn hơn T nếu chỉ cần hệ số đó.

## Ví dụ có lời giải
Tìm hệ số x^4 trong (1+x+x^2)^3. Sau hai nhân tử, hệ số các bậc 0..4 là 1,2,3,2,1. Khi nhân thêm một nhân tử, hệ số bậc 4 bằng 3+2+1=6 (chọn bậc 2,1,0 từ nhân tử mới theo các cách tương ứng). Có thể kiểm tra bằng các bộ số mũ tổng 4: kiểu (2,2,0) có 3 hoán vị, kiểu (2,1,1) có 3 hoán vị, tổng 6.

## Bài tập và lời giải
1. Hệ số x^3 trong (1+x)^4 là bao nhiêu? Lời giải: C(4,3)=4, vì cần chọn đúng ba trong bốn nhân tử góp x.
2. Hệ số x^2 trong (1+x+x^2)(2+3x) là gì? Lời giải: lấy 1 từ nhân tử đầu và 3x từ nhân tử sau, hoặc x^2 từ nhân tử đầu và 2 từ nhân tử sau; tổng là 3+2=5.

Xem [cheatsheet](/cheatsheet/hsg11-he-so-voi-tong-chi-so-cho-truoc/).
