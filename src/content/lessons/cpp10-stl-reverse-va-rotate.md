---
title: "C++17 – Đảo và xoay dãy với reverse và rotate"
summary: "Dùng thuật toán STL để đổi thứ tự mà không tự viết vòng dịch."
grades: [10]
topic: "C++17 · thuật toán trên dãy"
keywords: ["C++17", "STL", "reverse", "rotate", "algorithm"]
---

## Mục tiêu
- Dự đoán kết quả của reverse và rotate.
- Hiểu iterator middle là điểm bắt đầu mới của rotate.

## Giải thích
std::reverse(first, last) đảo thứ tự toàn đoạn nửa mở. std::rotate(first, middle, last) đưa phần từ middle tới last lên đầu, theo sau là phần từ first tới middle. Thuật toán làm việc tại chỗ trên iterator có thể hoán đổi, không tạo container mới. Với vector, cả hai đều xử lý mỗi phần tử số lần hằng và có độ phức tạp tuyến tính.

reverse và rotate cần O(n) thời gian, O(1) bộ nhớ phụ với container dãy thông thường.

## Ví dụ
~~~cpp
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> a{1, 2, 3, 4, 5};
    std::rotate(a.begin(), a.begin() + 2, a.end());
    std::reverse(a.begin(), a.end());
    for (int x : a) std::cout << x << " ";
}
~~~

rotate đưa 3, 4, 5 lên trước 1, 2, cho 3, 4, 5, 1, 2. reverse sau đó đảo thành 2, 1, 5, 4, 3.

## Luyện tập
1. rotate trên 1, 2, 3, 4 với middle = begin()+1 cho dãy nào?
2. reverse một dãy n phần tử cần độ phức tạp nào?

## Đáp án gợi ý
1. 2, 3, 4, 1; đoạn bắt đầu từ middle được chuyển lên trước.
2. O(n) thời gian và O(1) bộ nhớ phụ theo hoán đổi tại chỗ.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-reverse-va-rotate/).
