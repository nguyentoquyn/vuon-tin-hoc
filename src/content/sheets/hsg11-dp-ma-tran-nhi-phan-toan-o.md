---
title: "Tra nhanh: Tìm hình chữ nhật toàn ô 1 lớn nhất trong ma trận"
summary: "Tra nhanh: Tìm hình chữ nhật toàn 1 lớn nhất bằng histogram cho từng hàng."
grades: [11]
topic: "Quy hoạch động trên lưới"
keywords: ['lớp 11', 'HSG', 'quy hoạch động', 'lập trình thi đấu']
lesson: "hsg11-dp-ma-tran-nhi-phan-toan-o"
---

## Tra nhanh
- Mô hình: Cho ma trận 0/1. height[j] là số ô 1 liên tiếp theo cột j kết thúc ở hàng hiện tại. Mỗi hàng tạo histogram; hình chữ nhật có đáy ở hàng đó tương ứng hình chữ nhật histogram.
- Quy tắc: Nếu ô là 1 thì tăng height[j], nếu 0 thì đặt về 0. Quét histogram bằng stack đơn điệu tăng; khi pop chiều cao h tại i, tính diện tích h·(i−left−1), với left là chỉ số mới trên đỉnh. Thêm sentinel 0 ở cuối để xả stack.
- Trace: Ma trận [[1,0,1,1],[1,1,1,1]]: hàng đầu có height [1,0,1,1], max 2. Hàng sau height [2,1,2,2]; dải cột 2–3 tạo hình 2×2 diện tích 4, và dải cao 1 rộng 4 cũng có diện tích 4. Đáp án 4.
- Lập luận: Với một chiều cao h, mọi cột liên tục có height≥h tạo hình hợp lệ. Stack tìm ranh giới thấp hơn gần nhất hai phía, nên tính chiều rộng lớn nhất ứng với các chiều cao được pop.
- Chi phí: Mỗi cột vào/ra stack nhiều nhất một lần mỗi hàng: O(RC) thời gian, O(C) bộ nhớ; cập nhật histogram cũng O(RC).
- Biên cần kiểm: Khi pop, chiều rộng không bao gồm cột thấp vừa gặp. Sentinel cuối xử lý các chiều cao còn lại. Ma trận rỗng có diện tích 0.

Ôn [bài học](/bai-hoc/hsg11-dp-ma-tran-nhi-phan-toan-o/).
