---
title: "Tra nhanh: Ghi nhớ trạng thái để tránh giải lặp"
summary: "Dùng memoization để lưu kết quả trạng thái đã giải và phân biệt rõ chưa tính với đã tính bằng giá trị hợp lệ."
grades: [11]
topic: "Tìm kiếm và quy hoạch động HSG"
keywords: ["lớp 11", "HSG", "memoization", "quy hoạch động"]
lesson: "hsg11-nho-trang-thai-de-tranh-tim-lai"
---

## Tra nhanh
- Khóa phải chứa đủ biến làm thay đổi bài toán con.
- Kết quả đã tính được dùng lại thay vì mở rộng lần nữa.
- Một DAG với mỗi cạnh xử lý một lần cho thời gian tuyến tính theo kích thước trạng thái.
- Đánh dấu đang xử lý hữu ích khi phụ thuộc có thể quay lại.
- Giá trị 0 hợp lệ nên không dùng làm cờ chưa giải.
- Bộ nhớ tăng theo số trạng thái được lưu.

Ôn [bài học](/bai-hoc/hsg11-nho-trang-thai-de-tranh-tim-lai/).
