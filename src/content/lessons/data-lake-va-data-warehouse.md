---
title: "Data lake khác data warehouse ở mục đích lưu trữ"
summary: "So sánh kho dữ liệu thô linh hoạt với kho đã tổ chức theo câu hỏi phân tích."
grades: [12]
topic: "Kiến trúc lưu trữ và phân tích dữ liệu"
keywords: ["lớp 12", "data lake", "data warehouse", "schema", "phân tích"]
---

## Mục tiêu

- Mô tả dữ liệu thường được giữ trong data lake và data warehouse.
- Chọn nơi phù hợp theo mức độ chuẩn hóa và câu hỏi cần trả lời.
- Nêu vì sao data lake vẫn cần danh mục, quyền truy cập và quy tắc chất lượng.

## Giữ dữ liệu linh hoạt hay chuẩn bị cho báo cáo

Data lake thường giữ nhiều loại dữ liệu ở dạng gần nguồn, như JSON, ảnh hoặc tệp nhật ký; cấu trúc có thể được diễn giải khi cần dùng. Data warehouse tổ chức dữ liệu theo lược đồ phục vụ truy vấn, định nghĩa chỉ số và báo cáo lặp lại. Trong thực tế, một tổ chức có thể dùng cả hai hoặc kiến trúc kết hợp.

Lưu dữ liệu thô không có nghĩa là bỏ quản trị. Nếu thiếu danh mục, nguồn gốc, kiểm tra chất lượng và quyền truy cập, người dùng khó biết tệp nào đáng tin và có thể lộ dữ liệu nhạy cảm. Kho phân tích cũng cần cập nhật và ghi rõ định nghĩa chỉ số.

## Ví dụ

Trường lưu nhật ký cảm biến nhiệt độ theo JSON ở data lake để nhóm nghiên cứu còn có thể thử cách phân tích khác. Báo cáo theo tháng chuẩn hóa tên phòng, đơn vị và quy tắc loại số đo lỗi trong data warehouse. Báo cáo dùng lược đồ ổn định; dữ liệu gốc vẫn được giữ để truy vết.

## Luyện tập

1. Nhóm muốn lưu ảnh, log và JSON thô để sau này thử câu hỏi mới. Mô hình nào phù hợp hơn?
2. Vì sao chỉ lưu mọi tệp vào data lake mà không ghi nguồn và quyền truy cập là chưa đủ?

## Đáp án gợi ý

1. Data lake phù hợp hơn với nhiều loại dữ liệu thô và cách sử dụng có thể thay đổi.
2. Người dùng không biết chất lượng, nguồn gốc hoặc quyền hợp lệ; dữ liệu nhạy cảm cũng có thể bị lộ.

Xem [cheatsheet của bài](/cheatsheet/data-lake-va-data-warehouse/).
