---
title: "Lazy propagation – Cập nhật đoạn bằng phép nhân và cộng"
summary: "Ghép phép nhân cộng theo đúng thứ tự rồi cập nhật tổng bằng độ dài đoạn."
grades: [12]
topic: "Lazy propagation – Cập nhật đoạn bằng phép nhân và cộng"
keywords: ["lớp 12","HSG Tin học","ICPC","Cấu trúc dữ liệu thi đấu","lazy propagation","affine"]
---

## Sau bài này

Ghép phép nhân cộng theo đúng thứ tự rồi cập nhật tổng bằng độ dài đoạn.

## Ý tưởng và điều kiện áp dụng

Phép f(x)=ax+b tác động đoạn dài len có tổng S thành aS+b·len. Nếu nhãn cũ là g(x)=cx+d, nhãn mới là f(g(x))=acx+ad+b, vì phép mới đến sau. Đẩy nhãn xuống hai con trước khi chia đoạn. Dùng phần tử đơn vị x↦x cho nhãn rỗng. Cập nhật và truy vấn đoạn mất O(log n), có thể làm modulo nếu đề yêu cầu.

## Ví dụ có lời giải

Đoạn [1,2,3] có tổng 6. Áp dụng x↦2x+1 cho tổng 15. Áp dụng tiếp x↦3x−2 cho tổng 39. Nhãn gộp là x↦6x+1 và cho ra đúng 6·6+3=39.

## Luyện tập

1. Nếu áp dụng hai phép ngược thứ tự, nhãn là gì?
2. Phép đặt mọi phần tử thành c có biểu diễn affine không?

## Đáp án

1. 2(3x−2)+1=6x−3.
2. Có, dùng a=0 và b=c.

Xem [phiếu tra nhanh](/cheatsheet/icpc-cay-doan-nhan-affine/).
