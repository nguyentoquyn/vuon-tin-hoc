---
title: "C++17 – Tính khoảng cách giữa hai iterator"
summary: "Chọn std::distance và dự đoán chi phí theo loại iterator."
grades: [10]
topic: "C++17 · iterator và độ phức tạp"
keywords: ["C++17", "STL", "distance", "iterator", "complexity"]
---

## Mục tiêu
- Dùng std::distance thay vì trừ hai iterator bất kỳ.
- Tính chi phí cho vector và map.

## Giải thích
std::distance(first, last) trả số bước và với iterator không random-access nó tăng first cho tới last; vì vậy last phải reachable từ first bằng cách tăng hợp lệ. m.begin() đến m.end() hợp lệ, còn m.end() đến m.begin() không hợp lệ với iterator map. Không trừ iterator map bằng last - first. Với random-access iterator, distance tính trực tiếp last - first; với iterator tiến hoặc hai chiều, hàm đi từng bước.

std::distance là O(1) với random-access iterator và O(n) với iterator tiến/hai chiều khi đoạn dài n.

## Ví dụ
~~~cpp
#include <iostream>
#include <iterator>
#include <map>
#include <vector>

int main() {
    std::vector<int> v{1, 2, 3, 4};
    std::map<int, int> m{{2, 20}, {5, 50}, {9, 90}};
    std::cout << std::distance(v.begin(), v.end()) << " "
              << std::distance(m.begin(), m.end()) << "\n";
}
~~~

Khoảng cách lần lượt là 4 và 3. Phép tính với vector O(1), còn với map cần bước qua các iterator để đếm.

## Luyện tập
1. Tính std::distance trên vector 100000 phần tử cần bước qua hết cả dãy không?
2. Có thể gọi std::distance(m.end(), m.begin()) để nhận −n với map không?

## Đáp án gợi ý
1. Không; random-access iterator cho phép tính trực tiếp trong O(1).
2. Không. Với map, std::distance tăng iterator đầu; không thể tăng end() rồi quay về begin(). Dùng rbegin() đến rend() nếu cần duyệt ngược.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-iterator-distance-chi-phi/).
