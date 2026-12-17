---
title: "Ghép cặp sao cho tổng lớn nhất trong các cặp là nhỏ nhất"
summary: "Chứng minh cách ghép hai đầu của dãy đã sắp là tối ưu cho mục tiêu giảm tổng lớn nhất trong các cặp."
grades: [11]
topic: "Ghép cặp và tối ưu minimax HSG"
keywords: ["lớp 11", "HSG", "tham lam", "minimax"]
---

## Mục tiêu
Dựng phép ghép từ dữ liệu đã sắp và chứng minh tối ưu bằng cận dưới cùng đổi chỗ.

## Mô hình
Có 2n số thực x1<=...<=x2n; mỗi số xuất hiện đúng một lần. Chi phí là tổng của hai số trong cặp và cần nhỏ nhất hóa tổng lớn nhất. Tổng mọi cặp không đổi, nên mục tiêu không phải tổng tất cả các tổng.

## Chứng minh và thuật toán
Ghép x1 với x2n, x2 với x(2n-1), ... . Xét một phép ghép bất kỳ. Nếu hai đầu a=x1 và d=x2n chưa ghép với nhau, chúng đang ghép với u và v trong phần giữa. Đổi (a,u),(d,v) thành (a,d),(u,v). Vì a<=v và u<=d, hai tổng mới a+d và u+v đều không vượt d+v, vốn là tổng của cặp cũ chứa d. Do đó phép đổi không tăng tổng lớn nhất. Vậy có một lời giải tối ưu chứa cặp hai đầu; cố định cặp đó rồi lặp lại cho phần còn lại. Sắp xếp tốn O(n log n), bước ghép O(n).

## Ví dụ có lời giải
Dãy 1,2,3,8 cho các cặp (1,8),(2,3), tổng 9 và 5, nên giá trị lớn nhất là 9. Nếu 8 ghép với 2 hoặc 3 thì riêng tổng cặp đã là 10 hoặc 11; do đó 8 phải ghép với 1 để đạt ngưỡng 9.

## Bài tập và lời giải
1. Ghép 2,4,5,9 theo quy tắc và so với ghép kề. Lời giải: (2,9),(4,5) có tổng lớn nhất 11; ghép kề tạo tổng 6 và 14, lớn hơn.
2. Vì sao tổng của tất cả cặp không phải mục tiêu cần tối ưu? Lời giải: tổng đó luôn bằng tổng dãy đầu vào vì mỗi số được dùng một lần; chỉ cách phân bố tổng giữa các cặp thay đổi.

Xem [cheatsheet](/cheatsheet/hsg11-ghep-cap-giam-tong-lon-nhat/).
