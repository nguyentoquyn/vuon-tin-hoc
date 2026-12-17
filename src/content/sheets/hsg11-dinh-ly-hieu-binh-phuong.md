---
title: "Tra nhanh – Phân tích hiệu hai bình phương để xét chia hết"
summary: "Tra nhanh: Dùng hiệu hai bình phương để chứng minh n²−1 chia hết cho 8 khi n lẻ."
grades: [11]
topic: "Số học HSG"
keywords: ['lớp 11', 'HSG', 'số học', 'ước số']
lesson: "hsg11-dinh-ly-hieu-binh-phuong"
---

## Tra nhanh
- Mô hình: Với n lẻ, n−1 và n+1 là hai số chẵn cách nhau 2. Một số chia hết cho 4, số kia chia hết cho 2.
- Quy tắc: Phân tích n²−1=(n−1)(n+1). Đặt n−1=2k,n+1=2k+2; trong k,k+1 có một số chẵn. Tích có ba thừa số 2.
- Trace: Với n=7: 7²−1=(7−1)(7+1)=6·8=48, chia hết cho 8. Một thừa số chia hết 2, thừa số kia chia hết 4.
- Lập luận: Hai số k,k+1 trái tính chẵn lẻ nên một số chia hết cho 2. Kết hợp hai thừa số 2 đã tách từ n−1,n+1 chứng minh tích chia hết 8.
- Chi phí: Kiểm tra một n mất O(1); kiểm tra đoạn dài N bằng vòng lặp O(N), còn chứng minh này bao phủ mọi n lẻ.
- Biên cần kiểm: Điều kiện n lẻ thiết yếu: nếu n chẵn thì n²−1 là số lẻ. Không suy diễn rằng tích hai số chẵn bất kỳ luôn chia hết 8; phải chỉ ra một thừa số chia hết 4.

Ôn [bài học](/bai-hoc/hsg11-dinh-ly-hieu-binh-phuong/).
