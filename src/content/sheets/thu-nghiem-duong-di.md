---
title: "Tra nhanh – Thử đường đi từng bước"
summary: "Ghi vị trí và hướng sau mỗi lệnh để tìm bước đầu tiên làm nhân vật đi lệch."
grades: [4]
topic: "Lập trình trực quan"
keywords: ["lớp 4", "kiểm thử", "gỡ lỗi", "vị trí", "hướng"]
lesson: "thu-nghiem-loi-duong-di"
---

## Cách dò lỗi

1. Ghi vị trí và hướng bắt đầu.
2. Dự đoán kết quả của từng lệnh.
3. Chạy chương trình và tạm dừng sau mỗi lệnh.
4. So kết quả thật với dự đoán; tìm dòng lệch đầu tiên.
5. Sửa một chỗ rồi chạy lại từ đầu.

## Ví dụ

Nhân vật bắt đầu tại `(0, 0)`, quay sang phải. Đi 10 bước, quay phải 90°, rồi đi 10 bước:

| Thời điểm | Vị trí | Hướng |
| --- | --- | --- |
| Bắt đầu | `(0, 0)` | Phải |
| Sau bước đi 1 | `(10, 0)` | Phải |
| Sau khi quay | `(10, 0)` | Xuống |
| Sau bước đi 2 | `(10, -10)` | Xuống |

Đừng chỉ xem điểm cuối: kiểm tra từng bước sẽ chỉ đúng nơi bắt đầu sai. Ôn tại [bài học Thử từng bước để tìm lỗi đường đi](/bai-hoc/thu-nghiem-loi-duong-di/).
