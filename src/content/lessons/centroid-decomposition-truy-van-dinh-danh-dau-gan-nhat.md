---
title: "Centroid decomposition: tìm đỉnh được đánh dấu gần nhất"
summary: "Chia cây cân bằng để trả lời truy vấn khoảng cách tới một đỉnh đã đánh dấu."
grades: [10]
topic: "Chia để trị trên cây"
keywords: ["lớp 10","centroid decomposition","cây","khoảng cách"]
---

## Sau bài này
- Nhận biết centroid qua kích thước các thành phần sau khi xóa đỉnh.
- Lưu các centroid tổ tiên và khoảng cách tới chúng.
- Trả lời truy vấn gần nhất khi chỉ thêm dấu đánh dấu.

## Mỗi centroid tạo một mức chia cây

Một centroid là đỉnh mà khi xóa nó, mọi thành phần còn lại có không quá một nửa số đỉnh ban đầu. Tìm centroid, tách cây tại đó, rồi lặp lại trên từng thành phần. Vì mỗi lần kích thước giảm ít nhất một nửa, mỗi đỉnh chỉ có O(log n) centroid tổ tiên trong cây phân rã.

Trong phiên bản bài này, dấu chỉ được thêm, không bị xóa. Với mỗi đỉnh u, lưu các centroid c trên đường phân rã của nó cùng khoảng cách dist(u,c). Khi đánh dấu u, với mỗi centroid tổ tiên c cập nhật best[c] bằng min(best[c], dist(u,c)). Khi hỏi v, lấy nhỏ nhất của dist(v,c)+best[c] trên các centroid tổ tiên của v.

Ví dụ cây có các cạnh 1–2, 2–3, 2–4. Nếu centroid gốc là 2 và đỉnh 3 được đánh dấu, thì best[2]=1. Hỏi khoảng cách gần nhất từ 4: đi từ 4 tới 2 mất 1, cộng 1 từ 2 tới đỉnh đánh dấu, được 2. Đường 4–2–3 thật sự có độ dài 2.

Vì sao không trả lời thấp hơn khoảng cách thật? Với bất kỳ đỉnh đánh dấu x nào, dist(v,c)+dist(c,x) không nhỏ hơn dist(v,x) theo bất đẳng thức tam giác. Khi centroid c nằm trên đường đi từ v đến đỉnh gần nhất x, tổng này bằng đúng dist(v,x), nên lấy min trên các centroid tìm ra đáp án. Thêm dấu và truy vấn đều đi qua O(log n) centroid tổ tiên; nếu cần bỏ dấu, phải thay best đơn giản bằng cấu trúc hỗ trợ xóa.

## Luyện tập
1. Trong ví dụ, đánh dấu 3 và hỏi từ 4. Kết quả bao nhiêu?
2. Vì sao đường centroid tổ tiên chỉ có O(log n) đỉnh?

### Đáp án gợi ý
1. Khoảng cách là 2: 4→2→3.
2. Mỗi lần tách, các thành phần con có nhiều nhất một nửa số đỉnh; số mức tối đa tăng theo log n.

Xem [cheatsheet của bài](/cheatsheet/centroid-decomposition-truy-van-dinh-danh-dau-gan-nhat/).
---