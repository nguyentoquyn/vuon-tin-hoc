---
title: "Dữ liệu, học máy và câu hỏi có trách nhiệm"
summary: "Khám phá cách dữ liệu được dùng để nhận ra mẫu, phân biệt học máy với quy tắc cố định và đặt câu hỏi về chất lượng dữ liệu."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: học máy và khoa học dữ liệu"
keywords: ["lớp 12", "khoa học dữ liệu", "học máy", "dữ liệu", "AI"]
---

## Sau bài này

- Phân biệt được dữ liệu, đặc trưng và nhãn trong một ví dụ học máy có giám sát.
- Giải thích được vì sao dữ liệu huấn luyện cần đủ phù hợp với trường hợp sẽ gặp.
- Nêu được giới hạn và câu hỏi trách nhiệm khi dùng dự đoán tự động.

## Dữ liệu giúp trả lời câu hỏi

Khoa học dữ liệu tìm cách rút ra thông tin từ dữ liệu. Mỗi hàng thường là một đối tượng hoặc một lần quan sát; các cột mô tả đặc trưng. **Học máy** dùng ví dụ để điều chỉnh một mô hình, rồi mô hình đưa ra dự đoán cho dữ liệu mới.

Trong học có giám sát, ví dụ huấn luyện có **nhãn** mà người thiết kế đã gán, chẳng hạn “rác” hoặc “không phải rác”. Hệ thống tìm mẫu liên quan giữa đặc trưng và nhãn. Nó không “hiểu” nội dung như con người và có thể dự đoán sai.

## Ví dụ: phân loại thư

Giả sử ta có các thư mẫu đã được kiểm tra. Đặc trưng có thể gồm số liên kết, độ dài tiêu đề và việc người nhận từng đánh dấu thư tương tự là rác hay không. Nhãn là “rác” hoặc “bình thường”. Sau khi học từ ví dụ, mô hình dự đoán nhãn cho thư mới; người dùng vẫn cần cách xem lại hoặc sửa nhãn sai.

Nếu dữ liệu mẫu chỉ có thư từ một nhóm người, hệ thống có thể hoạt động kém trên loại thư khác. Nếu nhãn ban đầu sai, mô hình có thể học theo lỗi đó. Chia riêng một tập kiểm tra chưa dùng khi huấn luyện giúp ước lượng khả năng xử lý ví dụ mới tốt hơn so với chỉ kiểm tra trên dữ liệu đã học.

Một quy tắc viết sẵn như “tiêu đề có từ X thì đánh dấu rác” là quy tắc cố định; nó không tự điều chỉnh từ ví dụ. Trong thực tế, hệ thống có thể kết hợp quy tắc và mô hình, nhưng cần xem dữ liệu và mục tiêu cụ thể.

## Chất lượng, riêng tư và giới hạn

Trước khi dùng dữ liệu, hãy hỏi: có cần thu thập dữ liệu này không, ai có thể xem, dữ liệu có phản ánh đủ các trường hợp không, và ai chịu ảnh hưởng nếu dự đoán sai? Không cần đưa tên, ảnh hay thông tin cá nhân thật vào hoạt động lớp học. Dữ liệu giả hoặc đã được làm cho không nhận diện cá nhân thường đủ để học khái niệm.

## Thực hành: phân loại đồ vật

Tạo bảng giấy 12 đồ vật giả định với hai đặc trưng, chẳng hạn “có bánh xe” và “chạy bằng pin”, cùng nhãn “đồ chơi” hoặc “không phải đồ chơi”. Dùng một phần ví dụ để nghĩ ra quy tắc, rồi kiểm tra các ví dụ còn lại. Ghi những trường hợp quy tắc đoán sai và đề xuất thêm đặc trưng nào có thể giúp.

## Tự kiểm tra

1. Nhãn trong ví dụ thư là gì?
2. Vì sao không nên chỉ kiểm tra mô hình trên ví dụ đã dùng để huấn luyện?
3. Nêu một nguyên nhân làm dự đoán sai hoặc không công bằng.

### Đáp án gợi ý

1. “Rác” hoặc “bình thường”.
2. Vì mô hình đã thấy chúng; tập riêng giúp xem nó xử lý ví dụ mới ra sao.
3. Dữ liệu thiếu nhóm trường hợp, nhãn sai, đặc trưng không phù hợp hoặc dữ liệu huấn luyện quá ít.
