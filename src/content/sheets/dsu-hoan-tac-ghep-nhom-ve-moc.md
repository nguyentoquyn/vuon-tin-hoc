---
title: "Tra nhanh – DSU Rollback – Hoàn tác thao tác gộp nhóm"
summary: "Ghi thay đổi của mỗi lần ghép thành công rồi khôi phục từ cuối lịch sử."
grades: [12]
topic: "Cấu trúc hợp nhóm hỗ trợ hoàn tác"
keywords: ["lớp 12", "DSU rollback", "Disjoint Set Union", "snapshot", "union by size"]
lesson: "dsu-hoan-tac-ghep-nhom-ve-moc"
---

## Tra nhanh

- Tìm gốc bằng cách đi theo mảng cha.
- Ghép gốc nhỏ vào gốc lớn theo kích thước.
- Ghi gốc bị gắn, gốc nhận và kích thước cũ.
- Mốc là số mục lịch sử tại thời điểm lưu.
- Hoàn tác từng mục mới nhất tới khi lịch sử còn đúng độ dài mốc.
- Bỏ nén đường đi để lần tìm gốc giữ nguyên mảng cha.

Ôn [bài học](/bai-hoc/dsu-hoan-tac-ghep-nhom-ve-moc/).
