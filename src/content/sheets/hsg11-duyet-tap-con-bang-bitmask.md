---
title: "Tra nhanh – Biểu diễn và duyệt mọi tập con bằng bitmask"
summary: "Tra nhanh: Biểu diễn và duyệt mọi tập con bằng các bit của một số nguyên."
grades: [11]
topic: "Tìm kiếm cấu hình HSG"
keywords: ['lớp 11', 'HSG', 'tìm kiếm', 'tối ưu']
lesson: "hsg11-duyet-tap-con-bang-bitmask"
---

## Tra nhanh
- Mô hình: Với n phần tử đánh chỉ số 0..n−1, mask có n bit; bit i bằng 1 khi phần tử i thuộc tập. Mỗi số mask trong [0,2^n) biểu diễn đúng một tập con.
- Quy tắc: Duyệt mask từ 0 tới (1<<n)−1. Kiểm tra phần tử i bằng mask & (1u<<i); khác 0 nghĩa là đã chọn. mask=0 là tập rỗng, mask cuối cùng là tập đầy đủ.
- Trace: Với n=3 có 8 mask. mask=5 là 101₂, nên chọn phần tử chỉ số 0 và 2; mask=0 không chọn phần tử nào.
- Lập luận: Mỗi tập con xác định duy nhất vector n bit thành viên; mỗi vector tạo một giá trị mask duy nhất. Duyệt hết các giá trị nên không bỏ sót hoặc lặp tập.
- Chi phí: Có 2^n mask. Liệt kê thành viên bằng cách kiểm tra n bit cho mỗi mask tốn O(n·2^n) thời gian và O(1) bộ nhớ phụ.
- Biên cần kiểm: Trong C++17 chỉ dịch 1u khi n nằm trong độ rộng kiểu; dùng uint64_t và giới hạn n<64 hoặc cấu trúc bit động. Chỉ số ở đây bắt đầu từ 0.

Ôn [bài học](/bai-hoc/hsg11-duyet-tap-con-bang-bitmask/).
