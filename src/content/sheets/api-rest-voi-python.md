---
title: "Tra nhanh – API REST"
summary: "Ghép tài nguyên, phương thức HTTP và mã trạng thái khi thiết kế API."
grades: [12]
topic: "Dịch vụ web và API"
keywords: ["lớp 12", "REST", "API", "HTTP", "JSON"]
lesson: "api-rest-voi-python"
---

## Bảng chọn nhanh

- `GET /resources`: đọc danh sách; `GET /resources/id`: đọc một mục.
- `POST /resources`: tạo; thường trả `201 Created`.
- `PATCH /resources/id`: sửa một phần.
- `DELETE /resources/id`: xóa; có thể trả `204 No Content`.
- `404`: tài nguyên không có; `400`: yêu cầu không hợp lệ; `401/403`: thiếu hoặc không đủ quyền.
- Dùng JSON làm thân dữ liệu khi API chọn định dạng đó; xác thực và kiểm tra đầu vào ở phía dịch vụ.

Ôn [bài Thiết kế API REST trả dữ liệu JSON](/bai-hoc/api-rest-voi-python/).
