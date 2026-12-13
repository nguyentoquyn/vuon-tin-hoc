---
title: "Hệ số đa thức đếm cách phân loại đối tượng"
summary: "Dùng công thức đa thức để đếm cách chia n đối tượng phân biệt vào các loại có nhãn với sĩ số cố định."
grades: [11]
topic: "Hệ số đa thức và phân phối HSG"
keywords: ["lớp 11", "HSG", "tổ hợp", "đa thức"]
---

## Mục tiêu
Tính hệ số của đơn thức x1^a1...xk^ak trong (x1+...+xk)^n và giải thích ý nghĩa đếm của hệ số ấy.

## Giả thiết và công thức
Có n đối tượng phân biệt, mỗi đối tượng chọn một trong k loại có nhãn; loại i phải nhận ai đối tượng và tổng ai=n. Chọn a1 đối tượng cho loại 1, rồi a2 trong số còn lại,... cho ta
n!/(a1!a2!...ak!).
Khi khai triển tích n thừa số, chọn xi ở đúng ai vị trí cũng tạo ra đơn thức trên; vì vậy hệ số chính là số cách gán. Công thức này đếm phân loại có nhãn. Nếu các nhóm không có nhãn thì bài toán khác và cần loại đối xứng nhóm.

## Ví dụ có lời giải
Sáu học sinh phân vào ba đội A,B,C lần lượt có sĩ số 2,1,3. Số cách là 6!/(2!1!3!)=60. Cách kiểm tra: chọn đội A có C(6,2)=15 cách, đội B có 4 cách, đội C nhận người còn lại; tích bằng 60.

## Bài tập và lời giải
1. Tìm hệ số x²y³ trong (x+y)^5. Lời giải: 5!/(2!3!)=10; ta chọn hai trong năm thừa số tạo x.
2. Năm người được chia vào bốn đội có tên với sĩ số (1,1,1,2). Lời giải: 5!/(1!1!1!2!)=60; đổi tên hai đội một người tạo cách phân công khác vì đội có nhãn.

Xem [cheatsheet](/cheatsheet/hsg11-he-so-da-thuc-nhieu-hang-tu/).
