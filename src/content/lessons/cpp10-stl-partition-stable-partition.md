---
title: "C++17 – Chia dãy theo điều kiện với partition"
summary: "Đặt phần tử thỏa predicate về một phía của ranh giới."
grades: [10]
topic: "C++17 · thuật toán phân hoạch"
keywords: ["C++17", "STL", "partition", "stable_partition", "predicate"]
---

## Mục tiêu
- Dùng giá trị iterator ranh giới do partition trả về.
- Phân biệt phân hoạch thường với phân hoạch ổn định.

## Giải thích
std::partition(first, last, pred) hoán đổi phần tử để những phần tử thỏa pred nằm trước ranh giới trả về, còn phần tử không thỏa nằm sau. Thứ tự tương đối trong từng nhóm không được giữ. stable_partition giữ thứ tự tương đối trong mỗi nhóm nhưng có thể cần bộ nhớ phụ. Cả hai không sắp xếp theo giá trị; chúng chỉ chia theo đúng/sai của predicate.

partition thực hiện O(n) lần kiểm tra predicate. stable_partition giữ thứ tự và dùng O(n) bộ nhớ phụ nếu có; khi thiếu bộ nhớ, chi phí di chuyển có thể tăng.

## Ví dụ
~~~cpp
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> a{3, 8, 5, 2, 7, 4};
    auto ranhGioi = std::partition(a.begin(), a.end(),
                                    [](int x) { return x % 2 == 0; });
    for (auto it = a.begin(); it != ranhGioi; ++it) std::cout << *it << " ";
}
~~~

Các số chẵn nằm trước ranhGioi, nhưng thứ tự giữa chúng không được bảo đảm. Hàm không sắp các số chẵn tăng dần.

## Luyện tập
1. partition với predicate x > 0 đảm bảo phần đầu có thứ tự tăng không?
2. Khi cần giữ thứ tự ban đầu của phần tử đúng predicate, chọn thuật toán nào?

## Đáp án gợi ý
1. Không. Nó chỉ đảm bảo phần đầu thỏa x > 0; không sắp các phần tử trong nhóm.
2. stable_partition, vì nó giữ thứ tự tương đối trong cả hai nhóm.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-partition-stable-partition/).
