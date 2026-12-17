---
title: "Độ trễ mạng p95 có ý nghĩa gì?"
summary: "Tính p95 theo hạng gần nhất và kiểm tra các phản hồi chậm bị che bởi giá trị trung bình."
grades: [11]
topic: "Phân tích số đo hiệu năng mạng"
keywords: ["lớp 11", "p95", "độ trễ", "phân vị", "hạng gần nhất"]
---

## Mục tiêu

- Sắp xếp số đo độ trễ và tính chỉ số hạng gần nhất cho p95.
- Giải thích p95 là ngưỡng của một tập mẫu, tính bằng đơn vị đo độ trễ.
- So sánh các phép đo trong cùng điều kiện với cỡ mẫu được ghi rõ.

## Giải thích

Phân vị p95 mô tả ngưỡng mà ít nhất 95% số đo quan sát không vượt qua. Bài này dùng quy tắc hạng gần nhất. Xếp `n` giá trị từ nhỏ đến lớn, tính `ceil(0,95 × n)`, rồi đọc giá trị ở vị trí đó, đánh số từ 1.

Một báo cáo cần nêu cách tính, cỡ mẫu, khoảng đo và loại yêu cầu. Với mẫu nhỏ, p95 có thể trùng độ trễ lớn nhất. Nếu báo cáo chỉ ghi nhận yêu cầu thành công, hãy ghi số lần hết hạn chờ riêng để người đọc hiểu phạm vi đo.

## Ví dụ

Trong 20 lần mở cùng một sơ đồ, 19 số đo lần lượt từ `15 ms` đến `33 ms`, lần còn lại là `90 ms`. Hạng p95 bằng `ceil(0,95 × 20) = 19`, nên p95 là `33 ms`. Có một số đo chậm hơn ngưỡng đó. Giá trị lớn nhất là `90 ms` và thời gian trung bình là `27,3 ms`.

## Luyện tập

1. Với 10 số đo tăng dần từ `11 ms` đến `20 ms`, p95 bằng bao nhiêu theo hạng gần nhất?
2. Hai lượt đo đều có p95 là `40 ms`, nhưng lượt sau có 12 yêu cầu hết hạn không đưa vào danh sách. Cần báo thêm điều gì?

## Đáp án gợi ý

1. `ceil(0,95 × 10) = 10`, nên p95 là giá trị thứ 10, tức `20 ms`.
2. Ghi số yêu cầu hết hạn và tổng số yêu cầu ở mỗi lượt, cùng quy tắc đưa phản hồi vào phép tính p95.

Xem [cheatsheet của bài](/cheatsheet/mang-do-on-dinh-bang-phan-vi-do-tre/).
