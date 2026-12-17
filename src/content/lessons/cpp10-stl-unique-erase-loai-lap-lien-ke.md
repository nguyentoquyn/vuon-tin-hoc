---
title: "C++17 – Loại phần tử trùng liền kề với unique"
summary: "Kết hợp sort, unique và erase để giữ một bản của mỗi giá trị."
grades: [10]
topic: "C++17 · thuật toán unique"
keywords: ["C++17", "STL", "unique", "erase", "sort"]
---

## Mục tiêu
- Nhận biết unique chỉ gộp bản trùng liền kề.
- Xóa phần đuôi sau iterator trả về.

## Giải thích
std::unique dồn các phần tử sao cho không còn hai phần tử kề nhau tương đương trong đoạn kết quả và trả iterator mới. Nó không tự giảm size container và không tự sắp xếp. Nếu muốn loại mọi giá trị lặp bất kể vị trí ban đầu, trước đó thường sắp xếp để các giá trị bằng nhau đứng cạnh nhau; sau đó erase phần đuôi. Nếu cần giữ thứ tự ban đầu, chọn cấu trúc phụ để ghi nhận giá trị đã gặp thay vì sort.

unique thực hiện O(n) phép so sánh và di chuyển; sort trước đó tốn O(n log n). erase phần đuôi không cần xếp lại các phần tử còn giữ.

## Ví dụ
~~~cpp
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> a{4, 2, 4, 2, 7};
    std::sort(a.begin(), a.end());
    auto ketThuc = std::unique(a.begin(), a.end());
    a.erase(ketThuc, a.end());
    for (int x : a) std::cout << x << " ";
}
~~~

Sau sort, các số bằng nhau liền nhau; unique giữ một bản mỗi giá trị rồi erase giảm size còn ba. Kết quả là 2, 4, 7.

## Luyện tập
1. unique trên 1, 2, 1, 2 có loại mọi bản trùng không?
2. Sau unique, size của vector có tự giảm không?

## Đáp án gợi ý
1. Không, vì các bản trùng không kề nhau. Sắp xếp trước hoặc dùng cách ghi nhận đã gặp nếu phải giữ thứ tự.
2. Không. Phải gọi erase từ iterator trả về đến end().

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-unique-erase-loai-lap-lien-ke/).
