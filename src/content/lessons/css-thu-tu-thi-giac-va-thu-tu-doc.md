---
title: "Giữ thứ tự đọc khi đổi bố cục Flexbox"
summary: "So thứ tự phần tử trong HTML với thứ tự nhìn thấy và thứ tự di chuyển bằng bàn phím."
grades: [10]
topic: "Thứ tự nội dung và khả năng tiếp cận web"
keywords: ["lớp 10", "Flexbox", "order", "DOM", "Tab"]
---

## Mục tiêu

- Phân biệt thứ tự mã HTML với vị trí được sắp bằng CSS.
- Kiểm tra đường đi của phím Tab sau khi dùng `order`.
- Sắp xếp nội dung trong HTML theo luồng sử dụng có ý nghĩa.

## Giải thích

Flexbox có thể dùng `order` để trình bày phần tử theo vị trí khác thứ tự đánh dấu. Khi người dùng đọc với công cụ hỗ trợ hoặc bấm Tab, luồng mặc định thường theo thứ tự tài liệu. Một nút được đưa lên đầu về mặt hình ảnh có thể vẫn nhận tiêu điểm muộn hơn.

Hãy viết HTML theo thứ tự sử dụng có ý nghĩa trước, rồi chọn bố cục CSS giữ được luồng đó. Kiểm tra trên cả khung rộng và hẹp vì cách bố trí có thể thay đổi theo chỗ trống.

## Ví dụ

Hàng điều khiển có hai nút trong HTML theo thứ tự “Lọc” rồi “Xóa lọc”. Mã sau đưa nút thứ hai lên đầu hàng về mặt hình ảnh.

```css
.thanh-loc {
  display: flex;
}
.nut-xoa {
  order: -1;
}
```

Tab vẫn có thể đi từ “Lọc” sang “Xóa lọc”. Khi muốn bước Lọc thực hiện trước, nhóm đặt cả HTML và bố cục theo thứ tự Lọc rồi Xóa lọc để đường đi dễ dự đoán.

## Luyện tập

1. Hình ảnh hiển thị `A, C, B` nhưng HTML có thứ tự `A, B, C`. Bàn phím có thể đi theo chuỗi nào?
2. Nếu luồng đúng về nghiệp vụ là `A, C, B`, em sửa gì trước khi chỉnh vị trí Flexbox?

## Đáp án gợi ý

1. Mặc định Tab có thể tới `A`, `B`, `C` theo thứ tự tài liệu nếu cả ba đều là điều khiển có thể lấy tiêu điểm.
2. Đổi thứ tự các phần tử trong HTML thành `A, C, B`, rồi kiểm tra cách CSS hiển thị ở từng chiều rộng.

Xem [cheatsheet của bài](/cheatsheet/css-thu-tu-thi-giac-va-thu-tu-doc/).
