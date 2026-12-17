---
title: "Tra nhanh – C++17 – Chi phí chèn và xóa giữa vector"
summary: "Dự đoán số phần tử bị dịch khi chèn hoặc xóa ở giữa dãy."
grades: [10]
topic: "C++17 · vector và độ phức tạp"
keywords: ["C++17", "STL", "vector", "insert", "erase"]
lesson: "cpp10-stl-chen-xoa-chi-phi"
---

## Ghi nhớ
- Truy cập vector theo chỉ số là O(1).
- insert ở giữa cần dịch đuôi để mở chỗ.
- erase ở giữa cần dịch đuôi để lấp chỗ.
- Chèn một phần tử không tái cấp phát O(n−i+1); có tái cấp phát O(n).
- Xóa tại i dịch n−i−1 phần tử rồi hủy phần tử; trường hợp xấu O(n).
- Chọn cấu trúc theo kiểu cập nhật mà bài toán thực hiện nhiều nhất.

Ôn [bài chi phí chèn và xóa giữa vector](/bai-hoc/cpp10-stl-chen-xoa-chi-phi/).
