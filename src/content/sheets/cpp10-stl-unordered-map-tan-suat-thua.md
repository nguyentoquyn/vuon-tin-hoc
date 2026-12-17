---
title: "Tra nhanh – C++17 – Đếm tần suất với unordered_map khi các giá trị cách xa nhau"
summary: "Đếm số lần xuất hiện mà không cần cấp mảng cho mọi giá trị có thể có."
grades: [10]
topic: "C++17 · unordered_map và tần suất"
keywords: ["C++17", "STL", "unordered_map", "tần suất", "lookup"]
lesson: "cpp10-stl-unordered-map-tan-suat-thua"
---

## Ghi nhớ
- unordered_map lưu khóa thực sự xuất hiện.
- ++dem[x] tạo số đếm mặc định 0 rồi tăng.
- Với k giá trị phân biệt, bộ nhớ O(k).
- n lần cập nhật có thời gian kỳ vọng O(n).
- Trường hợp xấu do va chạm có thể bậc hai.
- Mảng tần suất có thể gọn hơn nếu miền nhỏ và chặt.

Ôn [bài đếm tần suất miền giá trị thưa bằng unordered_map](/bai-hoc/cpp10-stl-unordered-map-tan-suat-thua/).
