---
title: "Ghép dữ liệu có hai tốc độ cập nhật"
summary: "Chọn dấu thời gian tham chiếu và ghi tuổi của giá trị chậm hơn khi dùng cùng một bảng."
grades: [8]
topic: "Ghép mẫu theo giá trị gần nhất đã có"
keywords: ["lớp 8","lấy mẫu","thời điểm","tuổi dữ liệu"]
---

## Sau bài này

- Dùng giá trị gần nhất đã ghi trước mốc tham chiếu.
- Báo tuổi của mẫu hoặc thiếu mẫu nếu vượt giới hạn đã cho.

## Kiến thức

Hai cảm biến mô phỏng có thể cung cấp số ở các thời điểm khác nhau. Tại một mốc đang xét, tìm số mới nhất của cảm biến thứ hai có thời điểm không muộn hơn mốc đó. Ghi độ chênh để biết số đã cũ bao lâu. Nếu vượt tuổi tối đa theo đề, ghi chưa đủ dữ liệu thay vì dùng giá trị quá cũ.

## Ví dụ

Cảm biến B ghi ở giây 3 giá trị 8 và giây 7 giá trị 11. Tại giây 6, dùng 8 với tuổi 3 giây. Số 11 thuộc mốc tương lai so với giây 6.

## Tự luyện

1. Giới hạn tuổi là 2 giây, tính cả đúng 2. Tại giây 6 có dùng mẫu B của giây 3 không?
2. Tại giây 8 lấy mẫu B nào và tuổi bao nhiêu?

### Đáp án gợi ý

1. Không. Mẫu đã cũ 3 giây, vượt giới hạn.
2. Lấy 11 ở giây 7, tuổi 1 giây.
