---
title: "Tra nhanh – Cảm biến gia tốc micro:bit"
summary: "Dùng sự kiện lắc làm đầu vào vật lý, cập nhật biến và hiển thị kết quả trên LED."
grades: [8]
topic: "Lập trình cảm biến vật lý bằng micro:bit"
keywords: ["lớp 8", "micro:bit", "gia tốc", "sự kiện", "LED"]
lesson: "microbit-dieu-khien-bang-cam-bien"
---

## Luồng đầu vào–xử lý–đầu ra

| Phần | Ví dụ |
| --- | --- |
| Đầu vào | Cảm biến nhận biết cử chỉ lắc |
| Xử lý | Tăng `soLanLac` thêm 1 |
| Đầu ra | Hiện số trên màn hình LED |

- Dùng `input.onGesture(Gesture.Shake, ...)` cho sự kiện lắc.
- Dùng `input.onButtonPressed(Button.A, ...)` để đặt lại bộ đếm.
- Sự kiện chỉ chạy khi thao tác xảy ra, khác với vòng lặp hỏi liên tục.
- Thử trên trình mô phỏng nếu chưa có micro:bit.

Ôn [bài Điều khiển micro:bit bằng cảm biến gia tốc](/bai-hoc/microbit-dieu-khien-bang-cam-bien/).
