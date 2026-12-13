---
title: "Giới hạn lời gọi tới dịch vụ đang lỗi bằng circuit breaker"
summary: "Theo dõi ba trạng thái đóng, mở và thử lại có kiểm soát sau khi đủ thời gian chờ."
grades: [12]
topic: "Ổn định khi gọi dịch vụ phụ thuộc"
keywords: ["lớp 12", "circuit breaker", "đóng", "mở", "half-open"]
---

## Mục tiêu

- Đọc ý nghĩa trạng thái đóng, mở và nửa mở.
- Theo dõi chuyển trạng thái theo số lỗi và mốc thời gian.
- Nêu kết quả của lần gọi thử khi dịch vụ đã hoặc chưa phục hồi.

## Giải thích

Khi mạch **đóng**, ứng dụng gửi yêu cầu tới dịch vụ phụ thuộc và theo dõi kết quả theo quy tắc đã định. Sau khi vượt ngưỡng lỗi, chuyển sang **mở**. Mạch mở trả kết quả dự phòng hoặc báo tạm thời chưa sẵn sàng, giảm số lời gọi tiếp tục dồn vào dịch vụ.

Qua một khoảng chờ, trạng thái **nửa mở** cho một số ít lời gọi thăm dò. Nếu chúng thành công theo tiêu chí, mạch đóng để cho phép luồng bình thường. Nếu thăm dò thất bại, mạch mở lại. Bài này dùng một lần thăm dò và đếm lỗi liên tiếp. [Mẫu circuit breaker của AWS](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/circuit-breaker.html).

## Ví dụ

Dịch vụ lịch chờ mở mạch sau 3 lỗi liên tiếp và đặt thời gian chờ 10 giây. Ba lỗi ở giây 4, 8 và 14 làm mạch mở từ giây 14. Yêu cầu ở giây 18 nhận thông báo tạm thời. Khi có yêu cầu ở giây 24, mạch cho nó làm phép thử. Nếu trả kết quả tốt, mạch đóng rồi phục vụ những yêu cầu tiếp theo như bình thường.

## Luyện tập

1. Nếu phép thử ở giây 24 thất bại ngay, lần thử kế tiếp sớm nhất vào giây nào theo quy tắc ví dụ?
2. Khi mạch đang đóng, trình tự lỗi, thành công, lỗi, lỗi đã đủ ngưỡng ba lỗi liên tiếp chưa?

## Đáp án gợi ý

1. Mạch mở lại ở giây 24 và đợi 10 giây, nên sớm nhất thử ở giây 34 nếu có yêu cầu.
2. Chưa. Một thành công đặt lại chuỗi lỗi. Cuối trình tự mới có hai lỗi liên tiếp.

Xem [cheatsheet của bài](/cheatsheet/circuit-breaker-trang-thai-khi-dich-vu-loi/).
