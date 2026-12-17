---
title: "Cắt nhánh khi tổng còn lại không thể đạt mục tiêu"
summary: "Cắt nhánh subset sum bằng cận tổng khả dụng."
grades: [11]
topic: "Tìm kiếm cấu hình HSG"
keywords: ['lớp 11', 'HSG', 'tìm kiếm', 'tối ưu']
---

## Mục tiêu
Cắt nhánh subset sum bằng cận tổng khả dụng.

## Mô hình
Với số không âm dùng tối đa một lần, cận trên nhánh là tổng hiện tại cộng mọi giá trị chưa xét.

## Cách làm
Cắt nếu tổng đã vượt T, hoặc tổng hiện tại cộng suffix còn lại vẫn nhỏ hơn T.

## Theo dấu
Cần T=20; đã chọn 8, các số còn lại cộng tối đa 9, nên cận 17 và nhánh vô nghiệm.

## Vì sao đúng
Cận đúng vì mỗi phần tử còn lại chỉ có thể đóng góp nhiều nhất chính giá trị của nó.

## Độ phức tạp và điều kiện
Tính suffix sums O(n); kiểm tra cận O(1) tại mỗi nút. Số âm hoặc dùng lại phần tử làm cận và điều kiện cắt thay đổi.

## Luyện tập
1. T=15, hiện 6, tổng số còn lại tối đa 8. Tiếp tục không?
2. T=15, hiện 18. Cắt được không?

## Đáp án có giải thích
1. Không; cận 14 không đạt 15.
2. Có; đã vượt tổng cần đúng.

Xem [cheatsheet](/cheatsheet/hsg11-cat-nhanh-khi-khong-the-dat-muc-tieu/).