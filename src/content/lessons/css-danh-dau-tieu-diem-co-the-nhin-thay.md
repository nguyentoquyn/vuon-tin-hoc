---
title: "Đánh dấu nút đang nhận tiêu điểm bằng CSS"
summary: "Dùng focus-visible để giữ dấu nhận biết khi điều hướng và kiểm lại trên các nền khác nhau."
grades: [10]
topic: "Chỉ dấu tiêu điểm của nút và liên kết"
keywords: ["lớp 10","CSS","focus-visible","bàn phím","outline"]
---

## Mục tiêu

- Tạo đường viền chỉ dấu tiêu điểm rõ ràng cho nút.
- Kiểm khả năng nhận ra vị trí đang chọn qua một chuỗi thao tác Tab.

## Giải thích

Tiêu điểm cho biết phần tử đang nhận thao tác bàn phím. Trình duyệt dùng `:focus-visible` khi phần tử có tiêu điểm và nó quyết định cần hiện dấu nhận biết. Điều này thường xảy ra khi di chuyển bằng bàn phím. Dùng `outline` rõ màu và đủ khoảng cách với nút. Có thể giữ kiểu mặc định nếu chỉ dấu mặc định đã rõ.

Thử theo thứ tự Tab và Shift+Tab, nhất là khi nút sát mép khung hoặc nằm trên nền khác màu. [MDN về focus-visible](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:focus-visible).

## Ví dụ

~~~css
button:focus-visible,
a:focus-visible {
  outline: 3px solid currentColor;
  outline-offset: 3px;
}
~~~

Đường viền dùng màu chữ của nút hoặc liên kết. Sau khi đặt kiểu, kiểm độ dễ thấy trên từng nền thực tế.

## Luyện tập

1. Khi bấm Tab qua hai nút, chỉ dấu nào chuyển từ nút đầu sang nút sau?
2. Nút nằm sát mép và đường viền bị cắt. Nêu một chỉnh sửa hợp lý.

### Đáp án gợi ý

1. Chỉ dấu ở nút nhận tiêu điểm chuyển sang nút thứ hai.
2. Chừa thêm khoảng trong khung, hoặc sửa phần bố cục làm cắt viền. Sau đó thử Tab lại.

Xem [cheatsheet của bài](/cheatsheet/css-danh-dau-tieu-diem-co-the-nhin-thay/).
