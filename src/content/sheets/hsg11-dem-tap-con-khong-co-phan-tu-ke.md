---
title: "Tra nhanh: Đếm tập độc lập nhỏ bằng bitmask trên đồ thị"
summary: "Tra nhanh: Đếm tập độc lập nhỏ bằng bitmask trên đồ thị."
grades: [11]
topic: "Tổ hợp HSG"
keywords: ['lớp 11', 'HSG', 'đồ thị', 'tập độc lập', 'bitmask']
lesson: "hsg11-dem-tap-con-khong-co-phan-tu-ke"
---

## Tra nhanh
- Mô hình: Một tập độc lập của đồ thị là tập đỉnh không chứa đồng thời hai đầu của bất kỳ cạnh nào. Với n nhỏ, mã hóa tập đỉnh bằng mask n bit, trong đó bit i bằng 1 nếu chọn đỉnh i.
- Quy tắc: Duyệt mọi mask từ 0 đến 2^n−1. Một mask hợp lệ nếu với mỗi cạnh (u,v), không đồng thời có cả hai bit u và v bằng 1. Đếm các mask hợp lệ; mask 0 đại diện tập rỗng và luôn hợp lệ.
- Trace: Đồ thị đường đi 1—2—3 có 8 mask. Hợp lệ là {},{1},{2},{3},{1,3}, tổng 5. Các mask {1,2},{2,3},{1,2,3} bị loại vì chứa hai đầu của ít nhất một cạnh.
- Lập luận: Mỗi tập đỉnh tương ứng duy nhất một mask. Điều kiện kiểm tất cả cạnh đúng chính là định nghĩa tập độc lập; do duyệt đủ mọi mask và chỉ đếm mask thỏa, mỗi tập độc lập được tính đúng một lần.
- Chi phí: Kiểm tra từng mask theo danh sách cạnh tốn O(E·2^n), bộ nhớ O(n+E). Phù hợp n nhỏ; bài đếm tập độc lập tổng quát không có thuật toán đa thức đã biết cho đồ thị bất kỳ.
- Biên cần kiểm: Không loại mask 0. Đỉnh cô lập luôn có thể chọn hoặc bỏ chọn. Nếu dùng bit dịch, kiểm tra n nằm trong giới hạn kiểu số nguyên của ngôn ngữ.

Ôn [bài học](/bai-hoc/hsg11-dem-tap-con-khong-co-phan-tu-ke/).
