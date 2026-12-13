---
title: "Tra nhanh · Hash nhất quán để chia khóa giữa các máy"
summary: "Ôn vòng hash, quy tắc gán máy và ảnh hưởng khi thêm nút."
grades: [12]
topic: "Phân phối khóa và mở rộng cụm máy"
keywords: ["lớp 12", "consistent hashing", "shard", "vòng hash"]
lesson: "hash-nhat-quan-phan-shard"
---

## Tra cứu nhanh

- Ánh xạ vị trí máy chủ lên một vòng hash có thứ tự.
- Băm khóa lên cùng vòng để xác định vị trí của nó.
- Gán khóa cho máy đầu tiên theo chiều kim đồng hồ.
- Thêm máy mới chỉ chuyển đoạn khóa nằm trước điểm mới.
- Nhiều điểm ảo có thể làm phân bố khóa cân bằng hơn.
- Phân phối khóa không tự giải quyết bản sao hay lỗi máy.

Ôn [bài học](/bai-hoc/hash-nhat-quan-phan-shard/).
