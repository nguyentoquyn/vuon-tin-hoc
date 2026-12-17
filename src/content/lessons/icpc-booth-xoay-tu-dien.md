---
title: "Tìm chuỗi nhỏ nhất theo thứ tự từ điển khi xoay vòng"
summary: "So hai vị trí bắt đầu và loại cả dải ứng viên sau một sai khác."
grades: [12]
topic: "Tìm chuỗi nhỏ nhất theo thứ tự từ điển khi xoay vòng"
keywords: ["lớp 12","HSG Tin học","ICPC","Chuỗi nâng cao","Booth","minimal rotation"]
---

## Sau bài này

So hai vị trí bắt đầu và loại cả dải ứng viên sau một sai khác.

## Ý tưởng và điều kiện áp dụng

Xem S nối với S để so vòng, nhưng chỉ dùng vị trí bắt đầu nhỏ hơn n. Giữ hai ứng viên i,j khác nhau và độ dài tiền tố khớp k. Nếu ký tự ở i+k lớn hơn ở j+k, các ứng viên trong dải i..i+k có thể loại, tiến i thêm k+1. Làm đối xứng khi bên j lớn hơn, tránh i=j. Dừng khi một chỉ số vượt hoặc khi đã khớp đủ n. Tổng số bước tuyến tính.

## Ví dụ có lời giải

Với bba, các phép xoay là bba, bab, abb. Hai vị trí 0,1 trùng chữ b đầu, ký tự thứ hai là b và a. Tiến chỉ số i qua k+1=2 vị trí. So vị trí 2 với 1, chữ a thắng chữ b ngay ở đầu, nên chọn 2 cho abb.

## Luyện tập

1. Với abab, phép xoay tốt nhất xuất hiện ở đâu?
2. Với chuỗi rỗng, có thể truy cập S[0] để bắt đầu không?

## Đáp án

1. Ở vị trí 0 và 2. Chuỗi trả về đều là abab.
2. Không. Xử lý riêng chuỗi rỗng theo quy ước đề.

Xem [phiếu tra nhanh](/cheatsheet/icpc-booth-xoay-tu-dien/).
