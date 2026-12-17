---
title: "Tra nhanh – Pipeline ETL"
summary: "Tách việc lấy nguồn, biến đổi dữ liệu và nạp kết quả thành các bước rõ ràng."
grades: [12]
topic: "Quy trình xử lý dữ liệu"
keywords: ["lớp 12", "ETL", "pipeline", "CSV", "JSON"]
lesson: "etl-du-lieu-co-ban"
---

## Ba bước

- **Extract**: đọc từ nguồn; giữ bản gốc để kiểm tra.
- **Transform**: chuẩn hóa, kiểm tra kiểu/miền giá trị, báo dòng lỗi.
- **Load**: ghi bản sạch vào đích như JSON hoặc bảng dữ liệu.
- Ghi số dòng nạp thành công và bị loại; không âm thầm loại dữ liệu.
- Chỉ thu thập/nạp trường cần thiết; bảo vệ dữ liệu nhạy cảm.

Khung nhớ: `nguồn → đọc → kiểm tra/biến đổi → đích + báo cáo`. Ôn [bài Pipeline ETL: lấy, biến đổi và nạp dữ liệu](/bai-hoc/etl-du-lieu-co-ban/).
