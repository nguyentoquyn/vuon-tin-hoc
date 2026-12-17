---
title: "Phân biệt điểm hiện tại và điểm cao nhất trong trò chơi"
summary: "Đặt lại điểm mỗi lượt và chỉ cập nhật kỷ lục khi lượt mới vượt kết quả tốt nhất."
grades: [8]
topic: "Vòng đời của hai biến điểm"
keywords: ["lớp 8","điểm lượt","kỷ lục","khởi tạo"]
---

## Sau bài này

- Nêu thời điểm thay đổi của hai biến có vòng đời khác nhau.
- Mô phỏng cập nhật kỷ lục sau nhiều lượt, gồm trường hợp hòa.

## Khởi tạo theo phạm vi sử dụng

Điểm lượt hiện tại bắt đầu lại khi trò chơi chuyển sang lượt mới. Kỷ lục đại diện cho kết quả tốt nhất trong phạm vi đã chọn, ví dụ một buổi chơi. Đặt kỷ lục một lần khi bắt đầu buổi, rồi giữ qua các lần chơi lại. Nếu điểm có thể âm, có thể để kỷ lục ở trạng thái chưa có cho tới khi lượt đầu kết thúc.

Khi một lượt kết thúc, so điểm lượt với kỷ lục. Nếu chưa có kỷ lục hoặc điểm lượt lớn hơn, ghi giá trị mới. Nếu bằng nhau, số kỷ lục giữ nguyên. Nếu còn lưu người giữ kỷ lục, chọn trước cách xử lý hòa.

## Ví dụ

Trò nâng cờ có ba lượt kết thúc với 4, 9 và 6 điểm. Sau lượt 1, kỷ lục thành 4. Sau lượt 2, tăng lên 9. Sau lượt 3, giữ 9. Điểm của lượt mới luôn được đặt lại từ đầu.

## Tự luyện

1. Các lượt lần lượt đạt `2, 2, 5, 4`. Ghi kỷ lục sau mỗi lượt.
2. Trong trò đếm điểm âm, lượt đầu đạt `−3` và lượt hai đạt `−5`. Nên khởi tạo và tính thế nào?

### Đáp án gợi ý

1. Các kỷ lục là `2, 2, 5, 5`.
2. Bắt đầu với trạng thái chưa có kỷ lục. Lượt đầu ghi `−3`. Lượt sau thấp hơn nên giữ `−3`.
