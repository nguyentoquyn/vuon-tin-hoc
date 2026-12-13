---
title: "Đếm số lần mỗi tiền tố xuất hiện trong chuỗi"
summary: "Gộp đóng góp của các tiền tố theo cây liên kết thất bại."
grades: [12]
topic: "Đếm số lần mỗi tiền tố xuất hiện trong chuỗi"
keywords: ["lớp 12","HSG Tin học","ICPC","Chuỗi nâng cao","prefix function","failure tree"]
---

## Sau bài này

Gộp đóng góp của các tiền tố theo cây liên kết thất bại.

## Ý tưởng và điều kiện áp dụng

Cho π[i] là độ dài tiền tố thực sự dài nhất cũng là hậu tố của S[0..i]. Các tiền tố kết thúc một vị trí chính là chuỗi liên kết từ tiền tố toàn phần tại vị trí đó về 0. Khởi tạo count[L]=1 cho mỗi độ dài L từ 1 đến n để đếm tiền tố tại đầu chuỗi. Duyệt L từ n xuống 1, cộng count[L] vào count[π[L−1]]. Không cần đọc count[0]. Thời gian O(n) kể cả dựng π.

## Ví dụ có lời giải

Với ababa, π=[0,0,1,2,3]. Độ dài 5 đóng góp cho 3, độ dài 3 dồn vào 1. Tiền tố a xuất hiện 3 lần, ab 2 lần, aba 2 lần, abab 1 lần, ababa 1 lần.

## Luyện tập

1. Tiền tố aa của aaaa xuất hiện mấy lần?
2. Có được bỏ những lần xuất hiện chồng vị trí không?

## Đáp án

1. 3, bắt đầu tại 0,1,2.
2. Không nếu đề đếm mọi lần xuất hiện. Chồng lấn được tính theo vị trí kết thúc khác nhau.

Xem [phiếu tra nhanh](/cheatsheet/icpc-kmp-dem-xuat-hien-tien-to/).
