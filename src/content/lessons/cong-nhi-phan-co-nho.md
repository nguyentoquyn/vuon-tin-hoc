---
title: "Cộng số nhị phân có nhớ"
summary: "Cộng các số chỉ gồm 0 và 1, ghi nhớ khi một cột có tổng bằng 2."
grades: [6]
topic: "Biểu diễn và tính toán với dữ liệu nhị phân"
keywords: ["lớp 6", "nhị phân", "bit", "phép cộng", "số nhớ"]
---

## Sau bài này

- Cộng hai số nhị phân ngắn từ phải sang trái.
- Giải thích vì sao 1 + 1 tạo bit 0 và nhớ 1 sang cột kế tiếp.
- Kiểm tra kết quả bằng cách đổi từng số sang thập phân.

## Mỗi cột vẫn có giá trị gấp đôi cột bên phải

Trong hệ thập phân, một cột chỉ có mười giá trị: từ 0 đến 9. Trong hệ nhị phân, mỗi cột chỉ có 0 hoặc 1. Cột ngoài cùng bên phải là hàng đơn vị; đi sang trái lần lượt là 2, 4, 8, 16, ...

Khi cộng hai bit, có bốn trường hợp: 0 + 0 = 0; 0 + 1 = 1; 1 + 0 = 1; 1 + 1 = 10 trong hệ nhị phân. Kết quả 10 nghĩa là ghi 0 ở cột này và nhớ 1 sang cột kế tiếp. Nếu đã có số nhớ, cộng thêm số đó như một bit nữa.

## Ví dụ: 1011 + 0110

Viết các bit thẳng cột rồi cộng từ phải sang trái:

    1011
  + 0110
  ------
   10001

- Cột đơn vị: 1 + 0 = 1.
- Cột hàng 2: 1 + 1 = 10; ghi 0, nhớ 1.
- Cột hàng 4: 0 + 1 + số nhớ 1 = 10; ghi 0, nhớ 1.
- Cột hàng 8: 1 + 0 + số nhớ 1 = 10; ghi 0, nhớ 1.
- Ghi số nhớ cuối cùng ở bên trái, được 10001.

Kiểm tra: 1011₂ = 11 và 0110₂ = 6. Tổng 17, đúng bằng 10001₂.

## Luyện tập

1. Tính 0101 + 0011. Ghi rõ các lần nhớ.
2. Tính 1110 + 0001.
3. Một bạn tính 1010 + 0011 = 1101. Dùng cách đổi sang thập phân để kiểm tra.

### Đáp án gợi ý

1. 0101 + 0011 = 1000. Ở cột đơn vị, 1 + 1 cho 0 nhớ 1; cột kế tiếp có 0 + 1 + 1 nên được 0 nhớ 1; cột thứ ba 1 + 0 + 1 cho 0 nhớ 1.
2. 1111. Mỗi cột lần lượt truyền số nhớ sang trái.
3. 1010₂ = 10, 0011₂ = 3 nên tổng là 13 = 1101₂. Kết quả của bạn đúng.
