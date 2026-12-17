---
title: "Tra nhanh – C++17 – Tiếp tục duyệt vector sau khi xóa"
summary: "Dùng iterator do erase trả về để tránh bỏ sót hoặc dùng vị trí đã hỏng."
grades: [10]
topic: "C++17 · iterator của vector"
keywords: ["C++17", "STL", "vector", "iterator", "erase"]
lesson: "cpp10-stl-iterator-sau-erase"
---

## Ghi nhớ
- erase trả iterator tới phần tử kế tiếp.
- Sau erase, vị trí bị xóa và đuôi sau nó không còn iterator hợp lệ.
- Không tăng iterator cũ sau khi nhánh xóa đã gán kết quả erase.
- Mỗi erase giữa vector có thể tốn O(n).
- Lặp erase nhiều lần có thể tốn O(n²).
- remove_if kết hợp erase thường xóa theo điều kiện trong O(n).

Ôn [bài tiếp tục duyệt vector sau khi xóa](/bai-hoc/cpp10-stl-iterator-sau-erase/).
