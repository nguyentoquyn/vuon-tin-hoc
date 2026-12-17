---
title: "C++17 – Kiểm tra nguy cơ tràn số khi tính std::lcm"
summary: "Dự đoán lcm vượt kiểu và kiểm tra phép nhân trước khi tạo kết quả."
grades: [10]
topic: "C++17 · std::lcm và tràn số"
keywords: ["C++17", "STL", "std::lcm", "numeric", "overflow"]
---

## Mục tiêu

- Dùng std::lcm cho dữ liệu đã biết kết quả vừa kiểu chung.
- Kiểm tra phép nhân trước khi tính lcm có thể vượt giới hạn.

## Giải thích

C++17 cung cấp std::lcm trong <numeric>. Hàm nhận hai kiểu số nguyên không phải bool và trả kiểu chung không âm. Độ lớn tuyệt đối của mỗi đối số phải biểu diễn được trong kiểu chung, và kết quả lcm cũng phải biểu diễn được; nếu vi phạm, hành vi không xác định. API không trả cờ báo tràn. Ví dụ 0 và một số bất kỳ có lcm bằng 0.

Với đầu vào không âm, có thể kiểm tra an toàn trước phép nhân: xử lý riêng trường hợp có số 0; với hai số dương, đặt g = std::gcd(a,b), rồi kiểm tra a/g <= max/b trước khi tính (a/g)*b. Chia trước khi nhân giảm giá trị trung gian. Không gọi std::lcm với trường hợp đã biết không vừa kiểu.

std::gcd trong phép kiểm tra có độ phức tạp logarithmic theo độ lớn nhỏ hơn; phép kiểm tra giới hạn còn lại O(1), bộ nhớ phụ O(1).

## Ví dụ

Hàm sau chỉ tính lcm không âm khi kết quả biểu diễn được trong long long.

~~~cpp
#include <iostream>
#include <limits>
#include <numeric>

bool lcmAnToan(long long a, long long b, long long& ketQua) {
    if (a < 0 || b < 0) return false;
    if (a == 0 || b == 0) {
        ketQua = 0;
        return true;
    }
    long long g = std::gcd(a, b);
    long long rutGon = a / g;
    if (rutGon > std::numeric_limits<long long>::max() / b) return false;
    ketQua = rutGon * b;
    return true;
}

int main() {
    long long kq = 0;
    if (lcmAnToan(18, 30, kq))
        std::cout << kq << " " << std::lcm(18LL, 30LL) << '\n';
    if (!lcmAnToan(3037000500LL, 3037000501LL, kq))
        std::cout << "vuot mien long long\n";
}
~~~

Hai giá trị đầu là 90 và 90, từ helper đã kiểm tra và std::lcm trên đầu vào an toàn. Hai số lớn liên tiếp ở lời gọi thứ hai có gcd bằng 1; phép nhân lcm vượt long long nên hàm từ chối trước khi nhân.

## Luyện tập

1. std::lcm(0, 9) bằng bao nhiêu?
2. Vì sao kiểm tra a/g <= max/b trước khi tính (a/g)*b?

## Đáp án gợi ý

1. Bằng 0, vì 0 đã là bội của mọi số nguyên.
2. Điều kiện kiểm tra thương ngưỡng trước phép nhân, nên không tạo tích bị tràn; chia một thừa số cho gcd cũng làm tích trung gian nhỏ hơn.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-gcd-lcm-va-gioi-han/).
