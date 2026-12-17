---
title: "C++17 – Tăng tốc nhập xuất trong bài contest"
summary: "Tắt đồng bộ C/C++ và tránh buộc cout flush trước mỗi lần đọc."
grades: [10]
topic: "C++17 · nhập xuất nhanh"
keywords: ["C++17", "STL", "fast io", "cin.tie", "sync_with_stdio"]
---

## Mục tiêu
- Đặt cấu hình luồng trước thao tác nhập xuất đầu tiên.
- Không trộn scanf/printf với cin/cout sau khi tắt đồng bộ.

## Giải thích
Đặt std::ios::sync_with_stdio(false); và std::cin.tie(nullptr); ở đầu main trước mọi thao tác nhập xuất. Lệnh đầu giảm đồng bộ giữa iostream và C stdio; lệnh sau bỏ việc tự động flush cout trước mỗi lần cin đọc. Khi tắt đồng bộ, không trộn tùy tiện scanf/printf với cin/cout trên cùng luồng. Tốc độ vẫn phụ thuộc môi trường, nhưng cấu hình này là mẫu phổ biến cho dữ liệu lớn. Với bài tương tác, cần flush khi phải gửi phản hồi trước lần nhập tiếp theo.

Cấu hình là O(1). Tổng thời gian nhập xuất phụ thuộc số byte và thư viện; đọc n số vẫn ít nhất O(n) thao tác phân tích.

## Ví dụ
~~~cpp
#include <iostream>

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);

    int n;
    if (!(std::cin >> n)) return 0;
    long long tong = 0;
    for (int i = 0; i < n; ++i) {
        int x;
        std::cin >> x;
        tong += x;
    }
    std::cout << tong << '\n';
}
~~~

Hai cấu hình được gọi trước lần cin đầu. Chương trình xử lý n số và xuất một dòng kết quả.

## Luyện tập
1. Nên gọi sync_with_stdio(false) trước hay sau lần nhập đầu tiên?
2. Sau khi tắt đồng bộ, có nên trộn scanf với cin trên cùng luồng nhập không?

## Đáp án gợi ý
1. Trước mọi thao tác nhập xuất để cấu hình có hiệu lực dự kiến.
2. Không nên, vì đồng bộ giữa C stdio và iostream đã bị tắt.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-fast-io-cpp17/).
