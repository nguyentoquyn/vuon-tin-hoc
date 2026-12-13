---
title: "Tra nhanh: Tính số chữ số 0 cuối của n giai thừa"
summary: "Tra nhanh: Đếm các chữ số 0 tận cùng của n! bằng cách đếm thừa số 5 trong tích, kể cả các lần lặp."
grades: [11]
topic: "Số học HSG"
keywords: ['lớp 11', 'HSG', 'số học', 'ước số']
lesson: "hsg11-dem-so-khong-cuoi-giai-thua"
---

## Tra nhanh
- Mô hình: Một số 0 tận cùng sinh ra từ một cặp thừa số 2·5. Trong n!, thừa số 2 xuất hiện nhiều hơn thừa số 5, nên số cặp bằng số mũ của 5 trong phân tích n!.
- Quy tắc: Cộng số bội của 5, số bội của 25, 125,... không vượt n: Z(n)=⌊n/5⌋+⌊n/25⌋+⌊n/125⌋+…. Các lũy thừa tiếp theo dừng khi vượt n; phép cộng đếm bội 125 thêm hai thừa số 5.
- Trace: Với 100!, có 20 bội của 5 và trong số đó 4 bội của 25 đóng góp thêm một thừa số 5; 125>100 nên dừng. Vậy có 20+4=24 số 0 tận cùng.
- Lập luận: Mỗi thừa số 5 trong các số 1..n được tính một lần ở mỗi lũy thừa 5 chia số đó. Số 125 được tính ba lần, đúng vì 125=5³. Ghép mỗi 5 với một 2; luôn đủ thừa số 2.
- Chi phí: Có O(log_5 n) phép chia nguyên và O(1) bộ nhớ. Tính lũy thừa 5 bằng phép nhân cần tránh tràn; cách an toàn là chia n dần cho 5 rồi cộng thương.
- Biên cần kiểm: n<5 cho kết quả 0. Công thức đếm số 0 của n!, không phải chữ số khác 0 cuối cùng. Kiểu tổng phải đủ lớn nếu n rất lớn.

Ôn [bài học](/bai-hoc/hsg11-dem-so-khong-cuoi-giai-thua/).
