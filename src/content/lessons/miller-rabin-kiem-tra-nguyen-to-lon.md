---
title: "Miller–Rabin: kiểm tra nguyên tố cho số lớn"
summary: "Dùng phép lũy thừa modulo để nhanh chóng bác bỏ hợp số lớn."
grades: [10]
topic: "Kiểm tra nguyên tố cho số lớn"
keywords: ["lớp 10","Miller-Rabin","số nguyên tố","modulo"]
---

## Sau bài này
- Phân biệt Miller–Rabin với thử ước đến căn bậc hai.
- Diễn giải một vòng kiểm tra bằng (n-1=2^s d).
- Biết khi nào một bộ witness bảo đảm kết quả tất định.

## Tìm witness chứng minh một số là hợp số

Thử ước phù hợp với số nhỏ, nhưng số có nhiều chữ số khiến việc thử đến căn bậc hai tốn thời gian. Miller–Rabin dùng lũy thừa modulo để tìm witness: nếu một cơ sở a làm phép kiểm tra thất bại, ta biết n là hợp số. Một số nguyên tố thật luôn vượt qua mọi vòng hợp lệ.

Trước tiên xử lý các trường hợp nhỏ: số nhỏ hơn 2 không nguyên tố; 2 là nguyên tố; số chẵn lớn hơn 2 là hợp số. Với n lẻ, viết (n-1=2^s d), trong đó d lẻ. Với mỗi cơ sở a, tính (x=a^d \bmod n). Vòng kiểm tra qua nếu x là 1 hoặc n−1; nếu chưa, bình phương x tối đa s−1 lần. Gặp n−1 thì vòng qua; nếu không, a là witness báo n hợp số.

Ví dụ n=21: (20=2^2\times5), nên s=2 và d=5. Với a=2, (2^5 \bmod 21=11). Bình phương một lần được (11^2 \bmod 21=16), không phải 20. Cơ sở 2 là witness, vậy 21 hợp số.

Nếu chọn cơ sở ngẫu nhiên độc lập, một hợp số lẻ có xác suất không quá 1/4 vượt qua một vòng; nhiều vòng làm rủi ro giảm nhanh. Bộ 7 cơ sở 2, 325, 9375, 28178, 450775, 9780504, 1795265022 cho kết quả tất định với số nguyên không âm nhỏ hơn (2^{64}), khi phép nhân modulo được tính chính xác. Ngoài miền đó, không tự gọi kết quả là chắc chắn nếu chưa có bộ cơ sở được chứng minh cho miền mới.

## Luyện tập
1. Với n=21 và a=2, kết quả sau khi bình phương 11 modulo 21 là bao nhiêu? Vòng kiểm tra cho kết luận gì?
2. Bộ 7 cơ sở nêu trên bảo đảm tất định tới miền nào?

### Đáp án gợi ý
1. (11^2 \bmod 21=16), không bằng 20; cơ sở 2 là witness, nên 21 hợp số.
2. Với số nguyên không âm nhỏ hơn (2^{64}), nếu các phép modulo được tính chính xác.

Tham khảo: [Miller–Rabin trên CP-Algorithms](https://cp-algorithms.com/algebra/primality_tests.html).

Xem [cheatsheet của bài](/cheatsheet/miller-rabin-kiem-tra-nguyen-to-lon/).
---