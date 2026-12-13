---
title: "Từ mã Python đến kết quả chạy"
summary: "Theo dõi các bước đọc cú pháp, chuẩn bị mã và thực thi khi chạy một chương trình Python."
grades: [10]
topic: "Lập trình và môi trường thực thi"
keywords: ["lớp 10", "Python", "trình thông dịch", "bytecode", "cú pháp", "thực thi"]
---

## Sau bài này

- Phân biệt mã nguồn, bytecode và thao tác thực thi.
- Mô tả đường đi giản lược khi chạy một tệp Python bằng CPython.
- Nhận ra lỗi cú pháp có thể được phát hiện trước khi câu lệnh chạy.

## Chương trình cần được đọc trước khi thực thi

Tệp `.py` là **mã nguồn** do người lập trình viết. Khi chạy `python bai_tap.py`, một cài đặt Python phải đọc mã, kiểm tra cách viết và thực hiện các thao tác. Điều này phức tạp hơn việc “đọc từng dòng như văn bản”.

Ở CPython, một cài đặt Python phổ biến, có thể hình dung luồng giản lược như sau:

~~~text
mã nguồn .py
    ↓ phân tích cú pháp
mã trung gian bytecode
    ↓ máy ảo Python thực hiện
kết quả, hoặc lỗi khi chạy
~~~

Bytecode là dạng lệnh trung gian dành cho máy ảo của cài đặt Python, không phải mã máy phổ quát để mọi bộ xử lý chạy trực tiếp. Một số cài đặt có thể dùng cơ chế khác; sơ đồ trên mô tả CPython ở mức khái quát, không phải quy tắc bắt buộc cho mọi Python.

Nếu thiếu dấu hai chấm ở cuối dòng `if`, bộ phân tích cú pháp có thể báo lỗi trước khi phần thân chương trình bắt đầu chạy. Nếu cú pháp hợp lệ nhưng chương trình lấy phần tử vượt khỏi danh sách, lỗi xảy ra trong lúc chạy. Nếu chương trình chạy hết nhưng tính sai tổng, đó là lỗi logic. Ba tình huống này cần cách kiểm tra khác nhau.

## Thử quan sát các giai đoạn

Chạy một tệp hợp lệ:

~~~python
so = 3
print(so * 2)
~~~

Máy in kết quả 6. Nếu sửa thành `print(so * 2` và chạy lại, chương trình không thể phân tích biểu thức chưa đóng ngoặc. Nếu thay thành `print(ds[4])` mà `ds` chỉ có hai phần tử, cú pháp vẫn hợp lệ nhưng có thể phát sinh lỗi khi thao tác.

Tệp bytecode được lưu tạm nếu có không phải bản thay thế đáng tin cậy cho mã nguồn. Khi học, em chỉ cần tập trung vào mã `.py`, thông báo lỗi và kết quả chương trình.

## Luyện tập

Phân loại dấu hiệu chính trong từng trường hợp:

1. Thiếu dấu ngoặc đóng, chương trình báo `SyntaxError`.
2. Chia một số cho 0 trong lúc chạy.
3. Chương trình chạy và in 12 dù đáp án đúng phải là 10.

### Đáp án gợi ý

1. Lỗi cú pháp, phát hiện khi phân tích mã.
2. Lỗi khi chạy, phát sinh trong lúc thực hiện phép chia.
3. Lỗi logic, chương trình có thể hoàn tất nhưng cách giải sai.
