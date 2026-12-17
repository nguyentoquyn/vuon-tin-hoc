---
title: "C++17 – Nhận biết khi vector cấp phát lại bộ nhớ"
summary: "Bảo vệ iterator, con trỏ và tham chiếu khi vector tăng dung lượng."
grades: [10]
topic: "C++17 · vector và bộ nhớ"
keywords: ["C++17", "STL", "vector", "reallocation", "iterator"]
---

## Mục tiêu
- Giải thích vì sao cấp phát lại làm mất các vị trí cũ.
- Lập thứ tự thao tác an toàn trước khi giữ tham chiếu tới phần tử.

## Giải thích
Các phần tử của vector được lưu liên tiếp. Khi thao tác thêm khiến capacity phải tăng, vector chuyển phần tử sang vùng nhớ mới rồi giải phóng vùng cũ. Mọi con trỏ, iterator và tham chiếu tới phần tử cũ khi đó không còn dùng được. Một mẫu an toàn là hoàn tất việc thêm trước rồi mới lấy tham chiếu, hoặc reserve đủ trước khi lấy tham chiếu nếu giới hạn đã biết. Tuy vậy, erase vẫn có thể làm các vị trí sau nó thay đổi.

Kiểm tra capacity là O(1); lần cấp phát lại phải chuyển O(n) phần tử. Không có bảo đảm rằng một lần push_back bất kỳ sẽ giữ nguyên tham chiếu.

## Ví dụ
~~~cpp
#include <iostream>
#include <vector>

int main() {
    std::vector<int> v{12, 20};
    v.reserve(8);
    int& dau = v[0];
    v.push_back(30);
    dau = 15;
    std::cout << v[0] << "\n";
}
~~~

Vì đã dự trữ đủ chỗ cho phần tử mới, thao tác push_back ở ví dụ không cần cấp phát lại, nên tham chiếu dau vẫn hợp lệ. Nếu bỏ reserve, không được giả định tham chiếu còn hợp lệ.

## Luyện tập
1. Bạn lấy int& r = v[0], rồi push_back khi vector đầy. Có thể đọc r sau đó không?
2. reserve đủ chỗ ngăn được cấp phát lại do push_back trong giới hạn ấy. Nó có làm iterator trước một thao tác erase luôn hợp lệ không?

## Đáp án gợi ý
1. Không an toàn: push_back có thể cấp phát lại, làm r treo. Hãy lấy tham chiếu sau khi đã thêm xong hoặc dự trữ trước.
2. Không. erase có quy tắc riêng: iterator và tham chiếu ở vị trí bị xóa cùng các phần tử sau vị trí đó bị vô hiệu hóa.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-cap-phat-lai-va-tham-chieu/).
