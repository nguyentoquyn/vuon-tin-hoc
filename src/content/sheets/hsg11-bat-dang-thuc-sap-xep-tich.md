---
title: "Tra nhanh: Ghép hai dãy cùng chiều hay ngược chiều để tối ưu tổng tích"
summary: "Tra nhanh: Chứng minh ghép hai dãy tăng cùng chiều tối đa tổng tích."
grades: [11]
topic: "Tổ hợp và tham lam HSG"
keywords: ['lớp 11', 'HSG', 'tham lam', 'tối ưu']
lesson: "hsg11-bat-dang-thuc-sap-xep-tich"
---

## Tra nhanh
- Mô hình: Với a≤b,x≤y, hiệu (ax+by)−(ay+bx)=(b−a)(y−x)≥0.
- Quy tắc: Đổi từng cặp đang ghép chéo thành cùng chiều không giảm tổng; lặp đến khi cả hai thứ tự thẳng hàng.
- Trace: A=(1,4),B=(2,5): cùng chiều 1×2+4×5=22; ngược chiều 1×5+4×2=13.
- Lập luận: Phép đổi dùng tích hai hiệu không âm, nên đúng cả khi giá trị âm. Mọi hoán vị sắp được bằng các đổi chỗ cặp nghịch.
- Chi phí: Sắp xếp O(n log n), ghép O(n); mọi cặp phải được phép.
- Biên cần kiểm: Không áp dụng kết luận nếu có ràng buộc cặp riêng hoặc số lượng hai dãy khác nhau.

Ôn [bài học](/bai-hoc/hsg11-bat-dang-thuc-sap-xep-tich/).