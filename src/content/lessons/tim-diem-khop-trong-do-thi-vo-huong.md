---
title: "Tìm đỉnh khớp của đồ thị vô hướng bằng DFS"
summary: "So low của cây con với thời điểm thăm đỉnh và xử lý gốc DFS bằng quy tắc riêng."
grades: [12]
topic: "Điểm khớp và độ bền kết nối"
keywords: ["lớp 12", "điểm khớp", "DFS", "low-link", "đồ thị vô hướng"]
---

## Mục tiêu

- Giải thích cách bỏ một đỉnh có thể làm tăng số thành phần liên thông.
- Đọc chỉ số `tin` và `low` trong cây DFS của đồ thị đơn.
- Áp dụng điều kiện riêng cho gốc và các đỉnh còn lại.

## Giải thích

Điểm khớp là đỉnh mà khi bỏ nó cùng các cạnh kề, số thành phần liên thông tăng. Trong DFS của đồ thị vô hướng đơn, `tin[u]` là thời điểm thăm `u`. `low[u]` là `tin` nhỏ nhất có thể đạt từ cây con của `u` khi theo các cạnh cây đi xuống và dùng nhiều nhất một cạnh ngược lên tổ tiên.

Với đỉnh `u` khác gốc, nếu có con DFS `v` thỏa `low[v] >= tin[u]`, cây con của `v` thiếu đường vòng lên trên `u`. Khi bỏ `u`, nó bị tách khỏi vùng phía trên. Với gốc của mỗi cây DFS, gốc là điểm khớp nếu có ít nhất hai con trong cây DFS.

## Ví dụ

Đồ thị có tam giác `A—B—C—A`, cạnh `C—D`, và hai cạnh `D—E`, `D—F`. Duyệt từ A theo thứ tự B, C, D, E, F. C có nhánh con D chỉ tới phần dưới C, nên bỏ C tách tam giác còn lại khỏi D, E, F. Bỏ D tách cả E và F. A là gốc có một con DFS, vì B đã tới C qua cạnh cây. Các điểm khớp là C và D.

## Luyện tập

1. Với đồ thị ví dụ, nếu bắt đầu DFS từ D thì D có mấy con DFS?
2. Trong chu trình `P—Q—R—S—P`, có điểm khớp nào không? Giải thích bằng đường còn lại sau khi bỏ một đỉnh.

## Đáp án gợi ý

1. Có ba con ứng với các nhánh tới C, E và F. C duyệt được tam giác; E và F không đi sang nhánh khác nếu thiếu D.
2. Không có. Bỏ một đỉnh bất kỳ để lại ba đỉnh nối theo một đường liên thông.

Xem [cheatsheet của bài](/cheatsheet/tim-diem-khop-trong-do-thi-vo-huong/).
