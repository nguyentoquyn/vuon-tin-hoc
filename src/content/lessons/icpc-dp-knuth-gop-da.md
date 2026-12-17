---
title: "Tối ưu Knuth cho bài toán gộp các đoạn kề nhau"
summary: "Thu hẹp khoảng điểm chia của DP đoạn nhờ tính đơn điệu của nghiệm tối ưu."
grades: [12]
topic: "Tối ưu Knuth cho bài toán gộp các đoạn kề nhau"
keywords: ["lớp 12","HSG Tin học","ICPC","Tối ưu quy hoạch động","Knuth optimization","interval DP"]
---

## Sau bài này

Thu hẹp khoảng điểm chia của DP đoạn nhờ tính đơn điệu của nghiệm tối ưu.

## Ý tưởng và điều kiện áp dụng

Với dp[l][r]=cost(l,r)+min(dp[l][k]+dp[k+1][r]), giả sử cost thỏa điều kiện bất đẳng thức tứ giác và đơn điệu theo bao hàm đoạn. Knuth cho opt[l][r−1]≤opt[l][r]≤opt[l+1][r] khi chọn quy tắc hòa nhất quán. Duyệt chiều dài tăng và chỉ thử k trong khoảng này sau khi chặn vào [l,r−1]. Tổng thời gian giảm từ O(n³) xuống O(n²). Chi phí tổng trọng số không âm của đoạn là ví dụ đáp ứng điều kiện.

## Ví dụ có lời giải

Với dãy [1,3,2], dp[0][1]=4 và dp[1][2]=5. Gộp cả đoạn tốn thêm 6. Hai ứng viên là 0+5+6=11 và 4+0+6=10, chọn k=1.

## Luyện tập

1. Ô dp[l][l] có giá trị gì khi một đống không cần gộp?
2. Có thể áp dụng Knuth cho mọi cost cho trước không?

## Đáp án

1. 0. Không có phép gộp nào.
2. Không. Cần chứng minh hoặc viện điều kiện đảm bảo opt đơn điệu.

Xem [phiếu tra nhanh](/cheatsheet/icpc-dp-knuth-gop-da/).
