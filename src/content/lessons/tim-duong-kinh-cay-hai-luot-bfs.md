---
title: "Tìm đường kính cây bằng hai lượt BFS"
summary: "Tìm hai đầu mút xa nhau nhất trong cây không trọng số bằng hai lần duyệt theo chiều rộng."
grades: [11]
topic: "Khoảng cách lớn nhất trên cây"
keywords: ["lớp 11", "đường kính cây", "BFS", "đồ thị", "đầu mút"]
---

## Mục tiêu

- Đo khoảng cách bằng số cạnh giữa hai đỉnh trong một cây.
- Dùng hai lần BFS để xác định hai đầu của một đường kính.
- Giải thích vì sao thuật toán nêu trong bài cần cấu trúc cây.

## Giải thích

Đường kính của cây là độ dài lớn nhất trong các đường đi giữa hai đỉnh. Trong cây liên thông không có chu trình, mỗi cặp có đúng một đường đơn nối nhau. Với cây không trọng số, độ dài bằng số cạnh và được tìm bằng BFS.

Chọn một đỉnh bất kỳ rồi BFS để lấy một đỉnh xa nhất `u`. Tính chất của cây bảo đảm `u` có thể làm đầu mút của một đường kính. BFS lần nữa từ `u`, lấy một đỉnh xa nhất `v`. Khoảng cách `u` tới `v` là đường kính. Hai lượt duyệt vẫn có chi phí `O(n)` vì cây `n` đỉnh có `n − 1` cạnh.

## Ví dụ

Cây có đường `A—B—C—D—E—F` và nhánh `C—G—H`. Từ C, F xa nhất với 3 cạnh. Từ F, A và H đều ở khoảng cách 5. Chọn F và H, ta có đường kính `F—E—D—C—G—H` dài 5 cạnh.

## Luyện tập

1. Một cây hình sao có tâm S và bốn lá. Nếu bắt đầu tại S, hai lượt tìm chọn các đỉnh thế nào?
2. Một cây có đúng một đỉnh. Đường kính của nó là bao nhiêu?

## Đáp án gợi ý

1. Lượt đầu chọn một lá bất kỳ ở khoảng cách 1. Lượt hai chọn một lá khác ở khoảng cách 2 qua S.
2. Đường kính là 0 vì đường từ đỉnh duy nhất tới chính nó không đi qua cạnh nào.

Xem [cheatsheet của bài](/cheatsheet/tim-duong-kinh-cay-hai-luot-bfs/).
