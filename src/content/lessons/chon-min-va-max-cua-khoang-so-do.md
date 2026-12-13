---
title: "Giữ hai đầu mút khi duyệt các số đo"
summary: "Tìm đồng thời giá trị nhỏ nhất và lớn nhất trong một lượt rồi tính độ chênh."
grades: [6]
topic: "Thuật toán cập nhật cặp giá trị"
keywords: ["lớp 6","duyệt dãy","hai đầu mút","độ chênh"]
---

## Sau bài này

- Khởi tạo hai đầu mút bằng số đầu tiên của dãy có dữ liệu.
- Cập nhật cận dưới và cận trên khi đọc số mới, rồi tính hiệu.

## Cập nhật cả cận dưới lẫn cận trên

Để biết các phép đo nằm trong khoảng nào, giữ hai ô nhớ. Ô thứ nhất là số nhỏ nhất đã đọc, ô thứ hai là số lớn nhất đã đọc. Cho cả hai ô bằng số đầu tiên. Với mỗi số mới, nếu nó nhỏ hơn cận dưới, thay cận dưới. Nếu nó lớn hơn cận trên, thay cận trên.

Sau khi duyệt hết, lấy cận trên trừ cận dưới để tìm độ chênh. Bắt đầu với số đầu tiên tránh chọn nhầm số 0 làm một cực trị khi cả dãy nằm về cùng một phía của 0. Khi dãy rỗng, trả lời chưa có số đo để tính.

## Ví dụ

Bốn giá trị nhiệt độ trong đề mô phỏng là `−3, −1, −4, −2` độ C. Hai đầu mút lần lượt là `(−3, −3)`, `(−3, −1)`, `(−4, −1)`, `(−4, −1)`. Độ chênh là `−1 − (−4) = 3 °C`.

## Tự luyện

1. Duyệt dãy `7, 9, 6, 9, 8`. Khi tới số 6, hai đầu mút là gì? Độ chênh cuối là bao nhiêu?
2. Dãy chỉ có `12`. Tìm hai đầu mút và độ chênh.

### Đáp án gợi ý

1. Khi tới 6, cận dưới là 6 và cận trên là 9. Cuối dãy, độ chênh bằng 3.
2. Cả hai đầu mút bằng 12. Độ chênh bằng 0.
