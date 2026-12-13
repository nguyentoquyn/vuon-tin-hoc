---
title: "Tạo phần nội dung mở gập bằng details và summary"
summary: "Đặt nội dung bổ sung trong một vùng có thể mở bằng chuột hoặc bàn phím."
grades: [9]
topic: "Khả năng tiếp cận nội dung bổ sung"
keywords: ["lớp 9", "HTML", "details", "summary", "bàn phím"]
---

## Mục tiêu

- Đặt `summary` ở đầu `details` để người đọc thấy tên phần có thể mở.
- Dùng thuộc tính `open` khi cần một phần mở sẵn.
- Phân biệt nội dung bổ sung có thể gập với hướng dẫn cần luôn hiện.

## Giải thích

Phần tử HTML `<details>` tạo vùng có thể gập, còn `<summary>` làm điều khiển và tên vùng. Dùng một câu tên rõ nghĩa để người đọc biết nội dung sẽ mở ra. Trình duyệt cung cấp hành vi mở gập khi kích hoạt điều khiển bằng chuột hoặc bàn phím.

Thêm thuộc tính `open` nếu muốn vùng mở ban đầu. Những giờ hẹn hoặc hướng dẫn bắt buộc cần nhìn thấy ngay có thể đặt bên ngoài vùng gập.

## Ví dụ

Trang bàn giao sách đặt giờ nhận ở ngoài và thêm phần giải thích cho trường hợp thiếu nhãn.

```html
<p>Bàn trả sách mở từ 13:00 đến 15:00.</p>
<details>
  <summary>Làm gì khi bìa sách thiếu nhãn?</summary>
  <p>Đặt sách vào khay Việc cần kiểm tra và báo người trực bàn.</p>
</details>
```

Dùng `Tab` để tới dòng tóm tắt, rồi kích hoạt để xem đoạn giải thích.

## Luyện tập

1. Muốn phần giải thích hiện sẵn khi trang tải, em sửa thẻ mở thế nào?
2. Vì sao tên “Làm gì khi bìa sách thiếu nhãn?” giúp tìm thông tin dễ hơn tên “Xem thêm”?

## Đáp án gợi ý

1. Viết `<details open>`.
2. Tên nêu đúng tình huống mà đoạn gập trả lời, nên người đọc có thể chọn đúng phần ngay từ khi nó còn đóng.

Xem [cheatsheet của bài](/cheatsheet/html-mo-rong-noi-dung-details-summary/).
