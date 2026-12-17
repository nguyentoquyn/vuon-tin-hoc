---
title: "Tra nhanh – Khung nhập xuất cho nhiều test trong C++17"
summary: "Thiết lập luồng nhanh, đọc T test và xử lý từng trường hợp bằng cùng một khung main."
grades: [10]
topic: "C++17 · Nhập xuất contest"
keywords: ["C++17", "nhập xuất", "test case", "cin.tie", "lập trình thi đấu"]
lesson: "cp10-contest-input-output"
---

## Tra nhanh

- Đọc T rồi xử lý đúng T trường hợp.
- Đọc đủ dữ liệu của mỗi test trước khi tính.
- Đặt `sync_with_stdio(false)` trước lần nhập/xuất đầu.
- Dùng `cin.tie(nullptr)` để tránh flush tự động mỗi lần đọc.
- Không trộn cin/cout với scanf/printf sau khi tắt đồng bộ.
- Dùng `\\n` cho xuống dòng; `endl` còn flush luồng.

[Ôn bài học Khung nhập xuất cho nhiều test trong C++17](/bai-hoc/cp10-contest-input-output/)