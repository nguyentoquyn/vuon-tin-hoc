---
title: "Tra nhanh: Tìm kiếm theo giới hạn độ sâu tăng dần"
summary: "Dùng lặp DFS với giới hạn độ sâu 0,1,2,... để tìm nghiệm nông nhất trong không gian có hệ số nhánh hữu hạn."
grades: [11]
topic: "Tìm kiếm trạng thái HSG"
keywords: ["lớp 11", "HSG", "tìm kiếm", "DFS"]
lesson: "hsg11-lap-sau-dan-voi-gioi-han-do-sau"
---

## Tra nhanh
- DFS được khởi chạy lại với ngưỡng sâu tăng từng đơn vị.
- Độ sâu nhỏ nhất được bảo đảm nếu hệ số nhánh hữu hạn.
- Nghiệm sâu hai được phát hiện sau các ngưỡng không đủ.
- Trạng thái gần gốc có thể bị thăm lại ở nhiều vòng.
- Độ sâu tối thiểu khác đường đi rẻ nhất khi trọng số đổi.
- Không áp dụng đầy đủ nếu một nhánh vô hạn không có hệ số nhánh hữu hạn.

Ôn [bài học](/bai-hoc/hsg11-lap-sau-dan-voi-gioi-han-do-sau/).
