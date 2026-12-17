---
title: "Chọn thứ tự nhân ma trận để giảm số phép tính"
summary: "Tìm thứ tự đặt ngoặc ít phép nhân nhất bằng DP trên khoảng ma trận."
grades: [11]
topic: "Quy hoạch động khoảng"
keywords: ['lớp 11', 'HSG', 'quy hoạch động', 'lập trình thi đấu']
---

## Mục tiêu
Tìm thứ tự đặt ngoặc ít phép nhân nhất bằng DP trên khoảng ma trận.

## Bài toán và giả định
Có n ma trận A_i kích thước p[i−1]×p[i]. Giữ nguyên thứ tự nhân. dp[i][j] là số phép nhân vô hướng ít nhất để tính A_i…A_j; dp[i][i]=0.

## Thiết kế lập luận
Phép nhân cuối tách tại k: dp[i][k]+dp[k+1][j]+p[i−1]p[k]p[j]. Lấy min với i≤k<j. Công thức chính xác: dp[i][j] = min_{k=i}^{j−1}(dp[i][k]+dp[k+1][j]+p[i−1]p[k]p[j]).

## Ví dụ từng bước
Kích thước 10×30, 30×5, 5×60: (A1A2) tốn 10·30·5=1500, rồi 10·5·60=3000, tổng 4500. A1(A2A3) tốn 9000+18000=27000; chọn cách đầu.

## Vì sao đúng
Mọi cách đặt ngoặc có duy nhất phép nhân cuối và điểm tách k. Hai chuỗi con phải tối ưu; nếu một vế chưa tối ưu, thay bằng vế tốt hơn giảm tổng. Thử tất cả k nên tìm min.

## Độ phức tạp và biên
Có O(n²) khoảng và O(n) điểm tách mỗi khoảng: O(n³) thời gian, O(n²) bộ nhớ. Chỉ tối ưu số phép nhân, không đổi thứ tự. Dùng kiểu số đủ rộng cho tích kích thước; mọi dp[i][i]=0.

## Bài tập
1. Hai ma trận 5×10 và 10×3 cần bao nhiêu phép nhân vô hướng?
2. Khi tính dp[i][j], k chạy trong miền nào?

## Lời giải có giải thích
1. Chỉ một thứ tự: 5·10·3=150.
2. k=i,…,j−1; cần các khoảng con và cơ sở dp[i][i]=0.

Xem [cheatsheet](/cheatsheet/hsg11-dp-chuoi-ma-tran/).
