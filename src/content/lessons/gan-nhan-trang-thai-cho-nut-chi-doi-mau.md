---
title: "Đồng bộ trạng thái lựa chọn sau mỗi lần bấm"
summary: "Giữ mục đang chọn, dấu hiệu nhìn thấy và trạng thái hỗ trợ cùng phản ánh một lựa chọn."
grades: [6]
topic: "Đồng bộ trạng thái lựa chọn giao diện"
keywords: ["lớp 6","giao diện","trạng thái lựa chọn","kiểm thử tương tác"]
---

## Sau bài này

- Theo dõi mục đang chọn trước và sau một lần bấm.
- Kiểm tra chỉ một mục được báo là đang chọn và mọi dấu hiệu cùng khớp.

## Một trạng thái, nhiều cách hiển thị

Với danh sách chỉ được chọn một đề, lưu mã của mục đang chọn, chẳng hạn `A`. Từ trạng thái này, giao diện vẽ dấu chọn và nhãn “Đang chọn” cho A; các mục khác hiện là chưa chọn. Khi bấm B, cập nhật mã thành `B` rồi vẽ lại các mục từ mã đó. Không để nhãn trên B đổi riêng trong khi trạng thái của A vẫn còn.

Nếu dùng lựa chọn tự tạo, thông tin trạng thái cho công nghệ hỗ trợ cũng phải theo cùng mục đang chọn. Với lựa chọn một-trong-nhiều, nhóm radio gốc thường tự cung cấp trạng thái đã chọn; dấu tích hoặc nhãn nhìn thấy là cách giúp người dùng nhận ra lựa chọn trên màn hình.

## Ví dụ

Ban đầu A được chọn: A có dấu tích và nhãn “Đang chọn”; B chưa chọn. Học sinh bấm B. Trạng thái chuyển từ `A` sang `B`: A mất dấu chọn và nhãn, B nhận cả hai. Sau mỗi lần bấm, đếm lại thì phải có đúng một mục đang chọn.

## Tự luyện

1. A và B cùng hiện nhãn “Đang chọn” sau khi bấm B. Trạng thái nào cần sửa?
2. Ban đầu A được chọn. Học sinh bấm B rồi bấm A. Ghi mục đang chọn sau mỗi lần bấm và số mục được chọn.

### Đáp án gợi ý

1. Chỉ B phải đang chọn. Bỏ dấu và nhãn khỏi A để trạng thái, dấu nhìn thấy và trạng thái hỗ trợ cùng khớp.
2. Sau lần đầu chỉ B được chọn; sau lần hai chỉ A được chọn. Mỗi thời điểm có đúng một mục được chọn.
