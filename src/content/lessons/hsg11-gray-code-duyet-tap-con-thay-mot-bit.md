---
title: "Duyệt tập con bằng mã Gray và cập nhật điểm"
summary: "Sinh các tập con theo mã Gray, tìm bit vừa đổi và cập nhật tổng trọng số trong một phép cộng hoặc trừ."
grades: [11]
topic: "Mã hóa bitmask và tối ưu duyệt HSG"
keywords: ["lớp 11", "HSG", "bitmask", "mã Gray"]
---

## Mục tiêu
Duyệt đủ 2^n tập con sao cho mỗi bước chỉ thêm hoặc bỏ một phần tử, rồi cập nhật điểm của tập trong O(1).

## Định nghĩa và thuật toán
Với chỉ số i từ 0 đến 2^n-1, đặt G(i)=i XOR (i>>1). Bit j bằng 1 nghĩa là phần tử j được chọn. Hai mã liên tiếp khác đúng một bit; tại bước i>0, vị trí bit đổi là số bit 0 tận cùng của i. Duy trì score bằng tổng trọng số của các bit 1: nếu bit được bật thì cộng w[j], nếu tắt thì trừ w[j].
Bất biến được chứng minh quy nạp: ở G(0)=0 điểm bằng 0; bước kế chỉ đổi một phần tử nên cập nhật trên giữ score bằng tổng của tập mới. Gray code chỉ thay đổi thứ tự duyệt, không tự động cập nhật một hàm tùy ý. Nếu điểm chứa tương tác cặp, phải cập nhật thêm các hạng tử liên quan đến bit vừa đổi.

## Ví dụ có lời giải
Ba phần tử có trọng số 4,-2,5. Gray code 000,001,011,010,110,111,101,100 cho tổng 0,4,2,-2,3,8,9,5. Khi chuyển 011 sang 010, bit 0 bị tắt nên trừ 4, từ 2 còn -2. Khi chuyển 010 sang 110, bit 2 bật nên cộng 5, thành 3.

## Bài tập và lời giải
1. Hai trọng số là 3 và 7. Từ mã 11 sang mã Gray kế tiếp, tổng thay đổi thế nào? Lời giải: mã sau là 10; bit 0 tắt, nên bỏ 3 khỏi điểm 10, còn 7.
2. Vì sao duyệt mask tăng dần thường không cho phép một cập nhật cộng/trừ duy nhất? Lời giải: hai mask nhị phân liên tiếp có thể đổi nhiều bit; cần lần lượt xử lý nhiều lần thêm/bỏ. Mã Gray bảo đảm chỉ có một thay đổi.

Xem [cheatsheet](/cheatsheet/hsg11-gray-code-duyet-tap-con-thay-mot-bit/).
