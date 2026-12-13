---
title: "Theo dõi dữ liệu và hiệu năng mô hình sau triển khai"
summary: "So sánh dữ liệu mới với dữ liệu lúc huấn luyện và điều tra khi chất lượng thay đổi."
grades: [12]
topic: "Giám sát mô hình học máy"
keywords: ["lớp 12", "model drift", "data drift", "giám sát"]
---

## Sau bài này

- Phân biệt thay đổi phân bố đầu vào với thay đổi chất lượng dự đoán.
- Chọn chỉ số theo dõi theo mục tiêu của mô hình.
- Không kết luận mô hình hỏng chỉ từ một dao động ngắn.

## Mô hình không đứng ngoài thời gian

Mô hình được huấn luyện trên dữ liệu của một giai đoạn. Sau đó, thiết bị, hành vi hoặc quy trình có thể đổi. **Data drift** là đầu vào mới khác phân bố lúc huấn luyện; **concept drift** là quan hệ giữa đầu vào và kết quả thay đổi. Chúng có liên quan nhưng không giống nhau.

Ví dụ, mô hình dự đoán thời lượng mượn sách có thể gặp nhiều lượt mượn sách điện tử hơn sau khi thư viện đổi dịch vụ. Nhóm vận hành theo dõi tần suất loại tài liệu, tỷ lệ thiếu dữ liệu và sai số khi nhãn thật có sẵn. Nếu nhãn đến chậm, có thể theo dõi chỉ báo sớm nhưng không thay thế điểm đánh giá cuối.

Thiết lập mốc so sánh, ngưỡng cảnh báo và cửa sổ thời gian; kiểm tra chất lượng dữ liệu trước khi kết luận. Một lần cảnh báo cần được điều tra nguyên nhân và tác động. Việc huấn luyện lại cần quy trình, dữ liệu được phép, kiểm thử và người chịu trách nhiệm; không tự động cập nhật mô hình quan trọng chỉ vì một chỉ số lệch.

## Tự luyện

Tỷ lệ dữ liệu thiếu tăng mạnh nhưng sai số có nhãn chưa đổi. Nên làm gì trước khi huấn luyện lại?

### Đáp án gợi ý

Điều tra nguồn dữ liệu và cách ghi nhận, kiểm tra theo từng giai đoạn/nhóm, rồi đánh giá ảnh hưởng. Chưa đủ căn cứ để huấn luyện lại ngay.
