---
title: "Ghi dấu nguồn gốc và biến đổi của dữ liệu"
summary: "Theo dõi một kết quả từ bản ghi nguồn qua các bước lọc, đổi đơn vị và tổng hợp."
grades: [9]
topic: "Nguồn gốc và dòng xử lý dữ liệu"
keywords: ["lớp 9","nguồn gốc dữ liệu","provenance","biến đổi dữ liệu","đơn vị"]
---

## Mục tiêu

- Ghi nguồn, thời điểm và đơn vị của một tập dữ liệu.
- Nêu các bước đã biến đổi dữ liệu trước khi tạo kết quả.
- Truy ngược một số tổng hợp về các bản ghi đầu vào.

## Giải thích

Một biểu đồ hoặc con số tổng hợp chỉ đáng tin khi người đọc biết nó đến từ đâu. **Nguồn gốc dữ liệu** (data provenance) ghi lại nguồn thu thập, thời gian, đơn vị, bộ lọc và phép biến đổi. Nếu số cuối cùng bất thường, các dấu vết đó giúp tìm bước gây sai thay vì đoán.

Giữ bản gốc chỉ đọc khi có thể, rồi tạo dữ liệu đã làm sạch riêng. Ghi rõ vì sao loại một dòng, quy tắc đổi đơn vị và phiên bản của phép xử lý. Không đưa tên, vị trí chính xác hoặc thông tin cá nhân vào báo cáo nếu không cần; dấu vết phục vụ kiểm tra chứ không phải thu thập thêm dữ liệu riêng tư.

## Ví dụ

Bảng tổng hợp lượng mưa trong tuần cần ghi:
- Nguồn: cảm biến trường phía bắc.
- Khoảng thời gian: 1–7 tháng 10 năm 2026.
- Đơn vị đầu vào: milimét mỗi ngày.
- Biến đổi: loại bản ghi đánh dấu lỗi cảm biến, sau đó cộng theo ngày.
- Kết quả: tổng 42 mm.

Nếu tổng không đúng, có thể kiểm tra các dòng đã loại và quy tắc cộng.

## Luyện tập

Một bảng điểm đã chuyển từ thang 20 sang thang 10 rồi lấy trung bình lớp. Nêu ba thông tin cần lưu để người khác kiểm tra kết quả.

## Đáp án gợi ý

Nguồn và thời điểm lấy bảng; công thức đổi điểm × 0,5; danh sách hoặc quy tắc xử lý điểm thiếu; cách tính trung bình và đơn vị/thang điểm của kết quả.

