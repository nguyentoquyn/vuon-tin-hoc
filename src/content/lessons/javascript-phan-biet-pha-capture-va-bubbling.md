---
title: "Sự kiện DOM – Hai giai đoạn capture và bubbling"
summary: "Dự đoán thứ tự listener chạy khi sự kiện đi qua các phần tử lồng nhau."
grades: [10]
topic: "Lan truyền sự kiện trong DOM"
keywords: ["lớp 10","JavaScript","DOM","capture","bubbling"]
---

## Sau bài này
- Mô tả đường đi xuống và đi lên của một sự kiện DOM.
- Đăng ký listener ở pha bubbling hoặc capture.
- Dự đoán thứ tự handler trên một cây HTML nhỏ.

## Sự kiện có thể đi qua nhiều phần tử

Khi người dùng bấm một nút bên trong thẻ section, trình duyệt có thể thông báo sự kiện qua các phần tử tổ tiên. Pha capture đi từ tổ tiên ngoài vào phần tử đích. Sau đó, nếu sự kiện hỗ trợ bubbling, pha bubbling đi từ phần tử đích trở lên. Listener thêm bằng addEventListener mặc định nghe ở pha bubbling; truyền capture: true để nghe ở pha capture.

Không phải mọi loại sự kiện đều bubbling. stopPropagation ngăn sự kiện tiếp tục tới các phần tử khác trên đường đi, nên chỉ dùng khi luồng giao diện thật sự cần.

~~~javascript
khung.addEventListener("click", () => console.log("khung capture"), { capture: true });
nut.addEventListener("click", () => console.log("nut"));
khung.addEventListener("click", () => console.log("khung bubble"));
~~~

Khi bấm nút, thứ tự là khung capture, nút, khung bubble.

## Luyện tập
1. Listener nào chạy trước khi bấm nút trong ví dụ?
2. Nếu listener ở khung gọi stopPropagation trong capture, listener nút có chắc chạy không?

### Đáp án gợi ý
1. Listener capture trên khung.
2. Không. Sự kiện có thể bị chặn trước khi tới nút.

Tham khảo: [MDN về DOM events](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Events).

Xem [cheatsheet của bài](/cheatsheet/javascript-phan-biet-pha-capture-va-bubbling/).
