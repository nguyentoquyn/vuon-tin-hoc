---
title: "Phân tích thời gian tải trang bằng biểu đồ Waterfall trong DevTools"
summary: "Tách thời gian phân giải tên, kết nối, phản hồi và tải dữ liệu trong một yêu cầu."
grades: [9]
topic: "Phân tích các chặng tải tài nguyên web"
keywords: ["lớp 9","DevTools","waterfall","DNS","độ trễ"]
---

## Sau bài này
- Nhận ra các chặng thường thấy trong biểu đồ tải mạng.
- Phân biệt thời gian chờ máy chủ phản hồi với thời gian tải phần thân.
- So sánh hai lượt tải mà không kết luận từ một chỉ số duy nhất.

## Một thanh dài có nhiều nguyên nhân

Trong bảng Network của công cụ trình duyệt, một yêu cầu có thể gồm chờ hàng đợi, phân giải DNS, kết nối TCP, bắt tay TLS, gửi yêu cầu, chờ byte đầu và tải phần thân. Một số chặng có thể bằng 0 hoặc được tái sử dụng khi kết nối đã mở.

Nếu thời gian chờ byte đầu dài, máy chủ hoặc đường mạng có thể đang chậm. Nếu tải phần thân dài, tài nguyên lớn hoặc băng thông thấp có thể là nguyên nhân. Hãy kiểm tra cả kích thước, bộ nhớ đệm, số lần lặp và các yêu cầu đồng thời.

## Ví dụ

Ảnh mất 2,4 giây; 1,8 giây nằm ở Download và tệp có dung lượng 8 MB. Tăng máy chủ ứng dụng chưa chắc giúp nhiều như giảm kích thước ảnh hoặc nén phù hợp.

## Luyện tập
1. Chặng DNS bằng 0 có chắc máy chủ tên miền không hoạt động không?
2. Nếu TTFB dài nhưng phần Download ngắn, chặng nào cần điều tra trước?

### Đáp án gợi ý
1. Không; kết quả có thể được lưu đệm hoặc thời gian đã được tái sử dụng.
2. Điều tra thời gian xử lý phía máy chủ và độ trễ đường truyền tới byte đầu.

Xem [cheatsheet của bài](/cheatsheet/doc-waterfall-tai-trang-bang-devtools/).
