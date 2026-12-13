---
title: "Tối ưu hàm tuyến tính bằng bao lồi với deque"
summary: "Bỏ đường không thể tối ưu và tiến đầu hàng theo thứ tự truy vấn."
grades: [12]
topic: "Tối ưu hàm tuyến tính bằng bao lồi với deque"
keywords: ["lớp 12","HSG Tin học","ICPC","Cấu trúc dữ liệu thi đấu","convex hull trick","deque"]
---

## Sau bài này

Bỏ đường không thể tối ưu và tiến đầu hàng theo thứ tự truy vấn.

## Ý tưởng và điều kiện áp dụng

Với truy vấn min và hệ số góc được thêm theo thứ tự giảm, các đường tốt nhất được dùng lần lượt khi x tăng. Bỏ đường giữa b của a,b,c nếu giao điểm a–b không nhỏ hơn giao điểm b–c. So sánh bằng tích chéo trong kiểu đủ rộng để tránh sai số. Với các đường cùng hệ số góc, chỉ giữ tung độ gốc nhỏ nhất. Khi x hỏi không giảm, bỏ đầu nếu đường kế cho kết quả không lớn hơn đầu. Tổng O(n+q) thao tác.

## Ví dụ có lời giải

Thêm y=3x, y=2x+3, y=x+4. Giao a–b ở x=3, b–c ở x=1, nên bỏ đường giữa. Ở x=0 chọn 3x, ở x=4 chọn x+4.

## Luyện tập

1. Đường y=3x+1 có cần giữ nếu đã có y=3x không?
2. Nếu truy vấn x có thể giảm sau đó, còn được xóa đầu vĩnh viễn không?

## Đáp án

1. Không cho truy vấn min. Nó lớn hơn 1 tại mọi x.
2. Không. Dùng tìm kiếm trên bao lồi cố định hoặc cấu trúc hỗ trợ thứ tự bất kỳ.

Xem [phiếu tra nhanh](/cheatsheet/icpc-cht-deque-doan-thang/).
