---
title: "Chọn trạng thái cơ sở DP theo đúng ý nghĩa"
summary: "Khởi tạo DP đếm và DP tối ưu bằng trạng thái rỗng hoặc trạng thái không thể đạt phù hợp với định nghĩa."
grades: [11]
topic: "Thiết kế quy hoạch động HSG"
keywords: ["lớp 11", "HSG", "quy hoạch động", "trạng thái"]
---

## Mục tiêu
Viết điều kiện đầu từ ý nghĩa trạng thái, phân biệt số cách bằng 0 với chi phí không thể đạt, và kiểm tra chúng qua truy hồi.

## Quy tắc cơ sở
Nếu dp[s] đếm số cách tạo tổng s, dp[0]=1 vì có đúng một cách chọn tập rỗng; tổng dương chưa xét nhận 0. Nếu dp[s] là chi phí nhỏ nhất, dp[0]=0 và trạng thái chưa đạt nhận INF. Đây là các phần tử trung hòa khác nhau: phép cộng đếm cần 0 cho trạng thái không có cách, còn phép min cần INF để một phương án hợp lệ luôn thắng.

## Chứng minh qua truy hồi
Mỗi cấu hình không rỗng được phân loại theo lựa chọn cuối; bỏ lựa chọn đó đưa ta đến một trạng thái tiền nhiệm. Trường hợp còn lại là cấu hình rỗng, nên cơ sở phải mô tả đúng nó. Khởi tạo dp[0]=0 trong bài đếm sẽ khiến mọi lần cộng số cách vẫn bằng 0; khởi tạo tất cả ô bằng 1 tạo ra nghiệm giả. Khi cài đặt tối thiểu hóa, không cộng chi phí vào INF nếu có thể tràn số.

## Ví dụ có lời giải
Dùng xu 2 và 3 để tạo tổng 6, với từng loại xu được dùng tùy ý. Khởi tạo dp[0]=1. Sau xu 2, các tổng 0,2,4,6 có một cách. Thêm xu 3: dp[3]=1, dp[5]=1, dp[6]=2 vì có 3+3 hoặc 2+2+2. Nếu bắt đầu bằng dp[0]=0, hai cách cuối không được sinh ra.

## Bài tập và lời giải
1. dp[v] đếm số đường từ đỉnh nguồn s đến v. Cơ sở là gì? Lời giải: dp[s]=1 biểu diễn đường rỗng; các đỉnh khác khởi tạo 0 trước khi xét cạnh.
2. Tìm số xu ít nhất cho tổng T. Vì sao dp[T] chưa biết không nên bằng 0? Lời giải: 0 sẽ bị hiểu là đã đạt miễn phí; dùng INF để đánh dấu chưa có lời giải.

Xem [cheatsheet](/cheatsheet/hsg11-khoi-tao-trang-thai-co-so-dp/).
