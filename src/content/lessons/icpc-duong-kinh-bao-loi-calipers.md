---
title: "Rotating Calipers – Tìm hai đỉnh xa nhất của đa giác lồi"
summary: "Theo dõi đỉnh đối diện của mỗi cạnh bao lồi mà không quét lại từ đầu."
grades: [12]
topic: "Rotating Calipers – Tìm hai đỉnh xa nhất của đa giác lồi"
keywords: ["lớp 12","HSG Tin học","ICPC","Hình học tính toán","rotating calipers","convex diameter"]
---

## Sau bài này

Theo dõi đỉnh đối diện của mỗi cạnh bao lồi mà không quét lại từ đầu.

## Ý tưởng và điều kiện áp dụng

Cặp xa nhất nằm trên bao lồi. Với cạnh p_i→p_{i+1}, đẩy j khi diện tích tam giác với p_{j+1} lớn hơn với p_j. Trên bao lồi chuẩn hóa, j dịch theo vòng và không cần lùi khi i tiến. Thử khoảng cách bình phương từ hai đầu cạnh đến ứng viên đối diện. Nếu hai đỉnh cho cùng diện tích cực đại thì xét cả hai, để xử lý cạnh song song. Sau khi có bao lồi, lượt quét O(h).

## Ví dụ có lời giải

Hình chữ nhật 3×2 có hai đỉnh đối diện ở cùng độ cao với cạnh đáy. Xét cả hai ứng viên, các đường chéo có bình phương độ dài 3²+2²=13, lớn hơn mọi cạnh.

## Luyện tập

1. Nếu bao lồi chỉ có hai điểm thì làm gì?
2. Tại sao có thể so khoảng cách bình phương?

## Đáp án

1. Tính trực tiếp khoảng cách của hai điểm, không chạy vòng thước kẹp.
2. Căn bậc hai là hàm tăng trên số không âm, nên thứ tự không đổi.

Xem [phiếu tra nhanh](/cheatsheet/icpc-duong-kinh-bao-loi-calipers/).
