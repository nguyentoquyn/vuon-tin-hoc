---
title: "Tìm hình chữ nhật có tổng lớn nhất không vượt K"
summary: "Nén giữa hai hàng rồi tìm cặp tổng tiền tố bằng tập có thứ tự."
grades: [12]
topic: "Tìm hình chữ nhật có tổng lớn nhất không vượt K"
keywords: ["lớp 12","HSG Tin học","ICPC","Bài tổng hợp HSG và ICPC","maximum submatrix","ordered prefix"]
---

## Sau bài này

Nén giữa hai hàng rồi tìm cặp tổng tiền tố bằng tập có thứ tự.

## Ý tưởng và điều kiện áp dụng

Chọn hàng trên và dưới, cộng mỗi cột trong dải thành dãy một chiều. Với tiền tố hiện tại P, muốn P−Q≤K nên cần Q≥P−K. Tìm tiền tố cũ nhỏ nhất thỏa bằng lower_bound để đạt tổng lớn nhất ở điểm kết thúc này. Khởi đầu với tiền tố 0 và chèn P sau khi hỏi. Duyệt mọi cặp hàng, dùng chiều ngắn làm hàng, cận O(min(R,C)²·max(R,C) log(max(R,C)+1)).

## Ví dụ có lời giải

Ma trận hàng [2,−1] và [3,4], K=6. Chọn cả hai hàng cho dãy [5,3]. Hai hình một cột có tổng 5 và 3, cả hai cột có tổng 8 vượt K. Các hình một hàng tốt nhất là 4, nên kết quả 5.

## Luyện tập

1. Nếu K=8 thì đạt được bao nhiêu?
2. Nếu lower_bound không tìm thấy giá trị nào thì làm gì?

## Đáp án

1. 8, chọn toàn ma trận.
2. Bỏ điểm kết thúc đó, vì chưa có tiền tố trước nào cho tổng không vượt K.

Xem [phiếu tra nhanh](/cheatsheet/icpc-matran-tong-lon-nhat-duoi-k/).
