---
title: "Federated learning hợp cập nhật từ thiết bị"
summary: "Huấn luyện cục bộ rồi tổng hợp cập nhật mô hình mà không tập trung dữ liệu thô."
grades: [12]
topic: "Huấn luyện mô hình trên nhiều thiết bị"
keywords: ["lớp 12", "federated learning", "học liên kết", "aggregation", "quyền riêng tư"]
---

## Mục tiêu

- Mô tả thiết bị huấn luyện cục bộ và gửi cập nhật thay vì dữ liệu gốc.
- Tính một trung bình có trọng số đơn giản của các cập nhật.
- Nêu vì sao cách này không tự bảo đảm riêng tư hoặc chất lượng.

## Dữ liệu ở lại nơi tạo ra

Trong federated learning, máy chủ gửi một mô hình chung tới các thiết bị hoặc tổ chức. Mỗi bên huấn luyện trên dữ liệu cục bộ rồi gửi cập nhật tham số hoặc gradient. Máy chủ tổng hợp cập nhật, chẳng hạn trung bình có trọng số theo số mẫu, rồi tạo mô hình vòng tiếp theo.

Không gửi dữ liệu thô có thể giảm việc tập trung dữ liệu, nhưng cập nhật vẫn có thể làm lộ thông tin; cần đánh giá rủi ro và có thể kết hợp secure aggregation hoặc quyền riêng tư vi phân. Dữ liệu giữa các thiết bị cũng có thể khác phân bố, kết nối không ổn định và số mẫu không đều, làm mô hình tổng hợp kém đại diện.

## Ví dụ

Thiết bị A có 100 mẫu và cập nhật một tham số thêm 0,2; thiết bị B có 300 mẫu và cập nhật thêm 0,4. Trung bình có trọng số của cập nhật là (100×0,2 + 300×0,4)/400 = 0,35. Đây chỉ là ví dụ một tham số; hệ thống thật có nhiều tham số và quy tắc tổng hợp.

## Luyện tập

1. Thiết bị A có 20 mẫu, cập nhật thêm 0,1; B có 80 mẫu, cập nhật thêm 0,3. Trung bình có trọng số là bao nhiêu?
2. Vì sao “dữ liệu gốc ở lại thiết bị” không đồng nghĩa cập nhật mô hình tuyệt đối không làm lộ thông tin?

## Đáp án gợi ý

1. (20×0,1 + 80×0,3)/100 = 0,26.
2. Cập nhật hoặc gradient vẫn có thể chứa dấu hiệu về dữ liệu; cần phân tích mối đe dọa và biện pháp bảo vệ bổ sung.

Xem [cheatsheet của bài](/cheatsheet/federated-learning-hop-cap-nhat/).
