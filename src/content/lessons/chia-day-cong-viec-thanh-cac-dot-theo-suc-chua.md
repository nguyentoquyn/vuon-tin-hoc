---
title: "Chia dãy công việc thành ít đợt theo sức chứa"
summary: "Dồn các việc liên tiếp vào đợt hiện tại cho đến khi việc kế tiếp vượt giới hạn."
grades: [9]
topic: "Phân đoạn liên tiếp theo giới hạn tổng"
keywords: ["lớp 9","chia đợt","sức chứa","tham lam","thứ tự công việc"]
---

## Mục tiêu

- Mô phỏng cách chọn đoạn dài nhất còn vừa sức chứa.
- Nhận ra điều kiện để số đợt từ cách chọn này là ít nhất.

## Giải thích

Mỗi việc có khối lượng dương và phải giữ thứ tự. Giả sử từng việc riêng lẻ vừa sức chứa `C`. Đi từ đầu, thêm việc kế tiếp nếu tổng mới không vượt `C`. Nếu không vừa, chốt đợt hiện tại và mở đợt bằng việc ấy.

Vì các khối lượng đều dương, thêm việc chỉ làm tổng tăng. Đợt đầu vừa chọn kết thúc xa nhất trong số các cách hợp lệ. Nếu một phương án ngắt sớm hơn, có thể chuyển các việc tới mốc cắt mới vào đợt đầu và bỏ chúng khỏi phần sau. Việc bỏ đầu các đợt còn lại chỉ giảm tổng của chúng. Lập luận tương tự cho các lượt tiếp theo.

## Ví dụ

Sức chứa là 6 và dãy khối lượng là `[2, 3, 2, 4, 2]`. Đợt đầu chứa `[2, 3]` có tổng 5. Việc 2 kế tiếp sẽ đưa tổng lên 7 nên mở đợt mới. Đợt thứ hai là `[2, 4]`, đợt cuối là `[2]`.

## Luyện tập

1. Chia `[3, 1, 2, 2]` với sức chứa 4.
2. Đầu vào `[2, 7, 3]` và sức chứa 6 có thể chia được không? Giải thích.

### Đáp án gợi ý

1. Hai đợt `[3, 1]` và `[2, 2]`.
2. Không thể trong mô hình này, vì việc 7 tự nó đã vượt sức chứa 6.

Xem [cheatsheet của bài](/cheatsheet/chia-day-cong-viec-thanh-cac-dot-theo-suc-chua/).
