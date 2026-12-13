---
title: "Đảo thứ tự phần bên trong một đoạn dãy"
summary: "Đổi các cặp đầu cuối của một đoạn mà giữ nguyên phần khác."
grades: [7]
topic: "Đảo đoạn dữ liệu tại chỗ"
keywords: ["lớp 7","mảng","đảo đoạn","hai đầu"]
---

## Sau bài này

- Đặt hai chỉ số trỏ vào đầu và cuối đoạn cần đảo.
- Dự đoán điểm dừng và vị trí mục giữa đoạn lẻ.

## Kiến thức

Xác định hai đầu L và R tính cả hai vị trí. Đổi chỗ mục ở L và R, rồi đưa L sang phải một ô và R sang trái một ô. Lặp khi L < R. Khi hai chỉ số gặp nhau, mục ở giữa giữ nguyên. Các mục ngoài đoạn không tham gia đổi.

## Ví dụ

Từ [9, 1, 2, 3, 4, 8], đảo vị trí 2 đến 5, tính từ 1. Đổi 1 với 4 rồi 2 với 3. Kết quả là [9, 4, 3, 2, 1, 8].

## Tự luyện

1. Đảo vị trí 2 đến 4 của [5, 6, 7, 8, 9] cho dãy gì?
2. Đoạn chỉ gồm một vị trí thì có mấy lượt đổi?

### Đáp án gợi ý

1. [5, 8, 7, 6, 9]. Giá trị 7 ở giữa đoạn đứng nguyên.
2. Không có lượt đổi. Hai chỉ số trùng từ đầu.
