---
title: "Duyệt sâu để kiểm tra đường đi"
summary: "Dùng DFS để khám phá một nhánh đến hết rồi quay lui khi đi vào ngõ cụt."
grades: [8]
topic: "Duyệt sâu trên đồ thị"
keywords: ["lớp 8", "DFS", "đồ thị", "ngăn xếp", "đường đi"]
---

## Sau bài này

- Mô tả cách duyệt sâu (DFS) đi tiếp theo một nhánh chưa thăm.
- Dùng dấu đã thăm để tránh lặp vô hạn.
- Phân biệt tìm được một đường với tìm được đường ít bước nhất.

## Đi sâu rồi quay lui

Hãy xem các giao lộ là đỉnh và các lối nối là cạnh. DFS bắt đầu ở một đỉnh, đánh dấu đã thăm, rồi đi đến một hàng xóm chưa thăm. Khi không còn lối mới, thuật toán quay lại đỉnh trước và thử nhánh khác. Có thể mô phỏng bằng ngăn xếp hoặc lời gọi đệ quy.

Thứ tự DFS phụ thuộc thứ tự ta xét các hàng xóm. DFS có thể tìm thấy một đường tới đích, nhưng đường đó không nhất thiết ngắn nhất. Nếu cần đường ít cạnh nhất trong đồ thị không trọng số, BFS là lựa chọn phù hợp hơn. Luôn đánh dấu đã thăm để không mắc kẹt khi đồ thị có chu trình.

## Ví dụ

Từ A có thể đi tới B và C; từ B có lối đến D; từ D quay lại A. DFS đánh dấu A rồi đi B, D; cạnh D–A không làm thuật toán quay lại A vì A đã được thăm. Sau đó thuật toán quay lại A để khám phá C.

## Thực hành: tìm một đường

Các cạnh là A–B, A–C, B–D, D–E, C–E. Xét hàng xóm theo thứ tự chữ cái. DFS bắt đầu ở A. Đường đầu tiên tới E là gì? Vì sao chưa thể kết luận đó là đường ngắn nhất?

### Đáp án gợi ý

DFS đi A–B–D–E. Có đường A–C–E chỉ gồm hai cạnh, nên đường DFS tìm trước không ngắn nhất. Thứ tự kết quả còn phụ thuộc thứ tự duyệt hàng xóm.
