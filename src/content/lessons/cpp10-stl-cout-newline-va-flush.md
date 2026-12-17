---
title: "C++17 – Dùng ký tự xuống dòng thay cho flush liên tục"
summary: "Tránh flush không cần thiết và hiểu flush là yêu cầu đồng bộ luồng."
grades: [10]
topic: "C++17 · nhập xuất contest"
keywords: ["C++17", "STL", "cout", "newline", "endl", "flush"]
---

## Mục tiêu
- Phân biệt '\n' với std::endl.
- Chọn thời điểm yêu cầu đồng bộ luồng.

## Giải thích
std::endl ghi một ký tự xuống dòng rồi gọi flush trên luồng. flush yêu cầu stream buffer đồng bộ vùng đệm của luồng với đích đầu ra liên kết; nó không bảo đảm ký tự đã hiện trên màn hình vật lý ngay lập tức. Dùng '\n' cho xuống dòng thông thường vì thao tác này không tự gọi flush. Flush mỗi dòng có thể thêm overhead khi xuất lượng dữ liệu lớn. Với bài tương tác, hãy flush khi giao thức cần gửi phản hồi trước lần nhập tiếp theo.

Mỗi lần ghi có chi phí theo số byte; tránh flush không cần thiết giảm overhead cố định, còn tổng số byte vẫn là chi phí ít nhất tuyến tính.

## Ví dụ
~~~cpp
#include <iostream>

int main() {
    for (int i = 1; i <= 3; ++i)
        std::cout << i << '\n';
}
~~~

Mã ghi dấu xuống dòng nhưng không yêu cầu flush sau từng số. Bộ đệm có thể gom nhiều byte trước lần đồng bộ tiếp theo.

## Luyện tập
1. std::endl ghi gì và gọi thêm API nào?
2. Flush có bảo đảm đầu ra đã được nhìn thấy trên màn hình vật lý không?

## Đáp án gợi ý
1. Nó ghi ký tự xuống dòng rồi gọi flush trên luồng.
2. Không. flush yêu cầu stream buffer đồng bộ với đích liên kết; phần cứng hoặc hệ điều hành có thể còn bộ đệm riêng.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-cout-newline-va-flush/).
