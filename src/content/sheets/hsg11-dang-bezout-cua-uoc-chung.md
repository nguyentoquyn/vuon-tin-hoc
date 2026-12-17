---
title: "Tra nhanh – Đẳng thức Bézout và ước chung lớn nhất"
summary: "Tra nhanh: Dùng Euclid mở rộng để tìm hệ số x,y sao cho ax+by bằng UCLN(a,b)."
grades: [11]
topic: "Số học HSG"
keywords: ['lớp 11', 'HSG', 'số học', 'ước số']
lesson: "hsg11-dang-bezout-cua-uoc-chung"
---

## Tra nhanh
- Mô hình: Với a,b nguyên dương, định lý Bézout bảo đảm có x,y nguyên để ax+by=gcd(a,b). Thuật toán Euclid tìm gcd; thế ngược các phép chia dư sẽ tìm được hệ số.
- Quy tắc: Nếu a=bq+r thì gcd(a,b)=gcd(b,r). Sau khi Euclid tới dư 0, bắt đầu với gcd(g,0)=g rồi thế ngược r=a−bq. Dạng đệ quy trả gcd và cập nhật hệ số; phải dùng kiểu đủ rộng cho tích hệ số.
- Trace: 30=1·18+12; 18=1·12+6; 12=2·6. Thế ngược: 6=18−12=18−(30−18)=−1·30+2·18. Vậy gcd(30,18)=6, x=−1, y=2.
- Lập luận: Mỗi phép chia thay cặp (a,b) bằng (b,r) mà giữ nguyên tập ước chung. Khi r=0, gcd là b; phép thế r=a−bq biểu diễn gcd của cặp mới thành tổ hợp của cặp trước. Thế ngược đến đầu cho hệ số Bézout.
- Chi phí: Euclid mở rộng mất O(log min(a,b)) phép chia dư. Hệ số trung gian có thể lớn; dùng kiểu số phù hợp. Thuật toán cho một cặp hệ số, không nhất thiết là cặp duy nhất.
- Biên cần kiểm: Ví dụ giả sử a,b>0. Nếu b=0 thì gcd(a,0)=a và có biểu diễn a=1·a+0·0. Với đầu vào âm, tính theo trị tuyệt đối rồi chỉnh dấu hệ số tương ứng.

Ôn [bài học](/bai-hoc/hsg11-dang-bezout-cua-uoc-chung/).
