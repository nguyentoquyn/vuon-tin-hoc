---
title: "Tra nhanh – Rerooting DP"
summary: "Tính tổng khoảng cách từ mọi đỉnh của cây."
grades: [10]
topic: "Quy hoạch động trên cây"
keywords: ["lớp 10","rerooting","tree DP"]
lesson: "rerooting-dp-tong-khoang-cach-tu-moi-dinh"
---

## Tra nhanh
- Chọn gốc tạm để tính size[v] từ dưới lên.
- ans[gốc] bằng tổng độ sâu các đỉnh.
- Cây con v có size[v] đỉnh gần hơn khi chuyển gốc sang v.
- n−size[v] đỉnh ngoài cây con xa hơn một bước.
- Công thức: ans[v]=ans[cha]−size[v]+n−size[v].
- Hai lượt duyệt cho mọi đáp án trong O(n).

Ôn [bài học](/bai-hoc/rerooting-dp-tong-khoang-cach-tu-moi-dinh/).
