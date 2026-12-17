---
title: "Tra nhanh – C++17 – Nhận biết khi vector cấp phát lại bộ nhớ"
summary: "Bảo vệ iterator, con trỏ và tham chiếu khi vector tăng dung lượng."
grades: [10]
topic: "C++17 · vector và bộ nhớ"
keywords: ["C++17", "STL", "vector", "reallocation", "iterator"]
lesson: "cpp10-stl-cap-phat-lai-va-tham-chieu"
---

## Ghi nhớ
- Vector lưu phần tử liên tiếp trong bộ nhớ.
- Cấp phát lại có thể xảy ra khi thêm lúc vector đầy.
- Cấp phát lại làm mọi con trỏ, iterator và tham chiếu cũ treo.
- reserve có thể tránh cấp phát lại khi số phần tử nằm trong giới hạn.
- erase vẫn vô hiệu hóa các vị trí từ chỗ xóa trở về sau.
- Lấy tham chiếu sau khi hoàn tất các thao tác cấu trúc sẽ dễ an toàn hơn.

Ôn [bài nhận biết khi vector cấp phát lại bộ nhớ](/bai-hoc/cpp10-stl-cap-phat-lai-va-tham-chieu/).
