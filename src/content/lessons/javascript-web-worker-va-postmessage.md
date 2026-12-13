---
title: "Dùng Web Worker cho tính toán ngoài luồng giao diện"
summary: "Tách phép tính nặng khỏi luồng chính và gửi dữ liệu qua message."
grades: [10]
topic: "Tách tính toán khỏi luồng giao diện web"
keywords: ["lớp 10","JavaScript","Web Worker","postMessage","luồng chính"]
---

## Sau bài này
- Giải thích vì sao phép tính lâu làm trang khó phản hồi.
- Gửi dữ liệu tới Worker và nhận kết quả bằng message.
- Nhận ra Worker không truy cập trực tiếp DOM của trang.

## Worker làm việc ở môi trường riêng

Luồng chính của trang nhận thao tác người dùng và cập nhật giao diện. Vòng lặp tính toán kéo dài trên luồng này có thể làm trang đứng. Web Worker chạy mã ở môi trường riêng và giao tiếp với trang qua message như postMessage và sự kiện message.

Worker phù hợp với phép tính nặng độc lập; nó không thể đọc trực tiếp document của trang. Dữ liệu gửi thường được sao chép theo structured clone; một số kiểu dữ liệu có thể chuyển quyền sở hữu để tránh sao chép. Tạo Worker cũng có chi phí, nên không cần dùng cho phép tính rất nhỏ.

~~~javascript
const worker = new Worker("worker.js");
worker.postMessage({ diem: [4, 8, 10] });
worker.addEventListener("message", (event) => {
  hienThi.textContent = String(event.data.trungBinh);
});
~~~

Mã trong worker.js nhận message, tính toán rồi gọi self.postMessage để gửi kết quả về.

## Luyện tập
1. Worker có thể gọi document.querySelector trên DOM của trang chính không?
2. Phép tính nhỏ hoàn thành gần như ngay lập tức có nhất thiết cần Worker không?

### Đáp án gợi ý
1. Không. Worker không có quyền truy cập trực tiếp DOM trang.
2. Không. Chi phí tạo luồng và truyền message có thể lớn hơn lợi ích.

Tham khảo: [MDN về Web Workers](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Using_web_workers).

Xem [cheatsheet của bài](/cheatsheet/javascript-web-worker-va-postmessage/).
