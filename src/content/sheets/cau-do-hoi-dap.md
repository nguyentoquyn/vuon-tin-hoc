---
title: "Tra nhanh – Câu đố hỏi và phản hồi"
summary: "Dùng khối hỏi, dữ liệu trả lời và nhánh đúng/sai để tạo câu đố tương tác."
grades: [5]
topic: "Tuần tự, lặp và rẽ nhánh"
keywords: ["lớp 5", "Scratch", "hỏi và chờ", "trả lời", "điều kiện"]
lesson: "tao-cau-do-hoi-dap-trong-scratch"
---

## Thứ tự cho mỗi câu hỏi

1. Hỏi câu hỏi và chờ người chơi nhập.
2. Đọc dữ liệu trong khối `trả lời`.
3. So sánh với đáp án.
4. Báo phản hồi cho nhánh đúng hoặc sai.

```text
hỏi "4 + 4 bằng bao nhiêu?" và chờ
nếu [trả lời = "8"] thì
    nói "Đúng rồi!"
ngược lại
    nói "Thử lại nhé."
```

Kiểm tra câu trả lời ngay sau câu hỏi tương ứng. Nếu hỏi tiếp, `trả lời` sẽ được thay bằng nội dung mới. Muốn giữ câu trả lời cũ, hãy chép nó vào một biến trước câu hỏi tiếp theo.

## Thử cả hai nhánh

Chạy một lượt với đáp án đúng và một lượt với đáp án sai. Đảm bảo mỗi lượt hiện đúng phản hồi.

Ôn tại [bài học Tạo câu đố hỏi và phản hồi](/bai-hoc/tao-cau-do-hoi-dap-trong-scratch/).
