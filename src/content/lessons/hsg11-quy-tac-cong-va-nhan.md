---
title: "Chọn quy tắc cộng hoặc nhân khi đếm"
summary: "Dùng phép cộng cho các trường hợp rời nhau và phép nhân cho các bước lựa chọn nối tiếp."
grades: [11]
topic: "Quy tắc đếm cơ bản HSG"
keywords: ["lớp 11", "HSG", "tổ hợp", "quy tắc đếm"]
---

## Mục tiêu
Phân rã tập cần đếm thành trường hợp rời nhau hoặc thành chuỗi lựa chọn và tránh cộng, nhân sai do chồng lặp.

## Quy tắc
Nếu một cấu hình thuộc đúng một trong các trường hợp rời nhau C1,...,Ck thì tổng số là Σ|Ci|. Nếu tạo cấu hình qua các bước, và ở bước i mọi tiền tố có cùng ri lựa chọn hợp lệ, số cấu hình là tích r1...rm. Nếu số lựa chọn bước sau phụ thuộc tiền tố, vẫn dùng quy tắc nhân nhưng phải cộng theo từng tiền tố hoặc trạng thái; không được nhân một số lựa chọn trung bình.

## Ví dụ có lời giải
Xét mã ba ký tự mà ký tự đầu là chữ cái A-Z hoặc chữ số 0-9, hai ký tự sau đều là chữ số. Trường hợp đầu là chữ cái có 26*10*10=2600 mã; trường hợp đầu là chữ số có 10*10*10=1000 mã. Hai nhóm không giao nhau, nên tổng là 3600. Đây là phép cộng giữa hai trường hợp và phép nhân bên trong từng trường hợp.

## Bài tập và lời giải
1. Chọn một món tráng miệng trong 4 loại kem hoặc 3 loại bánh, chỉ chọn một món. Có bao nhiêu lựa chọn? Lời giải: các loại rời nhau nên 4+3=7.
2. Chọn áo trong 5 chiếc và quần trong 3 chiếc. Có bao nhiêu bộ? Lời giải: mỗi áo kết hợp với mỗi quần, nên 5*3=15.

Xem [cheatsheet](/cheatsheet/hsg11-quy-tac-cong-va-nhan/).
