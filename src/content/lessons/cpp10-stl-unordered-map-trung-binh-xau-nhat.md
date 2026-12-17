---
title: "C++17 – Hiểu độ phức tạp của unordered_map"
summary: "Dùng bảng băm và phân biệt tra cứu trung bình với trường hợp xấu."
grades: [10]
topic: "C++17 · unordered_map"
keywords: ["C++17", "STL", "unordered_map", "hash", "độ phức tạp"]
---

## Mục tiêu
- Chọn bảng băm khi không cần thứ tự khóa.
- Không coi O(1) trung bình là bảo đảm cho mọi dữ liệu.

## Giải thích
std::unordered_map lưu khóa duy nhất trong các bucket được chọn bằng hàm băm; thứ tự duyệt không được bảo đảm. Tra cứu, chèn và xóa có độ phức tạp trung bình O(1), nhưng có thể thành O(n) trong trường hợp xấu nếu nhiều khóa va chạm hoặc tải bảng bất lợi. Cần kiểu khóa có std::hash phù hợp và phép so sánh bằng. Không dựa vào thứ tự phần tử khi in kết quả.

Với n phần tử, find/chèn/xóa trung bình O(1), trường hợp xấu O(n). Duyệt toàn bộ là O(n).

## Ví dụ
~~~cpp
#include <iostream>
#include <string>
#include <unordered_map>

int main() {
    std::unordered_map<std::string, int> kho;
    kho["tao"] = 12;
    kho["le"] = 7;
    auto it = kho.find("tao");
    if (it != kho.end()) std::cout << it->second << "\n";
}
~~~

find tìm khóa tao trung bình trong thời gian hằng số, nhưng thứ tự in các khóa nếu duyệt không có cam kết cố định.

## Luyện tập
1. Bạn cần duyệt khóa theo thứ tự tăng dần. unordered_map có đáp ứng trực tiếp yêu cầu không?
2. Vì sao không nên khẳng định mọi lần find trên unordered_map luôn O(1)?

## Đáp án gợi ý
1. Không. Dùng map để có thứ tự theo comparator; unordered_map không bảo đảm thứ tự duyệt.
2. O(1) là độ phức tạp trung bình. Trường hợp xấu có thể O(n) khi nhiều khóa rơi vào cùng bucket.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-unordered-map-trung-binh-xau-nhat/).
