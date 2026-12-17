---
title: "JIT và AOT – Biên dịch trước hay trong khi chạy?"
summary: "So sánh biên dịch trước với biên dịch khi chạy và các chi phí đi kèm."
grades: [12]
topic: "Chiến lược dịch mã và thực thi"
keywords: ["lớp 12", "JIT", "AOT", "biên dịch", "thời gian chạy"]
---

## Mục tiêu

- Phân biệt mã được biên dịch trước với mã được biên dịch trong lúc chạy.
- Giải thích JIT có thể tối ưu phần nóng sau khi thu thập dữ liệu thực thi.
- Chọn chiến lược theo yêu cầu khởi động, hiệu năng và môi trường.

## Dịch trước hay dịch trong lúc chạy

Biên dịch trước (AOT) tạo mã máy trước khi chương trình bắt đầu. Chương trình có thể khởi động mà không cần dịch các phần đó mỗi lần, nhưng tệp được tạo cho môi trường mục tiêu và thường ít thích ứng với dữ liệu thực tế của phiên chạy.

Biên dịch đúng lúc (JIT) dịch một phần mã khi chương trình chạy. Bộ chạy có thể theo dõi đoạn nào được dùng nhiều và tối ưu đoạn đó theo kiểu dữ liệu thực tế. Chi phí dịch xuất hiện trong phiên chạy; kết quả còn phụ thuộc thời gian khởi động, bộ nhớ dành cho mã và việc có cơ hội chạy đủ lâu hay không. Không phải mọi hệ thống đều chỉ dùng một cách.

## Ví dụ

Một lệnh tiện ích chạy trong hai giây có thể hợp với AOT để tránh đợi biên dịch lúc mở. Một dịch vụ chạy liên tục có thể dùng JIT: vài giây đầu thu thập hành vi, rồi tối ưu vòng lặp được gọi nhiều. Nếu dịch vụ chỉ chạy một lượt ngắn, phần chi phí tối ưu có thể không thu hồi được.

## Luyện tập

1. Một chương trình chạy rất ngắn và cần mở nhanh. Chi phí nào của JIT có thể là bất lợi?
2. Một dịch vụ xử lý cùng vòng lặp hàng triệu lần. Vì sao JIT có thể hữu ích sau khi đã chạy một lúc?

## Đáp án gợi ý

1. Thời gian biên dịch và khởi động ngay trong phiên chạy.
2. Bộ chạy có thể nhận diện đoạn nóng và tối ưu dựa trên hành vi thực tế.

Xem [cheatsheet của bài](/cheatsheet/jit-va-aot-can-doi/).
