---
title: "Tính diện tích đa giác từ tọa độ các đỉnh (Shoelace)"
summary: "Cộng tích chéo liên tiếp để giữ kết quả chính xác tới nửa đơn vị."
grades: [12]
topic: "Tính diện tích đa giác từ tọa độ các đỉnh (Shoelace)"
keywords: ["lớp 12","HSG Tin học","ICPC","Hình học tính toán","shoelace","diện tích có dấu"]
---

## Sau bài này

Cộng tích chéo liên tiếp để giữ kết quả chính xác tới nửa đơn vị.

## Ý tưởng và điều kiện áp dụng

Với các đỉnh của đa giác đơn theo vòng, diện tích có dấu nhân đôi là Σ(x_i y_{i+1}−y_i x_{i+1}). Chỉ số sau đỉnh cuối quay về 0. Dấu dương theo chiều ngược kim đồng hồ trên hệ trục y hướng lên. Lấy trị tuyệt đối rồi chia 2 để có diện tích. Đa giác có tọa độ nguyên cho kết quả là số nguyên hoặc số nửa đơn vị.

## Ví dụ có lời giải

Tam giác (0,0),(3,0),(0,2) có tổng 0+6+0=6. Diện tích bằng 3. Đảo thứ tự đỉnh cho tổng −6, diện tích vẫn 3.

## Cài đặt C++17

Ví dụ C++17 trả diện tích có dấu gấp đôi. Đầu vào có ít nhất ba đỉnh. Tọa độ, tích từng cặp và mọi tổng trung gian phải vừa `long long`.

```cpp
#include <cstddef>
#include <utility>
#include <vector>

long long twice_signed_area(const std::vector<std::pair<long long, long long>>& p) {
    long long area = 0;
    for (std::size_t i = 0; i < p.size(); ++i) {
        const auto [x1, y1] = p[i];
        const auto [x2, y2] = p[(i + 1) % p.size()];
        area += x1 * y2 - y1 * x2;
    }
    return area;
}
```

## Luyện tập

1. Tam giác (0,0),(1,0),(0,1) có diện tích bao nhiêu?
2. Nếu quên cạnh từ đỉnh cuối về đầu, kết quả có luôn đúng không?

## Đáp án

1. 1/2. Tổng có dấu bằng 1.
2. Không. Chỉ tình cờ đúng nếu tích chéo của hai đỉnh đó bằng 0.

Xem [phiếu tra nhanh](/cheatsheet/icpc-dien-tich-day-giay/).
