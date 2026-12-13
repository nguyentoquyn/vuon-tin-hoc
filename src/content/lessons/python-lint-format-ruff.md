---
title: "Tìm lỗi quy ước và định dạng Python với Ruff"
summary: "Dùng linter và formatter để giữ mã dễ đọc, nhất quán trong dự án."
grades: [11]
topic: "Phân tích tĩnh và chất lượng Python"
keywords: ["lớp 11", "Python", "Ruff", "lint", "format"]
---

## Sau bài này

- Phân biệt lint với format mã.
- Chạy Ruff để nhận gợi ý về quy ước và một số lỗi thường gặp.
- Xem lại thay đổi tự động trước khi chấp nhận.

## Mã nhất quán dễ đọc hơn

Lint kiểm tra quy tắc và một số mẫu lỗi; formatter tự sắp xếp khoảng trắng/định dạng theo quy tắc. Ruff là công cụ bên ngoài cho Python. Trong môi trường ảo, nhóm có thể chạy:

```text
ruff check src/
ruff format --check src/
```

Lệnh `ruff check --fix` có thể tự sửa một số phát hiện, nhưng không phải thay đổi nào cũng đúng với ý định của chương trình. Xem diff trước khi lưu. Formatter không sửa thuật toán sai; lint sạch cũng không bảo đảm chương trình đúng.

## Tự luyện

Một chương trình có khoảng trắng đúng chuẩn nhưng tính tổng sai. Formatter có sửa được lỗi tính toán không?

### Đáp án gợi ý

Không. Formatter chỉ chỉnh cách trình bày; cần kiểm thử và xem lại logic để phát hiện tổng sai.
