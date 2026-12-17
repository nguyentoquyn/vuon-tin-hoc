---
title: "C++17 – Chọn emplace_back hay push_back"
summary: "Thêm phần tử vào cuối vector và hiểu chính xác khác biệt giữa hai API."
grades: [10]
topic: "C++17 · vector và tạo đối tượng"
keywords: ["C++17", "STL", "vector", "emplace_back", "push_back"]
---

## Mục tiêu
- Dùng push_back với đối tượng đã có và emplace_back với đối số tạo.
- Tránh khẳng định emplace luôn nhanh hơn trong mọi tình huống.

## Giải thích
push_back nhận một đối tượng đã được tạo rồi đưa bản sao hoặc giá trị chuyển quyền vào cuối vector. emplace_back chuyển các đối số trực tiếp cho constructor của kiểu phần tử tại vị trí cuối. Với kiểu đơn giản hoặc khi bạn đã có sẵn đối tượng, push_back thường rõ nghĩa. emplace_back hữu ích khi constructor nhận nhiều tham số. Cả hai có thể làm vector cấp phát lại, nên quy tắc iterator và tham chiếu vẫn áp dụng.

Cả hai có chi phí khấu hao O(1) ở cuối vector; thao tác riêng lẻ có thể O(n) nếu cấp phát lại. Tạo phần tử có chi phí phụ thuộc constructor.

## Ví dụ
~~~cpp
#include <iostream>
#include <utility>
#include <vector>

int main() {
    std::vector<std::pair<int, int>> p;
    p.emplace_back(2, 5);
    p.push_back(std::pair<int, int>{3, 7});
    std::cout << p[0].first + p[0].second << "\n";
}
~~~

emplace_back nhận hai đối số để tạo pair tại cuối vector. push_back nhận một pair đã được tạo. Tổng của cặp đầu tiên là 7.

## Luyện tập
1. Với vector<string> ten, bạn đã có string s. Cách gọi nào dễ thể hiện việc thêm chính đối tượng s?
2. emplace_back(4, 9) với vector<pair<int,int>> tạo cặp nào? Nó có bảo đảm không bao giờ cấp phát lại không?

## Đáp án gợi ý
1. ten.push_back(s) thể hiện thêm đối tượng đã có. Nếu muốn chuyển quyền sở hữu từ s, có thể dùng std::move khi hiểu s sẽ vẫn hợp lệ nhưng trạng thái không xác định cụ thể.
2. Nó tạo pair (4, 9). Không bảo đảm tránh cấp phát lại; khi vector đầy, thao tác vẫn có thể cấp phát và làm mất hiệu lực vị trí cũ.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-emplace-va-push/).
