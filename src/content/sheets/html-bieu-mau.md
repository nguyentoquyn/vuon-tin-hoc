---
title: "Tra nhanh – Biểu mẫu HTML"
summary: "Ghép nhãn với ô nhập, bật kiểm tra trình duyệt và nhớ xác thực lại phía máy chủ."
grades: [12]
topic: "Tạo trang web"
keywords: ["lớp 12", "HTML", "form", "label", "required", "type", "min", "max"]
lesson: "html-bieu-mau-xac-thuc"
---

## Checklist

- Mỗi ô có `<label for="...">` khớp với `id`.
- Chọn đúng kiểu: `email`, `number`, `text`.
- Dùng `required`, `min`, `max` khi phù hợp.
- Viết thông báo và nhãn rõ ràng.
- Kiểm tra lại ở máy chủ; kiểm tra trên trình duyệt có thể bị bỏ qua.
- Trang tĩnh chưa tự lưu dữ liệu nếu không có dịch vụ nhận.

```html
<label for="so-luong">Số lượng</label>
<input id="so-luong" type="number" min="1" max="12" required>
```

Ôn [bài Biểu mẫu HTML có kiểm tra đầu vào](/bai-hoc/html-bieu-mau-xac-thuc/).
