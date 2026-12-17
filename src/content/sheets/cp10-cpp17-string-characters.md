---
title: "Tra nhanh – Chuỗi string và ký tự trong C++17"
summary: "Lưu văn bản bằng string, truy cập ký tự và chọn cin hay getline để đọc."
grades: [10]
topic: "C++17 · Chuỗi ký tự"
keywords: ["C++17", "string", "ký tự", "chuỗi", "getline"]
lesson: "cp10-cpp17-string-characters"
---

## Tra nhanh

- `std::string` lưu dãy char; nạp `<string>`.
- `size()` cho số đơn vị char đang lưu.
- `cin >> s` dừng ở khoảng trắng.
- `getline(cin, s)` đọc cả dòng có dấu cách.
- Chỉ số hợp lệ là 0 đến `s.size() - 1`.
- UTF-8 tiếng Việt có thể dùng nhiều byte cho một chữ.

[Ôn bài học Chuỗi string và ký tự trong C++17](/bai-hoc/cp10-cpp17-string-characters/)