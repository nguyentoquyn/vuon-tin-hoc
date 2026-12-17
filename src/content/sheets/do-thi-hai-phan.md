---
title: "Tra nhanh – Kiểm tra đồ thị hai phía bằng cách tô màu"
summary: "Tra nhanh quy tắc BFS, điều kiện xung đột và các trường hợp biên."
grades: [10, 11, 12]
topic: "Đồ thị"
keywords: [BFS, "đồ thị hai phần", "chu trình lẻ"]
lesson: do-thi-hai-phan
---

| Tình huống | Cách xử lý |
| --- | --- |
| Bắt đầu một thành phần mới | Tô đỉnh đầu màu 0 và đưa vào hàng đợi |
| Hàng xóm chưa tô | Gán màu đối diện, rồi đưa vào hàng đợi |
| Hàng xóm đã tô cùng màu | Kết luận không phải đồ thị hai phần |
| Hết hàng đợi | Tìm đỉnh chưa tô trong phần còn lại |

**Độ phức tạp** `O(V + E)` thời gian và `O(V)` bộ nhớ bổ sung với danh sách kề.

**Kiểm tra nhanh** Một chu trình độ dài chẵn tô được hai màu. Một chu trình lẻ trong bất kỳ thành phần nào làm cả đồ thị không hai phần. Khuyên (cạnh nối đỉnh với chính nó) cũng gây xung đột ngay.
