---
title: "Quản lý tiêu điểm trong hộp thoại HTML"
summary: "Mở hộp thoại bằng showModal, chọn tiêu điểm ban đầu và đưa người dùng trở lại nút mở khi đóng."
grades: [12]
topic: "Khả năng tiếp cận nội dung web động"
keywords: ["lớp 12","HTML","dialog","showModal","tiêu điểm","bàn phím","Escape"]
---

## Mục tiêu

- Gắn tên dễ nhận biết cho hộp thoại.
- Chọn điều khiển nhận tiêu điểm khi mở.
- Kiểm tra thao tác Tab, Escape và tiêu điểm sau khi đóng.

## Tiêu điểm theo vòng đời hộp thoại

`showModal()` mở hộp thoại modal và làm phần còn lại của tài liệu tạm thời không tương tác được. Đặt tên bằng `aria-labelledby` trỏ tới tiêu đề đã hiện. Chọn phần tử phù hợp nhận tiêu điểm khi mở. Khi hộp thoại đóng, tiêu điểm thường quay về nút mở nếu nút vẫn còn. Nếu giao diện đã đổi, chọn đích tiếp theo có ý nghĩa với thao tác vừa hoàn tất. [HTML Standard về phần tử dialog](https://html.spec.whatwg.org/multipage/interactive-elements.html#the-dialog-element), [W3C APG về hộp thoại modal](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)

## Ví dụ mở hướng dẫn đặt phòng

```html
<button id="mo" type="button">Xem hướng dẫn đặt phòng</button>

<dialog id="huong-dan" aria-labelledby="tieu-de">
  <h2 id="tieu-de">Hướng dẫn đặt phòng</h2>
  <p>Chọn phòng, giờ bắt đầu và giờ kết thúc trước khi lưu.</p>
  <form method="dialog">
    <button autofocus>Đóng hướng dẫn</button>
  </form>
</dialog>

<script>
  const mo = document.getElementById("mo");
  const hop = document.getElementById("huong-dan");
  mo.addEventListener("click", () => hop.showModal());
  hop.addEventListener("close", () => mo.focus());
</script>
```

Nút “Đóng hướng dẫn” nhận tiêu điểm khi mở. Gửi biểu mẫu với `method="dialog"` đóng hộp thoại. Sau đó trình xử lý đưa tiêu điểm về nút “Xem hướng dẫn đặt phòng”.

## Thực hành

1. Dùng bàn phím mở ví dụ. Tiêu điểm ban đầu ở đâu?
2. Thử nhấn Escape khi hộp đang mở. Điều gì xảy ra và tiêu điểm nên ở đâu sau đó?
3. Nếu đổi ID của tiêu đề thành `tieu-de-moi`, thuộc tính nào cần đổi theo?

### Đáp án gợi ý

1. Ở nút “Đóng hướng dẫn”, do nút có `autofocus`.
2. Với hành vi mặc định của hộp thoại mẫu, Escape đóng hộp. Tiêu điểm trở về nút “Xem hướng dẫn đặt phòng”.
3. Đổi thành `aria-labelledby="tieu-de-moi"` để quan hệ tên vẫn đúng.

Xem [cheatsheet của bài](/cheatsheet/html-hop-thoai-dialog-va-focus/).
