---
title: "Tra nhanh – Cấu trúc tệp nhị phân"
summary: "Kiểm tra dấu hiệu, phiên bản và độ dài header trước khi xử lý byte nội dung."
grades: [11]
topic: "Biểu diễn và lưu trữ dữ liệu: tệp nhị phân"
keywords: ["lớp 11", "byte", "header", "tệp nhị phân", "độ dài"]
lesson: "dinh-dang-tep-nhi-phan"
---

## Trình đọc an toàn

```text
đọc đủ header?
  → kiểm tra dấu hiệu định dạng
  → kiểm tra phiên bản được hỗ trợ
  → đọc độ dài đã khai báo
  → xác nhận độ dài ≤ số byte còn lại
  → mới xử lý nội dung
```

- Header có thể chứa dấu hiệu, phiên bản, độ dài và cách diễn giải dữ liệu.
- Không tin đuôi tệp hoặc độ dài do tệp lạ khai báo.
- Tệp thiếu hoặc không hỗ trợ: dừng với thông báo, không đọc vượt dữ liệu.

Ôn [bài Đọc cấu trúc và kiểm tra tệp nhị phân](/bai-hoc/dinh-dang-tep-nhi-phan/).
