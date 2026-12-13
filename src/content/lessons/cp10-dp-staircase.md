---
title: "Quy hoạch động đếm cách leo cầu thang"
summary: "Đếm cách lên n bậc khi mỗi lượt đi 1 hoặc 2 bậc bằng trạng thái và công thức truy hồi."
grades: [10]
topic: "Lập trình thi đấu · Quy hoạch động cơ bản"
keywords: ["C++17", "quy hoạch động", "DP một chiều", "truy hồi", "cầu thang"]
---

## Mục tiêu

- Định nghĩa trạng thái và cơ sở đúng cho n=0.
- Tính trạng thái từ các bài toán nhỏ hơn theo thứ tự tăng.

## Giải thích

Giả sử mỗi bước đi lên 1 hoặc 2 bậc, và thứ tự các bước tạo thành cách khác nhau. Đặt dp[i] là số cách lên đúng i bậc. Cơ sở dp[0]=1 (một cách không đi bước nào); với i≥1, cách cuối cùng dài 1 hoặc 2 bậc, nên dp[i]=dp[i−1]+dp[i−2], trong đó dp[−1] được xem là 0.

Tính từ thấp lên cao để các trạng thái cần dùng đã có. Dùng O(n) thời gian và O(n) bộ nhớ; chỉ giữ hai trạng thái gần nhất có thể giảm bộ nhớ xuống O(1). Số cách tăng nhanh, nên phải dùng modulo hoặc kiểu lớn nếu n vượt giới hạn của long long.

## Ví dụ minh họa

Với n=3, dp[0]=1, dp[1]=1, dp[2]=2 và dp[3]=3. Ba cách là 1+1+1, 1+2 và 2+1.

~~~cpp
long long soCach(int n) {
    std::vector<long long> dp(n + 1, 0);
    dp[0] = 1;
    for (int i = 1; i <= n; ++i) {
        dp[i] = dp[i - 1];
        if (i >= 2) dp[i] += dp[i - 2];
    }
    return dp[n];
}
~~~

## Luyện tập

1. Theo định nghĩa này, dp[0] bằng bao nhiêu và vì sao?
2. Tính số cách cho n=4 bằng công thức truy hồi.

### Đáp án có giải thích

1. dp[0]=1 vì có đúng một dãy bước rỗng để lên 0 bậc; cơ sở này giúp công thức tính dp[1].
2. dp[1]=1, dp[2]=2, dp[3]=3, dp[4]=5. Kết quả là 5 cách.

[Mở cheatsheet của bài](/cheatsheet/cp10-dp-staircase/)