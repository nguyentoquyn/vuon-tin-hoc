---
title: "Tra nhanh – Ngăn xếp đơn điệu (Monotonic Stack)"
summary: "Tìm phần tử lớn hơn gần nhất ở bên phải trong một lượt quét."
grades: [11]
topic: "Cấu trúc dữ liệu và thuật toán nâng cao"
keywords: ["lớp 11", "ngăn xếp", "phần tử lớn hơn"]
lesson: "ngan-xep-don-dieu"
---

## Quy tắc

- Quét từ trái sang phải, lưu **chỉ số** chưa có câu trả lời.
- Khi giá trị mới lớn hơn đỉnh, gán nó làm câu trả lời rồi lấy đỉnh ra.
- Dùng `<` nếu yêu cầu “lớn hơn”; dùng `<=` nếu yêu cầu “lớn hơn hoặc bằng”.
- Mỗi chỉ số vào/ra một lần: `O(n)` thời gian, `O(n)` bộ nhớ.
- Không còn ứng viên được giải thì giữ `-1`.

Ví dụ `[2, 1, 4, 3]` → `[4, 4, -1, -1]`.

Ôn [bài Ngăn xếp đơn điệu tìm phần tử lớn hơn](/bai-hoc/ngan-xep-don-dieu/).
