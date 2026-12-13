---
title: "Gỡ phần đầu và cuối khớp nguyên văn trong Python"
summary: "Dùng removeprefix và removesuffix để gỡ nhãn đúng ở rìa chuỗi mà giữ nguyên nội dung còn lại."
grades: [9]
topic: "Gỡ tiền tố và hậu tố chính xác"
keywords: ["lớp 9","Python","removeprefix","removesuffix","tiền tố"]
---

## Mục tiêu

- Dự đoán kết quả khi phần đầu hoặc phần cuối khớp nguyên văn.
- Gỡ một nhãn bao quanh mã mà vẫn giữ các ký tự giống nhãn ở giữa chuỗi.

## Giải thích

`text.removeprefix(nhan)` gỡ một lần khớp của `nhan` ở đầu chuỗi. `text.removesuffix(nhan)` làm tương tự ở cuối. Khi phần cần gỡ nằm ở giữa hoặc chưa khớp cả cụm, chuỗi kết quả giữ nguyên. Phép so phân biệt chữ hoa và chữ thường. Hai phương thức trả chuỗi, nên lưu kết quả nếu cần dùng ở bước kế tiếp.

Các phương thức phù hợp khi nhãn có thứ tự cố định. Chẳng hạn, cần khớp toàn bộ `LAB-` ở đầu để gỡ mã nhóm, đồng thời vẫn giữ chữ `L`, `A` hoặc `B` thuộc bản thân mã.

## Ví dụ

`'LAB-ALBA.log'.removeprefix('LAB-').removesuffix('.log')` cho `'ALBA'`. Dãy chữ `LAB` trong phần mã giữ nguyên vì bước đầu chỉ kiểm tra đúng cụm ở vị trí đầu.

## Luyện tập

1. Với `'LAB-LAB-X'`, gọi `.removeprefix('LAB-')` một lần cho chuỗi gì?
2. Tại sao `'data.LOG'.removesuffix('.log')` vẫn cho `'data.LOG'`? Nếu tài liệu quy định cả `.log` lẫn `.LOG`, em sẽ kiểm tra thế nào?

### Đáp án gợi ý

1. `'LAB-X'`. Một lần gọi gỡ đúng một tiền tố ở đầu.
2. `.LOG` chưa khớp `.log` vì chữ hoa và chữ thường được so riêng. Có thể kiểm tra đuôi bằng `endswith(('.log', '.LOG'))`, rồi dùng `chuoi[:-4]` với hai đuôi cùng dài bốn ký tự.

Xem [cheatsheet của bài](/cheatsheet/python-bo-tien-to-khop-nguyen-van/).
