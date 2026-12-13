---
title: "Sắp thứ tự hiển thị bằng danh sách vị trí"
summary: "Sắp danh sách vị trí theo thuộc tính của từng mục rồi đọc kết quả qua bảng gốc."
grades: [7]
topic: "Sắp xếp gián tiếp bằng vị trí"
keywords: ["lớp 7","chỉ số","thứ tự hiển thị","sắp xếp gián tiếp"]
---

## Sau bài này

- Dùng danh sách vị trí để biểu diễn một cách đọc bảng.
- Tạo hai thứ tự đọc từ cùng một bảng gốc.

## Giữ bảng gốc để tra lại theo vị trí

Nếu mỗi dòng có một vị trí cố định trong một bảng, em có thể xếp một danh sách gồm các số vị trí. Khi so hai số vị trí trong danh sách, tra giá trị của hai dòng tương ứng và so giá trị đó. Kết quả là một cách đọc theo khóa, trong khi các dòng của bảng vẫn ở chỗ cũ.

Cách này cho phép dùng cùng một bảng để có nhiều thứ tự đọc. Khi cần xem theo một thứ tự, đọc lần lượt các vị trí trong danh sách thích hợp. Sau khi thêm hoặc xóa dòng làm đổi vị trí, lập lại danh sách để các số trỏ đúng.

## Ví dụ

Bảng trò chơi có dòng 1: Lam 8 điểm, dòng 2: Minh 5 điểm, dòng 3: Hà 9 điểm. Danh sách vị trí theo điểm tăng là `[2, 1, 3]`. Theo tên A đến Z, đọc `[3, 1, 2]` vì thứ tự tên là Hà, Lam, Minh.

## Tự luyện

1. Bảng lưu dòng 1: Tùng 14, dòng 2: Bình 11, dòng 3: Hạnh 13. Ghi thứ tự vị trí theo số giảm dần.
2. Với cùng bảng, danh sách `[2, 3, 1]` cho thứ tự tên nào?

### Đáp án gợi ý

1. Theo số giảm là `[1, 3, 2]`, tương ứng 14, 13, 11.
2. Đọc lần lượt Bình, Hạnh, Tùng.
