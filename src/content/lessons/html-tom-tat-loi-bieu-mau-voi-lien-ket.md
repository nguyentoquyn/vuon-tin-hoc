---
title: "Đi từ bản tóm tắt lỗi tới đúng ô trong biểu mẫu"
summary: "Hiện danh sách lỗi có liên kết và đồng bộ với lời sửa ngay cạnh từng trường."
grades: [11]
topic: "Phản hồi lỗi biểu mẫu dễ truy cập"
keywords: ["lớp 11", "HTML", "tóm tắt lỗi", "liên kết", "tiêu điểm"]
---

## Mục tiêu

- Tạo danh sách lỗi khi người dùng gửi biểu mẫu chưa hợp lệ.
- Liên kết từng lỗi tới điều khiển tương ứng và ghi lỗi cạnh điều khiển.
- Chọn nơi đặt tiêu điểm sau khi gửi thất bại để có thể bắt đầu sửa.

## Giải thích

Khi một lần gửi có nhiều lỗi, bản tóm tắt gần đầu biểu mẫu cho người đọc biết các chỗ cần sửa. Mỗi liên kết dùng tên trường và mô tả ngắn vấn đề, rồi trỏ tới ID của điều khiển. Cạnh ô nhập có thể lặp lại hướng dẫn cụ thể và nối bằng `aria-describedby`.

Sau lần gửi không thành công, ứng dụng có thể đưa tiêu điểm tới bản tóm tắt vừa xuất hiện. Có thể cho bản tóm tắt nhận tiêu điểm bằng mã qua `tabindex="-1"`. Giữ giá trị hợp lệ đã điền để người dùng chỉ sửa phần lỗi. [Hướng dẫn phản hồi biểu mẫu của W3C WAI](https://www.w3.org/WAI/tutorials/forms/notifications/).

## Ví dụ

Mẫu đặt bảng trưng bày thiếu số móc. Đoạn rút gọn hiện sau lần gửi chưa hợp lệ.

```html
<section id="tom-tat-loi" tabindex="-1" aria-labelledby="ten-loi">
  <h2 id="ten-loi">Kiểm tra lại thông tin</h2>
  <ul><li><a href="#so-moc">Số móc: nhập từ 1 đến 6</a></li></ul>
</section>
<label for="so-moc">Số móc</label>
<input id="so-moc" name="so_moc" type="number"
       aria-invalid="true" aria-describedby="loi-so-moc">
<p id="loi-so-moc">Nhập số từ 1 đến 6.</p>
```

Khi cập nhật giao diện, chương trình đưa tiêu điểm tới `tom-tat-loi`. Liên kết trong danh sách dẫn tới `so-moc` để người dùng sửa.

## Luyện tập

1. Nếu trường lỗi thứ hai có `id="chu-de"`, viết đích của liên kết tương ứng.
2. Vì sao giữ tên trường trong liên kết “Số móc: nhập từ 1 đến 6” có ích khi có nhiều lỗi?

## Đáp án gợi ý

1. Dùng `href="#chu-de"` cho liên kết về trường đó.
2. Người dùng biết ngay điều khiển nào liên quan và cần sửa theo cách nào trước khi chuyển đến ô.

Xem [cheatsheet của bài](/cheatsheet/html-tom-tat-loi-bieu-mau-voi-lien-ket/).
