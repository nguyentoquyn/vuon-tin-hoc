---
title: "Chọn công việc có thời hạn để đạt tổng điểm cao nhất"
summary: "Sắp theo hạn chót và bỏ phần thưởng thấp nhất khi tập chọn quá lớn."
grades: [12]
topic: "Chọn công việc có thời hạn để đạt tổng điểm cao nhất"
keywords: ["lớp 12","HSG Tin học","ICPC","Bài tổng hợp HSG và ICPC","deadline scheduling","min-heap"]
---

## Sau bài này

Sắp theo hạn chót và bỏ phần thưởng thấp nhất khi tập chọn quá lớn.

## Ý tưởng và điều kiện áp dụng

Mỗi công việc mất một đơn vị thời gian, có hạn dương và điểm không âm. Sắp tăng theo hạn. Thêm điểm vào min-heap. Nếu kích thước vượt hạn của công việc hiện tại, bỏ việc điểm thấp nhất. Chỉ cần bỏ một vì hạn không giảm và bước này thêm đúng một việc. Sau mỗi lượt, tập còn lại có thể thực hiện theo hạn tăng. Việc bỏ điểm nhỏ nhất là phép đổi ít thiệt hại nhất khi cả lô chưa thể cùng hoàn thành.

## Ví dụ có lời giải

Ba việc (hạn,điểm) là (1,5),(1,8),(2,4). Thêm 5, rồi 8 làm hai việc tranh chỗ hạn 1, bỏ 5. Thêm 4 ở hạn 2, giữ điểm 8+4=12.

## Cài đặt C++17

Mỗi công việc C++17 là cặp `(hạn, điểm)`. Cả hai giá trị không âm, công việc mất đúng một lượt và phải hoàn thành từ lượt 1 đến hết hạn. Tổng điểm vừa `long long`.

```cpp
#include <algorithm>
#include <cstddef>
#include <functional>
#include <queue>
#include <utility>
#include <vector>

long long maximum_reward(std::vector<std::pair<int, int>> jobs) {
    std::sort(jobs.begin(), jobs.end());
    std::priority_queue<int, std::vector<int>, std::greater<int>> selected;
    long long reward = 0;
    for (const auto& [deadline, score] : jobs) {
        selected.push(score);
        reward += score;
        if (selected.size() > static_cast<std::size_t>(deadline)) {
            reward -= selected.top();
            selected.pop();
        }
    }
    return reward;
}
```

## Luyện tập

1. Nếu thêm việc (2,9), tập điểm cuối là gì?
2. Nếu có việc kéo dài ba đơn vị, có giữ công thức kiểm bằng số việc không?

## Đáp án

1. {8,9}. Ba công việc vượt hai chỗ, bỏ 4.
2. Không. Khả thi phụ thuộc tổng thời lượng và cấu trúc bài đã đổi.

Xem [phiếu tra nhanh](/cheatsheet/icpc-sap-viec-deadline-giu-diem/).
