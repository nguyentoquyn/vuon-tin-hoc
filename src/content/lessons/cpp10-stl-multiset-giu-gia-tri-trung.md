---
title: "C++17 – Giữ các giá trị trùng bằng multiset"
summary: "Chọn multiset khi cần thứ tự nhưng phải giữ nhiều lần xuất hiện."
grades: [10]
topic: "C++17 · set và multiset"
keywords: ["C++17", "STL", "multiset", "giá trị trùng", "count"]
---

## Mục tiêu
- Phân biệt set loại trùng với multiset giữ trùng.
- Dùng count để đếm số bản tương đương.

## Giải thích
std::multiset giống set ở việc duy trì thứ tự nhưng cho phép nhiều phần tử tương đương. Mỗi lần insert đều thêm một lần xuất hiện; insert trả iterator chứ không trả cờ bool như set. count(x) trả số phần tử tương đương x. Với k bản trùng của x, count có thể phải đi qua chúng; nếu chỉ cần một vị trí, find tìm một phần tử tương đương. Dùng multiset khi số lần xuất hiện quan trọng và cần dữ liệu luôn có thứ tự.

Tìm/chèn/xóa một phần tử theo iterator có chi phí logarithmic hoặc amortized-constant theo overload; count trên multiset là O(log n + k), với k bản tương đương. Duyệt toàn bộ O(n).

## Ví dụ
~~~cpp
#include <iostream>
#include <set>

int main() {
    std::multiset<int> hang{4, 2, 4, 7, 4};
    std::cout << hang.count(4) << "\n";
    for (int x : hang) std::cout << x << " ";
}
~~~

count(4) cho 3. Khi duyệt, các giá trị hiện theo thứ tự 2, 4, 4, 4, 7.

## Luyện tập
1. Nếu thêm 6 vào multiset đã có hai số 6, count(6) nhận giá trị nào?
2. Nếu n phần tử có k bản bằng x, vì sao count(x) có thể mất O(log n + k)?

## Đáp án gợi ý
1. Ba, vì multiset giữ cả lần xuất hiện mới cùng hai bản trước.
2. Container cần tìm vùng tương đương trong cây có thứ tự, rồi đếm qua k phần tử trong vùng đó.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-multiset-giu-gia-tri-trung/).
