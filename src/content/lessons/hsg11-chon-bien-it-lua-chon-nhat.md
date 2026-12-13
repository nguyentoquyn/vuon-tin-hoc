---
title: "Chọn biến có ít giá trị hợp lệ nhất để quay lui"
summary: "Chọn biến miền nhỏ nhất để phát hiện xung đột sớm."
grades: [11]
topic: "Tìm kiếm ràng buộc HSG"
keywords: ['lớp 11', 'HSG', 'tìm kiếm', 'tối ưu']
---

## Mục tiêu
Chọn biến miền nhỏ nhất để phát hiện xung đột sớm.

## Mô hình
Trong CSP, MRV chọn biến chưa gán có ít giá trị hợp lệ nhất; thứ tự này không thay đổi tập nghiệm nếu vẫn thử đủ giá trị.

## Cách làm
Ba vùng có miền A={đỏ,xanh}, B={đỏ}, C={đỏ,xanh,vàng}; gán B trước buộc A phải xanh nếu A kề B.

## Theo dấu
Sau mỗi gán, cập nhật miền hàng xóm và kiểm tra miền rỗng; biến miền đơn được lan truyền luôn.

## Vì sao đúng
Gán B=đỏ loại đỏ khỏi A. Đây là suy luận tất định, không phải heuristic đoán màu.

## Độ phức tạp và điều kiện
Tính miền bằng các giá trị chưa dùng bởi hàng xóm đã gán; MRV quét các biến còn lại. Nếu miền đơn xuất hiện, gán trước khi chọn biến tiếp theo.

## Luyện tập
1. Miền có kích thước 2,1,3. Chọn biến nào?
2. Nếu hai biến cùng miền nhỏ nhất, chọn một tùy tie-break có làm mất nghiệm không?

## Đáp án có giải thích
1. Biến có miền 1; nó đã bị ép.
2. Không, miễn vẫn duyệt hết các giá trị.

Xem [cheatsheet](/cheatsheet/hsg11-chon-bien-it-lua-chon-nhat/).