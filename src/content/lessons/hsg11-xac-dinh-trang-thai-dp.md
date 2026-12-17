---
title: "Quy hoạch động cho bài toán nhảy từ 1 đến 5 bước"
summary: "Đặt trạng thái là chi phí nhỏ nhất tới vị trí i, rồi xét mọi bước nhảy hợp lệ từ một đến năm."
grades: [11]
topic: "Thiết kế quy hoạch động HSG"
keywords: ["lớp 11", "HSG", "quy hoạch động", "trạng thái"]
---

## Mục tiêu
Viết nghĩa trạng thái trước công thức, liệt kê đầy đủ mọi bước chuyển và chứng minh mỗi trạng thái chỉ cần nhớ thông tin đã định nghĩa.

## Trạng thái và truy hồi
Có các vị trí 0..N. Bắt đầu ở 0 với dp[0]=0. Mỗi lần được đi 1,2,3,4 hoặc 5 vị trí; khi đặt chân vào i>0 phải trả chi phí c_i. Định nghĩa dp[i] là chi phí nhỏ nhất để tới i. Bước cuối phải từ một trong năm vị trí trước đó, nên
dp[i]=c_i+min{dp[i-1],dp[i-2],dp[i-3],dp[i-4],dp[i-5]},
chỉ xét dp[j] với j>=0. Mỗi đường đi tới i có đúng một vị trí ngay trước i; bỏ bước cuối đưa về một tiền nhiệm trong tập này. Ngược lại, nối bước hợp lệ từ tiền nhiệm tạo một đường tới i, nên truy hồi đủ và đúng. Hai lịch sử tới cùng vị trí có cùng lựa chọn tương lai vì chi phí tương lai chỉ phụ thuộc vị trí hiện tại; vì vậy trạng thái không thiếu thông tin.

## Ví dụ có lời giải
Cho chi phí c1..c6 lần lượt 2,5,1,4,3,2. Ta có dp0=0, dp1=2, dp2=5, dp3=1, dp4=4, dp5=3, dp6=3. Tại i=6, cả năm tiền nhiệm 5,4,3,2,1 đều hợp lệ; min là dp3=1, nên đường tối ưu có thể đi 0->3->6 với chi phí c3+c6=1+2=3.

## Bài tập và lời giải
1. Nếu chỉ được bước 1,2,3 thì các tiền nhiệm của i là gì? Lời giải: i-1,i-2,i-3 khi chỉ số không âm; các chuyển 4 và 5 phải bỏ vì không hợp luật.
2. Vì sao không đủ dùng dp[i] là chi phí riêng của bước cuối? Lời giải: hai đường đến cùng i có thể đã trả chi phí trước khác nhau; cần lưu tổng tối ưu tới i để so sánh đường hoàn chỉnh.

Xem [cheatsheet](/cheatsheet/hsg11-xac-dinh-trang-thai-dp/).
