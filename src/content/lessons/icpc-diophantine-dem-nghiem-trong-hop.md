---
title: "Đếm nghiệm nguyên của ax + by = c trong miền chữ nhật"
summary: "Viết mọi nghiệm theo một tham số rồi giao các khoảng chặn trên và dưới."
grades: [12]
topic: "Đếm nghiệm nguyên của ax + by = c trong miền chữ nhật"
keywords: ["lớp 12","HSG Tin học","ICPC","Số học thuật toán","Diophantine","Euclid mở rộng"]
---

## Sau bài này

Viết mọi nghiệm theo một tham số rồi giao các khoảng chặn trên và dưới.

## Ý tưởng và điều kiện áp dụng

Giả sử a,b dương. Đặt g=gcd(a,b). Nếu g không chia c thì vô nghiệm. Từ Euclid mở rộng, tìm một nghiệm (x₀,y₀). Các nghiệm khác là x=x₀+(b/g)t và y=y₀−(a/g)t với t nguyên. Mỗi điều kiện giới hạn x hoặc y cho một khoảng t bằng chia sàn và chia trần đúng dấu. Lấy giao khoảng và đếm số nguyên trong giao.

## Ví dụ có lời giải

2x+3y=12, x,y không âm. Nghiệm gốc (0,4), nên x=3t, y=4−2t. Từ hai ràng buộc suy ra 0≤t≤2, có ba nghiệm (0,4),(3,2),(6,0).

## Cài đặt C++17

Hai hàm C++17 chuyển phép chia làm tròn về 0 thành chia sàn và chia trần với mẫu dương. Chúng hỗ trợ tính các cận nguyên của `t` mà không cần `double` hoặc đổi dấu tử.

```cpp
long long floor_div(long long value, long long denominator) {
    const long long quotient = value / denominator;
    return quotient - (value % denominator < 0);
}

long long ceil_div(long long value, long long denominator) {
    const long long quotient = value / denominator;
    return quotient + (value % denominator > 0);
}
```

## Luyện tập

1. Thêm điều kiện x≤4 thì còn bao nhiêu nghiệm?
2. Phương trình 4x+6y=5 có nghiệm nguyên không?

## Đáp án

1. Hai, vì t chỉ có thể bằng 0 hoặc 1.
2. Không. gcd(4,6)=2 không chia 5.

Xem [phiếu tra nhanh](/cheatsheet/icpc-diophantine-dem-nghiem-trong-hop/).
