---
title: "Tìm khoảng cách tới mốc gần nhất ở từng vị trí"
summary: "Quét hai hướng để so khoảng cách tới mốc gần nhất ở trái và phải."
grades: [10]
topic: "Khoảng cách tới vị trí đánh dấu qua hai lượt duyệt"
keywords: ["lớp 10","thuật toán","quét hai hướng","chỉ số","mốc gần nhất"]
---

## Mục tiêu

- Giữ chỉ số mốc gần nhất tính theo từng hướng quét.
- Chọn khoảng cách ngắn hơn trong hai giá trị hợp lệ.

## Giải thích

Dãy gồm các vị trí có hoặc không có dấu mốc. Quét trái sang phải và lưu chỉ số mốc mới nhất. Tại vị trí `i`, khoảng cách phía trái là `i - moc` nếu đã có mốc. Quét phải sang trái tương tự để có khoảng cách phía phải là `moc - i`. Vị trí đang có mốc có khoảng cách 0.

Kết hợp hai lượt bằng khoảng cách nhỏ hơn. Nếu chỉ có một phía có mốc, dùng phía ấy. Nếu toàn dãy chưa có mốc, chọn kết quả riêng như `None`.

## Ví dụ

Dãy sáu vị trí đánh dấu ở chỉ số 1 và 4. Khoảng cách theo thứ tự là `[1, 0, 1, 1, 0, 1]`. Ở chỉ số 2, khoảng cách tới mốc 1 là 1 và tới mốc 4 là 2.

## Luyện tập

1. Dãy năm vị trí chỉ có mốc ở chỉ số 2. Viết các khoảng cách.
2. Nếu vừa đọc một vị trí có mốc trong lượt từ trái, cập nhật mốc trước hay sau khi tính khoảng cách ở chính vị trí ấy?

### Đáp án gợi ý

1. `[2, 1, 0, 1, 2]`.
2. Cập nhật trước để vị trí ấy có khoảng cách 0.

Xem [cheatsheet của bài](/cheatsheet/tim-khoang-cach-den-moc-gan-nhat-tren-day/).
