---
title: "C++17 – Tiếp tục duyệt vector sau khi xóa"
summary: "Dùng iterator do erase trả về để tránh bỏ sót hoặc dùng vị trí đã hỏng."
grades: [10]
topic: "C++17 · iterator của vector"
keywords: ["C++17", "STL", "vector", "iterator", "erase"]
---

## Mục tiêu
- Nhận biết iterator nào bị vô hiệu hóa khi xóa.
- Viết vòng lặp xóa phần tử thỏa điều kiện mà vẫn duyệt đúng.

## Giải thích
Khi erase một phần tử khỏi vector, phần tử sau nó dịch sang trái. Iterator và tham chiếu tại vị trí bị xóa cùng những vị trí sau đó bị vô hiệu hóa. Hàm erase trả về iterator tới phần tử đứng sau phần tử vừa xóa, hoặc end() nếu không còn phần tử. Trong vòng lặp, gán kết quả này lại cho iterator thay vì tăng iterator cũ. Nếu không xóa, mới tăng iterator một bước.

Mỗi lần erase có thể dịch một phần đuôi O(n). Xóa nhiều phần tử theo cách lặp erase có thể tốn O(n²) trong trường hợp xấu; mẫu remove_if rồi erase xử lý tuyến tính.

## Ví dụ
~~~cpp
#include <iostream>
#include <vector>

int main() {
    std::vector<int> v{2, 5, 8, 11, 14};
    for (auto it = v.begin(); it != v.end();) {
        if (*it % 2 == 0) it = v.erase(it);
        else ++it;
    }
    for (int x : v) std::cout << x << " ";
}
~~~

Mỗi lần xóa, vòng lặp nhận iterator mới do erase trả về, nên phần tử được dịch vào chỗ cũ vẫn được xét. Kết quả giữ lại 5 và 11.

## Luyện tập
1. Sau it = v.erase(it), có nên ++it ngay trong cùng nhánh không?
2. Vòng lặp trên vector gồm n phần tử xóa gần như tất cả có thể tốn O(n²) vì lý do gì?

## Đáp án gợi ý
1. Không. erase đã trả iterator tới phần tử kế tiếp chưa được xét; tăng thêm sẽ bỏ qua phần tử đó.
2. Mỗi erase có thể dịch một đuôi còn lại. Tổng số phần tử dịch cộng dồn có thể tỷ lệ n + (n−1) + ... + 1.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-iterator-sau-erase/).
