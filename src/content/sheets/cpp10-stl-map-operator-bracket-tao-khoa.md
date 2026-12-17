---
title: "Tra nhanh – C++17 – Cẩn thận map::operator[] tự tạo khóa"
summary: "Tránh vô tình sửa map chỉ vì muốn đọc giá trị của một khóa."
grades: [10]
topic: "C++17 · map và tra cứu"
keywords: ["C++17", "STL", "map", "operator[]", "tra cứu"]
lesson: "cpp10-stl-map-operator-bracket-tao-khoa"
---

## Ghi nhớ
- operator[] trả tham chiếu tới giá trị ánh xạ.
- Khóa thiếu sẽ được chèn với giá trị mặc định.
- Với int, giá trị mới thường bằng 0.
- Dùng find để kiểm tra thiếu mà không sửa map.
- Dùng at để đọc khóa bắt buộc tồn tại; thiếu thì ném ngoại lệ.
- map::operator[] tốn O(log n).

Ôn [bài cẩn thận map::operator[] tự tạo khóa](/bai-hoc/cpp10-stl-map-operator-bracket-tao-khoa/).
