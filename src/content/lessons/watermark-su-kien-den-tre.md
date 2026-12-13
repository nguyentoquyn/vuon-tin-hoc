---
title: "Watermark xử lý sự kiện đến trễ trong luồng dữ liệu"
summary: "Phân biệt giờ xảy ra với giờ nhận và quyết định khi nào một cửa sổ thời gian gần hoàn tất."
grades: [12]
topic: "Cửa sổ thời gian trong xử lý luồng"
keywords: ["lớp 12", "watermark", "event time", "stream processing", "sự kiện đến trễ"]
---

## Mục tiêu

- Phân biệt thời điểm sự kiện xảy ra với thời điểm hệ thống nhận được nó.
- Dùng watermark để biểu diễn mốc sự kiện mà hệ thống tạm tin là đã xử lý đủ.
- Giải thích chính sách riêng cho sự kiện đến sau watermark.

## Hai đồng hồ cho một bản ghi

Trong hệ thống xử lý luồng, thiết bị có thể ghi thời điểm sự kiện xảy ra, còn máy chủ ghi thời điểm nhận. Mạng chậm hoặc thiết bị ngoại tuyến khiến các sự kiện tới không theo thứ tự thời gian xảy ra. Nếu đóng cửa sổ chỉ dựa vào giờ nhận, sự kiện cũ tới muộn có thể bị đưa vào sai cửa sổ hoặc bị bỏ qua.

Watermark là mốc ước lượng cho biết hệ thống đã tiến tới thời gian sự kiện nào. Nó không chứng minh tuyệt đối rằng sẽ không còn dữ liệu cũ hơn. Hệ thống cần chính sách cho dữ liệu trễ, như cập nhật lại kết quả trong một thời hạn, đưa vào báo cáo hiệu chỉnh hoặc chuyển sang vùng cần xem xét.

## Ví dụ

Cửa sổ sự kiện dài 5 phút kết thúc lúc 10:05. Một cảm biến ghi nhiệt độ lúc 10:04 nhưng gói tin tới lúc 10:08. Nếu watermark là 10:02, sự kiện 10:04 vẫn còn trong vùng được chấp nhận và có thể cập nhật cửa sổ 10:00–10:05. Nếu watermark đã vượt 10:05, hệ thống áp dụng chính sách dữ liệu trễ đã định.

## Luyện tập

1. Một bản ghi xảy ra lúc 09:58 nhưng tới máy chủ lúc 10:07. Nó thuộc cửa sổ nào nếu cửa sổ dựa trên thời điểm sự kiện và dài 5 phút?
2. Vì sao watermark không nên được xem là bằng chứng chắc chắn rằng không bao giờ còn sự kiện cũ tới?

## Đáp án gợi ý

1. Nó thuộc cửa sổ 09:55–10:00, nếu quy ước cửa sổ lấy cận trái và không gồm cận phải.
2. Mạng và thiết bị có thể tiếp tục gửi bản ghi trễ; watermark chỉ là mốc ước lượng theo tiến trình và chính sách của hệ thống.

Xem [cheatsheet của bài](/cheatsheet/watermark-su-kien-den-tre/).
