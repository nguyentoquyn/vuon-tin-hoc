---
title: "Kiểm tra lượt chạy qua đủ trạm đúng thứ tự"
summary: "Dò một hành trình theo danh sách mốc bắt buộc, cho phép đi qua các điểm phụ."
grades: [6]
topic: "Đối chiếu hành trình với chuỗi mốc"
keywords: ["lớp 6","thuật toán","mốc bắt buộc","thứ tự"]
---

## Sau bài này

- Theo dõi mốc tiếp theo còn thiếu khi đọc hành trình.
- Phân biệt đến đủ trạm với đến đúng thứ tự yêu cầu.

## Kiến thức

Đặt con trỏ vào mốc bắt buộc đầu tiên. Đọc từng điểm đã đi qua. Chỉ chuyển con trỏ khi điểm đang đọc đúng bằng mốc đang chờ. Một điểm phụ có thể xuất hiện giữa hai mốc. Một lần ghé chỉ đánh dấu xong một mốc, kể cả khi hai mốc liên tiếp có cùng tên.

## Ví dụ

Tuyến bài tập cần ghé B, D, F. Nhật ký A → B → E → D → B → F hợp lệ. Sau B đầu tiên, ta chờ D nên bỏ qua E. Sau D, ta chờ F nên không quay lại đánh dấu B lần nữa.

## Tự luyện

1. Với mốc B, D, F, nhật ký D → B → F qua đủ tên trạm. Có đạt yêu cầu thứ tự không?
2. Nếu yêu cầu B, B, D, nhật ký A → B → D còn thiếu gì?

### Đáp án gợi ý

1. Không. D xuất hiện lúc còn chờ B. Sau khi tới B, nhật ký không có D nữa.
2. Còn thiếu lần ghé B thứ hai trước D. Một lần ghé B chỉ hoàn thành mốc B đầu tiên.
