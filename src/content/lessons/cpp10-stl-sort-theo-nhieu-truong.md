---
title: "C++17 – Sắp xếp bản ghi theo nhiều tiêu chí"
summary: "Viết comparator có tiêu chí chính và quy tắc phá hòa rõ ràng."
grades: [10]
topic: "C++17 · comparator và bản ghi"
keywords: ["C++17", "STL", "sort", "comparator", "tie-break"]
---

## Mục tiêu
- Sắp xếp theo điểm giảm rồi mã tăng.
- Tách rõ tiêu chí chính và tiêu chí phụ.

## Giải thích
Khi so hai bản ghi, trước hết so trường ưu tiên chính. Chỉ khi hai trường chính bằng nhau mới xét trường phụ. Ví dụ điểm giảm, mã tăng: a đứng trước b nếu điểm a lớn hơn; nếu điểm bằng nhau thì mã a nhỏ hơn. Viết quan hệ này thành một comparator duy nhất, nghiêm ngặt. Không ghép điều kiện bằng hoặc viết nhánh mâu thuẫn, vì sort dựa vào một quan hệ thứ tự nhất quán.

Với n bản ghi, sort dùng O(n log n) phép so sánh; mỗi comparator có chi phí O(1) nếu so các trường số.

## Ví dụ
~~~cpp
#include <algorithm>
#include <iostream>
#include <tuple>
#include <vector>

struct HocSinh { int ma; int diem; };

int main() {
    std::vector<HocSinh> a{{4, 8}, {2, 9}, {1, 8}};
    std::sort(a.begin(), a.end(), [](const auto& x, const auto& y) {
        if (x.diem != y.diem) return x.diem > y.diem;
        return x.ma < y.ma;
    });
    for (const auto& x : a) std::cout << x.ma << ":" << x.diem << " ";
}
~~~

Kết quả là 2:9, 1:8, 4:8: điểm cao đứng trước; khi điểm cùng 8, mã nhỏ hơn đứng trước.

## Luyện tập
1. Hai bản ghi cùng điểm 7 có mã 3 và 8. Theo comparator, bản ghi nào đứng trước?
2. Vì sao nhánh phá hòa cần chạy chỉ khi điểm bằng nhau?

## Đáp án gợi ý
1. Mã 3 đứng trước vì khi điểm bằng nhau, comparator dùng mã tăng.
2. Nếu điểm khác nhau, tiêu chí chính đã quyết định thứ tự; xét mã lúc đó có thể đảo sai ưu tiên điểm.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-sort-theo-nhieu-truong/).
