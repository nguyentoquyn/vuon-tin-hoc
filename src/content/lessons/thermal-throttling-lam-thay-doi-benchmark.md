---
title: "Thermal throttling làm tốc độ đo giảm khi máy nóng"
summary: "Nhận ra bộ xử lý có thể giảm xung để giữ nhiệt độ và công suất trong giới hạn."
grades: [11]
topic: "Hiệu năng và nhiệt độ bộ xử lý"
keywords: ["lớp 11", "thermal throttling", "CPU", "benchmark", "nhiệt độ"]
---

## Mục tiêu

1. Mô tả cơ chế giảm xung khi nhiệt độ hoặc công suất vượt giới hạn.
2. Giải thích vì sao phép đo ngắn có thể khác phép đo kéo dài.
3. Thiết kế phép đo ghi nhận điều kiện nhiệt và nguồn điện.

## Kiến thức

CPU có thể tăng xung trong thời gian ngắn rồi giảm xung khi nóng hoặc vượt giới hạn công suất. Việc giảm tốc để bảo vệ thiết bị gọi là thermal throttling. Vì vậy hai lần chạy cùng chương trình có thể cho thời gian khác nhau nếu máy ở nhiệt độ, chế độ quạt hoặc nguồn điện khác nhau. Benchmark nên chạy nhiều lần, ghi thời lượng ổn định, theo dõi xung và nhiệt độ nếu có công cụ, đồng thời tránh so sánh thiết bị trong điều kiện khác nhau.

## Ví dụ

Một tác vụ chạy 10 giây đầu ở 3,2 GHz, sau đó máy nóng và xung trung bình hạ còn 2,5 GHz. Nếu phép thử chỉ đo 2 giây đầu, kết quả không đại diện cho tải kéo dài.

## Luyện tập

1. Vì sao lần đo đầu sau khi máy nghỉ có thể nhanh hơn lần đo thứ năm liên tiếp?
2. Nêu hai điều kiện cần ghi lại khi so benchmark trên cùng máy.

### Đáp án gợi ý

1. Máy ban đầu mát hơn nên chưa giảm xung vì nhiệt.
2. Nhiệt độ/xung CPU và chế độ nguồn hoặc quạt là các yếu tố nên ghi.

Xem [cheatsheet của bài](/cheatsheet/thermal-throttling-lam-thay-doi-benchmark/).

