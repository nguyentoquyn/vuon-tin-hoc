---
title: "Dùng chữ số kiểm tra để phát hiện lỗi nhập mã"
summary: "Tính một chữ số cuối từ các chữ số trước rồi kiểm tra một số lỗi gõ đơn giản."
grades: [5]
topic: "Chữ số kiểm tra trong mã số"
keywords: ["lớp 5", "mã số", "chữ số kiểm tra", "phần dư", "lỗi nhập"]
---

## Sau bài này

- Tính chữ số kiểm tra bằng quy tắc tổng các chữ số rồi lấy phần dư cho 10.
- So sánh chữ số kiểm tra nhận được với chữ số cuối được ghi.
- Nêu được một giới hạn của cách kiểm tra này.

## Thêm một chữ số để soát mã

Một mã có thể có các chữ số dữ liệu và thêm một chữ số kiểm tra ở cuối. Trong bài này, cộng các chữ số dữ liệu rồi lấy phần dư khi chia cho 10. Phần dư là chữ số kiểm tra. Khi đọc lại mã, tính lại từ phần dữ liệu và so kết quả với chữ số cuối.

Nếu một chữ số dữ liệu bị đổi thành một chữ số khác, tổng thường đổi và phần kiểm tra không khớp. Đây là cách bắt một số lỗi nhập ngẫu nhiên, không phải mã bí mật và cũng không chứng minh mã thuộc về một người thật.

Cách này có giới hạn: đổi chỗ hai chữ số dữ liệu không làm thay đổi tổng, nên có thể không bị phát hiện. Với mã quan trọng, hệ thống có thể dùng quy tắc kiểm tra khác và cần bước xác minh riêng.

## Ví dụ: kiểm tra mã 5274

Ba chữ số dữ liệu là 5, 2, 7. Tổng `5 + 2 + 7 = 14`; phần dư khi chia 10 là 4. Vì vậy mã hoàn chỉnh là `5274`. Nếu người nhập gõ thành `5374`, ba chữ số dữ liệu mới có tổng `15`, nên chữ số kiểm tra phải là 5. Chữ số cuối 4 không khớp và mã cần được kiểm tra lại.

## Thực hành

1. Ba chữ số dữ liệu là 3, 4, 8. Theo quy tắc bài, chữ số kiểm tra là bao nhiêu?
2. Mã đúng là `6387`, trong đó 6, 3, 8 là dữ liệu và 7 là chữ số kiểm tra. Nếu nhập `6837`, quy tắc có phát hiện lỗi không?

### Đáp án gợi ý

1. Tổng `3 + 4 + 8 = 15`, phần dư cho 10 là 5.
2. Không. Đổi chỗ 3 và 8 vẫn giữ tổng 17, phần dư là 7. Đây là giới hạn của quy tắc tổng đơn giản.
