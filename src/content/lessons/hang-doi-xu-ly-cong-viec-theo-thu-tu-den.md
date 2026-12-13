---
title: "Hàng đợi xử lý công việc theo thứ tự đến"
summary: "Mô phỏng cấu trúc FIFO bằng hàng chờ và theo dõi thứ tự thêm, lấy mục."
grades: [5]
topic: "Cấu trúc hàng đợi"
keywords: ["lớp 5","Cấu trúc hàng đợi","hang doi xu ly cong viec theo thu tu den"]
---

## Mục tiêu
- Giải thích nguyên tắc vào trước ra trước.
- Theo dõi thao tác thêm và lấy mục khỏi hàng.
- Nêu tình huống phù hợp với hàng đợi.

## Giải thích
Hàng đợi thường xử lý mục theo thứ tự đến trước, ra trước (FIFO). Khi thêm một mục, nó đứng cuối hàng; khi lấy mục, lấy ở đầu hàng. Cách này công bằng cho công việc chờ lượt như vé hỗ trợ hoặc yêu cầu in. Nếu một mục được ưu tiên đặc biệt, đó là quy tắc khác cần nêu rõ.

## Ví dụ cụ thể
Hàng chờ A, B, C; thêm D thành A, B, C, D. Lấy một mục thì A được xử lý trước.

## Bài luyện tập
Hàng đợi ban đầu là M, N. Thêm P rồi lấy một mục. Hàng còn lại theo thứ tự nào?

### Đáp án
Sau khi thêm là M, N, P; lấy M trước nên hàng còn N, P.

