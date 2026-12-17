---
title: "Thuật toán Z – Tìm các đoạn khớp với tiền tố"
summary: "Tái dùng một đoạn trùng tiền tố để so khớp toàn chuỗi trong thời gian tuyến tính."
grades: [12]
topic: "Thuật toán Z – Tìm các đoạn khớp với tiền tố"
keywords: ["lớp 12","HSG Tin học","ICPC","Chuỗi nâng cao","Z algorithm","so khớp"]
---

## Sau bài này

Tái dùng một đoạn trùng tiền tố để so khớp toàn chuỗi trong thời gian tuyến tính.

## Ý tưởng và điều kiện áp dụng

Z[i] là độ dài tiền tố chung của toàn chuỗi và hậu tố bắt đầu ở i. Duy trì đoạn nửa mở [l,r) trùng tiền tố và có r lớn nhất đã biết. Nếu i<r, lấy min(r−i,Z[i−l]) làm độ dài ban đầu. So thêm từ đó, rồi cập nhật [l,r) nếu đi xa hơn. Mỗi lần so thành công ngoài r làm r tiến, nên tổng O(n).

## Ví dụ có lời giải

Với ababa, chọn Z[0]=0. Z[1]=0, Z[2]=3 vì aba khớp, Z[3]=0, Z[4]=1. Đoạn khớp do i=2 tạo đã chạm cuối chuỗi.

## Cài đặt C++17

Hàm C++17 trả Z[0]=0 và dùng đoạn [left,right). Chuỗi có độ dài vừa kiểu `int`.

```cpp
#include <algorithm>
#include <string>
#include <vector>

std::vector<int> z_values(const std::string& s) {
    const int n = static_cast<int>(s.size());
    std::vector<int> z(n);
    int left = 0, right = 0;
    for (int i = 1; i < n; ++i) {
        if (i < right) {
            z[i] = std::min(right - i, z[i - left]);
        }
        while (z[i] < n - i && s[z[i]] == s[i + z[i]]) {
            ++z[i];
        }
        if (i + z[i] > right) {
            left = i;
            right = i + z[i];
        }
    }
    return z;
}
```

## Luyện tập

1. Dãy Z của aaaa là gì theo quy ước trên?
2. Ghép mẫu và văn bản để tìm mẫu cần ngăn bằng gì?

## Đáp án

1. [0,3,2,1].
2. Một ký tự hoặc mã hiệu không xuất hiện trong cả hai, để đoạn khớp không vượt phần mẫu.

Xem [phiếu tra nhanh](/cheatsheet/icpc-z-array-doi-chieu-tien-to/).
