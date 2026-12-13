---
title: "Đếm ánh xạ phủ hết bằng nguyên lý bù trừ"
summary: "Đếm ánh xạ phủ hết bằng cách loại các phần tử đích bị bỏ trống."
grades: [11]
topic: "Tổ hợp HSG"
keywords: ['lớp 11', 'HSG', 'tổ hợp', 'đếm']
---

## Mục tiêu
Đếm ánh xạ phủ hết bằng cách loại các phần tử đích bị bỏ trống.

## Bài toán và giả định
Cho tập nguồn n phần tử và tập đích m phần tử có nhãn; cần đếm hàm mà mọi phần tử đích đều có ít nhất một tiền ảnh. Tổng số hàm là m^n, nhưng một số hàm bỏ trống phần tử đích.

## Thiết kế lập luận
Dùng bao trừ theo các phần tử đích bị bỏ trống: chọn j phần tử đích được phép dùng có C(m,j) cách, gán n nguồn vào chúng có j^n cách. Cộng với dấu theo số phần tử bị bỏ trống: surj(n,m)=Σ_{j=0}^m (−1)^(m−j) C(m,j)j^n.

## Ví dụ từng bước
Từ 3 phần tử sang 2 phần tử có 2³=8 hàm. Trừ hai hàm chỉ dùng một giá trị đích; không có hàm dùng 0 giá trị đích khi n>0. Kết quả 8−2=6 hàm phủ hết.

## Vì sao đúng
Với một hàm bỏ trống đúng một đích cụ thể, bao trừ đưa hệ số tổng về 0; hàm phủ mọi đích còn lại hệ số là 1. Vì vậy chỉ hàm toàn ánh được tính đúng một lần.

## Độ phức tạp và biên
Công thức có m+1 hạng; tính C(m,j) bằng bảng Pascal hoặc cập nhật tổ hợp. Chi phí O(m) phép toán số học sau tiền xử lý, nhưng số nguyên có thể rất lớn. Nếu n<m thì kết quả 0. Với n=m=0, có một hàm rỗng và nó phủ tập đích rỗng theo quy ước; xử lý trường hợp đặc biệt này nếu đề yêu cầu.

## Bài tập
1. Có bao nhiêu hàm toàn ánh từ tập 4 phần tử sang tập 2 phần tử?
2. Có hàm toàn ánh từ tập 2 phần tử sang tập 3 phần tử không?

## Lời giải có giải thích
1. Tổng 2⁴=16, trừ hai hàm hằng bỏ trống một trong hai đích: 16−2=14.
2. Không, vì 2 nguồn chỉ tạo nhiều nhất 2 ảnh khác nhau, nhỏ hơn 3 đích; đáp án 0.

Xem [cheatsheet](/cheatsheet/hsg11-dem-so-toi-cac-nhom-khong-rong/).
