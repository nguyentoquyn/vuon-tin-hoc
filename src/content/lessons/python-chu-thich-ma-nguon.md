---
title: "Viết chú thích giúp người khác hiểu mã Python"
summary: "Dùng chú thích ngắn để giải thích mục đích hoặc giả định mà các lệnh chưa tự nói rõ."
grades: [6]
topic: "Đọc và trình bày chương trình Python"
keywords: ["lớp 6", "Python", "chú thích mã", "đọc mã", "giả định"]
---

## Sau bài này

- Nhận ra chú thích Python bắt đầu bằng dấu #.
- Phân biệt chú thích có ích với câu chỉ lặp lại điều lệnh đã nói rõ.
- Cập nhật chú thích khi quy tắc của chương trình thay đổi.

## Chú thích dành cho người đọc mã

Python bỏ qua phần từ dấu # đến hết dòng khi chạy chương trình. Chú thích giúp người đọc hiểu vì sao một bước có mặt, quy tắc nào đang được dùng hoặc giả định cần nhớ. Chú thích tốt không thay thế việc đặt tên rõ ràng và viết lệnh dễ đọc.

Chú thích như “tăng biến lên 1” ngay cạnh dòng đã viết điều đó thường không thêm thông tin. Chú thích có thể hữu ích hơn khi giải thích lý do, chẳng hạn “không cộng ngày chưa có số đo để tránh coi ô trống là 0”. Nếu chương trình thay đổi, chú thích cũ cũng cần được sửa hoặc xóa.

## Ví dụ: đếm lần đo hợp lệ

    so_lan_do = 0
    for gia_tri in [18, None, 21]:
        # Bỏ lượt chưa có số đo; None không có nghĩa là 0 độ.
        if gia_tri is not None:
            so_lan_do = so_lan_do + 1

Chú thích giải thích quyết định bỏ qua None. Nếu sau này quy ước dữ liệu đổi, người sửa mã biết cần kiểm tra lại cả chú thích.

## Luyện tập

1. Chú thích nào có ích hơn: “cộng 1 vào biến” hay “chỉ đếm lượt có số đo, không tính ô trống”? Vì sao?
2. Viết một chú thích cho quy tắc chương trình bỏ qua giá trị chưa biết.
3. Chương trình đổi từ “đếm độ đo được” sang “đếm mọi ngày trong lịch”. Chú thích cũ còn đúng không?

### Đáp án gợi ý

1. “Chỉ đếm lượt có số đo, không tính ô trống” hữu ích hơn vì giải thích mục đích và giả định.
2. Ví dụ: “Bỏ qua ngày chưa đo; không thay số đo thiếu bằng 0.”
3. Cần xem lại và cập nhật hoặc bỏ chú thích nếu quy tắc mới không còn bỏ qua ngày.
