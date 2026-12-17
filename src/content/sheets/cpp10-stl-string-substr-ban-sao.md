---
title: "Tra nhanh – C++17 – Hiểu substr tạo một chuỗi con mới"
summary: "Dự đoán chi phí và giới hạn chỉ số của std::string::substr."
grades: [10]
topic: "C++17 · string và sao chép"
keywords: ["C++17", "STL", "string", "substr", "copy"]
lesson: "cpp10-stl-string-substr-ban-sao"
---

## Ghi nhớ
- substr(pos, count) trả một std::string sở hữu riêng.
- pos lớn hơn size() làm phát sinh std::out_of_range.
- count dài hơn phần còn lại thì đoạn được cắt ở cuối.
- Sửa chuỗi kết quả không sửa chuỗi gốc.
- Đoạn k ký tự cần O(k) thời gian và bộ nhớ.
- Muốn tránh sao chép có thể xem xét string_view và tuổi thọ dữ liệu.

Ôn [bài hiểu substr tạo một chuỗi con mới](/bai-hoc/cpp10-stl-string-substr-ban-sao/).
