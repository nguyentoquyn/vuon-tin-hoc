---
title: "Tra nhanh – Chọn các công việc không trùng giờ để tối đa hóa lợi nhuận"
summary: "Tra nhanh: Tối đa lợi nhuận từ các việc không chồng lấn bằng truy hồi chọn hoặc bỏ."
grades: [11]
topic: "Thiết kế quy hoạch động HSG"
keywords: ['lớp 11', 'HSG', 'quy hoạch động', 'lập lịch', 'chọn việc']
lesson: "hsg11-dp-doi-xung-phuong-an-bang-bieu-thuc-truy-hoi"
---

## Tra nhanh
- Mô hình: Mỗi việc có khoảng thời gian nửa kín [start,end) và lợi nhuận. Sắp theo end; dp[i] là lợi nhuận tối đa từ i việc đầu.
- Quy tắc: Với việc i, bỏ nó được dp[i−1]. Chọn nó thì cộng profit_i vào dp[p(i)], trong đó p(i) là số việc trước có end≤start_i. Do đó dp[i]=max(dp[i−1],profit_i+dp[p(i)]); tìm p bằng nhị phân.
- Trace: Các việc (start,end,profit): (1,3,5),(2,5,6),(4,6,5),(6,7,4). p lần lượt 0,0,1,3; dp lần lượt 5,6,10,14. Chọn việc 1,3,4; việc kết thúc lúc 6 nối được việc bắt đầu lúc 6.
- Lập luận: Tập tối ưu hoặc không chọn i, hoặc chọn i và chỉ ghép được các việc kết thúc trước start_i. Hai nhóm bao phủ mọi nghiệm; dp[p(i)] tối ưu phần tương thích trước đó.
- Chi phí: Sắp xếp O(n log n), tìm p cho từng việc O(n log n), DP O(n), bộ nhớ O(n).
- Biên cần kiểm: Theo quy ước nửa kín, end≤start cho phép nối đúng thời điểm. Nếu đề tính cả hai đầu khoảng, điều kiện tương thích có thể đổi thành end<start.

Ôn [bài học](/bai-hoc/hsg11-dp-doi-xung-phuong-an-bang-bieu-thuc-truy-hoi/).
