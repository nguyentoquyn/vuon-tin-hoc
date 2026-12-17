---
title: "Tra nhanh – External Merge Sort – Sắp xếp dữ liệu lớn hơn bộ nhớ"
summary: "Ôn cách sắp xếp khối và trộn dữ liệu vượt dung lượng RAM."
grades: [12]
topic: "Xử lý tệp dữ liệu lớn hơn bộ nhớ"
keywords: ["lớp 12", "external sort", "trộn", "tệp lớn"]
lesson: "sap-xep-ngoai-bo-tron-k-way"
---

## Tra cứu nhanh

- Chia tệp thành các khối vừa giới hạn bộ nhớ.
- Sắp xếp từng khối và ghi chúng ra tệp tạm.
- Mở các khối đã xếp như những luồng tăng dần.
- So đầu luồng để ghi phần tử nhỏ nhất vào tệp kết quả.
- Dùng heap khi số luồng nhiều để lấy đầu nhỏ nhất hiệu quả.
- Ước lượng dung lượng tạm và xác minh đầu ra trước khi thay tệp gốc.

Ôn [bài học](/bai-hoc/sap-xep-ngoai-bo-tron-k-way/).
