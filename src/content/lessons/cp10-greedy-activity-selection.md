---
title: "Chọn hoạt động theo thời điểm kết thúc và trả mã gốc"
summary: "Tối đa số hoạt động tương thích, lọc khoảng rỗng và giữ lại ID đầu vào."
grades: [10]
topic: "Lập trình thi đấu · Tham lam lịch hoạt động"
keywords: ["C++17", "tham lam", "lịch hoạt động", "ID gốc", "tie-break"]
---

## Mục tiêu

- Chọn tối đa số hoạt động không chồng lấn và trả ID gốc.
- Dùng thứ tự phá hòa cố định, đồng thời loại khoảng không hợp lệ.

## Giải thích

Mỗi hoạt động hợp lệ phải có thời điểm bắt đầu nhỏ hơn thời điểm kết thúc; đoạn được hiểu là nửa mở [bắt đầu, kết thúc). Một hoạt động sau tương thích nếu bắt đầu không sớm hơn thời điểm kết thúc của hoạt động đã chọn gần nhất.

Mỗi hoạt động có một ID gốc duy nhất. Sắp tăng theo (kết thúc, bắt đầu, ID gốc). Tiêu chí kết thúc giữ lựa chọn tham lam; nếu kết thúc bằng nhau, bắt đầu nhỏ hơn rồi ID nhỏ hơn tạo kết quả tái lập. Các bản ghi có start >= end được bỏ qua. Khi chọn, lưu ID ban đầu thay vì vị trí mới sau sort.

Sắp xếp tốn O(n log n), lọc và quét tốn O(n); bản sao danh sách và kết quả cần O(n) bộ nhớ.

## Ví dụ minh họa

ID 99 là khoảng rỗng và bị bỏ. Các ID 10, 12, 13 tạo lịch có ba hoạt động; kết quả trả đúng ID đầu vào.

~~~cpp
#include <algorithm>
#include <iostream>
#include <tuple>
#include <vector>

struct HoatDong {
    int batDau;
    int ketThuc;
    int id;
};

std::vector<int> chon(std::vector<HoatDong> a) {
    std::vector<HoatDong> hopLe;
    for (const auto& x : a)
        if (x.batDau < x.ketThuc) hopLe.push_back(x);

    std::sort(hopLe.begin(), hopLe.end(), [](const auto& x, const auto& y) {
        return std::tie(x.ketThuc, x.batDau, x.id) <
               std::tie(y.ketThuc, y.batDau, y.id);
    });

    std::vector<int> ids;
    bool daChon = false;
    int ketThucTruoc = 0;
    for (const auto& x : hopLe) {
        if (!daChon || x.batDau >= ketThucTruoc) {
            ids.push_back(x.id);
            ketThucTruoc = x.ketThuc;
            daChon = true;
        }
    }
    return ids;
}

int main() {
    std::vector<HoatDong> a{
        {1, 3, 10}, {2, 5, 11}, {3, 4, 12}, {4, 6, 13}, {2, 2, 99}
    };
    for (int id : chon(a)) std::cout << id << " ";
}
~~~

Hàm in 10, 12, 13. Nếu nhiều hoạt động cùng kết thúc, thứ tự phá hòa đã nêu quyết định thứ tự xét và ID được trả; nó không làm thay đổi quy tắc tối đa số lượng.

## Luyện tập

1. Hoạt động A là [1,3), B là [3,4). Có thể chọn cả hai không?
2. Nếu hai hoạt động cùng kết thúc, tiêu chí nào quyết định thứ tự xét trong ví dụ?

### Đáp án có giải thích

1. Có, vì A kết thúc đúng lúc B bắt đầu và khoảng là nửa mở.
2. So bắt đầu tăng dần; nếu vẫn bằng nhau thì so ID gốc tăng dần. Quy tắc này làm kết quả tái lập.

[Ôn cheatsheet của bài](/cheatsheet/cp10-greedy-activity-selection/)
