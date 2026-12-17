---
title: "C++17 – Duyệt container bằng range-based for"
summary: "Chọn bản sao, tham chiếu hoặc tham chiếu const cho mỗi phần tử."
grades: [10]
topic: "C++17 · vòng lặp qua range"
keywords: ["C++17", "STL", "range-based for", "reference", "const"]
---

## Mục tiêu
- Duyệt container mà không tự quản lý iterator.
- Chọn auto, auto& hay const auto& theo mục đích.

## Giải thích
Cú pháp for (declaration : range) duyệt lần lượt từng phần tử của container hoặc mảng C++17. auto x tạo bản sao cho mỗi phần tử; auto& x liên kết tới phần tử thật để sửa; const auto& x đọc không sao chép và không sửa. Với kiểu phần tử nhỏ như int, bản sao thường đơn giản; với chuỗi hay bản ghi lớn, tham chiếu const tránh sao chép. Không thêm/xóa cấu trúc container theo cách làm iterator bị vô hiệu trong khi range-for đang duyệt.

Duyệt toàn bộ n phần tử cần O(n) lần lặp; chi phí mỗi bước còn tùy việc sao chép phần tử.

## Ví dụ
~~~cpp
#include <iostream>
#include <vector>

int main() {
    std::vector<int> diem{6, 8, 10};
    for (int& x : diem) x += 1;
    for (const int& x : diem) std::cout << x << " ";
}
~~~

Vòng đầu sửa trực tiếp các phần tử thành 7, 9, 11. Vòng sau chỉ đọc qua tham chiếu const.

## Luyện tập
1. Với vector<string>, cần chỉ đọc toàn bộ chuỗi. Cách khai báo biến vòng lặp nào tránh bản sao?
2. Trong for (auto x : vector<int>), phép gán x = 0 có sửa phần tử trong vector không?

## Đáp án gợi ý
1. const auto& ten. Tham chiếu tránh sao chép và const ngăn sửa.
2. Không, x là bản sao riêng. Dùng auto& x để sửa phần tử thật.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-range-for-doc-va-sua/).
