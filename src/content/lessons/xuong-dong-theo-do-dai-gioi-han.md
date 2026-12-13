---
title: "Xếp từng từ vào dòng có chiều dài tối đa"
summary: "Mô phỏng cách xuống dòng mà giữ nguyên từ và tính cả khoảng trắng."
grades: [7]
topic: "Thuật toán xuống dòng theo từ"
keywords: ["lớp 7","xuống dòng","độ dài dòng","khoảng trắng"]
---

## Sau bài này

- Tính chiều dài mới khi thêm khoảng trắng và một từ.
- Quyết định giữ từ trên dòng hay chuyển nó sang dòng kế tiếp.

## Thêm từ khi dòng còn đủ chỗ

Trong mô hình đơn giản, mỗi chữ và mỗi khoảng trắng chiếm một ô. Đọc lần lượt các từ. Nếu dòng đã có chữ, việc thêm từ cần chỗ cho một dấu cách và các chữ của từ. Nếu vừa giới hạn, thêm vào. Nếu vượt, bắt đầu dòng mới bằng từ đang xét và tiếp tục.

Giả sử mỗi từ tự nó đủ ngắn để vừa dòng. Với từ quá dài, chương trình cần quy tắc riêng, chẳng hạn báo cần nới khung. Văn bản có phông chữ bề rộng thay đổi cần công cụ đo theo kích thước hiển thị thay cho đếm ô.

## Ví dụ

Giới hạn 8 ô, xếp `con ca boi`. Dòng đầu chứa `con ca`, dài 6. Thêm ` boi` làm dòng dài 10, nên dòng thứ hai là `boi`.

## Luyện tập

1. Với giới hạn 7 ô, xếp `meo an ca` thành các dòng.
2. Một dòng có 5 ô đang dùng, giới hạn 8 ô. Từ tiếp theo dài 3 ô. Có thể thêm vào dòng hiện tại không?

### Đáp án gợi ý

1. Dòng 1 là `meo an`, dài 6. Dòng 2 là `ca` vì thêm dấu cách và hai chữ sẽ thành 9 ô.
2. Thêm từ cần 4 ô do có dấu cách, thành 9 ô. Chuyển từ sang dòng sau.

Xem [cheatsheet Thuật toán xuống dòng theo từ](/cheatsheet/xuong-dong-theo-do-dai-gioi-han/).
