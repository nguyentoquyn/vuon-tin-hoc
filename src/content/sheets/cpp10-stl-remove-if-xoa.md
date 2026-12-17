---
title: "Tra nhanh – C++17 – Xóa theo điều kiện với remove_if"
summary: "Kết hợp thuật toán remove_if và vector::erase để xóa thật các phần tử."
grades: [10]
topic: "C++17 · thuật toán và vector"
keywords: ["C++17", "STL", "remove_if", "erase", "vector"]
lesson: "cpp10-stl-remove-if-xoa"
---

## Ghi nhớ
- remove_if dồn phần tử được giữ lên đầu đoạn.
- remove_if không tự thay đổi size của vector.
- Gọi erase(newEnd, end()) để loại phần đuôi.
- Mẫu erase-remove thường xử lý xóa điều kiện trong O(n).
- Không đọc các giá trị ở đoạn newEnd đến end().
- Predicate nên trả true cho phần tử muốn loại bỏ.

Ôn [bài xóa theo điều kiện với remove_if](/bai-hoc/cpp10-stl-remove-if-xoa/).
