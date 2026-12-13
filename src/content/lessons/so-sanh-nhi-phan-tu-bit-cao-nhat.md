---
title: "So sánh hai số nhị phân từ trái sang phải"
summary: "Dùng vị trí khác nhau đầu tiên để xác định số lớn hơn trong hai dãy bit biểu diễn số không âm."
grades: [6]
topic: "Giá trị vị trí trong hệ nhị phân"
keywords: ["lớp 6","nhị phân","trọng số","so sánh"]
---

## Sau bài này

- Căn hai cách viết nhị phân bằng các số 0 ở đầu.
- Dùng bit khác nhau đầu tiên để so sánh và giải thích kết quả bằng trọng số.

## Tìm chỗ khác nhau đầu tiên

Trong hệ nhị phân, từ phải sang trái các vị trí có trọng số 1, 2, 4, 8, 16,… Số đang xét là tổng trọng số của các vị trí có bit `1`. Thêm bit `0` ở đầu giữ nguyên các trọng số tính từ phải và giữ nguyên giá trị.

Để so sánh hai số không âm, thêm số 0 ở đầu cách viết ngắn hơn rồi đọc từ trái. Nếu gặp một cặp `1` và `0`, phía có `1` biểu diễn số lớn hơn. Tại vị trí trọng số 8, chẳng hạn, tất cả vị trí phía sau cộng lại nhiều nhất chỉ được `4 + 2 + 1 = 7`.

## Ví dụ

So `1001` với `111`. Viết `111` thành `0111` rồi so với `1001`. Bit đầu tiên đã khác ở trọng số 8, nên `1001` lớn hơn. Đổi ra thập phân để kiểm tra cho kết quả 9 và 7.

## Tự luyện

1. Sắp `100`, `0101`, `0010` theo thứ tự từ bé đến lớn.
2. So `10101` với `10110`. Bit khác đầu tiên có trọng số bao nhiêu?

### Đáp án gợi ý

1. `0010 < 0100 < 0101`, tương ứng 2, 4, 5.
2. `10110` lớn hơn. Hai số có ba bit đầu giống nhau và khác ở vị trí thứ tư từ trái, trọng số 2.
