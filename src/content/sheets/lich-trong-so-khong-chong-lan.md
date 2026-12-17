---
title: "Tra nhanh – Chọn lịch làm việc có tổng trọng số lớn nhất"
summary: "Tìm hoạt động đứng trước phù hợp rồi so giá trị khi nhận và khi bỏ."
grades: [11]
topic: "Chuyên đề lựa chọn Khoa học máy tính: đệ quy và quy hoạch động"
keywords: ["lớp 11","lịch trọng số","quy hoạch động","không chồng lấn","truy vết"]
lesson: "lich-trong-so-khong-chong-lan"
---

## Tính bảng và truy lại

- **Sắp theo giờ kết thúc** để các hoạt động tương thích nằm trong một đoạn đầu.
- **p(i)** chỉ hoạt động cuối cùng kết thúc kịp trước khi `i` bắt đầu.
- **F[0]** bằng 0, ứng với lịch rỗng.
- **Bỏ i** cho giá trị `F[i-1]`.
- **Nhận i** cho giá trị `v[i] + F[p(i)]`.
- **Truy vết** đi về `i-1` khi bỏ hoặc `p(i)` khi nhận.

Ôn [bài học đầy đủ](/bai-hoc/lich-trong-so-khong-chong-lan/).
