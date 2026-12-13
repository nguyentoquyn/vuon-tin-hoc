---
title: "Cộng thời gian theo từng trạng thái của mô phỏng"
summary: "Dùng thời điểm vào và ra để cộng thời lượng khi đối tượng quay lại một trạng thái nhiều lần."
grades: [8]
topic: "Thời lượng lưu ở trạng thái"
keywords: ["lớp 8","trạng thái","thời lượng","đồng hồ"]
---

## Sau bài này

- Ghi thời điểm vào rồi tính thời lượng mỗi lần rời một trạng thái.
- Cộng các lượt của cùng trạng thái và tính cả lượt cuối khi dừng.

## Cộng hiệu của các mốc chuyển

Một mô phỏng có thể đổi qua lại giữa các trạng thái, như `nghỉ` và `chạy`. Lưu thời điểm bắt đầu trạng thái hiện tại. Mỗi khi trạng thái thật sự đổi, lấy giờ hiện tại trừ giờ bắt đầu, cộng kết quả vào tổng của trạng thái cũ, rồi đặt mốc bắt đầu trạng thái mới.

Khi dừng mô phỏng, thực hiện phép cộng cho trạng thái đang mở. Phân biệt một yêu cầu lặp lại trạng thái hiện tại với một lần chuyển thật. Khi mọi trạng thái nối tiếp liên tục, tổng thời lượng của chúng bằng thời gian chạy đã quan sát.

## Ví dụ

Đèn mô phỏng đỏ từ giây 0 đến 4, xanh từ 4 đến 9 và đỏ từ 9 đến 12 thì dừng. Đỏ có `4 + 3 = 7` giây, xanh có `5` giây. Hai tổng bằng 12 giây.

## Tự luyện

1. Trạng thái nghỉ từ 0–3, chạy 3–8, nghỉ 8–10, rồi dừng. Tính tổng từng trạng thái.
2. Nếu chỉ cập nhật khi trạng thái đổi, kết quả nào bị thiếu trong ví dụ đèn?

### Đáp án gợi ý

1. Nghỉ `3 + 2 = 5` giây, chạy 5 giây.
2. Thiếu đoạn đèn đỏ 9–12. Cần cộng 3 giây khi dừng dù chưa có lần đổi màu tiếp theo.
