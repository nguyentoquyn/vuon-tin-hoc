---
title: "Đếm số trạng thái có thể tạo từ các bit"
summary: "Dùng quy tắc nhân để tìm số mẫu khác nhau khi mỗi bit có hai lựa chọn."
grades: [6]
topic: "Tổ hợp trạng thái trong dữ liệu số"
keywords: ["lớp 6", "bit", "trạng thái", "quy tắc nhân", "lũy thừa của 2"]
---

## Sau bài này

- Giải thích mỗi bit có hai trạng thái: 0 hoặc 1.
- Tính số mẫu khác nhau tạo bởi một số bit nhỏ.
- Liên hệ số mẫu với số trạng thái mà thiết bị có thể biểu diễn.

## Mỗi bit thêm một lựa chọn nhị phân

Một bit có thể là 0 hoặc 1 nên có hai khả năng. Hai bit tạo các mẫu 00, 01, 10, 11, tổng cộng bốn. Khi thêm một bit nữa, mỗi mẫu cũ kết hợp với cả 0 và 1, vì vậy số mẫu lại gấp đôi.

Với n bit, số mẫu là 2 nhân với chính nó n lần, viết là 2ⁿ. Em có thể dùng quy tắc nhân: nếu vị trí đầu có hai lựa chọn và vị trí kế cũng có hai lựa chọn, số cặp là 2 × 2. Công thức cho biết số mẫu có thể có; nó không nói thiết bị sẽ dùng hết mọi mẫu cho một nhiệm vụ cụ thể.

## Ví dụ: ba công tắc đèn

Mỗi công tắc có hai trạng thái: tắt (0) hoặc bật (1). Với ba công tắc, có 2 × 2 × 2 = 8 mẫu, từ 000 đến 111. Nếu chỉ có hai đèn và một công tắc cảnh báo, mọi mẫu vẫn có thể liệt kê được:

    000  001  010  011
    100  101  110  111

## Luyện tập

1. Có bao nhiêu mẫu gồm bốn bit?
2. Một bảng màu dành 3 bit cho độ sáng đỏ, mỗi mức là 0 hoặc 1. Có bao nhiêu mẫu độ sáng đỏ?
3. Nếu thêm một bit vào mẫu 4 bit, số khả năng tăng hay giảm bao nhiêu lần?

### Đáp án gợi ý

1. 2⁴ = 16 mẫu.
2. 2³ = 8 mẫu.
3. Tăng gấp đôi: từ 16 lên 32 mẫu, vì bit mới có hai lựa chọn cho mỗi mẫu cũ.
