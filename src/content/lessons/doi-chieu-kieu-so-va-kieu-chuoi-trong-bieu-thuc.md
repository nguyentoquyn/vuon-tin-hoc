---
title: "Chọn phép toán theo kiểu số hoặc chuỗi"
summary: "Dùng phép cộng số và phép ghép chuỗi theo mục đích, rồi đổi kiểu khi cần tính từ văn bản."
grades: [8]
topic: "Kiểu dữ liệu trong biểu thức trực quan"
keywords: ["lớp 8","kiểu số","kiểu chuỗi","ghép chữ"]
---

## Sau bài này

- Phân biệt một số với chuỗi kí tự có hình thức giống số.
- Chọn bước đổi sang số hoặc ghép chuỗi trong bài kết hợp tính và hiển thị.

## Cùng hình thức, hai phép xử lý

Số dùng để tính toán. Chuỗi là một dãy kí tự, có thể gồm những kí tự trông như chữ số. Trong giả mã của bài, `CONG` lấy hai số, `GHEP` nối hai chuỗi, và `DOC_SO` chuyển chuỗi chữ số sang số nếu đọc được. Công cụ lập trình thật có thể đặt tên khối khác hoặc tự đổi kiểu ở một số chỗ.

Khi nhận dữ liệu từ ô nhập chữ, kiểm tra nội dung có đúng quy ước nhập số rồi đổi sang số để tính. Khi hiển thị kết quả cùng đơn vị, đổi số thành chữ hoặc dùng khối ghép mà công cụ cung cấp. Kiểm tra đầu vào không đọc được để chọn lời nhắc phù hợp.

## Ví dụ

Hai ô ghi `"12"` và `"5"`. Ghép trực tiếp cho `"125"`. Để tính tổng số viên sỏi, dùng `CONG(DOC_SO("12"), DOC_SO("5"))` cho `17`. Sau đó ghép nhãn để hiện `"17 viên"`.

## Tự luyện

1. So kết quả khi ghép `"4"` với `"06"` và khi đổi cả hai sang số nguyên thập phân rồi cộng.
2. Ô số lượng có nội dung `"ba viên"`, còn `DOC_SO` chỉ nhận chữ số. Chương trình cần hỏi điều gì?

### Đáp án gợi ý

1. Ghép có kết quả `"406"`. Tính số cho `4 + 6 = 10`.
2. Nhắc người nhập điền bằng chữ số, ví dụ `3`, rồi mới tính.
