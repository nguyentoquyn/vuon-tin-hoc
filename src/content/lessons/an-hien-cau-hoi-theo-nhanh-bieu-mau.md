---
title: "Mở câu hỏi phụ theo câu trả lời trong biểu mẫu"
summary: "Xác định điều kiện mở câu hỏi và quy tắc xử lý giá trị cũ khi người điền đổi lựa chọn."
grades: [8]
topic: "Rẽ nhánh và dữ liệu phụ thuộc trong biểu mẫu"
keywords: ["lớp 8","rẽ nhánh","biểu mẫu","câu hỏi phụ"]
---

## Sau bài này

- Viết điều kiện hiện câu hỏi phụ từ một lựa chọn chính.
- Xử lý câu trả lời cũ của nhánh đã đóng để kết quả gửi nhất quán.

## Câu hỏi phụ có hiệu lực dưới một điều kiện

Biểu mẫu có thể hiện những câu cần thiết theo lựa chọn trước. Viết điều kiện rõ cho từng câu phụ. Câu hỏi chỉ cần kiểm tra bắt buộc khi nhánh của nó đang có hiệu lực. Khi người dùng đổi lựa chọn sang nhánh khác, quyết định sẽ xóa giá trị cũ hay giữ tạm để phục hồi nếu người dùng quay lại.

Dù chọn cách nào, dữ liệu gửi cuối chỉ lấy các câu hỏi thuộc nhánh có hiệu lực. Thử thay đổi đáp án chính hai lần và xem bản tóm tắt cuối. Như vậy nhóm phát hiện trường hợp thông tin đã ẩn vẫn bị gửi.

## Ví dụ

Phiếu triển lãm hỏi em có cần giá đỡ không. Chọn “Có” thì hiện câu “Cần bao nhiêu giá?”. Một bạn điền 2 rồi đổi thành “Không”. Khi gửi, số 2 được bỏ qua vì nhánh cần giá đỡ đã đóng.

## Tự luyện

1. Phiếu hỏi có phát nhạc hay không. Câu “Tên tệp âm thanh” cần hiện trong trường hợp nào?
2. Người điền chọn Có và nhập tên tệp, sau đó đổi sang Không. Khi gửi, nên kiểm tra bắt buộc tên tệp ra sao?

### Đáp án gợi ý

1. Chỉ hiện khi người điền chọn Có.
2. Khi chọn Không, nhánh tên tệp đóng và bỏ yêu cầu bắt buộc cho trường đó. Bản gửi bỏ tên tệp đã nhập.
