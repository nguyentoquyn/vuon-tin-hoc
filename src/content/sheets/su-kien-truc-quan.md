---
title: "Tra nhanh – Sự kiện trong lập trình trực quan"
summary: "Nối hành động của người dùng với kịch bản phản hồi bằng sự kiện và thông điệp."
grades: [4]
topic: "Làm quen lập trình trực quan"
keywords: ["lớp 4", "lập trình trực quan", "sự kiện", "phím", "thông điệp"]
lesson: "su-kien-trong-lap-trinh-truc-quan"
---

## Ba kiểu bắt đầu

- **Cờ xanh:** khởi tạo cảnh, vị trí và trạng thái.
- **Nhấn phím:** nhận lựa chọn hoặc lệnh điều khiển.
- **Nhận thông điệp:** bắt đầu phản hồi được gửi từ kịch bản khác.

```text
khi nhấn phím cách → gửi "bat_dau"
khi nhận "bat_dau" → nhân vật nói câu mở đầu
```

Tên thông điệp gửi và nhận phải khớp. Các lệnh bên trong mỗi kịch bản vẫn chạy từ trên xuống; sự kiện quyết định lúc kịch bản bắt đầu.

Ôn [bài Sự kiện điều khiển câu chuyện](/bai-hoc/su-kien-trong-lap-trinh-truc-quan/).
