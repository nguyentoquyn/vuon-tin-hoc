---
title: "Lưu và khôi phục trạng thái bút vẽ khi gọi khối lệnh"
summary: "Giữ vị trí, hướng và trạng thái bút của bên gọi khi một khối vẽ cần tạm thay đổi chúng."
grades: [8]
topic: "Trạng thái trước và sau khối vẽ"
keywords: ["lớp 8","khối vẽ","trạng thái bút","phục hồi"]
---

## Sau bài này

- Xác định trạng thái của bút mà một khối dùng chung cần gìn giữ.
- Sắp thứ tự lưu, vẽ và phục hồi để tránh tạo nét ngoài dự định.

## Tạm thay đổi rồi trả bút về đúng chỗ

Một khối vẽ dùng chung có thể di chuyển bút tới một vị trí khác, đổi hướng và hạ bút để vẽ. Nếu bên gọi cần tiếp tục đường cũ, khối vẽ phải nhớ trạng thái ban đầu. Trong mô hình có thể đọc trạng thái bút, lưu tọa độ, hướng và việc bút đang hạ hay nhấc vào những ô riêng trước khi vẽ. Nếu công cụ thiếu giá trị cho biết bút đang hạ, chương trình có thể duy trì một biến cập nhật mỗi lần đổi trạng thái bút.

Sau khi vẽ xong, nhấc bút để quay về vị trí cũ mà không tạo đường nối. Phục hồi hướng. Cuối cùng, trả lại trạng thái hạ hoặc nhấc bút đã lưu.

## Ví dụ

Chương trình đang vẽ một đường từ trái sang phải. Ở `(40, 20)`, hướng đông và bút đang hạ, nó gọi khối vẽ một biểu tượng ở `(80, 75)`. Khối vẽ xong nhấc bút, về `(40, 20)`, chỉnh hướng đông rồi hạ bút, để nét chính tiếp tục như trước.

## Tự luyện

1. Nếu bút đang hạ trong lúc đưa từ hình vẽ phụ về tọa độ cũ, ảnh có thể xuất hiện gì?
2. Trạng thái ban đầu là `(5, 2)`, hướng bắc, bút nhấc. Sau khi vẽ phụ, phục hồi theo thứ tự nào?

### Đáp án gợi ý

1. Bút tạo một đoạn nối giữa vị trí kết thúc hình phụ và vị trí cũ. Nhấc bút trước khi di chuyển để tránh đoạn nối.
2. Nhấc bút, đưa về `(5, 2)`, xoay về hướng bắc và giữ bút nhấc theo trạng thái đã lưu.
