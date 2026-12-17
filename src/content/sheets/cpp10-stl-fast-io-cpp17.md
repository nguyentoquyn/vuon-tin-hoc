---
title: "Tra nhanh – C++17 – Tăng tốc nhập xuất trong bài contest"
summary: "Tắt đồng bộ C/C++ và tránh buộc cout flush trước mỗi lần đọc."
grades: [10]
topic: "C++17 · nhập xuất nhanh"
keywords: ["C++17", "STL", "fast io", "cin.tie", "sync_with_stdio"]
lesson: "cpp10-stl-fast-io-cpp17"
---

## Ghi nhớ
- Đặt sync_with_stdio(false) ở đầu main.
- Đặt cin.tie(nullptr) để không flush cout trước mỗi lần nhập.
- Cấu hình trước thao tác I/O đầu tiên.
- Không trộn scanf/printf với cin/cout cùng luồng sau khi tắt sync.
- Đọc n giá trị cần O(n) thao tác.
- Fast I/O giúp giảm overhead cho dữ liệu lớn.

Ôn [bài tăng tốc nhập xuất trong bài contest](/bai-hoc/cpp10-stl-fast-io-cpp17/).
