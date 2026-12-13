---
title: "Băng thông, tốc độ tải và độ trễ của mạng"
summary: "Đọc số đo mạng để ước lượng thời gian tải tệp và giải thích vì sao một thao tác phản hồi nhanh hay chậm."
grades: [9]
topic: "Hiệu năng mạng máy tính"
keywords: ["lớp 9", "băng thông", "độ trễ", "thông lượng", "Mb/s", "RTT"]
---

## Sau bài này

- Giải thích ý nghĩa của băng thông, tốc độ tải đo được và độ trễ.
- Đổi kích thước tệp từ byte sang bit để ước lượng thời gian tải.
- Chọn số đo thích hợp để so sánh hai kết nối cho một việc cụ thể.

## Ba số đo trả lời ba câu hỏi

| Số đo | Câu hỏi | Đơn vị thường gặp |
| --- | --- | --- |
| Băng thông | Đường truyền có thể truyền tối đa bao nhiêu dữ liệu mỗi giây? | Mb/s |
| Tốc độ tải đo được | Ứng dụng nhận được bao nhiêu dữ liệu hữu ích mỗi giây trong phép đo? | Mb/s hoặc MB/s |
| Độ trễ | Dữ liệu mất bao lâu để đi qua mạng? Nếu đo cả lượt đi và lượt về, kết quả gọi là RTT (round-trip time). | ms |

Nhiều thiết bị dùng chung kết nối có thể làm giảm tốc độ tải của từng thiết bị. Máy chủ gửi chậm cũng có thể giới hạn tốc độ đo được. Các phép đo dưới đây dùng `1 byte = 8 bit` và các bội thập phân `1 MB = 8 Mb`. Chữ `B` viết hoa là byte. `1 000 ms` bằng một giây.

## Ví dụ tải tệp và gửi câu trả lời

Hai mạng được đo với cùng một dịch vụ. Mạng A tải được `30 Mb/s` và có RTT `140 ms`. Mạng B tải được `8 Mb/s` và có RTT `25 ms`.

Một tệp `15 MB` có `120 Mb`. Nếu tốc độ tải giữ gần như ổn định, thời gian truyền ước tính ở mạng A là `120 / 30 = 4` giây. Ở mạng B, thời gian là `120 / 8 = 15` giây.

Khi gửi một câu trả lời rất ngắn và chờ hệ thống xác nhận, tốc độ truyền tải tệp lớn tác động ít hơn vì lượng dữ liệu nhỏ. Nếu thời gian xử lí của dịch vụ tương đương và các số đo giữ ổn định, mạng B thường cho cảm giác phản hồi nhanh hơn nhờ RTT thấp.

## Luyện tập

1. Một tệp `54 MB` tải với tốc độ đo được trung bình `12 Mb/s`. Hãy tính thời gian truyền gần đúng.
2. Hai mạng có cùng tốc độ tải, nhưng RTT lần lượt là `20 ms` và `120 ms`. Mạng nào phù hợp hơn cho thao tác bấm nút và nhận xác nhận ngắn khi các yếu tố khác giống nhau?
3. Phòng học có Wi-Fi băng thông `100 Mb/s` nhưng kết nối từ trường ra Internet tối đa `12 Mb/s`. Khi lớp tải tài liệu từ trang ngoài trường, con số nào là giới hạn chặt hơn?

### Đáp án gợi ý

1. `54 × 8 = 432 Mb`. Ước tính `432 / 12 = 36` giây.
2. Mạng có RTT `20 ms` vì một lượt đi và lượt về mất ít thời gian hơn.
3. `12 Mb/s`. Đường truyền ra Internet có sức chứa thấp hơn. Tốc độ tải đo được còn có thể giảm thêm khi đường truyền được dùng chung.
