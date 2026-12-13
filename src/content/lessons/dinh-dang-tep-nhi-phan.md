---
title: "Đọc cấu trúc và kiểm tra tệp nhị phân"
summary: "Nhận biết phần đầu tệp, phiên bản, độ dài và dữ liệu trước khi xử lý các byte."
grades: [11]
topic: "Biểu diễn và lưu trữ dữ liệu: tệp nhị phân"
keywords: ["lớp 11", "tệp nhị phân", "byte", "header", "định dạng tệp"]
---

## Sau bài này

- Nêu được những phần thường gặp trong một định dạng tệp có cấu trúc.
- Lần theo cách đọc phần đầu và phần nội dung của một tệp mẫu.
- Giải thích vì sao phải kiểm tra độ dài trước khi dùng dữ liệu đọc được.

## Tệp nhị phân cũng có quy ước

Cả tệp văn bản lẫn tệp nhị phân đều được lưu thành byte. Ứng dụng đọc tệp văn bản bằng cách giải mã byte theo một bảng mã; khi đọc tệp nhị phân, ứng dụng diễn giải các byte theo cấu trúc định dạng đã quy ước. Một tệp ảnh, âm thanh hay trò chơi có thể có **header** ở đầu để cho biết loại dữ liệu, phiên bản hoặc độ dài phần nội dung.

Ta tự đặt một định dạng đồ chơi nhỏ như sau:

```text
2 byte dấu hiệu | 1 byte phiên bản | 1 byte độ dài | các byte dữ liệu
```

Ví dụ theo hệ thập lục phân: 42 49 | 01 | 03 | 0A 14 1E. Hai byte 42 49 là dấu hiệu nhận dạng; 01 là phiên bản; 03 báo có ba byte dữ liệu; ba byte cuối là nội dung. Đây chỉ là ví dụ để học cách đọc cấu trúc, không phải định dạng tệp chuẩn có sẵn.

Một trình đọc an toàn cần kiểm tra lần lượt:

1. Tệp có đủ số byte tối thiểu để đọc header không?
2. Dấu hiệu nhận dạng có đúng định dạng mong đợi không?
3. Phiên bản này có được chương trình hỗ trợ không?
4. Độ dài khai báo có nhỏ hơn hoặc bằng số byte còn lại không?

Nếu tin độ dài do tệp lạ khai báo mà không kiểm tra, chương trình có thể đọc vượt phần dữ liệu, chiếm quá nhiều bộ nhớ hoặc xử lý sai. Đuôi .bin hay .img chỉ là tên; nó không chứng minh nội dung bên trong có cấu trúc hợp lệ.

Định dạng thật còn có thể quy định thứ tự byte khi lưu số nhiều byte, cách nén hoặc mã kiểm tra. Hãy đọc tài liệu định dạng và xử lý dữ liệu không hợp lệ bằng thông báo rõ ràng thay vì tiếp tục như thể tệp chắc chắn đúng.

## Luyện tập: kiểm tra header

Với định dạng mẫu có 4 byte header và trường độ dài dữ liệu:

1. Tệp chỉ có 3 byte. Có nên đọc trường độ dài chưa?
2. Header hợp lệ khai báo 5 byte dữ liệu nhưng tệp chỉ còn 2 byte. Chương trình nên làm gì?
3. Tệp có đúng số byte nhưng phiên bản là 09 trong khi chương trình chỉ hỗ trợ 01. Có nên bỏ qua kiểm tra phiên bản?

### Đáp án gợi ý

1. Không; chưa đủ 4 byte để đọc đủ header.
2. Từ chối tệp hoặc báo dữ liệu bị thiếu; không đọc vượt phần đã có.
3. Không; báo phiên bản chưa hỗ trợ để tránh diễn giải sai cấu trúc.
