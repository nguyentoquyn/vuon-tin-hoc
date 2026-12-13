---
title: "Tương tác trang web bằng sự kiện DOM"
summary: "Để JavaScript phản hồi thao tác người dùng trên phần tử HTML."
grades: [12]
topic: "Lập trình tương tác phía trình duyệt"
keywords: ["lớp 12", "JavaScript", "DOM", "event", "trang web"]
---

## Sau bài này

- Chọn một phần tử DOM bằng bộ chọn.
- Gắn hàm xử lý bằng `addEventListener`.
- Cập nhật nội dung bằng `textContent`.

## Nghe một sự kiện

DOM là mô hình các phần tử HTML mà JavaScript có thể đọc và cập nhật. Trình duyệt phát sự kiện khi người dùng bấm, nhập hoặc gửi biểu mẫu. Gắn hàm xử lý vào đúng nút để phản hồi thao tác:

```html
<button id="nut-dem">Tăng điểm</button>
<p id="diem">0</p>
<script>
  let diem = 0;
  const nut = document.querySelector("#nut-dem");
  const hienThi = document.querySelector("#diem");

  nut.addEventListener("click", () => {
    diem += 1;
    hienThi.textContent = String(diem);
  });
</script>
```

`textContent` chèn văn bản; tránh đưa dữ liệu người dùng vào `innerHTML` nếu không cần, vì trình duyệt có thể diễn giải nó như HTML. Với trang thật, cần kiểm tra phần tử tồn tại và hỗ trợ bàn phím, không chỉ chuột.

## Tự luyện

Trong ví dụ, dòng nào chọn nút và dòng nào gắn phản hồi khi bấm?

### Đáp án gợi ý

`document.querySelector("#nut-dem")` chọn nút; `nut.addEventListener("click", ...)` gắn hàm xử lý.
