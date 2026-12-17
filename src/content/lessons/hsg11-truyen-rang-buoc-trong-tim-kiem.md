---
title: "Thu hẹp lựa chọn khi quay lui bằng lan truyền ràng buộc"
summary: "Loại các giá trị không thể thỏa ràng buộc hiện tại, truyền giá trị bắt buộc và chỉ phân nhánh khi lan truyền dừng."
grades: [11]
topic: "Tìm kiếm ràng buộc HSG"
keywords: ["lớp 11", "HSG", "quay lui", "ràng buộc"]
---

## Mục tiêu
Giảm miền biến bằng hệ quả logic của ràng buộc, phát hiện mâu thuẫn sớm và phân biệt lan truyền an toàn với cắt theo phỏng đoán.

## Thuật toán
Mỗi biến Xi có miền D_i. Khi gán một giá trị, cập nhật các miền liên quan bằng cách bỏ các giá trị khiến ràng buộc bị vi phạm. Lặp lại đến khi không còn thay đổi. Nếu một miền rỗng, nhánh vô nghiệm; nếu miền chỉ có một giá trị, gán luôn rồi tiếp tục lan truyền. Nếu mọi miền còn nhiều giá trị, chọn biến để phân nhánh. Quy tắc loại phải có chứng minh: mọi nghiệm mở rộng trạng thái hiện tại đều phải bỏ giá trị bị loại, nên không nghiệm nào mất.

## Ví dụ có lời giải
Ba biến x,y,z có miền {1,2,3} và ràng buộc đôi một khác nhau. Gán x=1 loại 1 khỏi y,z; gán y=2 loại 2 khỏi z. Khi đó D_z={3}, nên z buộc bằng 3 mà không cần thử ba giá trị. Nếu một biến bị ràng buộc bằng 4 trong khi miền chỉ {1,2,3}, miền rỗng báo nhánh thất bại ngay.

## Bài tập và lời giải
1. Sau lan truyền, miền của z là {2}. Có cần tạo nhánh thử 1,2,3 không? Lời giải: không; ràng buộc đã chứng minh z=2 là bắt buộc.
2. Có thể bỏ giá trị 3 chỉ vì nó "ít hứa hẹn" không? Lời giải: không; lan truyền chỉ được bỏ giá trị không nằm trong nghiệm nào. Loại theo khả năng tối ưu cần một cận hợp lệ, là loại lập luận khác.

Xem [cheatsheet](/cheatsheet/hsg11-truyen-rang-buoc-trong-tim-kiem/).
