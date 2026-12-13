---
title: "Tìm mốc số dư không đủ đầu tiên"
summary: "Cập nhật số dư sau từng lượt và đánh dấu khoản đầu tiên vượt lượng đang có."
grades: [6]
topic: "Số dư theo dòng sự kiện"
keywords: ["lớp 6","số dư","theo dõi trạng thái","thứ tự"]
---

## Sau bài này

- Duyệt một dòng sự kiện theo thứ tự và cập nhật số dư khi giao dịch thành công.
- Nhận ra khoản chi bị từ chối giữ nguyên số dư.

## Kiến thức

Bắt đầu từ số dư ban đầu. Khoản nạp làm số dư tăng. Với khoản chi, so số cần chi với số hiện có trước khi trừ. Nếu đủ thì trừ, nếu thiếu thì ghi một lượt bị từ chối và giữ nguyên số dư. Tổng nạp và tổng chi dự kiến của cả ngày không cho biết lúc nào một khoản bị từ chối.

## Ví dụ

Gian hàng mô phỏng có 6 thẻ. Các yêu cầu là đổi 4, đổi 3, nhận thêm 5. Số dư đi qua 2, 2, 7. Lượt 2 bị từ chối vì 3 lớn hơn 2.

## Tự luyện

1. Nếu bắt đầu với 3 thẻ rồi nhận thêm 5, đổi 7 và đổi 2, lượt nào bị từ chối và còn bao nhiêu?
2. Với 4 thẻ và yêu cầu đổi đúng 4, kết quả là gì?

### Đáp án gợi ý

1. Lượt 3 bị từ chối. Sau lượt 1 có 8, sau lượt 2 còn 1 và lượt 3 giữ nguyên 1.
2. Yêu cầu được chấp nhận vì 4 không vượt số đang có. Số dư còn 0.
