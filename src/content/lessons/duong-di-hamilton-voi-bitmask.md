---
title: "Xác định đường đi Hamilton bằng bảng tập đỉnh đã thăm"
summary: "Dùng bitmask để lưu các tập đỉnh và thử nối một đỉnh mới ở cuối đường đi."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: đồ thị và thuật toán duyệt"
keywords: ["lớp 12","Hamilton","đồ thị","bitmask","quy hoạch động","đường đi"]
---

## Mục tiêu

- Biểu diễn tập đỉnh đã đi qua bằng bitmask.
- Chuyển trạng thái sang một đỉnh kề còn thiếu.
- Ước lượng chi phí và lý do áp dụng cho đồ thị nhỏ.

## Hai dữ kiện đủ cho bước tiếp theo

Đường đi Hamilton thăm mỗi đỉnh đúng một lần và có thể bắt đầu ở bất kỳ đỉnh nào. Ta lưu trạng thái `(tap, cuoi)`, nghĩa là đã tìm được một đường đi qua đúng tập `tap` và dừng ở `cuoi`. Mỗi đỉnh đơn là một trạng thái ban đầu. Từ trạng thái đang có, thêm một đỉnh kề chưa thuộc tập. Khi có trạng thái chứa tất cả đỉnh, tồn tại đường đi cần tìm.

Lưu tập bằng số nguyên. Bit `v` bằng 1 khi đỉnh `v` đã được thăm. Mỗi lần mở rộng tạo mặt nạ lớn hơn, nên duyệt các mặt nạ tăng dần sẽ xử lý trạng thái mới ở lượt sau.

## Ví dụ tìm đường trong đồ thị bốn đỉnh

Đồ thị có các cạnh vô hướng 0–1, 1–2 và 2–3. Từ `(0001, 0)` thêm 1 được `(0011, 1)`, thêm 2 được `(0111, 2)`, rồi thêm 3 được `(1111, 3)`. Đường 0–1–2–3 đi qua toàn bộ bốn đỉnh.

Bảng có tối đa `n × 2^n` trạng thái. Nếu thử tối đa `n` đỉnh ở mỗi trạng thái, thời gian tệ nhất là `O(n² × 2^n)` và bộ nhớ là `O(n × 2^n)`.

## Thực hành

1. Với năm đỉnh đánh số 0 đến 4, mặt nạ của tập {0, 2, 4} là gì?
2. Cho đồ thị sao có tâm 0 và ba lá 1, 2, 3. Có đường đi Hamilton không? Giải thích.
3. Sau trạng thái `(0101, 2)`, giả sử có cạnh từ 2 đến 3. Viết trạng thái mới.

### Đáp án gợi ý

1. `10101` nhị phân, vì các bit 0, 2 và 4 bật.
2. Không. Đi từ một lá qua tâm đến lá thứ hai thì muốn tới lá còn lại phải quay lại tâm, lặp đỉnh 0.
3. `(1101, 3)`. Ta bật thêm bit 3 và đặt 3 làm đỉnh cuối.

Xem [cheatsheet của bài](/cheatsheet/duong-di-hamilton-voi-bitmask/).
