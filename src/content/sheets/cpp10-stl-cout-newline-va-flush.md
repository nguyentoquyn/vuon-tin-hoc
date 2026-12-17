---
title: "Tra nhanh – C++17 – Dùng ký tự xuống dòng thay cho flush liên tục"
summary: "Tránh flush không cần thiết và hiểu flush là yêu cầu đồng bộ luồng."
grades: [10]
topic: "C++17 · nhập xuất contest"
keywords: ["C++17", "STL", "cout", "newline", "endl", "flush"]
lesson: "cpp10-stl-cout-newline-va-flush"
---

## Ghi nhớ
- std::endl ghi newline rồi gọi flush.
- '\n' ghi xuống dòng mà không tự flush.
- flush yêu cầu stream buffer đồng bộ với đích liên kết.
- flush không bảo đảm màn hình vật lý đã hiển thị ngay.
- Tránh flush lặp lại khi xuất dữ liệu lớn.
- Bài tương tác cần flush theo giao thức trước khi chờ phản hồi.

Ôn [bài dùng ký tự xuống dòng thay cho flush liên tục](/bai-hoc/cpp10-stl-cout-newline-va-flush/).
