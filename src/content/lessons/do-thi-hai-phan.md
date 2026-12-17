---
title: "Kiểm tra đồ thị hai phía bằng cách tô màu"
summary: "Tô xen kẽ hai màu và phát hiện cạnh chứng minh đồ thị không thể chia làm hai phần."
grades: [10, 11, 12]
topic: "Đồ thị"
keywords: [BFS, "đồ thị hai phần", "chu trình lẻ", HSG, ICPC]
---

## Hai phía của một cạnh

Đồ thị vô hướng là đồ thị hai phần nếu chia được đỉnh thành hai nhóm sao cho mỗi cạnh nối hai nhóm khác nhau. Hãy dùng màu 0 và 1 để biểu diễn hai nhóm. Hai đỉnh cùng màu vẫn có thể thuộc cùng một thành phần liên thông.

## Tô màu bằng BFS

1. Chọn một đỉnh chưa tô, gán màu 0 rồi đưa vào hàng đợi.
2. Lấy đỉnh `u` khỏi hàng đợi và xét từng hàng xóm `v`. Nếu `v` chưa tô, đặt `màu[v] = 1 - màu[u]` rồi đưa `v` vào hàng đợi.
3. Nếu `v` đã tô và cùng màu với `u`, cạnh `u–v` bác bỏ cách chia hai phần. Nếu hết hàng đợi, tìm đỉnh chưa tô tiếp theo để kiểm tra các thành phần còn lại.

Với danh sách kề, mỗi đỉnh vào hàng đợi tối đa một lần và mỗi cạnh vô hướng được xem hai lần. Tổng thời gian là `O(V + E)`, bộ nhớ bổ sung là `O(V)`.

## Thử trên đồ thị nhỏ

Hình vuông tô được với màu xen kẽ `0, 1, 0, 1`. Thêm một đường chéo sẽ tạo một tam giác. Khi chạy mô phỏng, hãy tìm cạnh đầu tiên có hai đầu cùng màu. Sau đó thử thêm một đỉnh cô lập và giải thích vì sao nó không đổi kết luận.

## Tự kiểm tra

1. Thêm đường chéo vào hình vuông tạo ra chu trình nào khiến ta không thể tô bằng hai màu?
2. Nếu thêm một đỉnh cô lập vào hình vuông ban đầu thì sao?

### Đáp án gợi ý

1. Hai cạnh kề và đường chéo tạo tam giác. Ba đỉnh đôi một kề nhau nên cần ba màu.
2. Vẫn tô được bằng hai màu. Đỉnh mới không có hàng xóm nên nhận màu nào cũng được.
