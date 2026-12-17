---
title: "Tra nhanh – Đồng thời và tranh chấp dữ liệu"
summary: "Coi thao tác đọc–sửa–ghi là một đơn vị cần bảo vệ khi nhiều tác vụ cùng cập nhật."
grades: [12]
topic: "Lập trình nâng cao: đồng thời và chia sẻ trạng thái"
keywords: ["lớp 12", "đồng thời", "race condition", "vùng tới hạn", "khóa"]
lesson: "dong-thoi-va-tranh-chap-du-lieu"
---

## Dấu hiệu tranh chấp

```text
Tác vụ A đọc 0       Tác vụ B đọc 0
A tính 1             B tính 1
A ghi 1              B ghi 1
Kết quả 1 thay vì 2
```

- **Đồng thời:** nhiều tác vụ cùng tiến triển; **song song:** thật sự chạy cùng lúc trên nhiều lõi.
- Bảo vệ vùng đọc–sửa–ghi bằng khóa/vùng tới hạn.
- Hoặc giảm dữ liệu dùng chung; mỗi tác vụ ghi riêng rồi gộp kết quả.
- Luôn bảo đảm khóa được nhả, kể cả khi xảy ra lỗi.

Ôn [bài Khi hai tác vụ cùng cập nhật một dữ liệu](/bai-hoc/dong-thoi-va-tranh-chap-du-lieu/).
