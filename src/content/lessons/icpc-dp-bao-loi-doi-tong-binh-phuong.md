---
title: "Tối ưu quy hoạch động có chi phí bậc hai bằng đường thẳng"
summary: "Khai triển bình phương để tách phần phụ thuộc chỉ số cũ và truy vấn mới."
grades: [12]
topic: "Tối ưu quy hoạch động có chi phí bậc hai bằng đường thẳng"
keywords: ["lớp 12","HSG Tin học","ICPC","Tối ưu quy hoạch động","convex hull trick","quadratic DP"]
---

## Sau bài này

Khai triển bình phương để tách phần phụ thuộc chỉ số cũ và truy vấn mới.

## Ý tưởng và điều kiện áp dụng

Với dp[i]=min_j(dp[j]+(S_i−S_j)²+C), khai triển thành S_i²+C+min_j((−2S_j)·S_i+dp[j]+S_j²). Mỗi j sinh một đường có hệ số góc −2S_j và hệ số tự do dp[j]+S_j². Hỏi tại x=S_i trước rồi mới chèn đường từ i để giữ j<i. Nếu S không giảm, có thể dùng deque bao lồi với dốc giảm. Nếu không, cân nhắc Li Chao.

## Ví dụ có lời giải

S₀=0,S₁=2,S₂=5,C=1. dp[1]=5, nên đường j=1 là y=−4x+9. Tại x=5, so đường 0 cho 0 với đường 1 cho −11. dp[2]=25+1−11=15.

## Luyện tập

1. Nếu chèn j=i trước khi hỏi, có thể mắc lỗi gì?
2. Nếu S có giá trị giảm, dùng deque dốc đơn điệu luôn được không?

## Đáp án

1. Dùng điểm chia i vốn không được phép và tạo phụ thuộc dp[i] vào chính nó.
2. Không. Cần cấu trúc chấp nhận thứ tự chèn hoặc hỏi bất kỳ.

Xem [phiếu tra nhanh](/cheatsheet/icpc-dp-bao-loi-doi-tong-binh-phuong/).
