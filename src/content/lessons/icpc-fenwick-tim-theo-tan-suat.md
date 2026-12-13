---
title: "Tìm chỉ số hạng k trong cây Fenwick"
summary: "Nhảy theo lũy thừa hai để tìm tiền tố đầu tiên đạt k."
grades: [12]
topic: "Tìm chỉ số hạng k trong cây Fenwick"
keywords: ["lớp 12","HSG Tin học","ICPC","Cấu trúc dữ liệu thi đấu","Fenwick","order statistic"]
---

## Sau bài này

Nhảy theo lũy thừa hai để tìm tiền tố đầu tiên đạt k.

## Ý tưởng và điều kiện áp dụng

Cho tần suất không âm và k từ 1 đến tổng. Duy trì pos có tổng tiền tố dưới k và phần mục tiêu còn thiếu. Duyệt các mức 2^p giảm dần. Thử nxt=pos+2^p. Nếu nxt hợp lệ và khối Fenwick ở nxt nhỏ hơn mục tiêu còn thiếu, trừ khối rồi nhận nxt. Kết quả là pos+1 theo chỉ số Fenwick 1-based. Phép tìm O(log n), nhanh hơn nhị phân rời gọi truy vấn tổng O(log²n).

## Ví dụ có lời giải

Tần suất [2,0,3,1] có tiền tố [2,2,5,6]. K=4 nằm ở chỉ số 3. Bước thử pos=2 nhận vì khối chứa 2<4. Thử 3 thì khối chứa 3 không nhỏ hơn mục tiêu 2, nên dừng dưới chỉ số 3.

## Cài đặt C++17

Đây là hàm C++17 dùng mảng cây Fenwick 1-based đã dựng. Chỗ gọi bảo đảm `1 ≤ n ≤ INT_MAX` và `1 ≤ k ≤ tổng tần suất`, với n là `tree.size() - 1`. `tree` chứa tổng các khối Fenwick, còn tần suất gốc đều không âm.

```cpp
#include <vector>

int find_by_order(const std::vector<long long>& tree, long long k) {
    const int n = static_cast<int>(tree.size() - 1);
    int step = 1;
    while (step <= n / 2) {
        step *= 2;
    }
    int pos = 0;
    for (; step > 0; step /= 2) {
        if (step <= n - pos && tree[pos + step] < k) {
            pos += step;
            k -= tree[pos];
        }
    }
    return pos + 1;
}
```

## Luyện tập

1. Với k=6 trả về chỉ số mấy?
2. Có dùng khi một tần suất âm được không?

## Đáp án

1. 4, vị trí đầu tiên có tổng tiền tố ít nhất 6.
2. Không. Tiền tố có thể giảm, làm mất giả thiết tìm vị trí đầu bằng nhảy.

Xem [phiếu tra nhanh](/cheatsheet/icpc-fenwick-tim-theo-tan-suat/).
