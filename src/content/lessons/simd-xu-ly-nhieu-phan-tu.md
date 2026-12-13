---
title: "SIMD xử lý nhiều phần tử cùng một lệnh"
summary: "Dùng các lane dữ liệu để tính đồng thời khi các phần tử độc lập."
grades: [12]
topic: "Tính toán song song ở cấp dữ liệu"
keywords: ["lớp 12", "SIMD", "vectorization", "lane", "CPU"]
---

## Mục tiêu

- Giải thích lane trong thanh ghi vector giữ nhiều giá trị cùng kiểu.
- Xác định phép lặp nào có thể xử lý các phần tử độc lập theo nhóm.
- Nhận biết phần tử dư và các điều kiện có thể ngăn vector hóa.

## Cùng phép tính trên nhiều dữ liệu

SIMD là viết tắt của một lệnh trên nhiều dữ liệu. Thay vì cộng từng cặp số theo lệnh vô hướng, bộ xử lý có thể cộng các lane tương ứng trong một thanh ghi vector. Điều này hữu ích khi mỗi đầu ra chỉ phụ thuộc vào phần tử tương ứng, chẳng hạn cộng hai mảng.

Vector hóa không tự đúng cho mọi vòng lặp. Nếu một vòng lặp cần kết quả trước để tính phần tử sau, có phụ thuộc dữ liệu. Dữ liệu không thẳng hàng, nhánh khác nhau giữa phần tử hoặc phép toán có tác dụng phụ cũng có thể làm việc vector hóa khó hơn. Phần tử cuối không đủ một vector cần cách xử lý dư riêng.

## Ví dụ

Hai mảng có 10 số nguyên; thanh ghi giả lập chứa được 4 lane. Có thể cộng các phần tử 0–3, 4–7 bằng hai lần xử lý vector, rồi cộng 8–9 bằng xử lý phần dư. Mỗi kết quả chỉ dùng hai đầu vào cùng chỉ số nên không phụ thuộc kết quả trước.

## Luyện tập

1. Thanh ghi có 4 lane, mảng có 14 phần tử. Cần bao nhiêu nhóm đầy đủ và còn dư bao nhiêu phần tử?
2. Vòng lặp tính tổng tích lũy, trong đó tổng ở lượt sau dùng tổng của lượt trước. Vì sao khó xử lý các lượt theo SIMD độc lập?

## Đáp án gợi ý

1. Ba nhóm đầy đủ xử lý 12 phần tử, còn dư 2.
2. Có phụ thuộc chuỗi: giá trị ở lượt sau cần kết quả đã cập nhật từ lượt trước.

Xem [cheatsheet của bài](/cheatsheet/simd-xu-ly-nhieu-phan-tu/).
