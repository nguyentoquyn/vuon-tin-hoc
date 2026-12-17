---
title: "Tra nhanh – C++17 – Xóa map trong khi duyệt"
summary: "Dùng iterator trả về từ erase để xóa an toàn phần tử phù hợp."
grades: [10]
topic: "C++17 · iterator của map"
keywords: ["C++17", "STL", "map", "erase", "iterator"]
lesson: "cpp10-stl-map-xoa-trong-vong-lap"
---

## Ghi nhớ
- erase(iterator) trả iterator kế tiếp trong C++11 trở đi.
- Chỉ iterator tới phần tử bị xóa bị vô hiệu hóa.
- Gán kết quả erase vào iterator đang duyệt.
- Nếu không xóa thì tăng iterator một bước.
- Duyệt toàn bộ n phần tử là O(n).
- Tìm rồi xóa theo khóa thường tốn O(log n).

Ôn [bài xóa map trong khi duyệt](/bai-hoc/cpp10-stl-map-xoa-trong-vong-lap/).
