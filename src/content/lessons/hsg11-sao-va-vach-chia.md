---
title: "Đếm nghiệm nguyên không âm bằng phương pháp chia kẹo"
summary: "Đếm nghiệm x1+...+xk=N với xi>=0 bằng cách đặt k-1 vạch vào chuỗi gồm N sao và k-1 vạch."
grades: [11]
topic: "Tổ hợp và phương trình nghiệm nguyên HSG"
keywords: ["lớp 11", "HSG", "tổ hợp", "sao và vạch"]
---

## Mục tiêu
Đếm số nghiệm nguyên không âm của tổng có k biến, đồng thời chuyển bài toán nghiệm dương sang nghiệm không âm bằng phép tịnh tiến biến.

## Song ánh và công thức
Phương trình x1+...+xk=N với xi>=0 tương đương xếp N dấu sao thành k nhóm, có thể rỗng, bằng k-1 vạch ngăn. Một chuỗi gồm N sao và k-1 vạch có C(N+k-1,k-1) cách chọn vị trí các vạch, nên đây là số nghiệm. Các biến có nhãn vì nhóm thứ i tương ứng xi.
Nếu mọi xi>=1, đặt yi=xi-1; khi đó yi>=0 và tổng yi=N-k. Số nghiệm dương là C(N-1,k-1) khi N>=k, bằng 0 khi N<k.

## Ví dụ có lời giải
Chia 7 viên giống nhau vào 3 hộp có tên, cho phép hộp rỗng: C(9,2)=36. Nếu mỗi hộp phải có ít nhất một viên, đặt mỗi biến trừ 1, còn 4 viên phân vào ba hộp: C(6,2)=15.

## Bài tập và lời giải
1. Có bao nhiêu nghiệm không âm x+y+z=4? Lời giải: đặt 4 sao và 2 vạch, được C(6,2)=15.
2. Có bao nhiêu nghiệm dương x+y+z=6? Lời giải: đặt yi=xi-1, tổng yi=3; số nghiệm không âm là C(5,2)=10.

Xem [cheatsheet](/cheatsheet/hsg11-sao-va-vach-chia/).
