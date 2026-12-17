---
title: "Tra nhanh – Cắt nhánh khi tổng còn lại không thể đạt mục tiêu"
summary: "Tra nhanh: Cắt nhánh subset sum bằng cận tổng khả dụng."
grades: [11]
topic: "Tìm kiếm cấu hình HSG"
keywords: ['lớp 11', 'HSG', 'tìm kiếm', 'tối ưu']
lesson: "hsg11-cat-nhanh-khi-khong-the-dat-muc-tieu"
---

## Tra nhanh
- Mô hình: Với số không âm dùng tối đa một lần, cận trên nhánh là tổng hiện tại cộng mọi giá trị chưa xét.
- Quy tắc: Cắt nếu tổng đã vượt T, hoặc tổng hiện tại cộng suffix còn lại vẫn nhỏ hơn T.
- Trace: Cần T=20; đã chọn 8, các số còn lại cộng tối đa 9, nên cận 17 và nhánh vô nghiệm.
- Lập luận: Cận đúng vì mỗi phần tử còn lại chỉ có thể đóng góp nhiều nhất chính giá trị của nó.
- Chi phí: Tính suffix sums O(n); kiểm tra cận O(1) tại mỗi nút.
- Biên cần kiểm: Số âm hoặc dùng lại phần tử làm cận và điều kiện cắt thay đổi.

Ôn [bài học](/bai-hoc/hsg11-cat-nhanh-khi-khong-the-dat-muc-tieu/).