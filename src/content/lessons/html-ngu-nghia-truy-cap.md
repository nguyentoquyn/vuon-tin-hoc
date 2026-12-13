---
title: "Viết HTML ngữ nghĩa và dễ truy cập"
summary: "Dùng đúng vai trò phần tử, nhãn biểu mẫu và văn bản thay thế để nhiều người dùng được trang web."
grades: [12]
topic: "HTML và CSS"
keywords: ["lớp 12", "HTML ngữ nghĩa", "truy cập", "label", "alt", "keyboard"]
---

## Sau bài này

- Chọn phần tử HTML theo ý nghĩa của nội dung.
- Gắn nhãn biểu mẫu với đúng ô nhập.
- Giải thích mục đích của văn bản thay thế và thao tác bàn phím.

## Vai trò rõ ràng cho từng phần

HTML ngữ nghĩa dùng thẻ mô tả vai trò: `<header>` cho phần đầu trang, `<nav>` cho điều hướng, `<main>` cho nội dung chính và `<footer>` cho phần cuối. Người đọc, trình duyệt và công nghệ hỗ trợ có thể hiểu cấu trúc tốt hơn khi các thẻ phù hợp với nội dung.

```html
<main>
  <h1>Đăng ký câu lạc bộ</h1>
  <form>
    <label for="ten">Tên của bạn</label>
    <input id="ten" name="ten" autocomplete="name">
    <button type="submit">Gửi đăng ký</button>
  </form>
</main>
```

`label` liên kết với ô nhập nhờ `for="ten"` và `id="ten"`. Nút thật có thể nhận tiêu điểm và kích hoạt bằng bàn phím; tránh dùng `div` giả làm nút nếu có thể dùng `<button>`.

## Văn bản thay thế và tiêu điểm

- Ảnh truyền tải thông tin cần `alt` ngắn gọn mô tả ý nghĩa.
- Ảnh trang trí có thể dùng `alt=""` để công nghệ hỗ trợ bỏ qua.
- Giữ đường viền tiêu điểm nhìn thấy khi di chuyển bằng Tab.
- Không dùng màu sắc làm cách duy nhất để truyền đạt trạng thái.
- Bố cục cần đọc được khi phóng to và trên màn hình hẹp.

Thẻ đúng không tự động đảm bảo trang dễ truy cập; cần xem thử với bàn phím, phóng to và nội dung thực tế.

## Tự kiểm tra

1. Vì sao cần ghép `label` với `input`?
2. Ảnh trang trí không thêm thông tin có thể dùng `alt` nào?
3. Vì sao không nên xóa đường viền tiêu điểm?

### Đáp án gợi ý

1. Để nhãn nêu tên ô nhập, hỗ trợ hiểu và thao tác chính xác.
2. `alt=""`.
3. Người dùng bàn phím cần thấy vị trí tiêu điểm hiện tại.
