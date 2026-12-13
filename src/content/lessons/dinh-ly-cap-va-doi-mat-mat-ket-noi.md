---
title: "Định lý CAP khi các máy mất liên lạc"
summary: "Phân tích lựa chọn giữa đọc ghi nhất quán và phản hồi khi một mạng bị chia cắt."
grades: [12]
topic: "Đánh đổi trong hệ thống phân tán"
keywords: ["lớp 12", "CAP", "consistency", "availability", "partition"]
---

## Mục tiêu

- Mô tả phân vùng mạng là tình huống các nhóm máy không thể trao đổi.
- Phân biệt phản hồi nhất quán với khả năng luôn trả lời trong lúc phân vùng.
- Phân tích một ví dụ để thấy không thể bảo đảm cả hai thuộc tính cùng lúc trong tình huống đó.

## Quyết định trong lúc mất liên lạc

Trong CAP, consistency nói các máy trả về dữ liệu như một bản sao thống nhất theo quy tắc đã chọn; availability nói yêu cầu tới máy đang hoạt động nhận được phản hồi; partition tolerance nói hệ thống vẫn được thiết kế để đối mặt với việc liên lạc giữa các nhóm máy bị đứt.

Phân vùng mạng là một sự cố có thể xảy ra, không phải lựa chọn có thể bỏ qua. Trong lúc đó, một hệ thống phải chọn giữa chờ hoặc từ chối ở một phía để giữ thứ tự nhất quán, hay tiếp tục phản hồi ở cả hai phía và chấp nhận dữ liệu có thể tạm thời khác nhau. CAP không có nghĩa một hệ thống chỉ được chọn hai thuộc tính trong mọi thời điểm; đánh đổi này quan trọng khi phân vùng thực sự xảy ra.

## Ví dụ

Hai máy giữ số ghế còn lại và bị mất liên lạc. Cả hai nhận yêu cầu cuối cùng cho cùng một ghế. Nếu cả hai đều báo đặt thành công ngay, hệ thống có thể bán trùng. Nếu chỉ một phía được xác nhận hoặc hai phía chờ nối lại, một số người dùng có thể phải đợi nhưng hệ thống tránh xác nhận hai lần.

## Luyện tập

1. Hai nhóm máy mất liên lạc. Vì sao việc vừa xác nhận mọi yêu cầu vừa bảo đảm cùng một số ghế không thể được bảo đảm chỉ bằng cách trả lời độc lập?
2. Một hệ thống từ chối ghi ở phía chưa chắc dữ liệu mới. Thuộc tính nào được ưu tiên hơn trong ví dụ?

## Đáp án gợi ý

1. Mỗi phía không biết yêu cầu cuối cùng phía kia đã nhận; cả hai có thể xác nhận cùng một tài nguyên.
2. Hệ thống ưu tiên tính nhất quán, chấp nhận một số yêu cầu không được phản hồi trong lúc phân vùng.

Xem [cheatsheet của bài](/cheatsheet/dinh-ly-cap-va-doi-mat-mat-ket-noi/).
