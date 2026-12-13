---
title: "Lập dự báo mốc bằng quan sát gần nhất"
summary: "Dùng giá trị đã biết cuối cùng làm chuẩn và đo sai số từng dự báo một bước."
grades: [11]
topic: "Phân tích chuỗi thời gian"
keywords: ["lớp 11","dự báo mốc","chuỗi thời gian","giá trị gần nhất","MAE"]
---

## Mục tiêu

- Tạo dự báo một bước bằng quan sát gần nhất.
- Tính sai số tuyệt đối trung bình trên các mốc có dự báo.
- So sánh một phương pháp mới với chuẩn trên cùng dữ liệu.

## Quy tắc mốc cho bước kế tiếp

Dự báo mốc cho thời điểm kế tiếp có thể lấy đúng quan sát gần nhất. Cách này dễ tính và tạo chuẩn đối chiếu. Trong đánh giá một bước, tạo dự báo từ những gì đã biết. Sau khi số đo thật xuất hiện, tính sai số rồi mới dùng nó cho bước sau.

Sai số tuyệt đối là khoảng cách giữa dự báo và số đo thật. MAE là trung bình các sai số tuyệt đối. So hai phương pháp trên cùng các mốc, cùng đơn vị và cùng thông tin sẵn có tại mỗi mốc.

## Ví dụ lượt khách theo bốn giờ

| Giờ | Số lượt thật | Dự báo từ giờ trước | Sai số tuyệt đối |
| ---: | ---: | ---: | ---: |
| 1 | 20 | Chưa có quan sát trước | |
| 2 | 23 | 20 | 3 |
| 3 | 21 | 23 | 2 |
| 4 | 22 | 21 | 1 |

MAE trên ba mốc có dự báo là `(3 + 2 + 1) / 3 = 2` lượt. Dự báo giờ 4 dùng giá trị quan sát 21 ở giờ 3.

## Thực hành

1. Với số đo `[30, 28, 31, 29]`, viết dự báo và sai số ở ba mốc sau mốc đầu.
2. Tính MAE của câu 1.
3. Một phương pháp có MAE 1,8 nhưng chỉ đo trên hai mốc cuối. Cần làm gì để so với chuẩn ở cả ba mốc?

### Đáp án gợi ý

1. Dự báo `30, 28, 31`. Sai số `2, 3, 2`.
2. `7 / 3 ≈ 2,33` đơn vị đo.
3. Đánh giá phương pháp mới trên cả ba mốc nếu nó tạo được dự báo ở những mốc đó. Nếu chỉ có hai mốc chung, tính lại MAE của cả hai trên đúng hai mốc chung và ghi phạm vi so sánh.

Xem [cheatsheet của bài](/cheatsheet/du-bao-moc-bang-gia-tri-gan-nhat/).
