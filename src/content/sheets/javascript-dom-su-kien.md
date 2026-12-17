---
title: "Tra nhanh – DOM event JavaScript"
summary: "Chọn phần tử rồi đăng ký hàm xử lý sự kiện."
grades: [12]
topic: "Lập trình tương tác phía trình duyệt"
keywords: ["lớp 12", "JavaScript", "DOM", "event listener"]
lesson: "javascript-dom-su-kien"
---

## Mẫu

```javascript
const nut = document.querySelector("#nut");
nut.addEventListener("click", () => {
  document.querySelector("#ket-qua").textContent = "Đã bấm";
});
```

- `querySelector`: chọn phần tử theo CSS selector.
- `addEventListener`: đăng ký phản hồi cho sự kiện.
- Dùng `textContent` để cập nhật văn bản thuần.
- Kiểm tra phần tử tồn tại và thao tác được bằng bàn phím.

Ôn [bài Tương tác trang web bằng sự kiện DOM](/bai-hoc/javascript-dom-su-kien/).
