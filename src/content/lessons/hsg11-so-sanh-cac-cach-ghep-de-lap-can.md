---
title: "Ghép cùng chiều tăng tổng tích, ghép ngược chiều giảm tích"
summary: "Với hai dãy đã sắp cùng chiều, tích ghép đồng hướng cho tổng lớn nhất còn ghép ngược hướng cho tổng nhỏ nhất."
grades: [11]
topic: "Bất đẳng thức sắp xếp HSG"
keywords: ["lớp 11", "HSG", "bất đẳng thức", "tham lam"]
---

## Mục tiêu
So sánh hai cách ghép để tối ưu tổng tích Σa_i b_π(i), qua đó dựng cận trên và dưới có thể kiểm chứng.

## Chứng minh đổi chỗ
Giả sử a<=a' và b<=b'. Hiệu giữa ghép cùng chiều và ghép chéo là
ab+a'b'-(ab'+a'b)=(a'-a)(b'-b)>=0.
Vì vậy nếu một hoán vị ghép hai dãy trái chiều tại một cặp, đổi chỗ hai ảnh không giảm tổng. Lặp lại, tổng đạt lớn nhất khi cả hai dãy cùng thứ tự. Lập luận tương tự cho thấy ghép ngược thứ tự đạt nhỏ nhất.
Giả thiết quan trọng: các dãy đã được sắp tăng và hệ số thực; nếu có số âm bất đẳng thức đổi chỗ vẫn đúng vì chỉ phụ thuộc hiệu không âm.

## Ví dụ có lời giải
A=(1,2,5), B=(2,4,7). Ghép cùng chiều có tổng tích 1*2+2*4+5*7=45. Ghép ngược có 1*7+2*4+5*2=25. Một ghép trung gian (1*4+2*7+5*2)=28 nằm giữa.

## Bài tập và lời giải
1. A=(1,3), B=(2,8). So sánh cùng chiều và chéo. Lời giải: cùng chiều 1*2+3*8=26; chéo 1*8+3*2=14; hiệu 12=(3-1)(8-2).
2. Nếu A có hai giá trị bằng nhau, điều gì thay đổi? Lời giải: hiệu đổi chỗ bằng 0 ở cặp ấy; có thể tồn tại nhiều phép ghép cùng đạt tối ưu.

Xem [cheatsheet](/cheatsheet/hsg11-so-sanh-cac-cach-ghep-de-lap-can/).
