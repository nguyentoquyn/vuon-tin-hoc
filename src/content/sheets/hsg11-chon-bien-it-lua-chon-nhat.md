---
title: "Tra nhanh: Chọn biến có ít giá trị hợp lệ nhất để quay lui"
summary: "Tra nhanh: Chọn biến miền nhỏ nhất để phát hiện xung đột sớm."
grades: [11]
topic: "Tìm kiếm ràng buộc HSG"
keywords: ['lớp 11', 'HSG', 'tìm kiếm', 'tối ưu']
lesson: "hsg11-chon-bien-it-lua-chon-nhat"
---

## Tra nhanh
- Mô hình: Trong CSP, MRV chọn biến chưa gán có ít giá trị hợp lệ nhất; thứ tự này không thay đổi tập nghiệm nếu vẫn thử đủ giá trị.
- Quy tắc: Ba vùng có miền A={đỏ,xanh}, B={đỏ}, C={đỏ,xanh,vàng}; gán B trước buộc A phải xanh nếu A kề B.
- Trace: Sau mỗi gán, cập nhật miền hàng xóm và kiểm tra miền rỗng; biến miền đơn được lan truyền luôn.
- Lập luận: Gán B=đỏ loại đỏ khỏi A. Đây là suy luận tất định, không phải heuristic đoán màu.
- Chi phí: Tính miền bằng các giá trị chưa dùng bởi hàng xóm đã gán; MRV quét các biến còn lại.
- Biên cần kiểm: Nếu miền đơn xuất hiện, gán trước khi chọn biến tiếp theo.

Ôn [bài học](/bai-hoc/hsg11-chon-bien-it-lua-chon-nhat/).