---
title: "Tạo dãy zigzag bằng đổi chỗ đúng vị trí"
summary: "Từ dãy tăng phân biệt, tạo dạng a1<a2>a3<a4>... bằng cách đổi cặp ở các vị trí (2,3),(4,5),..."
grades: [11]
topic: "Kiến tạo dãy và bất biến HSG"
keywords: ["lớp 11", "HSG", "kiến tạo", "sắp xếp"]
---

## Mục tiêu
Chọn đúng parity của các cặp đổi chỗ để tạo dấu zigzag mong muốn và chứng minh mọi bất đẳng thức liền kề.

## Giả thiết và phép dựng
Cho x1<x2<...<xn. Muốn mẫu a1<a2>a3<a4>..., giữ x1 ở đầu và đổi chỗ các cặp vị trí (2,3),(4,5),(6,7),... theo chỉ số bắt đầu từ 1. Chỉ các cặp có vị trí đầu chẵn được đổi; nếu đổi (1,2),(3,4), ta nhận hướng đối diện a1>a2<a3>..., không phải mẫu đã chọn.
Sau đổi, dãy có dạng x1,x3,x2,x5,x4,x7,x6,... . Ở vị trí đỉnh chẵn 2k, ta có x_(2k+1)>x_(2k) ở kế tiếp; ở vị trí đáy lẻ 2k+1, phần tử x_(2k) nhỏ hơn x_(2k+3) kế tiếp. Các chỉ số tăng nên dấu nghiêm ngặt được bảo đảm. Nếu n kết thúc giữa cặp, phần tử cuối giữ nguyên và bất đẳng thức cuối cũng theo thứ tự tăng.

## Ví dụ có lời giải
Dãy 1,2,3,4,5 đổi (2,3) và (4,5), được 1,3,2,5,4. Các dấu là 1<3>2<5>4. Đổi nhầm (1,2),(3,4) sẽ cho 2,1,4,3,5, có dấu >,<,>,< nên là hướng ngược.

## Bài tập và lời giải
1. Tạo zigzag dạng < > < từ 1,2,3,4. Lời giải: đổi vị trí 2,3 được 1,3,2,4, có 1<3>2<4.
2. Ba giá trị bằng nhau có thể tạo dấu zigzag nghiêm ngặt không? Lời giải: không; nếu mọi giá trị bằng nhau thì mọi cặp kề bằng nhau, nên không có dấu < hay >. Với đầu vào trùng lặp nói chung phải kiểm tra khả năng riêng.

Xem [cheatsheet](/cheatsheet/hsg11-tao-day-zigzag-tu-day-tang/).
