---
title: "Tra nhanh – Lấy mẫu âm thanh số"
summary: "Phân biệt tần số lấy mẫu với độ sâu bit và ước lượng kích thước âm thanh thô."
grades: [7]
topic: "Biểu diễn âm thanh số"
keywords: ["lớp 7", "âm thanh số", "mẫu", "Hz", "bit"]
lesson: "am-thanh-so-va-lay-mau"
---

## Hai thông số khác nhau

- **Tần số lấy mẫu**: số lần đo biên độ mỗi giây, thường ghi bằng Hz.
- **Độ sâu bit**: số bit để ghi một mẫu; `b` bit cho tối đa `2ᵇ` mức.
- **Số kênh**: đơn âm = 1; stereo = 2.

## Dung lượng thô

```text
bit ≈ giây × mẫu/giây × bit/mẫu × số kênh
byte ≈ bit ÷ 8
```

Ví dụ: 2 giây × 8.000 mẫu/s × 8 bit × 1 kênh = 128.000 bit = 16.000 byte.

Tệp thực tế còn phụ thuộc định dạng và cách nén; tần số hoặc độ sâu lớn hơn làm tăng dữ liệu thô, không tự bảo đảm âm thanh hay hơn.

Ôn [bài Âm thanh trở thành dữ liệu số như thế nào?](/bai-hoc/am-thanh-so-va-lay-mau/).
