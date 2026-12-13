---
title: "Viết văn bản thay thế cho ảnh chức năng và biểu đồ"
summary: "Mô tả hành động của ảnh làm liên kết hoặc trình bày thông tin cần đọc của ảnh phức tạp."
grades: [9]
topic: "Khả năng tiếp cận nội dung web"
keywords: ["lớp 9","văn bản thay thế","alt","ảnh chức năng","biểu đồ","tên liên kết"]
---

## Mục tiêu

- Viết văn bản thay thế theo đích của ảnh làm liên kết.
- Chọn nội dung khác nhau cho cùng một ảnh đặt trong hai tình huống.
- Trình bày kết luận và các giá trị của biểu đồ bằng văn bản.

## Ảnh giúp người xem làm gì?

Nếu liên kết chỉ chứa một ảnh, văn bản thay thế thường đặt tên cho chính liên kết. Dòng chữ nên cho biết người dùng sẽ mở hoặc tải gì. Cũng hình đó, khi đưa vào bài giải thích về các biểu tượng, cần mô tả đặc điểm hình ảnh đang được giải thích. [W3C WAI về ảnh chức năng](https://www.w3.org/WAI/tutorials/images/functional/)

Một biểu đồ phức tạp có thể dùng `alt` ngắn để nêu loại dữ liệu hoặc kết luận chính. Bảng hoặc đoạn văn ngay bên cạnh cung cấp những giá trị mà người xem cần dùng để suy luận. [W3C WAI về ảnh phức tạp](https://www.w3.org/WAI/tutorials/images/complex/)

## Ví dụ với lịch hoạt động

Liên kết tới lịch chỉ có biểu tượng cuốn lịch. Tên “Lịch hoạt động tháng 10” nói rõ đích đến.

```html
<a href="#lich-thang-10">
  <img src="lich.svg" alt="Lịch hoạt động tháng 10">
</a>
<h2 id="lich-thang-10">Lịch hoạt động tháng 10</h2>
<p>Ngày 10/10, thư viện tổ chức buổi đổi sách.</p>
```

Trong bài nhận biết biểu tượng, cùng ảnh có thể có nội dung “Tờ lịch với số 10 ở giữa”. Nếu một ảnh khác vẽ số lượt tham gia tháng 9 và 10 lần lượt là 18 và 27, có thể đặt `alt="Lượt tham gia tăng từ tháng 9 đến tháng 10"` và ghi đủ hai số trong chú thích hoặc bảng cạnh ảnh.

## Thực hành

1. Liên kết chỉ có biểu tượng mũi tên xuống và mở tệp PDF về lịch trực. Viết `alt` cho ảnh.
2. Biểu đồ có số lượt mượn 12, 15, 11 lần lượt ở ba tuần. Viết một `alt` ngắn và một câu cung cấp đủ dữ liệu.
3. Một người nghe tên liên kết “Biểu tượng lịch”. Họ còn thiếu thông tin nào để chọn liên kết?

### Đáp án gợi ý

1. Có thể dùng “Tải lịch trực dạng PDF” nếu liên kết dùng để tải tệp.
2. `alt="Lượt mượn cao nhất ở tuần 2"`. Câu kèm theo có thể là “Tuần 1 có 12 lượt, tuần 2 có 15 lượt và tuần 3 có 11 lượt.”
3. Họ cần biết liên kết dẫn tới lịch gì và kỳ nào, chẳng hạn lịch hoạt động tháng 10.

Xem [cheatsheet của bài](/cheatsheet/van-ban-thay-the-anh-chuc-nang-va-bieu-do/).
