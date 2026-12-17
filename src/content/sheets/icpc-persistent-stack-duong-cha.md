---
title: "Tra nhanh – Persistent Stack – Lưu nhiều phiên bản ngăn xếp"
summary: "Rẽ nhánh lịch sử thao tác mà không sao chép cả ngăn xếp."
grades: [12]
topic: "Persistent Stack – Lưu nhiều phiên bản ngăn xếp"
keywords: ["lớp 12","HSG Tin học","ICPC","Cấu trúc dữ liệu thi đấu","persistence","chia sẻ cấu trúc"]
lesson: "icpc-persistent-stack-duong-cha"
---

## Tra nhanh

- Mỗi phiên bản giữ một đầu.
- Push tạo nút và giữ cha.
- Pop chỉ đổi con trỏ.
- Nút dùng chung phải bất biến.
- Kiểm tra ngăn xếp rỗng trước pop.
- O(1) thời gian cho push và pop.

Ôn [bài học](/bai-hoc/icpc-persistent-stack-duong-cha/).
