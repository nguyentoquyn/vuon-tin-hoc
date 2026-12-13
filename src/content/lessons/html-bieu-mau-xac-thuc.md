---
title: "Biểu mẫu HTML có kiểm tra đầu vào"
summary: "Gắn nhãn cho ô nhập và dùng thuộc tính HTML để hướng dẫn, kiểm tra dữ liệu ngay trên trình duyệt."
grades: [12]
topic: "Tạo trang web"
keywords: ["lớp 12", "HTML", "biểu mẫu", "label", "required", "xác thực đầu vào"]
---

## Sau bài này

- Ghép `<label>` với ô nhập bằng `for` và `id`.
- Dùng `required`, `type`, `min` và `max` để kiểm tra định dạng cơ bản.
- Nêu được giới hạn của kiểm tra chỉ ở trình duyệt.

## Biểu mẫu cần nhãn rõ

Nhãn giúp người dùng biết cần nhập gì; thuộc tính `for` nối nhãn với `id` của ô. Các loại ô nhập có thể bật bàn phím phù hợp trên thiết bị di động và cung cấp kiểm tra định dạng cơ bản.

```html
<form>
  <label for="email">Email liên hệ</label>
  <input id="email" name="email" type="email" required>

  <label for="so-buoi">Số buổi tham gia</label>
  <input id="so-buoi" name="so_buoi" type="number" min="1" max="12" required>

  <button type="submit">Gửi đăng ký</button>
</form>
```

`required` yêu cầu điền ô; `type="email"` kiểm tra định dạng email cơ bản; `min` và `max` giới hạn số. Thông báo trình duyệt hỗ trợ người dùng sửa dữ liệu trước khi gửi.

## Kiểm tra ở trình duyệt chưa đủ

Người dùng có thể tắt hoặc bỏ qua kiểm tra phía trình duyệt và gửi yêu cầu khác. Dịch vụ nhận dữ liệu phải kiểm tra lại kiểu, phạm vi và quyền truy cập trước khi xử lý. Không ghi thông tin nhạy cảm vào biểu mẫu thử hoặc đưa bí mật vào mã HTML công khai.

Ví dụ HTML trên chưa nối với máy chủ. Khi dùng thật, ứng dụng cần xác định nơi nhận biểu mẫu và cách lưu dữ liệu; trang tĩnh không tự lưu đăng ký.

## Thực hành và tự kiểm tra

Thêm ô “số thành viên” nhận từ 2 đến 5 người. Kiểm tra với giá trị trống, `1`, `2`, `5`, `6` và chữ. Thêm `<label>` phù hợp rồi thử bấm vào nhãn.

1. `for` phải khớp với thuộc tính nào?
2. `type="email"` có xác minh địa chỉ đó tồn tại không?
3. Vì sao máy chủ cần kiểm tra lại dữ liệu?

### Đáp án gợi ý

1. `id` của ô nhập.
2. Không; nó chỉ kiểm tra định dạng cơ bản.
3. Vì kiểm tra trên trình duyệt có thể bị bỏ qua hoặc thay đổi.
