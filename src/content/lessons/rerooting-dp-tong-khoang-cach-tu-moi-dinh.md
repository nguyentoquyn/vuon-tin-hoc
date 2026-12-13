---
title: "Rerooting DP: tổng khoảng cách từ mọi đỉnh"
summary: "Tính tổng khoảng cách đến các đỉnh khác cho mọi gốc trong hai lượt duyệt cây."
grades: [10]
topic: "Quy hoạch động trên cây"
keywords: ["lớp 10","rerooting","tree DP","khoảng cách"]
---

## Sau bài này
- Tính kích thước cây con và tổng khoảng cách trong cây con.
- Chuyển đáp án từ cha sang con khi đổi gốc.
- Giải thích vì sao một cạnh chỉ cần thay đổi theo hai nhóm đỉnh.

## Đổi gốc qua một cạnh, cập nhật bằng kích thước cây con

Gọi n là số đỉnh của cây. Chọn gốc bất kỳ, ví dụ 1. Lượt dưới lên tính size[v], số đỉnh trong cây con của v. Tính tổng khoảng cách ans[1] bằng tổng độ sâu của mọi đỉnh.

Khi chuyển gốc từ cha p sang con v, mọi đỉnh trong cây con v gần gốc mới hơn một bước; có size[v] đỉnh như vậy. Các đỉnh còn lại xa hơn một bước; có n−size[v] đỉnh. Vì thế:
(ans[v]=ans[p]-size[v]+(n-size[v])).

Ví dụ cây có cạnh 1–2, 1–3, 3–4, 3–5. Từ gốc 1, tổng khoảng cách là 6: hai đỉnh ở khoảng cách 1 và hai đỉnh ở khoảng cách 2. Cây con của 3 có kích thước 3, nên khi chuyển gốc sang 3:
(ans[3]=6-3+(5-3)=5).
Thật vậy, từ 3 tới 1, 2, 4, 5 lần lượt là 1, 2, 1, 1, tổng 5.

Bất biến của lượt trên xuống: khi tính cho v, đã biết đáp án của cha và size[v]. Không cần duyệt lại toàn cây từ từng đỉnh. Hai lượt DFS/BFS tính mọi đáp án trong O(n), với cây không trọng số.

## Luyện tập
1. Trên đường 1–2–3, tổng khoảng cách từ 1 là bao nhiêu? Cây con của 2 có kích thước 2; tổng từ 2 là bao nhiêu?
2. Khi chuyển gốc qua cạnh p–v, nhóm nào gần hơn và nhóm nào xa hơn?

### Đáp án gợi ý
1. Từ 1 có tổng 1+2=3. Từ 2 có tổng 1+1=2, đúng với (3-2+(3-2)=2).
2. Các đỉnh trong cây con v gần hơn một bước; các đỉnh còn lại xa hơn một bước.

Tham khảo: [Kỹ thuật rerooting trên cây](https://algorithm.tamnd.com/rerooting-technique/).

Xem [cheatsheet của bài](/cheatsheet/rerooting-dp-tong-khoang-cach-tu-moi-dinh/).
---