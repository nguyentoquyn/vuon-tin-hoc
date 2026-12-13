---
title: "Chọn dấu cho các bước để đạt độ dịch mục tiêu"
summary: "Chuyển chọn dấu của các bước thành subset sum."
grades: [11]
topic: "Kiến tạo và tìm kiếm HSG"
keywords: ['lớp 11', 'HSG', 'kiến tạo', 'lập trình thi đấu']
---

## Mục tiêu
Chuyển chọn dấu của các bước thành subset sum.

## Mô hình
Gọi P là tổng bước và X là tổng các bước chọn đi phải. Độ dịch T=X−(P−X)=2X−P, nên X=(P+T)/2.

## Cách làm
Chọn tập con tổng X đi phải, các bước khác đi trái. Trước khi DP, kiểm tra |T|≤P và P+T chẵn.

## Theo dấu
Bước 2,3,5 có P=10; muốn T=4 thì X=7. Chọn 2 và 5 đi phải, 3 đi trái: 2−3+5=4.

## Vì sao đúng
Điều kiện biên là cần chứ chưa đủ; subset sum có thể không có tập con X.

## Độ phức tạp và điều kiện
DP subset sum tốn O(nP) thời gian và O(P) bộ nhớ với tổng bước nguyên nhỏ. Mỗi bước chỉ được dùng một lần; cho phép lặp lại là bài toán khác.

## Luyện tập
1. Các bước 1,4 muốn T=3. Cần tập đi phải có tổng bao nhiêu?
2. Các bước 2,6 có thể đạt T=3 không?

## Đáp án có giải thích
1. X=(5+3)/2=4; chọn bước 4.
2. Không; P+T=11 lẻ.

Xem [cheatsheet](/cheatsheet/hsg11-chon-dau-buoc-de-dat-do-dich/).