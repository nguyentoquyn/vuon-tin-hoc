---
title: "Đếm cấu hình khác nhau khi quay được xem như nhau"
summary: "Đếm vòng nhị phân độ dài 4 khi các phép quay được xem như nhau."
grades: [11]
topic: "Tổ hợp HSG nâng cao"
keywords: ['lớp 11', 'HSG', 'tổ hợp', 'đếm']
---

## Mục tiêu
Đếm vòng nhị phân độ dài 4 khi các phép quay được xem như nhau.

## Mô hình
Burnside lấy trung bình số cấu hình được giữ nguyên bởi từng phép quay.

## Cách làm
Quay 0,1,2,3 bước cố định lần lượt 16,2,4,2 xâu; tổng 24 chia 4 được 6 vòng.

## Theo dấu
Quay 1 hoặc 3 bước chỉ giữ xâu toàn 0/toàn 1; quay 2 bước giữ mẫu abab.

## Vì sao đúng
Chia tổng điểm bất động cho 4 phép quay; không chia tổng 16 xâu cho 4 một cách máy móc.

## Độ phức tạp và điều kiện
Bài chỉ đồng nhất phép quay; nếu ảnh gương cũng đồng nhất thì phải tính thêm phản xạ. Liệt kê điểm bất động cho từng phép quay; Burnside là trung bình của các số đó.

## Luyện tập
1. Có bao nhiêu vòng nhị phân độ dài 4 theo phép quay?
2. Nếu thêm phép phản xạ, phép tính 6 còn dùng nguyên trạng không?

## Đáp án có giải thích
1. `6`.
2. Không; cần tính điểm bất động của nhóm quay và phản xạ.

Xem [cheatsheet](/cheatsheet/hsg11-burnside-dem-quy-doi-doi-xung/).