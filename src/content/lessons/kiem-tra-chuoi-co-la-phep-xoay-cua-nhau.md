---
title: "Kiểm tra hai chuỗi có thể trùng bằng xoay vòng"
summary: "Dùng chuỗi lặp đôi để kiểm một chuỗi có là kết quả dịch vòng của chuỗi kia hay không."
grades: [10]
topic: "Kiểm phép xoay bằng chuỗi lặp đôi"
keywords: ["lớp 10","thuật toán","chuỗi","dịch vòng","chuỗi con"]
---

## Mục tiêu

- Giải thích vì sao một cách xoay xuất hiện trong hai bản nối liền.
- Kiểm độ dài trước khi thử điều kiện chứa chuỗi con.

## Giải thích

Xoay vòng chuỗi giữ độ dài và thứ tự vòng của các ký tự. Chọn điểm bắt đầu mới, đọc tới hết chuỗi rồi tiếp từ đầu cho đủ độ dài ban đầu. Khi nối chuỗi `a` với chính nó, đoạn đọc sau khi qua biên đã có sẵn. Vì vậy với độ dài bằng nhau, kiểm `b in (a + a)` để biết `b` có phải một cách xoay hay không.

Nếu chỉ quan sát việc có chứa mà bỏ kiểm độ dài, một đoạn ngắn có thể bị nhận nhầm. Hai chuỗi rỗng được xem là cùng một cách xoay.

## Ví dụ

`'CDAB'` xuất hiện trong `'ABCDABCD'` từ chỉ số 2. Vì cả hai chuỗi có bốn ký tự, `CDAB` là một cách xoay của `ABCD`.

## Luyện tập

1. `RAT` có phải một cách xoay của `TRA`? Nêu lý do.
2. `BC` có phải một cách xoay của `ABCD` dù nó xuất hiện trong chuỗi lặp đôi không?

### Đáp án gợi ý

1. Có, nếu đọc `TRA` từ chỉ số 1 rồi quay vòng thì được `RAT`.
2. Không. Phép xoay phải giữ độ dài ban đầu.

Xem [cheatsheet của bài](/cheatsheet/kiem-tra-chuoi-co-la-phep-xoay-cua-nhau/).
