---
title: "Tính tổng Minkowski của hai đa giác lồi"
summary: "Trộn hai dãy vectơ cạnh theo góc để dựng bao lồi của tổng điểm."
grades: [12]
topic: "Tính tổng Minkowski của hai đa giác lồi"
keywords: ["lớp 12","HSG Tin học","ICPC","Hình học tính toán","Minkowski sum","convex polygon"]
---

## Sau bài này

Trộn hai dãy vectơ cạnh theo góc để dựng bao lồi của tổng điểm.

## Ý tưởng và điều kiện áp dụng

Với hai đa giác lồi theo chiều ngược kim đồng hồ và không có cạnh 0, chọn đỉnh bắt đầu thấp nhất theo y rồi theo x. Điểm bắt đầu kết quả là tổng hai đỉnh đầu. Trộn dãy vectơ cạnh theo góc cực, cộng hai vectơ cùng hướng khi gặp đồng thời. Mỗi bước nối thêm một vectơ cạnh vào đường bao kết quả. Sau chuẩn hóa, chi phí O(n+m).

## Ví dụ có lời giải

P là hình chữ nhật 2×1 và Q là hình chữ nhật 1×3, cả hai có góc trái dưới ở gốc. Cạnh ngang cùng hướng cộng độ dài 2+1=3, cạnh đứng cộng 1+3=4. Tổng là hình chữ nhật 3×4.

## Luyện tập

1. P+Q có thay đổi nếu dịch Q sang phải 5 đơn vị không?
2. Chỉ kiểm tích chéo bằng 0 có đủ để gộp hai cạnh không?

## Đáp án

1. Toàn bộ P+Q cũng dịch sang phải 5 đơn vị, còn các vectơ cạnh giữ nguyên.
2. Chưa. Hai vectơ đối hướng cũng có tích chéo 0, nên cần kiểm chúng cùng hướng.

Xem [phiếu tra nhanh](/cheatsheet/icpc-minkowski-gop-canh-bao-loi/).
