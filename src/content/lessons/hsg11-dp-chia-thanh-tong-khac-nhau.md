---
title: "Phân tích số thành tổng các số nguyên dương khác nhau"
summary: "Đếm phân hoạch thành số hạng dương đôi một khác nhau bằng DP 0/1."
grades: [11]
topic: "Quy hoạch động tổ hợp"
keywords: ['lớp 11', 'HSG', 'quy hoạch động', 'phân hoạch', 'số hạng khác nhau']
---

## Mục tiêu
Đếm phân hoạch thành số hạng dương đôi một khác nhau bằng DP 0/1.

## Bài toán và giả định
Đếm cách viết n thành tổng không xét thứ tự của các số nguyên dương khác nhau. Mỗi giá trị i được dùng nhiều nhất một lần.

## Thiết kế lập luận
dp[s] là số cách tạo tổng s từ các số đã xét; dp[0]=1. Với mỗi i từ 1 tới n, cập nhật s giảm từ n xuống i: dp[s]+=dp[s−i]. Duyệt giảm để i không bị dùng lại.

## Ví dụ từng bước
Với n=5, các tập số hạng là {5},{4,1},{3,2}, nên đáp án 3. Vòng i dùng mỗi giá trị nhiều nhất một lần; chẳng hạn i=2 thêm cách tạo 3 từ 1+2, rồi i=3 thêm 2+3 cho tổng 5.

## Vì sao đúng
Mỗi phân hoạch dùng i hoặc không dùng i. Hai nhóm rời nhau; nhóm dùng i còn một phân hoạch của s−i từ giá trị nhỏ hơn. Cập nhật giảm giữ đúng các trạng thái chưa dùng i.

## Độ phức tạp và biên
Có O(n²) cập nhật và O(n) bộ nhớ. Số phân hoạch có thể lớn; dùng kiểu số lớn hoặc modulo theo đề. n=0 có một phân hoạch rỗng. Cập nhật s tăng sẽ cho phép dùng một số hạng nhiều lần, làm đổi bài toán sang phân hoạch không giới hạn.

## Bài tập
1. Có bao nhiêu phân hoạch của 5 thành số hạng khác nhau?
2. Liệt kê số phân hoạch của 6 thành số hạng khác nhau.

## Lời giải có giải thích
1. Có 3: 5, 4+1, 3+2. Không được tính 2+2+1 vì lặp số hạng.
2. Có 4: 6, 5+1, 4+2, 3+2+1.

Xem [cheatsheet](/cheatsheet/hsg11-dp-chia-thanh-tong-khac-nhau/).
