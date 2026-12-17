---
title: "C++17 – Chuyển chuỗi thành số với from_chars"
summary: "Phân tích số nguyên C++17 không cấp phát và kiểm tra lỗi rõ ràng."
grades: [10]
topic: "C++17 · string và nhập dữ liệu"
keywords: ["C++17", "STL", "from_chars", "string_view", "số nguyên"]
---

## Mục tiêu
- Kiểm tra cả trạng thái lỗi và vị trí dừng khi phân tích.
- Phân biệt phân tích thành công toàn chuỗi với chỉ đọc tiền tố.

## Giải thích
std::from_chars trong <charconv> phân tích một đoạn ký tự thành số mà không tạo chuỗi tạm. Kết quả gồm ptr, vị trí đầu tiên chưa đọc, và ec, mã lỗi. Thành công với toàn bộ token cần ec == std::errc{} và ptr == last. Nếu có chữ thừa ở cuối, ptr sẽ chưa bằng last; nếu giá trị vượt miền của kiểu đích, ec báo result_out_of_range. Hàm không tự bỏ khoảng trắng đầu như một số cách nhập khác.

Phân tích n ký tự là O(n) thời gian và O(1) bộ nhớ phụ. Kiểu đích phải đủ miền cho giá trị cần đọc.

## Ví dụ
~~~cpp
#include <charconv>
#include <iostream>
#include <string>
#include <system_error>

int main() {
    std::string token = "2048";
    int giaTri = 0;
    auto ketQua = std::from_chars(token.data(),
                                  token.data() + token.size(), giaTri);
    if (ketQua.ec == std::errc{} &&
        ketQua.ptr == token.data() + token.size()) {
        std::cout << giaTri << "\n";
    }
}
~~~

Kết quả chỉ được in khi toàn bộ token hợp lệ với kiểu int. Với token 20x, ptr dừng trước x nên điều kiện toàn chuỗi thất bại.

## Luyện tập
1. Với token = "31x", from_chars có thể cho biết điều gì khiến token không phải một số nguyên hoàn chỉnh?
2. Nếu chuỗi biểu diễn một số vượt miền int, điều kiện ec == std::errc{} còn đúng không?

## Đáp án gợi ý
1. ptr trỏ tới ký tự x thay vì vị trí cuối token. Kiểm tra ptr == last phát hiện còn ký tự chưa phân tích.
2. Không. ec được đặt thành std::errc::result_out_of_range; không nên dùng kết quả như một số int hợp lệ.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-string-from-chars-so-nguyen/).
