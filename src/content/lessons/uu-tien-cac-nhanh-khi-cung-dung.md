---
title: "Xét các nhánh theo thứ tự ưu tiên"
summary: "Đặt quy tắc ưu tiên để mỗi lần chạy chọn đúng một nhánh khi nhiều điều kiện cùng đúng."
grades: [6]
topic: "Thứ tự ưu tiên trong rẽ nhánh"
keywords: ["lớp 6","rẽ nhánh","điều kiện","ưu tiên"]
---

## Sau bài này

- Tìm tình huống hai điều kiện cùng đúng.
- Sắp xếp các nhánh để kết quả phù hợp với thứ tự ưu tiên đã nêu.

## Một kết quả cho nhiều điều kiện có thể đúng

Một chuỗi `nếu … nếu không thì nếu … cuối cùng …` xét lần lượt các điều kiện và thực hiện nhánh đúng đầu tiên. Khi nhánh đó đã chạy, chuỗi bỏ qua phần còn lại. Cách này phù hợp khi mỗi trường hợp cần nhận đúng một kết quả.

Khi thiết kế, tìm một ví dụ thỏa hai điều kiện và hỏi điều gì quan trọng hơn. Đặt điều kiện ưu tiên ở trên. Để cuối cùng một nhánh dùng khi mọi điều kiện phía trên đều sai.

## Ví dụ

Một trò ghép hình trao đúng một nhãn. Nhãn **Chuyên gia** dành cho người ghép đủ 12 mảnh trong tối đa 60 giây. Nhãn **Hoàn thành** dành cho người ghép đủ 12 mảnh. Các lượt khác nhận **Đang luyện**. Một người ghép đủ sau 58 giây thỏa cả hai điều kiện, nên kiểm tra điều kiện **Chuyên gia** trước.

## Tự luyện

1. Nếu kiểm tra “đủ 12 mảnh” trước, lượt đủ mảnh sau 58 giây nhận nhãn nào?
2. Với thứ tự đúng, xác định nhãn của lượt 12 mảnh sau đúng 60 giây và của lượt 11 mảnh sau 40 giây.

### Đáp án gợi ý

1. Lượt nhận **Hoàn thành** vì đó là nhánh đúng đầu tiên. Có thể sửa bằng cách đưa nhánh **Chuyên gia** lên trước.
2. Lượt đủ mảnh đúng 60 giây là **Chuyên gia** vì 60 giây nằm trong ngưỡng. Lượt chỉ có 11 mảnh là **Đang luyện**.
