---
title: "Đếm cặp có tổng bằng x kể cả giá trị trùng"
summary: "Hai con trỏ trên dãy đã sắp xếp đếm các cặp chỉ số khác nhau."
grades: [10]
topic: "C++17 · Hai con trỏ đếm cặp"
keywords: ["C++17", "hai con trỏ", "đếm cặp", "giá trị trùng", "dãy sắp xếp"]
---

## Mục tiêu

- Đếm mọi cặp chỉ số i < j có tổng bằng x.
- Gom các bản trùng để đếm đúng số tổ hợp mà không bỏ sót.

## Giải thích

Sắp dãy tăng rồi đặt left ở đầu và right là iterator sau-cuối. Nếu hai đầu cộng lại nhỏ hơn x, giá trị ở left không thể ghép với bất kỳ vị trí còn lại nào, nên bỏ cả nhóm giá trị trùng ở đầu. Nếu tổng lớn hơn x, bỏ cả nhóm trùng ở cuối.

Khi tổng bằng x và hai giá trị khác nhau, mọi bản ở nhóm trái ghép được với mọi bản ở nhóm phải; cộng tích số lượng hai nhóm rồi bỏ cả hai nhóm. Nếu hai giá trị biên bằng nhau, mọi giá trị còn lại bằng nhau; số cặp chỉ số là m × (m − 1) / 2.

Giá trị cần được giữ trong int; tổng được tính bằng long long. Số cặp tối đa n(n−1)/2 phải vừa long long. Khi đếm m phần tử bằng nhau, chia một trong hai thừa số cho 2 trước khi nhân để tránh tràn trung gian. Sắp xếp O(n log n), đếm O(n), bộ nhớ phụ O(n) do hàm nhận bản sao.

## Ví dụ minh họa

Dãy có hai số −2, hai số 0 và hai số 2. Với x = 0, có 2 × 2 cặp giữa −2 và 2, cùng một cặp giữa hai số 0: tổng cộng 5.

~~~cpp
#include <algorithm>
#include <cstddef>
#include <iostream>
#include <vector>

long long demCap(std::vector<int> a, long long x) {
    std::sort(a.begin(), a.end());
    std::size_t trai = 0, phai = a.size();
    long long soCap = 0;

    while (trai < phai) {
        long long tong = 1LL * a[trai] + a[phai - 1];
        if (tong < x) {
            std::size_t k = trai + 1;
            while (k < phai && a[k] == a[trai]) ++k;
            trai = k;
        } else if (tong > x) {
            std::size_t k = phai - 1;
            while (k > trai && a[k - 1] == a[phai - 1]) --k;
            phai = k;
        } else if (a[trai] == a[phai - 1]) {
            long long u = static_cast<long long>(phai - trai);
            long long v = u - 1;
            if (u % 2 == 0) u /= 2;
            else v /= 2;
            soCap += u * v;
            break;
        } else {
            std::size_t cuoiTrai = trai + 1;
            while (cuoiTrai < phai && a[cuoiTrai] == a[trai]) ++cuoiTrai;
            std::size_t dauPhai = phai - 1;
            while (dauPhai > cuoiTrai && a[dauPhai - 1] == a[phai - 1]) --dauPhai;
            long long slTrai = static_cast<long long>(cuoiTrai - trai);
            long long slPhai = static_cast<long long>(phai - dauPhai);
            soCap += slTrai * slPhai;
            trai = cuoiTrai;
            phai = dauPhai;
        }
    }
    return soCap;
}

int main() {
    std::vector<int> a{-2, -2, 0, 0, 2, 2};
    std::cout << demCap(a, 0) << '\n';
}
~~~

Kết quả là 5. Các nhóm trùng được đếm theo số cặp chỉ số, không chỉ theo các cặp giá trị khác nhau.

## Luyện tập

1. Có bốn phần tử cùng giá trị 1 và mục tiêu 2. Có bao nhiêu cặp chỉ số?
2. Với hai bản −2 và ba bản 2, mục tiêu 0, có bao nhiêu cặp?

### Đáp án có giải thích

1. Có 4 × 3 / 2 = 6 cặp chỉ số khác nhau.
2. Mỗi −2 ghép với mỗi 2, nên có 2 × 3 = 6 cặp.

[Ôn cheatsheet của bài](/cheatsheet/cp10-cpp17-two-pointers/)
