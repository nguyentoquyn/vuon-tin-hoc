---
title: "Tra nhanh – Parquet và row group"
summary: "Ôn đọc theo cột và bỏ nhóm dòng bằng thống kê."
grades: [12]
topic: "Định dạng cột cho phân tích dữ liệu lớn"
keywords: ["lớp 12", "Parquet", "row group", "cột"]
lesson: "parquet-row-group-va-column-pruning"
---

## Tra cứu nhanh

- Parquet tổ chức dữ liệu theo cột cho tác vụ phân tích.
- Row group gom một phần hàng thành đơn vị dữ liệu.
- Chỉ đọc các cột xuất hiện trong truy vấn khi có thể.
- Thống kê min/max có thể loại nhóm chắc chắn nằm ngoài điều kiện.
- Bước bỏ nhóm giảm lượng dữ liệu đọc, chưa thay kết quả lọc chính xác.
- Lưu theo cột thuận phân tích nhiều hàng, không tối ưu mọi kiểu cập nhật.

Ôn [bài học](/bai-hoc/parquet-row-group-va-column-pruning/).
