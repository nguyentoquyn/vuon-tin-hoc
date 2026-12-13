---
title: "Chọn tập đóng có tổng trọng số lớn nhất"
summary: "Mô hình hóa điều kiện chọn kèm bằng lát cắt nhỏ nhất."
grades: [12]
topic: "Chọn tập đóng có tổng trọng số lớn nhất"
keywords: ["lớp 12","HSG Tin học","ICPC","Luồng mạng và ghép cặp","maximum closure","tối ưu đồ thị"]
---

## Sau bài này

Mô hình hóa điều kiện chọn kèm bằng lát cắt nhỏ nhất.

## Ý tưởng và điều kiện áp dụng

Một tập đóng thỏa u được chọn thì mọi v với cung u→v cũng được chọn. Với w(u)>0, nối s→u dung lượng w(u). Với w(u)<0, nối u→t dung lượng −w(u). Cung ràng buộc có dung lượng M lớn hơn tổng trọng số dương P, vì cắt chọn rỗng đã có giá trị P. Phía nguồn của lát cắt tối ưu là tập đóng. Mỗi lợi ích bỏ qua hoặc chi phí đã chọn bị tính đúng một lần, nên đáp án bằng P trừ giá trị cắt.

## Ví dụ có lời giải

Chọn x lời 7 nhưng buộc chọn y chi phí 4. Chọn z lời 2 độc lập. Đặt M=10, P=9. Chọn cả ba chịu cắt y→t giá 4, cho lợi ích 9−4=5.

## Luyện tập

1. Nếu chi phí y tăng lên 8, nên chọn gì?
2. Vì sao không đặt M bằng 1?

## Đáp án

1. Chọn z độc lập cho lợi 2. Thêm x kéo theo y làm giảm tổng 1.
2. Một cắt rẻ có thể phá ràng buộc chọn kèm để giảm chi phí giả tạo.

Xem [phiếu tra nhanh](/cheatsheet/icpc-dong-do-cua-tap-dinh/).
