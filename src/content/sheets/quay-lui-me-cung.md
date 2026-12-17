---
title: "Tra nhanh – Quay lui tìm đường"
summary: "Nhớ kiểm tra giới hạn, đánh dấu trạng thái và hoàn tác nhánh thất bại."
grades: [11]
topic: "Chuyên đề lựa chọn Khoa học máy tính: duyệt và quay lui"
keywords: ["lớp 11", "DFS", "quay lui", "mê cung", "đường đi"]
lesson: "quay-lui-me-cung"
---

## Khung tìm kiếm

1. Trường hợp ngoài bảng, ô tường hoặc trạng thái đã thăm: dừng nhánh.
2. Đánh dấu ô và thêm vào đường hiện tại.
3. Nếu là đích: báo thành công.
4. Thử các ô kề theo thứ tự đã chọn.
5. Nếu mọi hướng thất bại: bỏ ô cuối khỏi đường và báo thất bại.

DFS tìm được một đường nhưng không chắc là đường ngắn nhất. Với mọi bước cùng chi phí, BFS tìm đường ít cạnh nhất.

Ôn [bài Tìm đường trong mê cung bằng quay lui](/bai-hoc/quay-lui-me-cung/).
