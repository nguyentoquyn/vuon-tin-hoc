---
title: "Tra nhanh: Đếm ánh xạ phủ hết bằng nguyên lý bù trừ"
summary: "Tra nhanh: Đếm ánh xạ phủ hết bằng cách loại các phần tử đích bị bỏ trống."
grades: [11]
topic: "Tổ hợp HSG"
keywords: ['lớp 11', 'HSG', 'tổ hợp', 'đếm']
lesson: "hsg11-dem-so-toi-cac-nhom-khong-rong"
---

## Tra nhanh
- Mô hình: Cho tập nguồn n phần tử và tập đích m phần tử có nhãn; cần đếm hàm mà mọi phần tử đích đều có ít nhất một tiền ảnh. Tổng số hàm là m^n, nhưng một số hàm bỏ trống phần tử đích.
- Quy tắc: Dùng bao trừ theo các phần tử đích bị bỏ trống: chọn j phần tử đích được phép dùng có C(m,j) cách, gán n nguồn vào chúng có j^n cách. Cộng với dấu theo số phần tử bị bỏ trống: surj(n,m)=Σ_{j=0}^m (−1)^(m−j) C(m,j)j^n.
- Trace: Từ 3 phần tử sang 2 phần tử có 2³=8 hàm. Trừ hai hàm chỉ dùng một giá trị đích; không có hàm dùng 0 giá trị đích khi n>0. Kết quả 8−2=6 hàm phủ hết.
- Lập luận: Với một hàm bỏ trống đúng một đích cụ thể, bao trừ đưa hệ số tổng về 0; hàm phủ mọi đích còn lại hệ số là 1. Vì vậy chỉ hàm toàn ánh được tính đúng một lần.
- Chi phí: Công thức có m+1 hạng; tính C(m,j) bằng bảng Pascal hoặc cập nhật tổ hợp. Chi phí O(m) phép toán số học sau tiền xử lý, nhưng số nguyên có thể rất lớn.
- Biên cần kiểm: Nếu n<m thì kết quả 0. Với n=m=0, có một hàm rỗng và nó phủ tập đích rỗng theo quy ước; xử lý trường hợp đặc biệt này nếu đề yêu cầu.

Ôn [bài học](/bai-hoc/hsg11-dem-so-toi-cac-nhom-khong-rong/).
