---
title: "Đánh số tiếp cho danh sách HTML với thuộc tính start"
summary: "Khai báo số bắt đầu của một danh sách sau khi chèn nội dung giải thích giữa các bước."
grades: [9]
topic: "Đánh số danh sách có điểm bắt đầu"
keywords: ["lớp 9","HTML","ol","start","danh sách có thứ tự"]
---

## Mục tiêu

- Chọn giá trị `start` phù hợp khi danh sách tiếp tục trên đoạn mới.
- Dùng `li` để trình bày nội dung của từng bước.

## Giải thích

`<ol>` đánh số một nhóm mục có thứ tự và mỗi mục dùng `<li>`. Thuộc tính `start` là số của mục đầu tiên. Sau phần giải thích hoặc hình minh họa chen giữa hai nhóm bước, nhóm sau có thể tiếp tục từ số tiếp theo bằng `start`.

Nếu các bước nằm liền mạch, một danh sách là cách dễ đọc. Dùng hai danh sách khi có một đoạn độc lập xen giữa. Viết nội dung của từng bước trong `li`, để trình duyệt quản lý số thứ tự.

## Ví dụ

~~~html
<ol>
  <li>Chuẩn bị tệp mẫu.</li>
  <li>Mở công cụ vẽ.</li>
</ol>
<p>Quan sát bảng màu trước khi vẽ.</p>
<ol start="3">
  <li>Vẽ biểu tượng.</li>
  <li>Lưu bản nháp.</li>
</ol>
~~~

Hai bước cuối mang số 3 và 4.

## Luyện tập

1. Các bước trước dừng ở 6. Danh sách mới bắt đầu ở 7. Viết thẻ mở phù hợp.
2. Nếu `<ol start="4">` chứa ba `li`, các số mặc định là gì?

### Đáp án gợi ý

1. `<ol start="7">`.
2. 4, 5 và 6.

Xem [cheatsheet của bài](/cheatsheet/html-tiep-tuc-danh-so-voi-ol-start/).
