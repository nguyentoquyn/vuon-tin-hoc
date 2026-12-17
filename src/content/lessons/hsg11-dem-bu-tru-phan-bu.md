---
title: "Đếm bằng phần bù – Loại các trường hợp không hợp lệ"
summary: "Đếm cấu hình có ít nhất một lỗi bằng cách trừ số cấu hình không có lỗi."
grades: [11]
topic: "Tổ hợp HSG"
keywords: ['lớp 11', 'HSG', 'lập luận', 'toán rời rạc']
---

## Mục tiêu
Đếm cấu hình có ít nhất một lỗi bằng cách trừ số cấu hình không có lỗi.

## Bài toán và giả định
Khi không gian tổng dễ đếm nhưng điều kiện cần đếm là “ít nhất một”, xét biến cố đối: “không có cái nào”. Với tập hữu hạn S và điều kiện P, số đối tượng thỏa P bằng |S| trừ số đối tượng không thỏa P.

## Thiết kế lập luận
Xác định rõ không gian tổng, rồi mô tả chính xác phần bù. Đếm phần bù bằng quy tắc nhân hoặc công thức đơn giản; cuối cùng lấy tổng trừ phần đó. Kiểm tra hai trường hợp có phủ hết và không giao nhau.

## Ví dụ từng bước
Có 5 vị trí bit, tổng cộng 2^5=32 xâu. Xâu có ít nhất một bit 1 là toàn bộ trừ xâu không có bit 1; chỉ xâu 00000 bị trừ, nên đáp án 31.

## Vì sao đúng
Mỗi xâu hoặc không có bit 1, hoặc có ít nhất một bit 1; hai nhóm rời nhau và hợp là toàn bộ 32 xâu. Vì vậy phép trừ cho đúng nhóm cần đếm.

## Độ phức tạp và biên
Nếu đếm |S| và |S\P| bằng công thức thì thời gian theo độ dài công thức, thường O(1). Với không gian sinh tường minh có N cấu hình, duyệt tốn O(N). Không trừ nhầm số cấu hình chứa nhiều lỗi nhiều lần; trường hợp đó cần bao trừ đầy đủ. Phần bù phải được xác định trong cùng một không gian mẫu.

## Bài tập
1. Có bao nhiêu số nhị phân 6 bit có ít nhất một bit 1?
2. Trong các xâu độ dài 4 trên bảng chữ {A,B,C}, có bao nhiêu xâu chứa ít nhất một chữ A?

## Lời giải có giải thích
1. Có 2^6−1=63, vì chỉ có một xâu 000000 không có bit 1.
2. Tổng có 3^4=81. Không có A thì mỗi vị trí chỉ có B hoặc C, tức 2^4=16; kết quả 81−16=65.

Xem [cheatsheet](/cheatsheet/hsg11-dem-bu-tru-phan-bu/).
