---
title: "Tra nhanh – C++17 – Nối nhiều phần vào std::string"
summary: "Gom dữ liệu vào chuỗi đích mà hạn chế tạo nhiều chuỗi tạm."
grades: [10]
topic: "C++17 · string và chi phí sao chép"
keywords: ["C++17", "STL", "string", "append", "nối chuỗi"]
lesson: "cpp10-stl-string-noi-chuoi-hieu-qua"
---

## Ghi nhớ
- += và append nối dữ liệu vào chuỗi đích.
- Phép cộng chuỗi tạo một kết quả mới về mặt ngữ nghĩa.
- Nối lặp bằng phép cộng có thể sao chép nhiều tiền tố.
- Tổng chi phí nối thường phụ thuộc tổng số ký tự tạo.
- reserve có thể giảm cấp phát nhưng không đổi size.
- Không dùng chỉ số vượt quá size sau khi reserve.

Ôn [bài nối nhiều phần vào std::string](/bai-hoc/cpp10-stl-string-noi-chuoi-hieu-qua/).
