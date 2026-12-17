---
title: "Vì sao trung bình cộng làm tổng bình phương sai lệch nhỏ nhất?"
summary: "Đồng nhất thức bình phương cho thấy tổng (x_i-t)^2 nhỏ nhất tại trung bình cộng của dữ liệu."
grades: [11]
topic: "Tối ưu đại số HSG"
keywords: ["lớp 11", "HSG", "tối ưu", "đại số"]
---

## Mục tiêu
Tìm t thực tối ưu tổng bình phương sai lệch và tính nhanh giá trị nhỏ nhất mà không phải thử nhiều t.

## Chứng minh bằng hoàn thành bình phương
Đặt μ=(Σx_i)/n. Ta có
Σ(x_i-t)² = Σ(x_i-μ)² + n(t-μ)²,
vì Σ(x_i-μ)=0 làm mất số hạng chéo. Số hạng đầu không phụ thuộc t, số hạng sau không âm và bằng 0 đúng khi t=μ. Do đó trung bình là nghiệm tối ưu duy nhất trên số thực. Nếu t bị buộc nguyên, một trong các số nguyên gần μ nhất tối ưu; nếu miền rời rạc khác, cần kiểm tra các ứng viên gần μ.

## Ví dụ có lời giải
Với 1,3,8, μ=4. Tổng tại t=4 là 9+1+16=26. Tại t=3, tổng 4+0+25=29; đồng nhất thức cho 26+3(3-4)²=29.

## Bài tập và lời giải
1. Tìm t tối ưu cho 2,4,6. Lời giải: μ=4; tổng bình phương là 4+0+4=8.
2. Với 0,2, t=1 cho tổng 2. Chứng minh không t nào tốt hơn. Lời giải: μ=1 và công thức tách tổng thành Σ(x_i-1)²+2(t-1)²; số hạng cộng thêm luôn không âm.

Xem [cheatsheet](/cheatsheet/hsg11-trung-binh-toi-uu-tong-binh-phuong/).
