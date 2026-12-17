---
title: "C++17 – Ghép hai giá trị bằng std::pair"
summary: "Lưu một cặp trường liên quan và hiểu thứ tự từ điển mặc định."
grades: [10]
topic: "C++17 · pair và tuple"
keywords: ["C++17", "STL", "pair", "thứ tự từ điển", "record"]
---

## Mục tiêu
- Tạo và đọc hai trường first, second.
- Dự đoán phép so sánh pair theo thứ tự từ điển.

## Giải thích
std::pair<A, B> gom hai giá trị có thể khác kiểu vào một đối tượng. Trường đầu truy cập qua first, trường sau qua second. So sánh từ điển: so first trước; nếu first tương đương thì mới so second. Vì thế pair tiện biểu diễn tọa độ, cạnh có trọng số hoặc khóa gồm hai thành phần. Nếu logic so sánh đặc biệt khác thứ tự trường, cần viết comparator thay vì dựa vào thứ tự mặc định.

Tạo, truy cập trường và sao chép một pair thường O(1) khi hai kiểu thành phần có chi phí O(1). Với pair::operator<, phép so sánh có thể gọi first < ở cả hai chiều rồi mới so second, tối đa ba phép so sánh thành phần.

## Ví dụ
~~~cpp
#include <iostream>
#include <utility>

int main() {
    std::pair<int, int> a{2, 9};
    std::pair<int, int> b{3, 1};
    std::cout << (a < b) << " " << a.first << " " << a.second << "\n";
}
~~~

a < b đúng vì 2 < 3 ở trường first; giá trị second chưa cần quyết định kết quả. Nếu first bằng nhau thì second mới được xét.

## Luyện tập
1. So sánh (4, 2) với (4, 7), cặp nào nhỏ hơn theo thứ tự mặc định?
2. Hai pair có first lần lượt là 1 và 9; phép so sánh từ điển cần xét second không?

## Đáp án gợi ý
1. (4, 2) nhỏ hơn vì first bằng nhau và second 2 nhỏ hơn 7.
2. Không. Kết quả đã được quyết định bởi first: cặp có first bằng 1 nhỏ hơn.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-pair-thu-tu-tu-nhien/).
