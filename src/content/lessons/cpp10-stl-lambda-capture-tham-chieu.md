---
title: "Lambda trong C++ – Truy cập biến qua tham chiếu"
summary: "Cho lambda truy cập biến gốc nhưng phải giữ vòng đời an toàn."
grades: [10]
topic: "C++17 · lambda và vòng đời"
keywords: ["C++17", "STL", "lambda", "capture by reference", "lifetime"]
---

## Mục tiêu
- Dùng [&x] để quan sát hoặc sửa biến gốc.
- Tránh lưu lambda tham chiếu tới biến đã hết vòng đời.

## Giải thích
Capture [ &x ] lưu tham chiếu tới x thay vì bản sao. Lambda có thể đọc giá trị mới nhất và thay đổi x. Capture [&] áp dụng cho các biến ngoài được dùng trong thân, nhưng có thể che giấu phụ thuộc; capture tường minh thường dễ kiểm tra hơn. Nếu lambda được lưu lại và gọi sau khi biến cục bộ đã bị hủy, tham chiếu trở thành treo. Các thuật toán đồng bộ gọi predicate ngay thường an toàn hơn việc trả closure ra ngoài.

Gọi một lambda capture tham chiếu không sao chép đối tượng được tham chiếu; độ phức tạp phần thân do phép toán bên trong quyết định.

## Ví dụ
~~~cpp
#include <iostream>

int main() {
    int tong = 0;
    auto cong = [&tong](int x) { tong += x; };
    cong(4);
    cong(6);
    std::cout << tong << "\n";
}
~~~

Lambda cập nhật chính biến tong, nên kết quả là 10. tong vẫn còn sống trong suốt hai lần gọi.

## Luyện tập
1. Lambda capture [&x] được lưu trong biến toàn cục nhưng x là biến cục bộ đã hết hàm. Gọi lambda có an toàn không?
2. Một thuật toán sort gọi comparator trong lúc hàm đang chạy đồng bộ. Capture tham chiếu tới biến cục bộ còn sống hết lời gọi có thể phù hợp không?

## Đáp án gợi ý
1. Không. Tham chiếu capture trỏ tới x đã bị hủy, nên gọi lambda gây hành vi không xác định.
2. Có, nếu comparator không thoát ra ngoài và biến vẫn sống trong toàn bộ lời gọi sort.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-lambda-capture-tham-chieu/).
