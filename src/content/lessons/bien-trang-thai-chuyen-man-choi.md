---
title: "Dùng biến trạng thái để chuyển màn chơi"
summary: "Theo dõi màn hiện tại bằng một giá trị và chỉ hiện đúng nội dung của màn đó."
grades: [5]
topic: "Trạng thái trong trò chơi Scratch"
keywords: ["lớp 5", "Scratch", "trạng thái", "màn chơi", "biến"]
---

## Sau bài này

- Dùng một biến để ghi màn chơi hiện tại.
- Chuyển sang màn kế tiếp khi đạt điều kiện.
- Kiểm tra nội dung cũ có được ẩn khi đổi màn.

## Màn chơi là một trạng thái

Biến `man` có thể ghi trò chơi đang ở màn 1, 2 hay 3. Khi người chơi tìm đủ vật phẩm ở màn 1, chương trình tăng `man` lên 2, ẩn nền và vật thể cũ rồi hiện nội dung mới.

Hãy xác định rõ điều kiện chuyển màn, chẳng hạn chạm cửa hoặc đạt 5 điểm. Nếu không ẩn nội dung cũ, hai màn có thể xuất hiện cùng lúc.

## Ví dụ

Khi `man = 1`, hiện mê cung đầu. Nếu nhân vật chạm đích, đặt `man = 2`, ẩn mê cung đầu và hiện mê cung mới.

## Thực hành

Trò chơi có hai màn. Nêu điều kiện chuyển màn và hai việc cần thực hiện khi biến chuyển từ 1 sang 2.

### Đáp án gợi ý

Điều kiện có thể là chạm đích. Đặt biến màn thành 2, ẩn nội dung màn 1 và hiện nội dung màn 2.
