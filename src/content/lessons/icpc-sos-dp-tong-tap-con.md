---
title: "Tính tổng trên mọi tập con của mặt nạ"
summary: "Dùng SOS DP để thay việc liệt kê lại từng tập con."
grades: [12]
topic: "Tính tổng trên mọi tập con của mặt nạ"
keywords: ["lớp 12","HSG Tin học","ICPC","Đa thức và biến đổi rời rạc","SOS DP","zeta transform"]
---

## Sau bài này

Dùng SOS DP để thay việc liệt kê lại từng tập con.

## Ý tưởng và điều kiện áp dụng

Khởi tạo F[mask]=A[mask]. Với từng bit b, nếu mask có b thì cộng F[mask bỏ b] vào F[mask]. Sau khi xử lý t bit, trạng thái đã tổng hợp tất cả lựa chọn bỏ hoặc giữ trong t bit đó. Khi hết B bit, F[mask] là tổng A[sub] với sub⊆mask. Thời gian O(B·2^B), bộ nhớ O(2^B).

## Ví dụ có lời giải

A theo mặt nạ 00,01,10,11 là [1,2,4,8]. Sau bit thấp có [1,3,4,12]. Sau bit cao có [1,3,5,15]. F[11]=15 là tổng mọi giá trị.

## Cài đặt C++17

Đoạn C++17 giả sử `bit_count` không âm, nhỏ hơn số bit của `std::size_t`, mảng dài đúng `2^bit_count` và các tổng vừa `long long`.

```cpp
#include <cstddef>
#include <vector>

void sum_over_subsets(std::vector<long long>& totals, int bit_count) {
    for (int bit = 0; bit < bit_count; ++bit) {
        const std::size_t flag = std::size_t{1} << bit;
        for (std::size_t mask = 0; mask < totals.size(); ++mask) {
            if ((mask & flag) != 0) {
                totals[mask] += totals[mask ^ flag];
            }
        }
    }
}
```

## Luyện tập

1. F[10] ở ví dụ bằng bao nhiêu và gồm mặt nạ nào?
2. Nếu muốn khôi phục A từ F, mỗi lượt thay phép cộng thành gì?

## Đáp án

1. 5, lấy 00 và 10.
2. Phép trừ, với các bước đảo theo thứ tự ngược để thấy rõ phép nghịch đảo.

Xem [phiếu tra nhanh](/cheatsheet/icpc-sos-dp-tong-tap-con/).
