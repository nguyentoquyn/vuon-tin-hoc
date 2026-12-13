---
title: "Đếm mọi hình vuông toàn ô 1 trong ma trận"
summary: "Đếm mọi hình vuông toàn ô 1 bằng DP ở góc dưới phải."
grades: [11]
topic: "Quy hoạch động trên lưới"
keywords: ['lớp 11', 'HSG', 'quy hoạch động', 'ma trận nhị phân', 'hình vuông']
---

## Mục tiêu
Đếm mọi hình vuông toàn ô 1 bằng DP ở góc dưới phải.

## Bài toán và giả định
Cho ma trận R×C gồm 0 và 1. dp[i][j] là cạnh lớn nhất của hình vuông toàn 1 có ô dưới phải tại (i,j). Đây khác với bài chỉ tìm cạnh lớn nhất.

## Thiết kế
Nếu ô bằng 0 thì dp=0. Nếu ô bằng 1 ở biên thì dp=1; còn lại dp[i][j]=1+min(dp[i−1][j],dp[i][j−1],dp[i−1][j−1]). Tổng mọi dp đếm mọi hình vuông.

## Ví dụ từng bước
Ma trận [[1,1,0],[1,1,1]] cho dp [[1,1,0],[1,2,1]]. Tổng bằng 6: năm hình 1×1 và một hình 2×2.

## Vì sao đúng
Một hình vuông cạnh k kết thúc tại ô cần ba hình vuông cạnh k−1 phía trên, trái, chéo. Mỗi hình được đếm đúng tại góc dưới phải duy nhất; min giới hạn khả năng mở rộng.

## Độ phức tạp và biên
O(RC) thời gian và O(RC) bộ nhớ; có thể nén xuống O(C). Tổng số hình vuông không quá O(RC·min(R,C)). Ô 0 cho dp=0; ô biên 1 cho 1. Đếm mọi hình vuông khác với chỉ lấy max(dp).

## Bài tập
1. Đếm hình vuông toàn 1 trong [[1,1],[1,1]].
2. Nếu ô hiện tại là 0 thì dp bao nhiêu?

## Lời giải có giải thích
1. Có 5: bốn hình 1×1 và một hình 2×2; tổng dp=1+1+1+2.
2. 0 vì không hình vuông toàn 1 nào có thể kết thúc ở ô đó.

Xem [cheatsheet](/cheatsheet/hsg11-dp-hinh-chu-nhat-thanh-hinh-vuong/).
