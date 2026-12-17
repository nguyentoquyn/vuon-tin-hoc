---
title: "C++17 – Nối nhiều phần vào std::string"
summary: "Gom dữ liệu vào chuỗi đích mà hạn chế tạo nhiều chuỗi tạm."
grades: [10]
topic: "C++17 · string và chi phí sao chép"
keywords: ["C++17", "STL", "string", "append", "nối chuỗi"]
---

## Mục tiêu
- Chọn += hoặc append cho phần được nối.
- Giải thích vì sao nối lặp tạo nhiều bản trung gian có thể tốn kém.

## Giải thích
Phép cộng chuỗi tạo ra một chuỗi kết quả; trong vòng lặp, cách liên tục gán s = s + x có thể sao chép phần đã ghép nhiều lần. Dùng += hoặc append nối trực tiếp vào chuỗi đích thường diễn đạt đúng mục đích hơn. Nếu biết tổng dung lượng gần đúng, reserve có thể giảm cấp phát lại; reserve không thêm ký tự. Không dựa vào một dung lượng tăng cụ thể hay giả định phép cộng luôn bị tối ưu thành nối tại chỗ.

Nối k ký tự có chi phí O(k) cộng chi phí cấp phát. Dồn n phần lặp lại bằng phép cộng ngây thơ có thể sao chép tổng số ký tự bậc O(n²); thêm bằng += có chi phí tuyến tính tổng thể theo số ký tự được tạo.

## Ví dụ
~~~cpp
#include <iostream>
#include <string>
#include <vector>

int main() {
    std::vector<std::string> phan{"C++", "17", "STL"};
    std::string ketQua;
    ketQua.reserve(8);
    for (const auto& x : phan) ketQua += x;
    std::cout << ketQua << "\n";
}
~~~

Chuỗi kết quả là C++17STL, gồm tám ký tự. reserve(8) xin dung lượng trước nhưng size chỉ tăng khi += thêm từng phần.

## Luyện tập
1. Trong vòng lặp nối từng ký tự vào một chuỗi dài dần, vì sao s = s + kyTu có thể lặp lại việc sao chép phần cũ?
2. reserve(100) có tạo sẵn một trăm ký tự để đọc s[99] không?

## Đáp án gợi ý
1. Mỗi phép cộng có thể tạo chuỗi kết quả mới rồi chép toàn bộ tiền tố đã tích lũy. Lặp nhiều lần có thể tạo tổng công việc bậc hai.
2. Không. Nó chỉ dự trữ sức chứa. size vẫn bằng số ký tự thực sự đã thêm.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-string-noi-chuoi-hieu-qua/).
