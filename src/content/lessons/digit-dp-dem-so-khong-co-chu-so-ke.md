---
title: "Digit DP: đếm số không có chữ số kề giống nhau"
summary: "Đếm các số không vượt quá giới hạn mà không phải liệt kê lần lượt từng số."
grades: [10]
topic: "Quy hoạch động theo chữ số"
keywords: ["lớp 10","digit DP","chữ số","quy hoạch động"]
---

## Sau bài này
- Dùng các chữ số của giới hạn trên để duyệt mọi số nhỏ hơn hoặc bằng nó.
- Theo dõi chữ số trước, việc đã bắt đầu viết số và việc còn bị giới hạn.
- Giải thích cách bỏ qua các số 0 thêm ở đầu.

## Ghi trạng thái thay vì liệt kê từng số

Giả sử cần đếm các số từ 0 đến N sao cho hai chữ số liền nhau khác nhau. Nếu N rất lớn, không thể thử từng số. Digit DP xây đáp án từ trái sang phải theo các chữ số của N.

Một trạng thái có thể ghi: vị trí đang điền, chữ số ngay trước, số đã bắt đầu chưa và tiền tố hiện tại có còn bằng tiền tố của N không. Chọn chữ số tiếp theo từ 0 đến giới hạn cho phép. Nếu số đã bắt đầu và chữ số mới bằng chữ số trước, bỏ lựa chọn đó. Các số 0 ở đầu chưa phải chữ số của số đang đếm, nên không dùng chúng để so với chữ số trước.

Ví dụ đếm từ 0 đến 25. Hai số duy nhất bị loại là 11 và 22, vì mỗi số có hai chữ số kề nhau giống nhau. Vậy có 24 số hợp lệ trong 26 số từ 0 đến 25. Cách duyệt không tạo danh sách 26 số: trạng thái ở mỗi vị trí gộp các tiền tố có cùng thông tin cần thiết.

Điều kiện “không có hai chữ số kề giống nhau” là một ví dụ. Bài khác có thể cần trạng thái tổng chữ số, số lần xuất hiện hoặc phần dư. Trạng thái phải giữ đủ thông tin để quyết định chữ số kế tiếp; giữ thiếu thông tin có thể gộp nhầm hai tiền tố cho kết quả khác nhau.

## Luyện tập
1. Có bao nhiêu số từ 0 đến 12 không có hai chữ số kề nhau giống nhau?
2. Vì sao các số 0 thêm ở đầu, như cách viết 007 cho số 7, không nên bị so với chữ số kế bên?

### Đáp án gợi ý
1. Có 12 số: trong 0 đến 12 chỉ có 11 bị loại.
2. Các số 0 đầu chỉ đệm cho đủ độ dài, không thuộc biểu diễn chuẩn của số 7. Nếu tính chúng như chữ số thật, số 7 có thể bị loại sai khi giới hạn có nhiều chữ số.

Xem [cheatsheet của bài](/cheatsheet/digit-dp-dem-so-khong-co-chu-so-ke/).
---