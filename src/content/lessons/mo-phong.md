---
title: "Mô phỏng để tìm hiểu một hệ thống"
summary: "Dùng mô hình máy tính với giả định đơn giản để quan sát điều gì thay đổi khi điều kiện đầu vào đổi."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: mô phỏng"
keywords: ["lớp 12", "mô phỏng", "mô hình", "giả định", "dữ liệu"]
---

## Sau bài này

- Phân biệt được mô hình mô phỏng với hệ thống thật.
- Chạy được các kịch bản bằng cùng một quy tắc cập nhật.
- Nêu được giả định nào làm kết quả mô phỏng khác thực tế.

## Mô hình là phiên bản giản lược

Mô phỏng dùng máy tính hoặc bảng bước để biểu diễn một phần của hệ thống, nhằm quan sát kết quả khi điều kiện đầu vào thay đổi. Vì không thể đưa mọi chi tiết đời thật vào mô hình, người tạo cần chọn **giả định** và ghi rõ chúng.

Mô phỏng không tự động đúng chỉ vì chạy ra con số. Ta cần kiểm tra quy tắc, so sánh với trường hợp đã biết và hiểu mô hình không thể trả lời câu hỏi nào.

## Ví dụ: số dư quỹ lớp

Giả sử quỹ đầu có 500 000 đồng. Mỗi tuần thu 20 000 đồng và chi 8 000 đồng. Quy tắc cập nhật là:

```text
số_dư_mới = số_dư_cũ + tiền_thu - tiền_chi
```

Mỗi tuần số dư tăng `20 000 - 8 000 = 12 000` đồng. Sau 6 tuần, số dư là `500 000 + 6 × 12 000 = 572 000` đồng.

Nếu chi 15 000 đồng mỗi tuần, số dư cuối là `500 000 + 6 × (20 000 - 15 000) = 530 000`. Nếu chi 25 000 đồng mỗi tuần, số dư còn `470 000`. Cả ba kết quả dùng cùng quy tắc, chỉ thay đầu vào “tiền chi”.

Mô hình này giả định khoản thu và chi giống nhau mỗi tuần, không có khoản thu hoặc chi bất ngờ và mọi người đóng đúng hạn. Thực tế có thể khác; mô phỏng chỉ trả lời câu hỏi trong những giả định đã đặt.

## Thiết kế một mô phỏng có thể kiểm tra

1. Nêu câu hỏi cần tìm hiểu.
2. Chọn các biến cần theo dõi và dữ liệu bắt đầu.
3. Viết quy tắc cập nhật.
4. Thử một trường hợp đơn giản có thể tính tay.
5. Thay một đầu vào mỗi lần để so sánh kịch bản.
6. Ghi giả định và giới hạn.

Thay nhiều yếu tố cùng lúc khiến ta khó biết yếu tố nào làm kết quả đổi.

## Thực hành: sáu tuần, ba kịch bản

Lập bảng tuần, số dư đầu, tiền thu, tiền chi và số dư cuối. Chạy kịch bản chi 8 000, 15 000 và 25 000 đồng/tuần. Kiểm tra tuần đầu tính tay rồi cho bảng tiếp tục sáu tuần. Ghi ít nhất một việc mô hình không tính, chẳng hạn khoản chi phát sinh.

## Tự kiểm tra

1. Mô phỏng dùng để làm gì?
2. Nếu tiền chi tăng còn tiền thu giữ nguyên, số dư cuối thay đổi thế nào?
3. Vì sao phải ghi giả định của mô hình?

### Đáp án gợi ý

1. Khám phá một hệ thống bằng mô hình giản lược và thử các điều kiện khác nhau.
2. Số dư tăng chậm hơn hoặc giảm.
3. Để người đọc biết kết quả áp dụng trong điều kiện nào và mô hình bỏ qua điều gì.
