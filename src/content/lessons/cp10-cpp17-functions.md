---
title: "Tách lời giải thành hàm trong C++17"
summary: "Khai báo hàm có tham số và giá trị trả về để chia một lời giải thành các phần rõ ràng."
grades: [10]
topic: "C++17 · Hàm"
keywords: ["C++17", "hàm", "tham số", "return"]
---

## Mục tiêu

- Viết hàm nhận đầu vào qua tham số và trả kết quả bằng return.
- Phân biệt biến cục bộ trong hàm với biến của hàm gọi.

## Giải thích

Hàm gom một nhiệm vụ thành phần có tên. Phần khai báo ghi kiểu trả về, tên hàm và các tham số; thân hàm nằm trong ngoặc nhọn. Khi gọi, chương trình truyền đối số theo đúng thứ tự. `return` trả giá trị phù hợp với kiểu đã khai báo và kết thúc lần gọi đó.

Biến khai báo bên trong hàm là cục bộ, chỉ dùng được trong phạm vi hàm. Nếu hàm không cần trả dữ liệu, có thể dùng kiểu `void`. Với bài toán tính toán, một hàm trả kết quả thường dễ kiểm tra và tái sử dụng hơn in trực tiếp bên trong.

## Ví dụ minh họa

Hàm sau nhận hai số nguyên và trả về số lớn hơn. main gọi hàm rồi mới in kết quả, nên phần tính toán và nhập/xuất được tách riêng.

~~~cpp
#include <iostream>

int lonHon(int a, int b) {
    if (a > b) return a;
    return b;
}

int main() {
    int x, y;
    std::cin >> x >> y;
    std::cout << lonHon(x, y) << '\n';
    return 0;
}
~~~

## Luyện tập

1. Với đầu vào `6 9`, hàm in ra số nào?
2. Biến `a` khai báo trong lonHon có thể được dùng trực tiếp trong main không?

### Đáp án có giải thích

1. Hàm trả 9 vì 6 không lớn hơn 9; main in giá trị trả về.
2. Không. `a` là tham số cục bộ của lonHon, chỉ tồn tại trong phạm vi hàm đó. main dùng x và y của mình rồi truyền chúng khi gọi hàm.

[Mở cheatsheet của bài](/cheatsheet/cp10-cpp17-functions/)