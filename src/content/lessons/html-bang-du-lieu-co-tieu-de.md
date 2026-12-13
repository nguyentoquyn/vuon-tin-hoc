---
title: "Gắn tiêu đề hàng, cột và tên bảng dữ liệu HTML"
summary: "Dùng caption và th có scope để làm rõ ý nghĩa của từng ô khi đọc theo hàng hoặc cột."
grades: [11]
topic: "Khả năng tiếp cận nội dung web"
keywords: ["lớp 11","HTML","table","caption","th","scope","tiếp cận"]
---

## Mục tiêu

- Phân biệt ô dữ liệu và ô tiêu đề.
- Liên kết tiêu đề với hàng hoặc cột trong bảng đơn giản.
- Đọc một số liệu kèm tên hàng, tên cột và đơn vị.

## Mỗi số cần ngữ cảnh

`caption` đặt tên cho bảng. `th scope="col"` xác định tiêu đề cột, còn `th scope="row"` xác định tiêu đề hàng. Với bảng đơn giản có hai loại tiêu đề, công nghệ hỗ trợ có thể dùng các quan hệ đó để đọc ngữ cảnh khi người dùng đi tới một ô. [W3C WAI về bảng có tiêu đề hàng và cột](https://www.w3.org/WAI/tutorials/tables/two-headers/)

## Ví dụ lượt đọc theo tuần

```html
<table>
  <caption>Lượt đọc tại thư viện theo tuần</caption>
  <thead>
    <tr>
      <th scope="col">Tuần</th>
      <th scope="col">Buổi sáng</th>
      <th scope="col">Buổi chiều</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Tuần 1</th><td>18</td><td>12</td>
    </tr>
    <tr>
      <th scope="row">Tuần 2</th><td>21</td><td>15</td>
    </tr>
  </tbody>
</table>
```

Số 15 nằm ở hàng Tuần 2, cột Buổi chiều. Tên bảng cho biết đơn vị là lượt đọc.

## Thực hành

1. Mở rộng bảng với Tuần 3 có 20 lượt buổi sáng và 17 lượt buổi chiều.
2. Với ô chứa 21, nêu hai tiêu đề liên quan.
3. Vì sao chỉ in đậm chữ “Tuần 1” trong `td` chưa cung cấp quan hệ tiêu đề hàng?

### Đáp án gợi ý

1. Thêm `<tr><th scope="row">Tuần 3</th><td>20</td><td>17</td></tr>` vào `tbody`.
2. Tiêu đề hàng là Tuần 2 và tiêu đề cột là Buổi sáng.
3. In đậm thay đổi hình thức. `th scope="row"` cung cấp vai trò tiêu đề và quan hệ theo hàng cho công nghệ hỗ trợ.

Xem [cheatsheet của bài](/cheatsheet/html-bang-du-lieu-co-tieu-de/).
