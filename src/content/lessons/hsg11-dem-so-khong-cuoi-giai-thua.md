---
title: "Tính số chữ số 0 cuối của n giai thừa"
summary: "Đếm các chữ số 0 tận cùng của n! bằng cách đếm thừa số 5 trong tích, kể cả các lần lặp."
grades: [11]
topic: "Số học HSG"
keywords: ['lớp 11', 'HSG', 'số học', 'ước số']
---

## Mục tiêu
Đếm các chữ số 0 tận cùng của n! bằng cách đếm thừa số 5 trong tích, kể cả các lần lặp.

## Bài toán và giả định
Một số 0 tận cùng sinh ra từ một cặp thừa số 2·5. Trong n!, thừa số 2 xuất hiện nhiều hơn thừa số 5, nên số cặp bằng số mũ của 5 trong phân tích n!.

## Thiết kế lập luận
Cộng số bội của 5, số bội của 25, 125,... không vượt n: Z(n)=⌊n/5⌋+⌊n/25⌋+⌊n/125⌋+…. Các lũy thừa tiếp theo dừng khi vượt n; phép cộng đếm bội 125 thêm hai thừa số 5.

## Ví dụ từng bước
Với 100!, có 20 bội của 5 và trong số đó 4 bội của 25 đóng góp thêm một thừa số 5; 125>100 nên dừng. Vậy có 20+4=24 số 0 tận cùng.

## Vì sao đúng
Một số từ 1 đến n chứa đúng k thừa số 5 nếu nó chia hết cho 5^k nhưng không chia hết cho 5^(k+1). Khi đếm các bội của 5, 25, 125, …, số đó được tính đúng k lần. Chẳng hạn, 125 = 5³ nên được tính ba lần. Trong n!, số thừa số 2 luôn ít nhất bằng số thừa số 5 vì với mỗi j ≥ 1, số bội của 2^j không ít hơn số bội của 5^j. Do đó, mỗi thừa số 5 đều ghép được với một thừa số 2 để tạo thành 10.

## Độ phức tạp và biên
Có O(log_5 n) phép chia nguyên và O(1) bộ nhớ. Tính lũy thừa 5 bằng phép nhân cần tránh tràn; cách an toàn là chia n dần cho 5 rồi cộng thương. n<5 cho kết quả 0. Công thức đếm số 0 của n!, không phải chữ số khác 0 cuối cùng. Kiểu tổng phải đủ lớn nếu n rất lớn.

## Bài tập
1. Có bao nhiêu chữ số 0 tận cùng trong 25! (giai thừa của 25)?
2. Có bao nhiêu chữ số 0 tận cùng trong 10! (giai thừa của 10)?

## Lời giải có giải thích
1. ⌊25/5⌋+⌊25/25⌋=5+1=6.
2. Chỉ có ⌊10/5⌋=2 bội đóng góp thừa số 5, nên có 2 số 0 tận cùng.

Xem [cheatsheet](/cheatsheet/hsg11-dem-so-khong-cuoi-giai-thua/).
