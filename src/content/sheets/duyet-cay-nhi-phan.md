---
title: "Tra nhanh – Duyệt cây nhị phân"
summary: "So sánh thứ tự thăm nút của preorder, inorder và postorder."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: cây tìm kiếm nhị phân"
keywords: ["lớp 12", "cây nhị phân", "preorder", "inorder", "postorder"]
lesson: "duyet-cay-nhi-phan"
---

## Ba thứ tự cơ bản

- **Preorder:** nút → trái → phải.
- **Inorder:** trái → nút → phải. Với cây tìm kiếm nhị phân, kết quả tăng dần.
- **Postorder:** trái → phải → nút.

```python
def inorder(node):
    if node is None:
        return
    inorder(node.left)
    print(node.value)
    inorder(node.right)
```

Mỗi nút được thăm một lần: `O(n)` thời gian; ngăn xếp đệ quy cao tối đa bằng chiều cao cây.

Ôn [bài Duyệt cây nhị phân](/bai-hoc/duyet-cay-nhi-phan/).
