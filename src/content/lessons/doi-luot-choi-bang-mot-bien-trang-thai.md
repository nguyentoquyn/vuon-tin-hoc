---
title: "Dùng biến giữ lượt của hai người chơi"
summary: "Dùng một biến để quyết định người nào được chơi và lúc nào cần đổi lượt."
grades: [8]
topic: "Chuyển lượt trong trò chơi hai người"
keywords: ["lớp 8","lượt hiện tại","Scratch","nước đi hợp lệ"]
---

## Sau bài này

- Biểu diễn hai lượt bằng một biến nhận hai giá trị.
- Sắp xếp thứ tự kiểm nước đi, cập nhật và đổi lượt.

## Chỉ đổi lượt sau khi nước đi được chấp nhận

Khi bắt đầu ván, đặt biến `luot` bằng 1. Biến nhận hai giá trị 1 và 2 để chỉ người đang được chơi. Khi có yêu cầu chơi, đọc biến để kiểm người gửi có đúng lượt. Tiếp theo kiểm điều kiện nước đi, chẳng hạn ô được chọn còn trống. Nếu sai, phản hồi và giữ lượt để người đó chọn lại.

Khi nước đi hợp lệ, ghi kết quả vào bàn chơi. Nếu ván chưa kết thúc, đặt `luot ← 3 − luot`. Công thức đổi 1 thành 2 và đổi 2 thành 1.

## Ví dụ

Lượt 1, một bạn chọn ô đã có dấu. Bàn và biến lượt giữ nguyên. Bạn đó chọn ô trống, chương trình đặt dấu của người 1. Nếu chưa thắng hoặc hòa thì lượt chuyển sang 2.

## Luyện tập

1. Lượt đang là 2 mà người 1 bấm vào ô trống. Chương trình có điền ô không?
2. Người 2 chọn ô hợp lệ và thắng. Tiếp theo cần xử lý gì?

### Đáp án gợi ý

1. Giữ ô trống và báo chưa đến lượt người 1.
2. Ghi nước đi, hiển thị người 2 thắng và chặn nước đi mới cho tới khi bắt đầu ván khác.

Xem [cheatsheet Chuyển lượt trong trò chơi hai người](/cheatsheet/doi-luot-choi-bang-mot-bien-trang-thai/).
