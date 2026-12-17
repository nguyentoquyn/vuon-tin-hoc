---
title: "Tra nhanh – C++17 – Quản lý bộ nhớ tự động bằng RAII"
summary: "Ưu tiên container và smart pointer để tài nguyên được giải phóng đúng lúc."
grades: [10]
topic: "C++17 · quản lý bộ nhớ"
keywords: ["C++17", "STL", "RAII", "vector", "unique_ptr", "memory"]
lesson: "cpp10-stl-raii-container-va-smart-pointer"
---

## Ghi nhớ
- RAII gắn tài nguyên với vòng đời đối tượng.
- vector tự quản lý vùng chứa dãy động.
- unique_ptr sở hữu đơn một đối tượng.
- make_unique tạo đối tượng với quản lý tự động.
- Tránh new/delete thủ công trong bài thông thường.
- Hủy vector tốn theo số phần tử cần hủy.

Ôn [bài quản lý bộ nhớ tự động bằng raii](/bai-hoc/cpp10-stl-raii-container-va-smart-pointer/).
