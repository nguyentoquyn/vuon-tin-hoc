---
title: "Tra nhanh – C++17 – Tránh trộn size_t với số âm"
summary: "Dùng kiểu kích thước không âm và viết vòng lặp lùi an toàn."
grades: [10]
topic: "C++17 · kiểu kích thước và chỉ số"
keywords: ["C++17", "STL", "size_t", "signed", "index"]
lesson: "cpp10-stl-size-t-signed-index"
---

## Ghi nhớ
- size() trả kiểu size_type không dấu.
- Số âm chuyển sang unsigned có thể thành giá trị rất lớn.
- Không kiểm tra unsigned bằng điều kiện i >= 0.
- Duyệt lùi an toàn bằng i > 0 rồi truy cập i − 1.
- Trừ unsigned có thể quay vòng.
- Bật cảnh báo compiler để thấy so sánh signed/unsigned.

Ôn [bài tránh trộn size_t với số âm](/bai-hoc/cpp10-stl-size-t-signed-index/).
