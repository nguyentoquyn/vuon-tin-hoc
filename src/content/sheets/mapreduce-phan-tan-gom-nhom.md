---
title: "Tra nhanh – MapReduce"
summary: "Ôn map, shuffle, reduce và ví dụ gom tần suất."
grades: [12]
topic: "Xử lý dữ liệu phân tán theo lô"
keywords: ["lớp 12", "MapReduce", "shuffle", "reduce"]
lesson: "mapreduce-phan-tan-gom-nhom"
---

## Tra cứu nhanh

- Map đọc phần dữ liệu và phát cặp khóa–giá trị.
- Shuffle gom cặp có cùng khóa về cùng nhóm.
- Reduce kết hợp các giá trị của một khóa.
- Đếm từ dùng khóa là từ và giá trị trung gian là 1.
- Mỗi nhóm reduce cần nhận đủ giá trị của khóa mình xử lý.
- Tác vụ có thể chạy lại. Hãy tránh ghi trùng dữ liệu hoặc lặp lại các tác dụng phụ khác.

Ôn [bài học](/bai-hoc/mapreduce-phan-tan-gom-nhom/).
