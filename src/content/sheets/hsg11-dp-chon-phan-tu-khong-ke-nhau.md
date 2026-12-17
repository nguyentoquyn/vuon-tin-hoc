---
title: "Tra nhanh – Tìm tổng lớn nhất khi không chọn hai phần tử kề nhau"
summary: "Tra nhanh: Tối đa tổng dãy khi không chọn hai vị trí liên tiếp bằng DP lấy hoặc bỏ."
grades: [11]
topic: "Quy hoạch động HSG"
keywords: ['lớp 11', 'HSG', 'quy hoạch động', 'lập trình thi đấu']
lesson: "hsg11-dp-chon-phan-tu-khong-ke-nhau"
---

## Tra nhanh
- Mô hình: Cho dãy giá trị và cho phép tập rỗng. F[i] là tổng lớn nhất lấy từ i phần tử đầu sao cho không có hai vị trí được chọn kề nhau.
- Quy tắc: Ở vị trí i hoặc bỏ nó, được F[i−1], hoặc lấy nó, buộc bỏ i−1 nên được F[i−2]+a[i]. Truy hồi F[i]=max(F[i−1],F[i−2]+a[i]); F[0]=0.
- Trace: Với [4,2,7,3], F0=0,F1=4,F2=4,F3=11,F4=11. Chọn vị trí 1 và 3, tổng 11.
- Lập luận: Hai trường hợp theo quyết định ở i rời nhau và bao phủ mọi tập hợp lệ. Nếu lấy i thì i−1 không lấy; phần còn lại tối ưu là F[i−2].
- Chi phí: O(n) thời gian và O(1) bộ nhớ cho giá trị; lưu bảng nếu cần khôi phục vị trí.
- Biên cần kiểm: Cho phép tập rỗng nên dãy toàn số âm có đáp án 0. Nếu buộc chọn ít nhất một, đổi cơ sở và điều kiện.

Ôn [bài học](/bai-hoc/hsg11-dp-chon-phan-tu-khong-ke-nhau/).
