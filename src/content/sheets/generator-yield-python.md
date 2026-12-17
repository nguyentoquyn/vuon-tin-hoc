---
title: "Tra nhanh – Generator và yield"
summary: "Sinh một giá trị mỗi lượt duyệt để xử lý dãy lớn mà không tạo sẵn cả danh sách."
grades: [10]
topic: "Lập trình cơ bản"
keywords: ["lớp 10", "generator", "yield", "next", "Python"]
lesson: "generator-yield-python"
---

## Nhớ nhanh

- Hàm có `yield` trả về generator.
- Mỗi lượt `next()` hoặc `for` tiếp tục hàm tới `yield` kế tiếp.
- Generator giữ trạng thái và thường chỉ duyệt một lần.
- `list(generator)` tiêu thụ generator và lưu mọi phần tử.
- Gọi lại hàm để có generator mới; danh sách phù hợp nếu cần chỉ số hoặc duyệt lại.

Ôn [bài Generator và yield](/bai-hoc/generator-yield-python/).
