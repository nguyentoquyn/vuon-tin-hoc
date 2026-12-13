---
title: "Kiểm thử sai khác bằng harness C++ có seed cố định"
summary: "Sinh nhiều bộ nhỏ tái lập, so lời giải tối ưu với bộ vét cạn độc lập."
grades: [10]
topic: "C++17 · Harness kiểm thử sai khác"
keywords: ["C++17", "differential testing", "mt19937", "vét cạn", "seed"]
---

## Mục tiêu

- Viết harness C++ tạo đầu vào giả ngẫu nhiên có thể tái lập.
- So lời giải nhanh với bộ vét cạn độc lập và in đủ dữ liệu khi lệch.

## Giải thích

Differential testing so hai cách giải trên cùng nhiều đầu vào nhỏ. Bộ vét cạn phải đủ đơn giản để kiểm tra bằng tay; nếu hai kết quả khác nhau, hãy in hạt giống, số lần thử, mục tiêu và dãy để tái hiện lỗi. std::mt19937 với seed cố định sinh cùng chuỗi giá trị giả ngẫu nhiên trong môi trường chuẩn; giữ nguyên thứ tự gọi bộ sinh khi muốn tái lập ca cụ thể.

Kiểm thử này tìm được lỗi nhưng không chứng minh thuật toán đúng cho mọi đầu vào. Thêm ca biên riêng, như dãy rỗng, số âm và nhiều bản trùng. Ví dụ so sánh hàm đếm cặp hai con trỏ với hàm thử mọi i < j.

Mỗi bộ vét cạn O(n²); với T ca và n nhỏ, tổng O(Tn²). Bộ nhớ mỗi ca O(n).

## Ví dụ minh họa

Harness dùng seed cố định 2026. Khi sai, nó in đủ phần tử và trả mã lỗi khác 0.

~~~cpp
#include <algorithm>
#include <cstddef>
#include <iostream>
#include <random>
#include <vector>

long long nhanh(std::vector<int> a, long long x) {
    std::sort(a.begin(), a.end());
    std::size_t trai = 0, phai = a.size();
    long long dem = 0;
    while (trai < phai) {
        long long tong = 1LL * a[trai] + a[phai - 1];
        if (tong < x) {
            ++trai;
        } else if (tong > x) {
            --phai;
        } else if (a[trai] == a[phai - 1]) {
            long long u = static_cast<long long>(phai - trai);
            long long v = u - 1;
            if (u % 2 == 0) u /= 2;
            else v /= 2;
            dem += u * v;
            break;
        } else {
            std::size_t cuoiTrai = trai + 1;
            while (cuoiTrai < phai && a[cuoiTrai] == a[trai]) ++cuoiTrai;
            std::size_t dauPhai = phai - 1;
            while (dauPhai > cuoiTrai && a[dauPhai - 1] == a[phai - 1]) --dauPhai;
            long long slTrai = static_cast<long long>(cuoiTrai - trai);
            long long slPhai = static_cast<long long>(phai - dauPhai);
            dem += slTrai * slPhai;
            trai = cuoiTrai;
            phai = dauPhai;
        }
    }
    return dem;
}

long long brute(const std::vector<int>& a, long long x) {
    long long dem = 0;
    for (int i = 0; i < static_cast<int>(a.size()); ++i)
        for (int j = i + 1; j < static_cast<int>(a.size()); ++j)
            if (1LL * a[i] + a[j] == x) ++dem;
    return dem;
}

int main() {
    std::mt19937 rng(2026);
    std::uniform_int_distribution<int> kichThuoc(0, 12);
    std::uniform_int_distribution<int> giaTri(-8, 8);

    for (int lan = 0; lan < 300; ++lan) {
        std::vector<int> a(kichThuoc(rng));
        for (int& x : a) x = giaTri(rng);
        int mucTieu = giaTri(rng);

        long long x = nhanh(a, mucTieu);
        long long y = brute(a, mucTieu);
        if (x != y) {
            std::cerr << "seed=2026 lan=" << lan << " target=" << mucTieu << '\n';
            for (int z : a) std::cerr << z << " ";
            std::cerr << '\n';
            return 1;
        }
    }
    std::cout << "OK\n";
}
~~~

Seed và thứ tự sinh số được giữ cố định để cùng harness tái tạo các ca. Khi có sai khác, bộ vét cạn là đối chiếu chứ không phải bằng chứng tổng quát.

## Luyện tập

1. Vì sao hàm brute chỉ duyệt j > i?
2. Harness in seed và dãy khi hai kết quả khác nhau để làm gì?

### Đáp án có giải thích

1. Điều kiện này dùng hai chỉ số khác nhau và không đếm lại cặp (j, i) sau cặp (i, j).
2. Nó cho phép tái chạy đúng đầu vào gây lỗi, rồi thu nhỏ và truy vết ca đó.

[Ôn cheatsheet của bài](/cheatsheet/cp10-debug-differential-testing/)
