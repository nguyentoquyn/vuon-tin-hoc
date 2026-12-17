---
title: "Đẳng thức Bézout và ước chung lớn nhất"
summary: "Dùng Euclid mở rộng để tìm hệ số x,y sao cho ax+by bằng UCLN(a,b)."
grades: [11]
topic: "Số học HSG"
keywords: ['lớp 11', 'HSG', 'số học', 'ước số']
---

## Mục tiêu
Dùng Euclid mở rộng để tìm hệ số x,y sao cho ax+by bằng UCLN(a,b).

## Bài toán và giả định
Với a,b nguyên dương, định lý Bézout bảo đảm có x,y nguyên để ax+by=gcd(a,b). Thuật toán Euclid tìm gcd; thế ngược các phép chia dư sẽ tìm được hệ số.

## Thiết kế lập luận
Nếu a=bq+r thì gcd(a,b)=gcd(b,r). Sau khi Euclid tới dư 0, bắt đầu với gcd(g,0)=g rồi thế ngược r=a−bq. Dạng đệ quy trả gcd và cập nhật hệ số; phải dùng kiểu đủ rộng cho tích hệ số.

## Ví dụ từng bước
30=1·18+12; 18=1·12+6; 12=2·6. Thế ngược: 6=18−12=18−(30−18)=−1·30+2·18. Vậy gcd(30,18)=6, x=−1, y=2.

## Vì sao đúng
Mỗi phép chia thay cặp (a,b) bằng (b,r) mà giữ nguyên tập ước chung. Khi r=0, gcd là b; phép thế r=a−bq biểu diễn gcd của cặp mới thành tổ hợp của cặp trước. Thế ngược đến đầu cho hệ số Bézout.

## Độ phức tạp và biên
Euclid mở rộng mất O(log min(a,b)) phép chia dư. Hệ số trung gian có thể lớn; dùng kiểu số phù hợp. Thuật toán cho một cặp hệ số, không nhất thiết là cặp duy nhất. Ví dụ giả sử a,b>0. Nếu b=0 thì gcd(a,0)=a và có biểu diễn a=1·a+0·0. Với đầu vào âm, tính theo trị tuyệt đối rồi chỉnh dấu hệ số tương ứng.

## Bài tập
1. Tìm một biểu diễn Bézout của gcd(35,15).
2. Tìm gcd(26,10) và hệ số x,y sao cho 26x+10y=gcd.

## Lời giải có giải thích
1. 35=2·15+5, nên gcd=5=35−2·15. Có thể chọn x=1,y=−2.
2. 26=2·10+6, 10=1·6+4, 6=1·4+2. Thế ngược: 2=6−4=2·6−10=2·26−5·10. Vậy gcd=2, x=2,y=−5.

Xem [cheatsheet](/cheatsheet/hsg11-dang-bezout-cua-uoc-chung/).
