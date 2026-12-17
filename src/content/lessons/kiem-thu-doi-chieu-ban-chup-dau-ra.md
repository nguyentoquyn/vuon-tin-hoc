---
title: "Snapshot testing – So sánh kết quả với bản mẫu"
summary: "So kết quả hôm nay với đầu ra kỳ vọng được lưu và xem chênh lệch trước khi cập nhật bản chụp."
grades: [11]
topic: "Kiểm thử hồi quy đầu ra phần mềm"
keywords: ["lớp 11", "snapshot", "kiểm thử hồi quy", "kết quả chuẩn", "diff"]
---

## Mục tiêu

- Chọn phần đầu ra có ý nghĩa cần đối chiếu theo bản chụp.
- Cố định dữ liệu đầu vào và cách sắp thứ tự trường.
- Phân loại chênh lệch thành thay đổi cần sửa hoặc cập nhật đã được duyệt.

## Giải thích

Kiểm thử bản chụp lưu một đầu ra kỳ vọng cho ca cụ thể. Ở lần chạy sau, chương trình tạo đầu ra từ cùng đầu vào và so với bản đã lưu. Bản chụp có thể là văn bản hoặc cấu trúc được chuyển thành dạng ổn định để dễ xem phần bị đổi.

Chọn dữ liệu cố định cho các trường như thời gian, thứ tự danh sách và mã sinh tự động hoặc tách các trường đó thành kiểm tra riêng. Khi có chênh lệch, xem từng trường theo yêu cầu trước khi sửa mã hoặc cập nhật bản chụp.

## Ví dụ

Ứng dụng nhận lại khay lưu bản chụp JSON `{"ma": "K-08", "trang_thai": "đã nhận"}` cho ca xử lý thành công. Sau một lần sửa, đầu ra là `{"ma": "K-08"}`. Bản so sánh đánh dấu thiếu `trang_thai`. Nếu hợp đồng đầu ra vẫn yêu cầu trường này, nhóm sửa bộ tạo kết quả để đưa trường về.

## Luyện tập

1. Giá trị ngày xuất thay đổi ở mọi lần chạy. Nêu một cách biến phép đối chiếu thành xác định.
2. Bản chụp đổi vì yêu cầu mới dùng nhãn “đã bàn giao”. Trước khi lưu bản mới cần kiểm tra gì?

## Đáp án gợi ý

1. Truyền ngày cố định vào ca kiểm thử hoặc tách trường ngày ra để kiểm tra định dạng riêng.
2. Xác nhận thay đổi nhãn đã được duyệt và xem phần so sánh để bảo đảm các trường khác vẫn khớp với hợp đồng.

Xem [cheatsheet của bài](/cheatsheet/kiem-thu-doi-chieu-ban-chup-dau-ra/).
