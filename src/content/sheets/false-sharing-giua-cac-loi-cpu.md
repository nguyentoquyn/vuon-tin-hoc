---
title: "Tra nhanh – False sharing làm chậm các bộ đếm độc lập"
summary: "Ôn các bước và điểm cần kiểm tra về bộ nhớ đệm đa lõi và false sharing."
grades: [11]
topic: "Bộ nhớ đệm đa lõi và false sharing"
keywords: ["lớp 11", "false sharing", "đa lõi", "cache line", "đồng thời"]
lesson: "false-sharing-giua-cac-loi-cpu"
---

## Tra nhanh

- Cache coherence thường theo khối, không theo biến.
- False sharing có thể xảy ra khi biến khác nhau cùng cache line.
- Không đồng nghĩa có lỗi dữ liệu dùng chung.
- Ghi từ nhiều lõi có thể chuyển quyền sở hữu khối.
- Gom kết quả riêng từng lõi là một hướng giảm tranh chấp.
- Đo trước khi thêm padding hoặc thay cấu trúc.

Ôn [bài học](/bai-hoc/false-sharing-giua-cac-loi-cpu/).

