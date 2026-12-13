---
title: "Thử lại API an toàn bằng tính lặp idempotency"
summary: "Ngăn cùng một yêu cầu tạo tác dụng phụ nhiều lần khi mạng chập chờn."
grades: [12]
topic: "Thiết kế API đáng tin cậy"
keywords: ["lớp 12", "API", "idempotency", "retry", "yêu cầu lặp"]
---

## Sau bài này

- Giải thích tính idempotent là lặp thao tác vẫn cho cùng trạng thái cuối.
- Phân biệt thử lại GET với thao tác tạo giao dịch mới.
- Mô tả khóa chống gửi lặp cần được xử lý phía máy chủ.

## Mạng có thể làm mất phản hồi

Ứng dụng gửi yêu cầu tạo thanh toán; máy chủ đã xử lý nhưng phản hồi bị mất. Nếu khách tự gửi lại, có thể phát sinh hai giao dịch. Một API có thể nhận `Idempotency-Key` duy nhất cho một thao tác logic:

```http
POST /api/payments
Idempotency-Key: don-hang-184-lan-1
```

Máy chủ lưu khóa cùng kết quả thao tác theo cách nguyên tử. Khi cùng khóa được gửi lại trong phạm vi còn hiệu lực, máy chủ trả kết quả đã lưu thay vì tạo giao dịch thứ hai. Khóa cần gắn với người dùng/phạm vi phù hợp và nội dung yêu cầu; không dùng lại cho hai khoản thanh toán khác nhau. Tính idempotent cần được thiết kế ở máy chủ, không thể chỉ dựa vào nút gửi bị khóa trong trình duyệt.

Không phải mọi phương thức hay API đều có chính sách giống nhau. Đọc tài liệu trước khi tự thử lại, và dùng môi trường giả lập khi học. Idempotency không bảo đảm nghiệp vụ thành công; nó chỉ kiểm soát tác dụng phụ của yêu cầu lặp theo hợp đồng.

## Tự luyện

Phản hồi mất sau `POST`. Vì sao cùng `Idempotency-Key` giúp an toàn hơn khi gửi lại?

### Đáp án gợi ý

Máy chủ có thể nhận diện đây là cùng thao tác và trả kết quả đã lưu, thay vì thực hiện lại tác dụng phụ.
