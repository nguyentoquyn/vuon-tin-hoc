---
title: "Quy hoạch động theo giá trị trong bài toán ba lô"
summary: "Giữ trọng lượng nhỏ nhất đạt từng điểm khi sức chứa quá lớn."
grades: [12]
topic: "Quy hoạch động theo giá trị trong bài toán ba lô"
keywords: ["lớp 12","HSG Tin học","ICPC","Tối ưu quy hoạch động","knapsack","value DP"]
---

## Sau bài này

Giữ trọng lượng nhỏ nhất đạt từng điểm khi sức chứa quá lớn.

## Ý tưởng và điều kiện áp dụng

Với món 0/1 có giá trị nguyên không âm, đặt dp[v] là trọng lượng nhỏ nhất để đạt đúng tổng giá trị v. Khởi tạo dp[0]=0, các trạng thái khác vô cực. Duyệt v giảm khi thêm món giá trị g, cân nặng w, cập nhật dp[v]=min(dp[v],dp[v−g]+w) nếu trạng thái nguồn hữu hạn. Chọn v lớn nhất có dp[v]≤W. Thời gian O(n·Σg) và bộ nhớ O(Σg).

## Ví dụ có lời giải

Các món (khối lượng,điểm) là (6,3),(5,2),(2,1), W=7. Giá trị 4 đạt bằng 6+2=8, không được. Giá trị 3 đạt với hai món sau nặng 7 hoặc món đầu nặng 6, nên tối ưu 3.

## Luyện tập

1. Nếu W tăng lên 8 thì đạt giá trị lớn nhất là gì?
2. Khi nào không nên chọn trục giá trị?

## Đáp án

1. 4, chọn món (6,3) và (2,1). Tổng 5 phải nặng ít nhất 11.
2. Khi tổng giá trị lớn hơn hẳn sức chứa hoặc vượt bộ nhớ.

Xem [phiếu tra nhanh](/cheatsheet/icpc-dp-balo-theo-gia-tri/).
