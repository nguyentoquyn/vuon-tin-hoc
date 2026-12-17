---
title: "Tra nhanh – Trie – Tìm từ theo tiền tố"
summary: "Đi theo từng ký tự để tìm từ hoặc xác định có từ bắt đầu bằng tiền tố cho trước."
grades: [11]
topic: "Tổ chức dữ liệu trong chương trình"
keywords: ["lớp 11", "trie", "cây tiền tố", "tìm từ"]
lesson: "cay-tien-to-trie"
---

## Ý chính

- Mỗi cạnh tương ứng một ký tự.
- Nút có `ket_thuc_tu = True` đánh dấu một từ hoàn chỉnh.
- `co_tien_to(s)`: đi hết các ký tự `s` là đủ.
- `co_tu(s)`: phải tới nút được đánh dấu kết thúc.
- Thao tác với chuỗi dài `L` cần `O(L)` bước.

Trie hữu ích cho gợi ý từ và tìm nhiều tiền tố; `set` thường đơn giản hơn nếu chỉ cần tra từ hoàn chỉnh.

Ôn [bài Cây tiền tố](/bai-hoc/cay-tien-to-trie/).
