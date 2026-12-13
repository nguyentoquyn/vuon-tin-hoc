---
title: "Tổ chức câu hỏi trò chơi thành danh sách"
summary: "Lưu nhiều câu hỏi theo thứ tự để trò chơi lần lượt đưa ra cho người chơi."
grades: [5]
topic: "Danh sách dữ liệu trong trò chơi"
keywords: ["lớp 5", "Scratch", "danh sách", "câu hỏi"]
---

## Sau bài này

- Tổ chức câu hỏi thành một danh sách có thứ tự.
- Dùng chỉ số để chọn câu hỏi hiện tại.
- Tăng chỉ số sau khi trả lời để lấy câu kế tiếp.

## Một danh sách, nhiều câu hỏi

Thay vì viết riêng một đoạn chương trình cho từng câu, có thể đặt câu hỏi vào danh sách: câu 1 ở mục đầu, câu 2 ở mục tiếp theo. Biến `vi_tri` cho biết câu nào đang được hỏi. Khi người chơi trả lời xong, tăng `vi_tri` lên 1.

Trước khi lấy mục, kiểm tra chỉ số còn trong phạm vi danh sách. Khi đã hết câu, hiện lời kết thay vì cố đọc mục không tồn tại.

## Ví dụ

Danh sách có ba câu. Bắt đầu `vi_tri = 1`; sau mỗi câu tăng lên. Khi `vi_tri > 3`, trò chơi báo “Hết câu hỏi”.

## Thực hành

Danh sách có 5 câu và đang ở câu 4. Sau khi trả lời, chỉ số thành bao nhiêu? Điều gì nên xảy ra tiếp theo?

### Đáp án gợi ý

Chỉ số thành 5 và trò chơi có thể đưa câu cuối. Sau khi trả lời câu 5, tăng lên 6; vì vượt độ dài 5, hiện kết thúc.
