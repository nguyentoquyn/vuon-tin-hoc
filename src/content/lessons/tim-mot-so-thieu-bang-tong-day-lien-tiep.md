---
title: "Tìm một số bị thiếu từ tổng dãy liên tiếp"
summary: "So tổng lý thuyết với tổng quan sát khi đúng một nhãn khác nhau bị thiếu."
grades: [9]
topic: "Tìm giá trị thiếu bằng tổng kỳ vọng"
keywords: ["lớp 9","thuật toán","tổng dãy","giá trị thiếu","giả thiết dữ liệu"]
---

## Mục tiêu

- Tính tổng của dãy nhãn đầy đủ rồi tìm giá trị bị thiếu.
- Nhận ra dữ liệu lặp hoặc thiếu nhiều giá trị có thể phá giả thiết.

## Giải thích

Giả sử bộ đầy đủ gồm các nhãn nguyên từ `1` đến `n`, mỗi nhãn đúng một lần. Dữ liệu có đúng `n - 1` nhãn khác nhau trong phạm vi này. Tổng đầy đủ là `n * (n + 1) // 2`, vì có thể cộng dãy xuôi với dãy ngược để được `n` cặp đều bằng `n + 1`. Tìm nhãn thiếu bằng tổng đầy đủ trừ tổng quan sát. Dãy quan sát có thể ở bất kỳ thứ tự nào.

Trước khi suy ra một nhãn, xác nhận phạm vi và số lần mỗi nhãn xuất hiện. Hiệu của hai tổng chỉ là một giá trị số, nên vài dạng dữ liệu sai có thể cho một hiệu trông hợp lệ.

## Ví dụ

Dự kiến có nhãn từ 1 đến 7. Đọc các nhãn `[7, 3, 1, 6, 2, 4]`. Tổng kỳ vọng là 28 và tổng quan sát là 23. Hiệu bằng 5, vậy thiếu nhãn 5.

## Luyện tập

1. Bộ nhãn phải có từ 1 đến 5. Tìm nhãn thiếu trong `[4, 5, 1, 2]`.
2. Với bộ 1 đến 5, dãy `[1, 2, 2, 5]` có dùng trực tiếp được không? Vì sao?

### Đáp án gợi ý

1. Tổng đầy đủ là 15, tổng quan sát là 12, thiếu 3.
2. Có nhãn 2 lặp và cả nhãn 3 lẫn 4 đều vắng. Điều kiện đúng một nhãn thiếu bị phá, dù hai tổng vẫn cho một hiệu.

Xem [cheatsheet của bài](/cheatsheet/tim-mot-so-thieu-bang-tong-day-lien-tiep/).
