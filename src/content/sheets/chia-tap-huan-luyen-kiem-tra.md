---
title: "Tra nhanh – Tách dữ liệu ML"
summary: "Tách ví dụ huấn luyện khỏi đánh giá và giữ các bước tiền xử lý trong đúng tập."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: khoa học dữ liệu và học máy"
keywords: ["lớp 12", "train/test", "rò rỉ dữ liệu", "đánh giá mô hình"]
lesson: "chia-tap-huan-luyen-kiem-tra"
---

## Thứ tự an toàn

1. Tách tập huấn luyện và tập kiểm tra.
2. Fit mô hình và bước tiền xử lý trên tập huấn luyện.
3. Áp dụng cùng bước tiền xử lý cho tập kiểm tra.
4. Đánh giá trên tập kiểm tra ở cuối.

- Dữ liệu thời gian: giữ thứ tự, không trộn tương lai vào quá khứ.
- Tránh bản sao gần nhau ở hai phía tách.
- Dùng tập xác thực nếu phải chọn mô hình/ngưỡng.
- Tập kiểm tra không tham gia lựa chọn lặp đi lặp lại.

Ôn [bài Tách dữ liệu huấn luyện và kiểm tra](/bai-hoc/chia-tap-huan-luyen-kiem-tra/).
