---
title: "Sàng Eratosthenes: bộ nhớ, biên và kết quả"
summary: "Cấp bảng đánh dấu an toàn rồi xuất danh sách số nguyên tố đến N."
grades: [10]
topic: "C++17 · Sàng và giới hạn bộ nhớ"
keywords: ["C++17", "sàng Eratosthenes", "vector", "giới hạn chỉ số", "số nguyên tố"]
---

## Mục tiêu

- Cấp vùng đánh dấu có đúng các vị trí từ 0 đến N.
- Kiểm tra biên trước khi truy cập và trả danh sách số nguyên tố.

## Giải thích

Sàng cần một ô cho mỗi số trong đoạn đóng [0, N], vì vậy bảng có N + 1 phần tử. Ví dụ dùng vector<unsigned char> để mỗi vị trí là một giá trị byte thông thường, tránh giao diện tham chiếu đặc biệt của vector<bool>. Nếu N < 2, danh sách số nguyên tố rỗng và không cần truy cập 0 hay 1.

Trong vòng đánh dấu, điều kiện p <= N / p kiểm tra p² không vượt N mà không nhân p × p trong điều kiện. Sau đó m được khởi tạo bằng 1LL × p × p, nên phép nhân bắt đầu ở kiểu rộng hơn. Trước khi cấp bảng lớn, cần đối chiếu N với giới hạn bộ nhớ của đề; vector có N + 1 byte đánh dấu, ngoài phần bộ nhớ của danh sách kết quả.

Thời gian O(N log log N); bảng đánh dấu dùng O(N) byte và danh sách trả về dùng thêm O(π(N)) số nguyên.

## Ví dụ minh họa

Hàm trả về các số nguyên tố thay vì chỉ xây bảng rồi bỏ kết quả.

~~~cpp
#include <cstddef>
#include <iostream>
#include <vector>

std::vector<int> sang(int N) {
    if (N < 2) return {};
    const std::size_t gioiHan = static_cast<std::size_t>(N);
    std::vector<unsigned char> laNguyenTo(gioiHan + 1, 1);
    laNguyenTo[0] = laNguyenTo[1] = 0;

    for (int p = 2; p <= N / p; ++p) {
        if (!laNguyenTo[static_cast<std::size_t>(p)]) continue;
        for (long long m = 1LL * p * p; m <= N; m += p)
            laNguyenTo[static_cast<std::size_t>(m)] = 0;
    }

    std::vector<int> ketQua;
    for (std::size_t x = 2; x <= gioiHan; ++x)
        if (laNguyenTo[x]) ketQua.push_back(static_cast<int>(x));
    return ketQua;
}

int main() {
    for (int p : sang(20)) std::cout << p << " ";
    std::cout << '\n';
}
~~~

Với N = 20, chương trình in 2, 3, 5, 7, 11, 13, 17, 19. Bảng có 21 vị trí; mọi chỉ số được dùng đều nằm trong [0, 20].

## Luyện tập

1. Bảng đánh dấu cho N = 10 cần bao nhiêu phần tử và kết quả in ra là gì?
2. Nếu N = 1, vì sao hàm trả danh sách rỗng trước khi gán laNguyenTo[1]?

## Đáp án có giải thích

1. Cần 11 ô cho các chỉ số 0 đến 10; kết quả là 2, 3, 5, 7.
2. Hàm xử lý N < 2 trước khi cấp hoặc truy cập bảng, nên không cần tạo ô 0 và 1 cho trường hợp không có số nguyên tố nào.

[Ôn cheatsheet của bài](/cheatsheet/cp10-cpp17-sieve-primes/)
