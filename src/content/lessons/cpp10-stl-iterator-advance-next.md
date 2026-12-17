---
title: "C++17 – Di chuyển iterator bằng advance và next"
summary: "Tiến hoặc lùi iterator theo cách tương thích với loại iterator."
grades: [10]
topic: "C++17 · iterator"
keywords: ["C++17", "STL", "advance", "next", "iterator"]
---

## Mục tiêu
- Dùng std::advance để thay đổi iterator tại chỗ.
- Dùng std::next khi cần nhận một iterator mới.

## Giải thích
std::advance(it, n) sửa it để tiến n bước, hoặc lùi nếu n âm và loại iterator hỗ trợ lùi. std::next(it, n) trả iterator mới, giữ nguyên it gốc. Với forward iterator, chỉ có thể tiến; gọi lùi là không hợp lệ. Với random-access iterator, dịch chuyển có thể thực hiện trực tiếp; với list hoặc map, cần tăng từng bước. Bảo đảm bước đi không vượt khỏi range hợp lệ.

Dịch k bước trên random-access iterator O(1); trên bidirectional/forward iterator O(k).

## Ví dụ
~~~cpp
#include <iostream>
#include <iterator>
#include <map>

int main() {
    std::map<int, int> m{{2, 20}, {5, 50}, {9, 90}};
    auto dau = m.begin();
    auto thuBa = std::next(dau, 2);
    std::cout << dau->first << " " << thuBa->first << "\n";
}
~~~

dau vẫn trỏ khóa 2; thuBa trỏ khóa 9 sau khi tiến hai bước qua iterator map.

## Luyện tập
1. std::next(it, 3) có làm it thay đổi không?
2. Di chuyển 100 bước trên iterator vector và trên iterator map có cùng độ phức tạp không?

## Đáp án gợi ý
1. Không. std::next trả iterator mới; it giữ nguyên.
2. Không. Với vector là O(1); với map là O(100), tức O(k), do đi từng bước.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-iterator-advance-next/).
