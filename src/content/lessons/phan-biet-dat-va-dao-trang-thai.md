---
title: "Phân biệt lệnh đặt và lệnh đảo trạng thái"
summary: "Dự đoán trạng thái cuối khi lặp lệnh đặt hoặc đảo rồi chọn lệnh phù hợp với kết quả cần đạt."
grades: [6]
topic: "Lệnh đặt trạng thái và lệnh chuyển đổi"
keywords: ["lớp 6","trạng thái","lệnh đặt","lệnh đảo"]
---

## Sau bài này

- Mô phỏng một lệnh đặt và một lệnh đảo từ mỗi trạng thái ban đầu.
- Dự đoán tác dụng của hai lần bấm và chọn lệnh đáp ứng yêu cầu.

## Lệnh đặt có đích cố định

Một đối tượng có thể có hai trạng thái, như `hiện` và `ẩn`. Lệnh `đặt thành hiện` cho kết quả hiện từ cả hai trạng thái ban đầu. Lệnh `đảo trạng thái` quan sát trạng thái hiện tại và chuyển qua phía còn lại. Vì thế hai lần đảo liên tiếp trả đối tượng về trạng thái trước khi bấm.

Dùng lệnh đặt khi cần đảm bảo một kết quả cụ thể, ví dụ bắt đầu lượt thử luôn hiện lưới. Dùng lệnh đảo khi cần một điều khiển chuyển qua lại giữa hai chế độ. Đặt tên nút theo tác dụng để người dùng hiểu điều sẽ xảy ra.

## Ví dụ

Công cụ vẽ có nút `Hiện đường lưới` và nút `Đổi trạng thái lưới` trong bản mô phỏng. Lưới ban đầu ẩn. Bấm `Hiện đường lưới` hai lần, lưới vẫn hiện. Nếu bắt đầu lại từ ẩn rồi bấm `Đổi trạng thái lưới` hai lần, lưới trở về ẩn.

## Tự luyện

1. Lưới đang hiện. Cho biết kết quả của lần lượt hai lệnh `đảo → đặt thành hiện`.
2. Tạo nút đưa mọi lượt về chế độ có lưới trước khi bắt đầu. Dùng lệnh nào?

### Đáp án gợi ý

1. Lần đảo làm lưới ẩn. Lệnh đặt tiếp theo làm lưới hiện.
2. Dùng `đặt thành hiện`. Lệnh cho đúng kết quả dù lưới đã hiện hay đang ẩn.
