---
title: "Tra nhanh – tracemalloc"
summary: "So sánh snapshot để tìm vị trí cấp phát bộ nhớ Python."
grades: [11]
topic: "Công cụ phát triển và phân tích chương trình"
keywords: ["lớp 11", "bộ nhớ", "snapshot"]
lesson: "theo-doi-bo-nho-tracemalloc"
---

## Các bước

1. `tracemalloc.start()` trước đoạn cần đo.
2. Lấy `take_snapshot()` trước và sau.
3. Dùng `compare_to(snapshot, "lineno")` để sắp thay đổi theo dòng.
4. `get_traced_memory()` trả bộ nhớ hiện tại và đỉnh được theo dõi.
5. Công cụ không bao gồm mọi vùng RAM của thư viện gốc/hệ điều hành.

Ôn [bài Theo dõi bộ nhớ Python với tracemalloc](/bai-hoc/theo-doi-bo-nho-tracemalloc/).
