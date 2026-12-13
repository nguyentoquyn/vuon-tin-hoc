---
title: "Lần theo trạng thái bằng bảng truy vết"
summary: "Ghi giá trị biến sau mỗi lượt để tìm sai số đếm, cập nhật tổng và điều kiện dừng."
grades: [10]
topic: "C++17 · Gỡ lỗi bằng truy vết"
keywords: ["C++17", "debug", "bảng truy vết", "vòng lặp", "biến trạng thái"]
---

## Mục tiêu

- Mô phỏng chương trình theo thứ tự thực thi.
- Dùng bảng biến để phát hiện cập nhật thiếu hoặc sai điều kiện.

## Giải thích

Bảng truy vết ghi các biến quan trọng trước hoặc sau từng lượt. Chọn cột cho chỉ số, giá trị vừa đọc, trạng thái tích lũy và điều kiện; cập nhật đúng thứ tự câu lệnh. Cách này hữu ích khi code biên dịch nhưng cho kết quả sai.

Đừng đoán trạng thái cuối chỉ từ đầu và cuối vòng lặp. Với vòng while, cần ghi cả lần kiểm tra điều kiện khiến vòng dừng. Khi dãy dài, theo dõi vài trường hợp nhỏ và một giá trị biên như dãy rỗng hoặc một phần tử.

## Ví dụ minh họa

Đoạn code tính tổng phần tử dương. Với `[2, -1, 4]`, trạng thái sum lần lượt là 2, 2, 6; số âm không được cộng.

~~~cpp
int sum = 0;
for (int x : a) {
    if (x > 0) sum += x;
}
~~~

## Luyện tập

1. Truy vết đoạn code với `[3, 0, -2, 5]`. Giá trị sum cuối là bao nhiêu?
2. Một chương trình tăng i rồi kiểm tra `i < n`. Vì sao bảng cần ghi cả giá trị i sau lần cập nhật cuối?

### Đáp án có giải thích

1. sum lần lượt là 3, 3, 3, 8; kết quả cuối là 8 vì chỉ số dương được cộng.
2. Vì điều kiện dừng được kiểm tra sau cập nhật đó. Ghi i cuối xác nhận vòng dừng đúng lúc và không bỏ hoặc thêm một lượt.

[Mở cheatsheet của bài](/cheatsheet/cp10-debug-trace-table/)