---
title: "Đếm mọi cách viết n thành tổng số dương có thứ tự"
summary: "Mỗi tổng có thứ tự các phần dương tương ứng một cách đặt vạch vào khe giữa n đơn vị, nên có 2^(n-1) cách."
grades: [11]
topic: "Tổ hợp và phân hoạch có thứ tự HSG"
keywords: ["lớp 11", "HSG", "tổ hợp", "composition"]
---

## Mục tiêu
Đếm các composition của n, tức cách viết n thành tổng các số nguyên dương trong đó thứ tự các số hạng được phân biệt.

## Song ánh với vị trí cắt
Viết n đơn vị liên tiếp thành một hàng. Có n-1 khe nội bộ; ở mỗi khe chọn cắt hoặc không cắt. Mỗi mẫu cắt tạo một tổng theo thứ tự, và ngược lại các tổng xác định chính xác vị trí cắt. Vì mỗi khe có hai lựa chọn, số composition của n là 2^(n-1), với n>=1. Đây là bài toán đếm mọi số lượng phần, không cố định k. Nếu cố định k số hạng, cần chọn đúng k-1 khe, được C(n-1,k-1); đây là lớp con của công thức trên, khác với sao-vạch đếm nghiệm không âm theo biến có nhãn.

## Ví dụ có lời giải
Với n=4, ba khe sau mỗi dấu 1 có 2^3=8 mẫu. Ví dụ cắt sau khe 1 và 3 cho 1+2+1; cắt cả ba khe cho 1+1+1+1. Thống kê theo số phần: 1 cách có một phần, 3 có hai phần, 3 có ba phần, 1 có bốn phần; tổng là 8.

## Bài tập và lời giải
1. Có bao nhiêu cách viết 5 thành tổng số dương có thứ tự? Lời giải: có 4 khe, mỗi khe cắt/không cắt, nên 2^4=16.
2. Trong các cách viết 6 thành tổng đúng ba số dương có thứ tự, có bao nhiêu? Lời giải: cần đặt hai vạch trong năm khe, nên C(5,2)=10.

Xem [cheatsheet](/cheatsheet/hsg11-phan-tich-thanh-so-hang-duong/).
