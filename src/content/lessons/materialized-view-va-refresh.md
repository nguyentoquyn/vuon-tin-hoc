---
title: "Materialized view lưu sẵn kết quả truy vấn"
summary: "So sánh view tính khi truy vấn với kết quả tổng hợp lưu sẵn và cần làm mới."
grades: [12]
topic: "Tăng tốc truy vấn bằng kết quả dựng sẵn"
keywords: ["lớp 12", "materialized view", "view", "refresh", "truy vấn"]
---

## Mục tiêu

- Phân biệt view thông thường với materialized view lưu kết quả.
- Chọn thời điểm làm mới theo mức độ mới cần thiết.
- Cân nhắc chi phí đọc nhanh với dung lượng và công cập nhật.

## Kết quả tính sẵn có thể cũ

View thông thường lưu định nghĩa truy vấn; khi đọc, hệ quản trị tính trên dữ liệu nguồn theo cách triển khai của nó. Materialized view giữ lại kết quả đã tính, chẳng hạn tổng đăng ký theo tháng. Truy vấn có thể nhanh hơn vì không phải tổng hợp lại mọi bản ghi.

Kết quả lưu sẵn có thể cũ sau khi bảng nguồn thay đổi. Hệ thống cần làm mới toàn bộ hoặc cập nhật theo cách hỗ trợ, chọn lịch phù hợp và ghi thời điểm dữ liệu được làm mới. Không dùng kết quả cũ cho quyết định cần chính xác tức thời nếu chưa có cơ chế cập nhật tương ứng.

## Ví dụ

Báo cáo lớp học cần số lượt đăng ký theo ngày cho một dashboard. Materialized view tính tổng mỗi giờ. Dashboard đọc nhanh bảng tổng hợp nhưng ghi chú thời điểm làm mới; màn hình chốt danh sách nộp bài dùng bảng nguồn hoặc làm mới ngay trước khi xác nhận.

## Luyện tập

1. Bảng nguồn vừa nhận thêm bản ghi. Materialized view chưa được làm mới. Vì sao kết quả có thể thiếu lượt mới?
2. Một báo cáo cần tải nhanh nhưng chấp nhận dữ liệu chậm tối đa một giờ. Lịch làm mới nào có thể phù hợp?

## Đáp án gợi ý

1. Kết quả lưu sẵn được tính từ trạng thái cũ nên chưa bao gồm bản ghi mới.
2. Có thể làm mới mỗi giờ hoặc thường xuyên hơn, đồng thời hiển thị mốc cập nhật.

Xem [cheatsheet của bài](/cheatsheet/materialized-view-va-refresh/).
