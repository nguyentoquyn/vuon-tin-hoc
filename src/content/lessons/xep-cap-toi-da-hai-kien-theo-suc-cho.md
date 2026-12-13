---
title: "Xếp tối đa hai kiện mỗi lượt theo sức chở"
summary: "Xét kiện nặng nhất và nhẹ nhất còn lại để giảm số lượt vận chuyển trong mô hình hai kiện."
grades: [10]
topic: "Ghép hai kiện theo giới hạn tải"
keywords: ["lớp 10","thuật toán tham lam","hai con trỏ","sức chở","ghép cặp"]
---

## Mục tiêu

- Xác định khi nào kiện nặng nhất phải đi một mình.
- Ghép cặp hợp lệ bằng hai vị trí ở hai đầu dãy đã sắp.

## Giải thích

Giả sử mỗi kiện vừa sức chở khi đứng riêng, thứ tự được chọn tự do và mỗi lượt chở nhiều nhất hai kiện. Xếp khối lượng tăng dần. Nếu kiện nhẹ nhất cộng nặng nhất vượt sức chở, kiện nặng nhất phải đi riêng. Nếu vừa, cho hai kiện ấy đi cùng và loại cả hai khỏi phần còn lại.

Khi ghép vừa, có thể sắp lại một phương án tối ưu để dùng cặp nhẹ nhất và nặng nhất. Nếu cả hai đã có bạn ghép, hai bạn ghép cũ cũng có thể đi chung vì người còn lại thay cho kiện nặng nhất bằng một kiện nhẹ hơn hoặc bằng. Các trường hợp một trong hai đi riêng cũng có thể đổi cặp mà không tăng số lượt.

## Ví dụ

Có các kiện `[1, 2, 3, 5]` và sức chở 5. Kiện 5 đi riêng. Ghép kiện 1 với 3, rồi cho kiện 2 đi riêng. Tổng cộng 3 lượt.

## Luyện tập

1. Sức chở 7, các kiện `[1, 2, 5, 6]`. Hãy ghép để dùng ít lượt.
2. Nếu kiện nhẹ nhất và nặng nhất vượt sức chở, vì sao không cần thử kiện thứ hai với kiện nặng nhất?

### Đáp án gợi ý

1. Ghép 1 với 6 và 2 với 5, được 2 lượt.
2. Kiện thứ hai nặng ít nhất bằng kiện nhẹ nhất. Tổng với kiện nặng nhất vẫn vượt giới hạn.

Xem [cheatsheet của bài](/cheatsheet/xep-cap-toi-da-hai-kien-theo-suc-cho/).
