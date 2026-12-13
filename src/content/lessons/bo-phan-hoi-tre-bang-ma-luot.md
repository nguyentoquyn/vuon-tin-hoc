---
title: "Dùng số phiên để bỏ thông báo từ lượt đã đóng"
summary: "Đối chiếu mã lượt của phản hồi và chỉ áp thay đổi vào lượt hiện tại."
grades: [8]
topic: "Bỏ phản hồi đến sau khi người dùng đổi lượt"
keywords: ["lớp 8","trạng thái","mã phiên","phản hồi"]
---

## Sau bài này

- Gắn mã lượt riêng trước khi bắt đầu yêu cầu chờ phản hồi.
- Kiểm mã khi phản hồi tới trước khi cập nhật giao diện.

## Kiến thức

Người dùng có thể mở lượt B trong khi lượt A còn một yêu cầu đang chờ. Nếu kết quả của A tới sau khi B đã mở, gán kết quả cho màn hiện tại sẽ gây nhầm. Ghi mã lượt ở yêu cầu và phản hồi. Chỉ áp vào giao diện khi mã khớp lượt hiện tại theo quy tắc bài.

## Ví dụ

Lượt 12 gửi yêu cầu lấy gợi ý. Người chơi đóng rồi mở lượt 13. Gợi ý mang mã 12 về muộn nên không hiện trong lượt 13. Gợi ý của 13 có thể cập nhật màn khi lượt 13 vẫn mở.

## Tự luyện

1. Hai lượt dùng lại cùng mã 12. Bộ lọc theo mã còn phân biệt được chúng không?
2. Lượt 13 nhận hai phản hồi cùng mã 13 thuộc hai câu hỏi khác nhau. Cần thêm khóa nào để đặt đúng chỗ?

### Đáp án gợi ý

1. Không. Cần mã riêng cho mỗi lượt hoặc một dấu phiên bản không lặp trong các lượt cần phân biệt.
2. Ghi mã câu hỏi hoặc mã yêu cầu cùng mã lượt, rồi ghép cả hai trước khi hiển thị.
