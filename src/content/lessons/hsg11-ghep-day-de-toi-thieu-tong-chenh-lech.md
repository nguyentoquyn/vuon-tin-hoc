---
title: "Ghép hai dãy đã sắp để giảm tổng độ lệch"
summary: "Với hai dãy số, ghép phần tử cùng thứ tự cho tổng trị tuyệt đối nhỏ nhất nhờ bất đẳng thức đổi chỗ."
grades: [11]
topic: "Bất đẳng thức ghép cặp HSG"
keywords: ["lớp 11", "HSG", "tham lam", "bất đẳng thức"]
---

## Mục tiêu
Tìm cách ghép hai dãy để tối thiểu hóa tổng chênh lệch tuyệt đối và chứng minh kết quả không phụ thuộc ví dụ riêng lẻ.

## Giả thiết
Hai dãy đều có n phần tử. Sau khi sắp, viết a1<=...<=an và b1<=...<=bn. Mỗi phần tử của dãy thứ nhất ghép với đúng một phần tử dãy thứ hai; chi phí là tổng |ai-bπ(i)|.

## Chứng minh
Với a<=a' và b<=b', ta có |a-b|+|a'-b'| <= |a-b'|+|a'-b|. Có thể kiểm tra theo vị trí của b,b' trên trục số; tương đương hàm f(x)=|x-b'|-|x-b| không tăng, nên f(a)>=f(a'). Mọi phép ghép bắt chéo đều chứa một cặp có thể đổi thành ghép cùng chiều mà không tăng chi phí. Lặp lại việc bỏ các giao cắt ta thu được ghép thứ tự. Sắp hai dãy rồi cộng |ai-bi|. Tổng thời gian O(n log n), hoặc O(n) nếu dãy đã sắp.

## Ví dụ có lời giải
A=(1,4,7), B=(2,5,8): ghép cùng chiều tốn 1+1+1=3. Ghép ngược tốn 7+1+5=13. Bất đẳng thức áp dụng cho từng cặp bắt chéo loại bỏ được, không chỉ cho ví dụ này.

## Bài tập và lời giải
1. A=(0,3), B=(2,9). Tính cả hai cách ghép. Lời giải: cùng chiều được 2+6=8; bắt chéo được 9+1=10.
2. Với chi phí bình phương, đổi chỗ có thể dùng bất đẳng thức nào? Lời giải: (a-b')²+(a'-b)² trừ cho (a-b)²+(a'-b')² bằng 2(a'-a)(b'-b)>=0; vậy cùng thứ tự vẫn không tệ hơn, nhưng phải dùng chứng minh bình phương này.

Xem [cheatsheet](/cheatsheet/hsg11-ghep-day-de-toi-thieu-tong-chenh-lech/).
