---
title: "Tìm đoạn ngắn nhất có tổng đạt ngưỡng khi dãy chứa số âm"
summary: "Dùng deque lưu tổng tiền tố tăng dần để bỏ ứng viên bị lấn át."
grades: [12]
topic: "Tìm đoạn ngắn nhất có tổng đạt ngưỡng khi dãy chứa số âm"
keywords: ["lớp 12","HSG Tin học","ICPC","Bài tổng hợp HSG và ICPC","prefix sum","monotone deque"]
---

## Sau bài này

Dùng deque lưu tổng tiền tố tăng dần để bỏ ứng viên bị lấn át.

## Ý tưởng và điều kiện áp dụng

Đặt P[i]=tổng i phần tử đầu. Đoạn [j,i) có tổng P[i]−P[j]. Khi xét i, lấy các j ở đầu deque còn thỏa ngưỡng K, cập nhật độ dài i−j rồi bỏ chúng vì điểm kết thúc sau dài hơn với cùng j. Ở cuối deque, bỏ j nếu P[j]≥P[i], vì i đến muộn hơn và cho tổng tương lai ít nhất bằng j. Thêm i sau hai bước để không xét đoạn rỗng. Tổng O(n).

## Ví dụ có lời giải

Dãy [2,−1,2], K=3. P=[0,2,1,3]. Khi đến P[2]=1 bỏ chỉ số 1 vì P[1]=2. Đến i=3, cặp j=0 cho 3 và độ dài 3.

## Cài đặt C++17

Hàm C++17 trả −1 khi không có đoạn. Với n là số phần tử, n+1 phải vừa kiểu `int`. Tổng tiền tố và hiệu hai tổng tiền tố phải vừa kiểu `long long`.

```cpp
#include <algorithm>
#include <deque>
#include <vector>

int shortest_segment(const std::vector<int>& a, long long target) {
    const int n = static_cast<int>(a.size());
    std::vector<long long> prefix(n + 1);
    for (int i = 0; i < n; ++i) {
        prefix[i + 1] = prefix[i] + a[i];
    }

    std::deque<int> starts;
    int best = n + 1;
    for (int end = 0; end <= n; ++end) {
        while (!starts.empty() && prefix[end] - prefix[starts.front()] >= target) {
            best = std::min(best, end - starts.front());
            starts.pop_front();
        }
        while (!starts.empty() && prefix[starts.back()] >= prefix[end]) {
            starts.pop_back();
        }
        starts.push_back(end);
    }
    return best <= n ? best : -1;
}
```

## Luyện tập

1. Dãy [1,−2,4], K=3 cho đáp án mấy?
2. Tại sao cửa sổ trượt với mọi phần tử không âm không dùng nguyên xi cho bài này?

## Đáp án

1. 1, đoạn chứa riêng số 4.
2. Bỏ một số âm có thể làm tổng tăng, nên chiều thay đổi của tổng không còn đơn điệu.

Xem [phiếu tra nhanh](/cheatsheet/icpc-doan-du-tong-cho-ca-so-am/).
