---
title: "Tạo câu đố hỏi và phản hồi"
summary: "Dùng khối hỏi/chờ, dữ liệu câu trả lời và rẽ nhánh để tạo một câu đố tương tác."
grades: [5]
topic: "Tuần tự, lặp và rẽ nhánh"
keywords: ["lớp 5", "Scratch", "hỏi và chờ", "trả lời", "phản hồi", "câu đố"]
---

## Sau bài này

- Dùng được khối hỏi để nhận câu trả lời.
- So sánh câu trả lời với đáp án đã quy định.
- Tạo phản hồi khác nhau cho nhánh đúng và sai.

## Một câu hỏi cần hai phản hồi

Trong Scratch, khối **hỏi ... và chờ** hiển thị câu hỏi rồi đợi người chơi nhập. Khối thông tin `trả lời` giữ nội dung vừa nhập. Có thể dùng một điều kiện để chọn phản hồi:

```text
khi bấm cờ xanh
hỏi "4 + 4 bằng bao nhiêu?" và chờ
nếu [trả lời = "8"] thì
    nói "Đúng rồi!"
ngược lại
    nói "Thử lại phép cộng nhé."
```

Khối hỏi cần chạy trước khối kiểm tra, nếu không chương trình sẽ so sánh với câu trả lời cũ hoặc chưa có câu trả lời. Hai nhánh giúp người chơi biết kết quả.

## Thứ tự câu hỏi quan trọng

Nếu chương trình hỏi câu thứ hai, `trả lời` sẽ được cập nhật bằng nội dung mới. Vì vậy, hãy kiểm tra đáp án ngay sau mỗi câu hỏi, trước khi chuyển sang câu tiếp theo. Nếu muốn giữ đáp án cũ để hiện tổng kết cuối trò chơi, hãy lưu nó vào một biến riêng.

## Thực hành: ba câu đố

Thêm câu hỏi `2 × 3` và `5 + 1`. Mỗi câu cần phản hồi đúng/sai riêng. Chạy thử đúng cả ba, sai cả ba và đúng–sai–đúng. Ghi lại phản hồi xuất hiện ở mỗi lượt.

## Tự kiểm tra

1. Khối nào đợi người chơi nhập câu trả lời?
2. Khi nào cần kiểm tra `trả lời`?
3. Vì sao cần biến riêng nếu muốn lưu câu trả lời trước đó?

### Đáp án gợi ý

1. `hỏi ... và chờ`.
2. Ngay sau câu hỏi tương ứng.
3. Vì `trả lời` được cập nhật ở câu hỏi tiếp theo.
