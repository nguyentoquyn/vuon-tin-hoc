---
title: "Tra nhanh – cProfile"
summary: "Đo thời gian theo hàm và đọc báo cáo để tìm nút thắt."
grades: [11]
topic: "Công cụ phát triển và phân tích chương trình"
keywords: ["lớp 11", "profiler", "Python"]
lesson: "phan-tich-hieu-nang-cprofile-python"
---

## Đọc báo cáo

- `ncalls`: số lần gọi hàm.
- `tottime`: thời gian ở trong hàm, không tính lời gọi con.
- `cumtime`: hàm và các lời gọi con.
- Sắp theo `cumulative` để tìm nơi ảnh hưởng lớn tới tổng thời gian.
- Đo cùng dữ liệu nhiều lần; tối ưu một điểm rồi đo lại.

`cProfile` và `pstats` nằm trong thư viện chuẩn Python.

Ôn [bài Tìm điểm chậm bằng cProfile](/bai-hoc/phan-tich-hieu-nang-cprofile-python/).
