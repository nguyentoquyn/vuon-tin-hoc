---
title: "Tô thêm các ô để tạo hình đối xứng"
summary: "Dùng số thứ tự hàng và cột để tìm ô phản chiếu trên một lưới."
grades: [6]
topic: "Đối xứng trên lưới điểm ảnh"
keywords: ["lớp 6","đối xứng","lưới ô vuông","hình điểm ảnh"]
---

## Sau bài này

- Xác định ô đối xứng khi biết số hàng, số cột và vị trí trục.
- Tạo và kiểm tra một nửa ảnh phản chiếu theo trục dọc.

## Ghép cặp cột qua trục giữa

Đánh số cột từ 1 tới `n`. Nếu trục dọc nằm ở giữa lưới, ô tại cột `c` ghép với cột `n + 1 − c` trên cùng hàng. Công thức giữ khoảng cách của hai ô tới mép gần nhất bằng nhau. Một ô trên cột giữa của lưới có số cột lẻ phản chiếu vào chính nó.

Sao chép màu của từng ô sang ô ghép cặp. Dò lại từng hàng từ ngoài vào trong để phát hiện ô bị bỏ sót.

## Ví dụ

Lưới 7 cột có trục ở cột 4. Ô (hàng 2, cột 2) ghép với (hàng 2, cột 6), ô (hàng 3, cột 1) ghép với (hàng 3, cột 7). Ô (hàng 3, cột 4) giữ nguyên.

## Luyện tập

1. Lưới 8 cột có ô đỏ ở (1, 3) và ô xanh ở (2, 4). Tô thêm ô nào?
2. Lưới 9 cột có trục qua cột nào? Ô (2, 5) có cần tô thêm ô khác không?

### Đáp án gợi ý

1. Tô đỏ (1, 6) và tô xanh (2, 5), theo phép tính `9 − c`.
2. Trục qua cột 5. Ô (2, 5) nằm trên trục nên chỉ giữ màu tại đó.

Xem [cheatsheet Đối xứng trên lưới điểm ảnh](/cheatsheet/ve-nhan-vat-doi-xung-tren-luoi/).
