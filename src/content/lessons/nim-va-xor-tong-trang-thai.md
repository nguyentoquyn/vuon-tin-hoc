---
title: "Trò chơi Nim – Xác định thế thắng bằng phép XOR"
summary: "Tính XOR của các đống để xác định thế thắng và chọn một nước đi làm XOR bằng 0."
grades: [9]
topic: "Bất biến XOR trong trò chơi Nim"
keywords: ["lớp 9","Nim","XOR","chiến thuật","trò chơi"]
---

## Sau bài này
- Tính XOR tổng của kích thước các đống.
- Nhận ra trường hợp không có nước đi đưa thế sau về XOR 0.
- Chọn đống cần giảm trong một thế thắng.

## XOR tổng chỉ ra trạng thái cần hướng tới

Trong Nim, mỗi lượt chọn một đống và lấy đi ít nhất một vật. Nếu XOR của mọi kích thước đống bằng 0, người chơi sắp đi ở thế thua khi cả hai chơi tối ưu. Nếu XOR khác 0, có thể chọn một đống và giảm nó sao cho XOR tổng sau nước đi bằng 0.

Không được chia vật giữa các đống hoặc thêm vật. Quy tắc trò chơi này là điều kiện của kết luận; thay luật có thể làm chiến thuật đổi khác.

## Ví dụ

Ba đống có kích thước 3, 4, 5. XOR là 3 xor 4 xor 5 = 2. Có thể giảm đống 3 xuống 1: 1 xor 4 xor 5 = 0. Nước đi hợp lệ là lấy 2 vật khỏi đống đầu; sau đó đối thủ nhận thế có XOR bằng 0.

## Luyện tập
1. Hai đống có 2 và 2 vật. XOR tổng là gì và thế này ra sao?
2. Ba đống 1, 2, 4 có XOR tổng bao nhiêu?

### Đáp án gợi ý
1. 2 xor 2 = 0; đây là thế thua nếu chơi tối ưu.
2. 1 xor 2 xor 4 = 7, khác 0 nên là thế thắng.

Xem [cheatsheet của bài](/cheatsheet/nim-va-xor-tong-trang-thai/).
