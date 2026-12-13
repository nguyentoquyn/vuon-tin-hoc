---
title: "Đường dự phòng khi một kết nối mạng bị đứt"
summary: "Dùng sơ đồ đường nối để tìm điểm lỗi chung và kiểm tra hệ thống còn lối liên lạc thay thế không."
grades: [8]
topic: "Độ tin cậy của mạng máy tính"
keywords: ["lớp 8", "mạng", "đường dự phòng", "điểm lỗi", "độ tin cậy"]
---

## Sau bài này

- Tìm một tuyến nối giữa thiết bị gửi và nơi nhận trên sơ đồ.
- Kiểm tra tuyến còn tồn tại sau khi một đường bị đứt.
- Nêu lợi ích và chi phí của việc thêm kết nối dự phòng.

## Mạng có thể còn hoạt động sau một lỗi

Một sơ đồ mạng có thể biểu diễn mỗi thiết bị hoặc bộ chuyển tiếp bằng một nút, còn mỗi kết nối bằng một đường. Nếu từ thiết bị gửi tới máy chủ chỉ có một tuyến, đứt bất kỳ đường nào trên tuyến đó có thể ngắt liên lạc. Nếu có tuyến thứ hai, dữ liệu có thể đi đường khác khi hệ thống được thiết kế để chuyển hướng.

Thêm kết nối làm mạng chịu lỗi tốt hơn trong một số tình huống, nhưng tốn thiết bị, dây, cấu hình và công sức bảo trì. Sơ đồ chỉ cho thấy khả năng tồn tại đường đi; nó không đảm bảo đường thay thế có đủ dung lượng hoặc tự chuyển được. Người vận hành cần thử và theo dõi hệ thống thật.

## Ví dụ: khu trưng bày cảm biến

Ba cảm biến gửi số đo về máy chủ qua một bộ chuyển tiếp ở hành lang. Nếu đường từ bộ chuyển tiếp tới máy chủ bị đứt và không có tuyến khác, cả ba cảm biến đều mất liên lạc. Nếu một cảm biến có thêm kết nối tới bộ chuyển tiếp thứ hai đang nối với máy chủ, dữ liệu có thể còn đường đi.

Đây là sơ đồ khái niệm; thiết bị thật có thể cần cấu hình riêng và không phải tự động chuyển tuyến.

## Luyện tập

Mạng gồm A–B, B–D, A–C và C–D. A cần gửi dữ liệu đến D. Liệt kê hai tuyến có thể đi. Nếu đường B–D hỏng, tuyến nào còn? Có thể kết luận ngay tuyến còn lại luôn hoạt động không?

### Đáp án gợi ý

Hai tuyến là A–B–D và A–C–D. Khi B–D hỏng, A–C–D còn trên sơ đồ. Chưa thể bảo đảm nó hoạt động thật nếu C hoặc A–C bị lỗi, thiếu cấu hình, hoặc thiết bị không chuyển tuyến tự động.
