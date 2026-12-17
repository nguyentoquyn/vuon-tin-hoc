---
title: "Chọn các công việc không trùng giờ để tối đa hóa lợi nhuận"
summary: "Tối đa lợi nhuận từ các việc không chồng lấn bằng truy hồi chọn hoặc bỏ."
grades: [11]
topic: "Thiết kế quy hoạch động HSG"
keywords: ['lớp 11', 'HSG', 'quy hoạch động', 'lập lịch', 'chọn việc']
---

## Mục tiêu
Tối đa lợi nhuận từ các việc không chồng lấn bằng truy hồi chọn hoặc bỏ.

## Bài toán và giả định
Mỗi việc có khoảng thời gian nửa kín [start,end) và lợi nhuận. Sắp theo end; dp[i] là lợi nhuận tối đa từ i việc đầu.

## Thiết kế
Với việc i, bỏ nó được dp[i−1]. Chọn nó thì cộng profit_i vào dp[p(i)], trong đó p(i) là số việc trước có end≤start_i. Do đó dp[i]=max(dp[i−1],profit_i+dp[p(i)]); tìm p bằng nhị phân.

## Ví dụ từng bước
Các việc (start,end,profit): (1,3,5),(2,5,6),(4,6,5),(6,7,4). p lần lượt 0,0,1,3; dp lần lượt 5,6,10,14. Chọn việc 1,3,4; việc kết thúc lúc 6 nối được việc bắt đầu lúc 6.

## Vì sao đúng
Tập tối ưu hoặc không chọn i, hoặc chọn i và chỉ ghép được các việc kết thúc trước start_i. Hai nhóm bao phủ mọi nghiệm; dp[p(i)] tối ưu phần tương thích trước đó.

## Độ phức tạp và biên
Sắp xếp O(n log n), tìm p cho từng việc O(n log n), DP O(n), bộ nhớ O(n). Theo quy ước nửa kín, end≤start cho phép nối đúng thời điểm. Nếu đề tính cả hai đầu khoảng, điều kiện tương thích có thể đổi thành end<start.

## Bài tập
1. Với bốn việc ở ví dụ, lợi nhuận lớn nhất là bao nhiêu?
2. Việc trước kết thúc lúc 6, việc sau bắt đầu lúc 6. Chúng tương thích không?

## Lời giải có giải thích
1. 14 từ các việc 1,3,4; 5+5+4=14.
2. Có theo khoảng nửa kín vì end≤start; dùng chung mốc 6 không tạo thời gian chồng lấn.

Xem [cheatsheet](/cheatsheet/hsg11-dp-doi-xung-phuong-an-bang-bieu-thuc-truy-hoi/).
