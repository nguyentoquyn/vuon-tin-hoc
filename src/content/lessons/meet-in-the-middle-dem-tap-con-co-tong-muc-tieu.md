---
title: "Đếm tập con bằng kỹ thuật chia đôi (Meet in the Middle)"
summary: "Chia dãy thành hai nửa để đếm số cách chọn có tổng bằng mục tiêu."
grades: [10]
topic: "Chia không gian tìm kiếm thành hai nửa"
keywords: ["lớp 10","meet in the middle","tập con","tổng"]
---

## Sau bài này
- Phân biệt bài đếm tập con với bài tối đa hóa giá trị của balo.
- Tạo danh sách tổng của mọi tập con ở từng nửa.
- Ghép hai tổng bù nhau để đạt mục tiêu.

## Chia danh sách lựa chọn, không chia đáp án

Với n phần tử, thử tất cả tập con có thể cần khoảng 2ⁿ lượt. Meet in the middle chia phần tử thành hai nửa. Liệt kê tổng của các tập con ở mỗi nửa, rồi ghép tổng bên trái s với tổng bên phải T−s để đạt mục tiêu T.

Ví dụ dãy [2, 3, 4, 5], mục tiêu 7. Chia thành [2, 3] và [4, 5]. Các tổng nửa trái là 0, 2, 3, 5; các tổng nửa phải là 0, 4, 5, 9. Tổng 2 ghép với 5, còn tổng 3 ghép với 4, nên có hai tập con: {2,5} và {3,4}.

Nếu sắp xếp danh sách tổng bên phải, có thể tìm số lần xuất hiện của T−s bằng tìm kiếm nhị phân. Giữ các tổng trùng nhau: hai tập con khác chỉ số vẫn là hai cách chọn dù tổng của chúng bằng nhau. Với n phần tử, mỗi nửa có xấp xỉ 2^(n/2) tập con, nên cách này hữu ích cho dãy vừa phải, chẳng hạn vài chục phần tử, khi 2ⁿ quá lớn.

## Luyện tập
1. Với dãy [1, 2, 3, 4], có bao nhiêu tập con tổng bằng 5?
2. Vì sao cần giữ số lần lặp của các tổng ở danh sách một nửa?

### Đáp án gợi ý
1. Có hai tập con: {1,4} và {2,3}.
2. Vì mỗi tập con theo vị trí là một cách chọn riêng; hai tập con khác nhau có thể tạo ra cùng một tổng.

Tham khảo: [Bài tổng quan về chia đôi không gian tìm kiếm](https://cp-algorithms.com/algebra/discrete-log.html).

Xem [cheatsheet của bài](/cheatsheet/meet-in-the-middle-dem-tap-con-co-tong-muc-tieu/).
---