---
title: "Theo dấu một yêu cầu qua nhiều dịch vụ"
summary: "Dùng trace ID và span ID để ghép các bước xử lý phân tán thành một hành trình."
grades: [11]
topic: "Quan sát hệ thống phân tán bằng trace"
keywords: ["lớp 11", "distributed tracing", "trace ID", "span", "quan sát hệ thống"]
---

## Mục tiêu

1. Phân biệt một trace gồm nhiều span với một dòng nhật ký.
2. Truyền trace ID theo yêu cầu qua nhiều dịch vụ.
3. Đọc thời lượng và quan hệ cha-con để tìm chặng chậm.

## Kiến thức

Một yêu cầu có thể đi qua cổng web, dịch vụ đăng ký và kho dữ liệu. Distributed tracing gắn một trace ID cho cả hành trình; mỗi span ghi một thao tác, thời điểm bắt đầu/kết thúc và quan hệ cha-con. Nhờ vậy có thể thấy tổng thời gian đến từ chặng nào. Trace khác log văn bản tự do và metric tổng hợp; chúng bổ trợ nhau. Không đưa mật khẩu, token hay dữ liệu cá nhân nhạy cảm vào thuộc tính trace.

## Ví dụ

Yêu cầu mất 900 ms: span cổng web kéo dài 900 ms; bên trong nó, dịch vụ bài tập mất 820 ms và chứa truy vấn cơ sở dữ liệu 750 ms. Phần còn lại của dịch vụ gồm 70 ms xử lý ngoài truy vấn; cổng có 80 ms xử lý ngoài dịch vụ. Các span lồng nhau không cộng trực tiếp với nhau vì thời gian con nằm bên trong thời gian cha. Trace ID giúp lần theo chặng chậm thay vì đoán từ log rời rạc.

## Luyện tập

1. Trong ví dụ, truy vấn cơ sở dữ liệu 750 ms có được cộng thêm vào span dịch vụ 820 ms để tính tổng không?
2. Trace cho biết truy vấn chậm, nhưng có nên ghi token đăng nhập vào span để debug không?

### Đáp án gợi ý

1. Không; truy vấn là span con nằm trong thời gian 820 ms của dịch vụ.
2. Không; token bí mật không nên được ghi vào thuộc tính quan sát.

Xem [cheatsheet của bài](/cheatsheet/trace-id-va-span-trong-dich-vu-phan-tan/).

