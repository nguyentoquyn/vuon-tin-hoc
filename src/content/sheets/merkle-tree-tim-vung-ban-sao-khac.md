---
title: "Tra nhanh – Cây Merkle – Xác định khối dữ liệu đã thay đổi"
summary: "Nhớ cách gom hash và tìm nhánh dữ liệu khác nhau."
grades: [12]
topic: "So sánh dữ liệu phân tán bằng cây hash"
keywords: ["lớp 12", "Merkle tree", "hash", "bản sao"]
lesson: "merkle-tree-tim-vung-ban-sao-khac"
---

## Tra cứu nhanh

- Mỗi lá tóm tắt hash của một khối dữ liệu.
- Nút cha hash các hash con theo thứ tự quy định.
- Hash gốc giống nhau gợi ý các bản sao có cùng nội dung.
- Nếu gốc khác, so nhánh để khoanh vùng lệch.
- Tiếp tục xuống nhánh khác cho tới khối cần đồng bộ.
- Hash giúp so sánh, không chứa dữ liệu gốc để khôi phục.

Ôn [bài học](/bai-hoc/merkle-tree-tim-vung-ban-sao-khac/).
