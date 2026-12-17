---
title: "Tra nhanh – Persistent segment tree"
summary: "Dùng phiên bản tiền tố để tìm phần tử thứ k trong đoạn."
grades: [10]
topic: "Lưu nhiều phiên bản của cây đoạn"
keywords: ["lớp 10","persistent segment tree","kth"]
lesson: "persistent-segment-tree-tim-kth-trong-doan"
---

## Tra nhanh
- Nén giá trị thành các thứ hạng.
- root_i lưu tần suất của i phần tử đầu.
- Mỗi lần chèn chỉ sao chép đường đi bị thay đổi.
- Đoạn [l,r] là hiệu giữa root_r và root_(l−1).
- So số lượng nhánh trái với k để chọn hướng đi.
- Điều kiện hợp lệ: 1≤k≤r−l+1.

Ôn [bài học](/bai-hoc/persistent-segment-tree-tim-kth-trong-doan/).
