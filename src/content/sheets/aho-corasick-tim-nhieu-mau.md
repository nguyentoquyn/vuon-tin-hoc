---
title: "Tra nhanh – Aho–Corasick – Tìm nhiều mẫu trong văn bản"
summary: "Ôn các bước và điểm cần kiểm tra về thuật toán tìm kiếm nhiều chuỗi."
grades: [11]
topic: "Thuật toán tìm kiếm nhiều chuỗi"
keywords: ["lớp 11", "Aho–Corasick", "trie", "tìm chuỗi", "liên kết thất bại"]
lesson: "aho-corasick-tim-nhieu-mau"
---

## Tra nhanh

- Lưu tất cả mẫu trong trie, chia sẻ tiền tố chung.
- Mỗi cạnh trie ứng với một ký tự tiếp theo.
- Liên kết thất bại chọn tiền tố hậu tố dài nhất còn khớp.
- Đầu ra gồm mẫu ở trạng thái và đầu ra được kế thừa.
- Quét văn bản một lượt sau khi dựng automaton.
- Tổng thời gian phụ thuộc vào mẫu, văn bản và số kết quả.

Ôn [bài học](/bai-hoc/aho-corasick-tim-nhieu-mau/).

