---
title: "Chia lựa chọn trong select thành các nhóm có tên"
summary: "Dùng optgroup để tổ chức danh sách dài và giữ giá trị rõ ràng cho từng mục."
grades: [10]
topic: "Nhóm mục trong danh sách chọn HTML"
keywords: ["lớp 10","HTML","select","optgroup","option"]
---

## Mục tiêu

- Tạo hai nhóm trong một danh sách chọn với nhãn riêng.
- Chọn giá trị gửi đi riêng cho mỗi mục dù tên hiển thị có thể giống nhau.

## Giải thích

`<select>` tập hợp các mục `<option>`. Khi các mục thuộc những nhóm có ý nghĩa, đặt chúng trong `<optgroup label="..."></optgroup>`. Tên nhóm hỗ trợ đọc và tìm mục. Mỗi lựa chọn có thể có `value` riêng. Nối nhãn chung của trường bằng `label` và `id` để người dùng hiểu đang chọn nội dung gì.

## Ví dụ

~~~html
<label for="tram">Chọn trạm thực hành</label>
<select id="tram" name="tram">
  <optgroup label="Mạng">
    <option value="mang-1">Trạm 1</option>
  </optgroup>
  <optgroup label="Dữ liệu">
    <option value="du-lieu-1">Trạm 1</option>
  </optgroup>
</select>
~~~

Hai lựa chọn hiển thị cùng chữ Trạm 1 nhưng nằm ở hai nhóm và mang giá trị khác.

## Luyện tập

1. Giá trị nào đi với Trạm 1 của nhóm Dữ liệu?
2. Nên đặt `label="Robot"` ở đâu để thêm một nhóm mới?

### Đáp án gợi ý

1. `du-lieu-1`.
2. Đặt trên thẻ mở `<optgroup label="Robot">` và cho các `option` của Robot vào bên trong.

Xem [cheatsheet của bài](/cheatsheet/html-chia-cac-lua-chon-trong-select-bang-optgroup/).
