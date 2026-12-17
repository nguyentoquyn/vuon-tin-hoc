---
title: "C++17 – Chi phí chèn và xóa giữa vector"
summary: "Dự đoán số phần tử bị dịch khi chèn hoặc xóa ở giữa dãy."
grades: [10]
topic: "C++17 · vector và độ phức tạp"
keywords: ["C++17", "STL", "vector", "insert", "erase"]
---

## Mục tiêu
- Ước lượng công việc khi thay đổi một vị trí giữa vector.
- Chọn vector phù hợp với truy cập chỉ số và cập nhật dãy.

## Giải thích
Vector truy cập phần tử theo chỉ số rất nhanh nhờ vùng nhớ liên tiếp. Đổi lại, khi insert tại vị trí giữa, các phần tử phía sau phải dịch để mở chỗ; erase tại giữa cũng dịch phần đuôi để lấp khoảng trống. Vì vậy số phần tử cần di chuyển phụ thuộc vào chiều dài phần đuôi. Nếu bài toán liên tục chèn xóa ở giữa và không cần truy cập ngẫu nhiên, một cấu trúc khác có thể phù hợp hơn, nhưng mọi lựa chọn cần cân nhắc chi phí cấp phát và truy cập.

Truy cập theo chỉ số O(1). Chèn một phần tử ở vị trí i không cấp phát lại thì dịch n − i phần tử và tạo phần tử mới, tức O(n − i + 1); nếu cấp phát lại thì chuyển O(n) phần tử. Xóa một phần tử ở i dịch n − i − 1 phần tử và hủy phần tử bị xóa, tức O(n − i). Trường hợp xấu vẫn là O(n).

## Ví dụ
~~~cpp
#include <iostream>
#include <vector>

int main() {
    std::vector<int> v{10, 20, 40, 50};
    v.insert(v.begin() + 2, 30);
    v.erase(v.begin() + 1);
    for (int x : v) std::cout << x << " ";
}
~~~

insert đặt 30 trước phần tử ở vị trí 2; erase xóa phần tử ở vị trí 1. Sau hai thao tác, dãy là 10, 30, 40, 50. Cả hai thao tác có thể dịch phần đuôi.

## Luyện tập
1. Trong vector 100 phần tử, xóa phần tử ở vị trí 98 có thể cần dịch khoảng bao nhiêu phần tử phía sau?
2. Một chương trình thường xuyên thêm vào đầu vector dài n. Vì sao chi phí có thể thành O(n) cho mỗi lần thêm?

## Đáp án gợi ý
1. Chỉ còn một phần tử ở sau vị trí 98, nên chỉ cần dịch khoảng một phần tử để lấp chỗ; độ phức tạp vẫn được mô tả O(n) trong trường hợp tổng quát.
2. Mọi phần tử hiện có phải dịch sang phải để mở chỗ. Nếu thêm lặp lại n lần, tổng chi phí có thể bậc hai.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-chen-xoa-chi-phi/).
