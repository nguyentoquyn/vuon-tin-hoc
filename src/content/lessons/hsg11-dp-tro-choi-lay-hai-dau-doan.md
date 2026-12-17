---
title: "Trò chơi lấy số ở hai đầu dãy – Chiến thuật tối ưu"
summary: "Phân tích trò chơi lấy hai đầu bằng DP chênh lệch điểm."
grades: [11]
topic: "Quy hoạch động HSG"
keywords: ['lớp 11', 'HSG', 'quy hoạch động', 'lập trình thi đấu']
---

## Mục tiêu
Phân tích trò chơi lấy hai đầu bằng DP chênh lệch điểm.

## Bài toán và giả định
Hai người lần lượt lấy số ở đầu trái hoặc phải của dãy; cả hai chơi tối ưu. dp[l][r] là điểm người sắp đi hiện tại trừ điểm đối thủ tối đa có thể đảm bảo trên đoạn l..r.

## Thiết kế
Nếu lấy a[l], chênh lệch là a[l]−dp[l+1][r]. Nếu lấy a[r], chênh lệch là a[r]−dp[l][r−1]. Chọn max; dp[i][i]=a[i].

## Ví dụ từng bước
Với [4,7,2], dp[4,7]=max(4−7,7−4)=3; dp[7,2]=5. Toàn dãy dp=max(4−5,2−3)=−1. Tổng 13 nên người đầu được (13−1)/2=6, người sau 7.

## Vì sao đúng
Sau lượt đầu đối thủ tối ưu hóa chênh lệch của họ; nhìn từ người hiện tại, phần đó bị trừ khỏi số vừa lấy. Hai đầu mút bao phủ mọi nước hợp lệ.

## Độ phức tạp và biên
O(n²) trạng thái, O(1) mỗi trạng thái: O(n²) thời gian và bộ nhớ. Duyệt đoạn theo độ dài tăng. Giả sử điểm nguyên để đổi chênh lệch sang điểm. Với n=0 quy ước chênh lệch 0. Chỉ được lấy hai đầu mút.

## Bài tập
1. Với [3,9], người đầu có thể đảm bảo chênh lệch nào?
2. Ai thắng khi cả hai chơi tối ưu với [4,7,2]?

## Lời giải có giải thích
1. Lấy 9, đối thủ lấy 3; chênh lệch 6, bằng max(3−9,9−3).
2. Người sau thắng 7–6 vì chênh lệch người đầu trừ người sau là −1.

Xem [cheatsheet](/cheatsheet/hsg11-dp-tro-choi-lay-hai-dau-doan/).
