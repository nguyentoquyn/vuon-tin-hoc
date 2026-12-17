---
title: "Tra nhanh – C++17 – Dùng string_view mà không làm chủ chuỗi"
summary: "Tạo view có chi phí phù hợp và giữ dữ liệu gốc còn sống."
grades: [10]
topic: "C++17 · string_view"
keywords: ["C++17", "STL", "string_view", "bộ nhớ", "vòng đời"]
lesson: "cpp10-stl-string-view-vong-doi"
---

## Ghi nhớ
- string_view giữ pointer và length, không sở hữu dữ liệu.
- Từ string có size hoặc bản sao view: O(1).
- Từ con trỏ null-terminated: dò length, O(n).
- Pointer kèm độ dài đã biết tạo view O(1).
- Dữ liệu gốc phải còn sống và không tái cấp phát.
- data() không bảo đảm null ngay sau cuối view.

Ôn [bài dùng string_view mà không làm chủ chuỗi](/bai-hoc/cpp10-stl-string-view-vong-doi/)
