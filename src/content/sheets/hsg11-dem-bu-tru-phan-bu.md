---
title: "Tra nhanh – Đếm bằng phần bù – Loại các trường hợp không hợp lệ"
summary: "Tra nhanh: Đếm cấu hình có ít nhất một lỗi bằng cách trừ số cấu hình không có lỗi."
grades: [11]
topic: "Tổ hợp HSG"
keywords: ['lớp 11', 'HSG', 'lập luận', 'toán rời rạc']
lesson: "hsg11-dem-bu-tru-phan-bu"
---

## Tra nhanh
- Mô hình: Khi không gian tổng dễ đếm nhưng điều kiện cần đếm là “ít nhất một”, xét biến cố đối: “không có cái nào”. Với tập hữu hạn S và điều kiện P, số đối tượng thỏa P bằng |S| trừ số đối tượng không thỏa P.
- Quy tắc: Xác định rõ không gian tổng, rồi mô tả chính xác phần bù. Đếm phần bù bằng quy tắc nhân hoặc công thức đơn giản; cuối cùng lấy tổng trừ phần đó. Kiểm tra hai trường hợp có phủ hết và không giao nhau.
- Trace: Có 5 vị trí bit, tổng cộng 2^5=32 xâu. Xâu có ít nhất một bit 1 là toàn bộ trừ xâu không có bit 1; chỉ xâu 00000 bị trừ, nên đáp án 31.
- Lập luận: Mỗi xâu hoặc không có bit 1, hoặc có ít nhất một bit 1; hai nhóm rời nhau và hợp là toàn bộ 32 xâu. Vì vậy phép trừ cho đúng nhóm cần đếm.
- Chi phí: Nếu đếm |S| và |S\P| bằng công thức thì thời gian theo độ dài công thức, thường O(1). Với không gian sinh tường minh có N cấu hình, duyệt tốn O(N).
- Biên cần kiểm: Không trừ nhầm số cấu hình chứa nhiều lỗi nhiều lần; trường hợp đó cần bao trừ đầy đủ. Phần bù phải được xác định trong cùng một không gian mẫu.

Ôn [bài học](/bai-hoc/hsg11-dem-bu-tru-phan-bu/).
