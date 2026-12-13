---
title: "Dựng chuỗi ngoặc đúng không vượt độ sâu d"
summary: "Duy trì số ngoặc đang mở để dựng chuỗi cân bằng có n cặp, độ sâu tối đa d và từ điển nhỏ nhất."
grades: [11]
topic: "Kiến tạo chuỗi và quy hoạch động HSG"
keywords: ["lớp 11", "HSG", "chuỗi ngoặc", "kiến tạo"]
---

## Mục tiêu
Xây dựng chuỗi ngoặc đúng có n cặp, độ sâu không quá d, theo thứ tự '(' < ')' và chứng minh thuật toán tham lam không đi vào trạng thái không thể hoàn tất.

## Trạng thái và quy tắc
Sau mỗi tiền tố, gọi o số ngoặc mở đã dùng, c số ngoặc đóng, h=o-c là độ sâu hiện tại. Bất biến: 0<=c<=o<=n và h<=d. Có thể thêm '(' nếu o<n, h<d và còn đủ vị trí để sau đó đóng mọi ngoặc mở. Có thể thêm ')' nếu h>0. Để nhỏ nhất từ điển, thử '(' trước nếu còn khả thi; nếu không, buộc chọn ')'. Vì mọi chuỗi hợp lệ bắt đầu bằng một trong hai ký tự, chọn ký tự nhỏ hơn còn cho phép hoàn tất sẽ cho chuỗi từ điển nhỏ nhất.
Với n>0 cần d>=1. Không có giới hạn độ sâu nào vượt quá n cũng được chấp nhận; độ sâu lớn nhất có thể là n.

## Ví dụ có lời giải
Với n=4,d=2, mở hai lần đầu rồi độ sâu đạt giới hạn: chuỗi bắt đầu bằng ((. Ký tự tiếp theo buộc đóng; sau đó tiếp tục mở khi còn có thể, được (()()()). Chuỗi có bốn ngoặc mở, bốn ngoặc đóng, mọi tiền tố cân bằng và độ sâu lớn nhất bằng 2. Nếu d=1 thì kết quả là ()()()().

## Bài tập và lời giải
1. Dựng chuỗi nhỏ nhất khi n=2,d=1. Lời giải: không thể mở liên tiếp; tham lam mở rồi đóng lặp lại cho ()().
2. Có chuỗi đúng với n=3,d=0 không? Lời giải: không; cần mở ít nhất một ngoặc nhưng giới hạn cấm mọi độ sâu dương.

Xem [cheatsheet](/cheatsheet/hsg11-xay-dung-chuoi-ngoac-gioi-han-do-sau/).
