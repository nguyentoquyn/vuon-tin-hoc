---
title: "Tra nhanh – Chứng minh nghiệm duy nhất bằng tính đơn điệu"
summary: "Tra nhanh: Chứng minh một biểu diễn là duy nhất bằng cách lần ngược phần dư cuối."
grades: [11]
topic: "Lập luận HSG"
keywords: ['lớp 11', 'HSG', 'lập luận', 'toán rời rạc']
lesson: "hsg11-chung-minh-duy-nhat-bang-tim-nguoc"
---

## Tra nhanh
- Mô hình: Khi viết n trong hệ cơ số b, ta có n=bq+r với 0≤r<b. Chữ số cuối chính là r; phần còn lại biểu diễn q. Để chứng minh duy nhất, so sánh hai cách viết và bóc phần dư.
- Quy tắc: Giả sử n=bq+r=bq′+r′ với cả hai phần dư trong [0,b−1]. Khi đó r−r′ chia hết cho b nhưng nằm giữa −(b−1) và b−1, nên chỉ có thể bằng 0. Suy ra r=r′, rồi q=q′. Lặp lại cho các chữ số tiếp theo.
- Trace: Với n=347, chia cho 10 được 347=10·34+7, rồi 34=10·3+4, 3=10·0+3. Các chữ số ngược lại là 7,4,3 nên ta thu được 347. Nếu có cách khác, chữ số cuối phải là cùng phần dư 7; bỏ chữ số đó thì thương cũng phải là 34.
- Lập luận: Phép chia Euclid xác định duy nhất thương và phần dư trong miền 0≤r<b. Mỗi lần bỏ chữ số cuối giữ lại thương duy nhất; vì vậy toàn bộ dãy chữ số là duy nhất.
- Chi phí: Tìm thương và dư lặp lại mất O(log_b n) bước, tức O(số chữ số) lần chia. Với số nguyên lớn, chi phí mỗi phép chia phụ thuộc độ dài số.
- Biên cần kiểm: Điều kiện 0≤r<b là thiết yếu. Khi dùng số âm, quy ước chia lấy dư có thể khác giữa ngôn ngữ; ví dụ này giả sử n≥0 và b≥2.

Ôn [bài học](/bai-hoc/hsg11-chung-minh-duy-nhat-bang-tim-nguoc/).
