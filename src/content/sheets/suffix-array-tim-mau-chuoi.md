---
title: "Tra nhanh – Tìm mẫu bằng mảng hậu tố (Suffix Array)"
summary: "Nhớ cách lập chỉ số hậu tố và tìm mẫu trên vùng đã sắp xếp."
grades: [12]
topic: "Cấu trúc chỉ mục cho tìm kiếm chuỗi"
keywords: ["lớp 12", "suffix array", "hậu tố", "chuỗi"]
lesson: "suffix-array-tim-mau-chuoi"
---

## Tra cứu nhanh

- Hậu tố tại i là phần chuỗi bắt đầu từ chỉ số i.
- Suffix array lưu chỉ số, không cần chép lại mọi hậu tố.
- Sắp xếp các chỉ số theo thứ tự từ điển của hậu tố.
- Tìm mẫu bằng cách so với hậu tố giữa và thu hẹp khoảng.
- So sánh chỉ cần xét tới hết mẫu để tìm tiền tố khớp.
- Tiền xử lý có ích khi cần tra nhiều mẫu trên cùng văn bản.

Ôn [bài học](/bai-hoc/suffix-array-tim-mau-chuoi/).
