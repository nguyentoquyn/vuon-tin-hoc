---
title: "Biểu diễn dãy số bằng các hiệu liên tiếp"
summary: "Giữ số đầu và hiệu giữa các số kề nhau để lưu dãy biến động nhỏ gọn hơn."
grades: [11]
topic: "Mã hóa chênh lệch cho dãy số"
keywords: ["lớp 11", "delta encoding", "hiệu liên tiếp", "cảm biến", "giải mã"]
---

## Mục tiêu

- Tạo dãy hiệu có dấu từ một dãy số đã biết.
- Khôi phục dãy gốc bằng tổng lũy tiến từ mốc đầu.
- Kiểm tra khi nào kích thước kiểu số và mốc khôi phục quyết định lợi ích.

## Giải thích

Nếu các giá trị kề nhau thường gần nhau, có thể lưu giá trị đầu rồi ghi hiệu `x[i] - x[i-1]` cho từng bước. Khi đọc, cộng từng hiệu vào giá trị đã khôi phục ở bước trước. Hiệu có thể âm, dương hoặc bằng 0.

Việc đổi dạng chỉ tiết kiệm không gian khi dùng cách lưu hiệu ngắn hơn số gốc. Với hiệu vượt miền của kiểu đã chọn, định dạng cần quy tắc lưu mốc mới hoặc dùng kiểu rộng hơn. Mốc định kỳ còn giúp đọc lại từ giữa dãy và giới hạn phạm vi sai lệch nếu một hiệu bị hỏng.

## Ví dụ

Máy đo lưu `2140, 2142, 2141, 2144`. Dạng hiệu là mốc `2140` và các bước `+2, -1, +3`. Nếu số gốc dùng hai byte và ba hiệu đều vừa trong số nguyên có dấu một byte, ta cần `2 + 3 = 5 B` thay cho `8 B` trong mô hình chưa tính thông tin định dạng.

## Luyện tập

1. Giải mã mốc `90` với các hiệu `-3, +5, 0`.
2. Một hiệu bằng `+140` có thể lưu trong số bù hai 8 bit không? Nêu một cách xử lý khi thiết kế định dạng.

## Đáp án gợi ý

1. Dãy là `90, 87, 92, 92`.
2. Không, vì kiểu này tối đa 127. Có thể ghi một mốc mới với dấu hiệu nhận biết thay cho hiệu, hoặc dành nhiều bit hơn cho hiệu.

Xem [cheatsheet của bài](/cheatsheet/nen-du-lieu-bang-hieu-lien-tiep/).
