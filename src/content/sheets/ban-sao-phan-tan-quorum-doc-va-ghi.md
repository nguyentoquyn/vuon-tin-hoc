---
title: "Tra nhanh – Quorum đọc và ghi"
summary: "So số phản hồi cần có với kích thước tập bản sao cố định."
grades: [12]
topic: "Đọc và ghi trên dữ liệu nhân bản"
keywords: ["lớp 12", "quorum", "bản sao", "hệ phân tán", "phiên bản"]
lesson: "ban-sao-phan-tan-quorum-doc-va-ghi"
---

## Tra nhanh

- `N` là số bản sao của khóa trong mô hình.
- `R` là số phản hồi cần cho một lần đọc.
- `W` là số xác nhận cần cho một lần ghi.
- `R + W > N` buộc mọi tập đọc và tập ghi giao nhau.
- Phiên bản giúp chọn kết quả từ các phản hồi đã nhận.
- Số phản hồi yêu cầu càng cao thì khả năng hoàn tất khi máy vắng càng giảm.

Ôn [bài học](/bai-hoc/ban-sao-phan-tan-quorum-doc-va-ghi/).
