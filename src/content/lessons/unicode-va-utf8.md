---
title: "Unicode và UTF-8 giữ đúng chữ tiếng Việt"
summary: "Phân biệt ký tự với các byte lưu trữ và chọn cách đọc ghi văn bản nhất quán."
grades: [10]
topic: "Biểu diễn dữ liệu văn bản"
keywords: ["lớp 10", "Unicode", "UTF-8", "mã hóa văn bản", "byte", "tiếng Việt"]
---

## Sau bài này

- Phân biệt mã ký tự với cách mã hóa ký tự thành byte.
- Giải thích vì sao một chữ có thể chiếm nhiều byte UTF-8.
- Đọc và ghi tệp văn bản với cách mã hóa được chỉ rõ.

## Ký tự và byte là hai lớp khác nhau

Máy tính lưu dữ liệu dưới dạng byte. **Unicode** gán một mã số cho mỗi ký tự trong một hệ thống chữ viết rộng; **UTF-8** là một cách mã hóa các mã đó thành byte. Với văn bản ASCII thông dụng, mỗi ký tự được mã hóa bằng một byte. Nhiều chữ có dấu tiếng Việt cần nhiều byte hơn.

Trong Python:

~~~python
chu = "ế"
print(len(chu))                    # 1 ký tự trong chuỗi Python này
print(len(chu.encode("utf-8")))    # 3 byte UTF-8
~~~

Kết quả không mâu thuẫn: `len(chu)` đếm phần tử ký tự trong chuỗi; phép `encode` chuyển sang byte, nên độ dài được tính theo số byte. Với biểu tượng ghép từ nhiều mã Unicode, số phần tử chuỗi cũng có thể khác số “ký tự nhìn thấy” mà người đọc cảm nhận.

## Chọn cùng một cách mã hóa khi ghi và đọc

Khi chương trình ghi văn bản thành byte, nó **mã hóa**. Khi đọc byte để tạo lại văn bản, nó **giải mã**. Hai bên cần dùng cách mã hóa phù hợp và thống nhất. Nếu mở byte UTF-8 bằng cách giải mã khác, chữ có dấu có thể biến thành ký tự lạ hoặc báo lỗi.

~~~python
chu = "Tin học thật vui!"
with open("loi_chao.txt", "w", encoding="utf-8") as tep:
    tep.write(chu)

with open("loi_chao.txt", "r", encoding="utf-8") as tep:
    doc_lai = tep.read()
~~~

Ghi rõ `encoding="utf-8"` giúp ý định của chương trình rõ ràng và nhất quán giữa các máy. Khi dữ liệu đi qua giao diện web, tệp hoặc API, cần biết nó đang là chuỗi hay byte và cách chuyển đổi ở từng ranh giới.

## Luyện tập

Một chương trình nhận chuỗi `"ế"` rồi mã hóa UTF-8.

1. `len(chu)` là bao nhiêu trong ví dụ này?
2. Số byte sau khi mã hóa là bao nhiêu?
3. Vì sao cần nêu rõ encoding khi mở tệp văn bản?

### Đáp án gợi ý

1. Bằng 1.
2. Bằng 3 byte trong UTF-8.
3. Để chương trình giải mã byte nhất quán, tránh chữ tiếng Việt bị sai hoặc không đọc được.
