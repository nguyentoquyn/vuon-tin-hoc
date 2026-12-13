---
title: "Dựng số m nhỏ nhất có tổng chữ số S"
summary: "Với chữ số đầu từ 1 đến 9 và các chữ số sau từ 0 đến 9, dựng số m chữ số nhỏ nhất khi m≤S≤9m."
grades: [11]
topic: "Kiến tạo số theo tham lam HSG"
keywords: ["lớp 11", "HSG", "tham lam", "chữ số"]
---

## Mục tiêu
Kiểm tra đúng điều kiện tồn tại và dựng số có m chữ số nhỏ nhất theo thứ tự từ điển, với tổng chữ số S.

## Điều kiện và thuật toán
Giả sử m>=1 và số thật sự có m chữ số, nên chữ số đầu tiên ít nhất 1; các chữ số khác từ 0 đến 9. Tổng nhỏ nhất là m-1+1=m (chữ số đầu 1, còn lại 0); tổng lớn nhất là 9m. Vì vậy nghiệm tồn tại khi và chỉ khi m<=S<=9m.
Để nhỏ nhất, chọn chữ số đầu tiên nhỏ nhất nhưng vẫn để đủ tổng cho m-1 vị trí: d1=max(1,S-9(m-1)). Phần còn lại R=S-d1 được phân từ phải sang trái, mỗi chữ số không quá 9. Đặt tổng càng xa về bên phải càng giữ các chữ số tiền tố nhỏ, nên kết quả là nhỏ nhất.

## Ví dụ có lời giải
m=3,S=20. Điều kiện 3<=20<=27 đạt. d1=max(1,20-18)=2; còn 18, đặt 9 vào hàng đơn vị và 9 vào hàng chục, được 299. Mọi số nhỏ hơn phải có chữ số đầu 1, nhưng hai chữ số còn lại tối đa 18 nên tổng tối đa 19; vì vậy 2 là bắt buộc.

## Bài tập và lời giải
1. Dựng số nhỏ nhất có m=2,S=7. Lời giải: d1=max(1,7-9)=1; còn 6 đặt sang hàng đơn vị, được 16.
2. Có thể tạo số ba chữ số tổng chữ số 2 không? Lời giải: không; điều kiện cần là S>=m=3 vì chữ số hàng trăm ít nhất 1 và mỗi chữ số trong hai vị trí khác không thể âm.

Xem [cheatsheet](/cheatsheet/hsg11-so-nho-nhat-co-tong-chu-so-do-dai/).
