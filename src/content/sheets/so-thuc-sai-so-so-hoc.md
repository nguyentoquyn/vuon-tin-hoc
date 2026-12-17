---
title: "Tra nhanh – Số thực và sai số"
summary: "So sánh kết quả float bằng dung sai và chọn kiểu dữ liệu theo yêu cầu."
grades: [11]
topic: "Kiểm thử và hiệu quả chương trình"
keywords: ["lớp 11", "float", "sai số làm tròn", "math.isclose", "Decimal"]
lesson: "so-thuc-sai-so-so-hoc"
---

## Nhớ nhanh

- Máy tính lưu số thực với số bit hữu hạn; một số thập phân có thể được lưu gần đúng.
- Tránh so sánh kết quả tính `float` bằng `==` khi sai số làm tròn có thể xuất hiện.
- Dùng `math.isclose(a, b, rel_tol=..., abs_tol=...)` với dung sai phù hợp bài toán.
- Gần 0, `abs_tol` thường quyết định; khi so sánh các số có giá trị tuyệt đối lớn, `rel_tol` hữu ích.
- Cần quy tắc tiền tệ/thập phân rõ: cân nhắc `decimal.Decimal`.

Ôn [bài Số thực trong Python](/bai-hoc/so-thuc-sai-so-so-hoc/).
