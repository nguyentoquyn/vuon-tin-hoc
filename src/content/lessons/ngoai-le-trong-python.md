---
title: "Bắt và xử lý ngoại lệ trong Python"
summary: "Xử lý lỗi dự kiến ở đúng nơi để chương trình báo dễ hiểu và tiếp tục an toàn."
grades: [10]
topic: "Lập trình cơ bản"
keywords: ["lớp 10", "Python", "ngoại lệ", "try", "except", "ValueError"]
---

## Sau bài này

- Nhận ra một phép chuyển đổi có thể phát sinh ngoại lệ.
- Dùng try và except để xử lý loại lỗi dự kiến.
- Tránh bắt mọi lỗi bằng một nhánh quá rộng.

## Lỗi có thể dự đoán

Nếu chương trình gọi int("mười"), Python phát sinh ValueError. Để báo cho người dùng dễ hiểu hơn, đặt thao tác chuyển đổi trong try, rồi bắt đúng ValueError:

~~~python
def doc_so_nguyen(chuoi):
    try:
        return int(chuoi)
    except ValueError:
        return None


assert doc_so_nguyen("27") == 27
assert doc_so_nguyen("mười") is None
~~~

Một phiên bản hỏi nhập có thể kiểm tra kết quả None rồi yêu cầu nhập lại. Trong ứng dụng thật, hãy giữ giá trị lỗi và thông báo rõ để người dùng biết cách sửa.

## Đặt try vừa đủ hẹp

~~~python
try:
    diem = float(text)
except ValueError:
    thong_bao = "Hãy nhập một số, ví dụ 8.5"
else:
    if 0 <= diem <= 10:
        thong_bao = "Điểm hợp lệ"
    else:
        thong_bao = "Điểm cần nằm từ 0 đến 10"
~~~

else chạy khi chuyển đổi thành công. Việc kiểm tra miền giá trị vẫn cần thiết: 99 chuyển được thành số nhưng không phải điểm hợp lệ theo quy ước này. Không dùng except trống để che mọi lỗi, vì khi đó lỗi lập trình khác cũng có thể bị bỏ qua.

## Thực hành và tự kiểm tra

Viết hàm đổi văn bản thành số thực. Hàm cần trả về số nếu chuyển đổi được, và thông báo “không phải số” nếu gặp ValueError.

1. Lỗi nào phát sinh khi chuyển "8.25" bằng int?
2. Vì sao "99" không gây ValueError nhưng vẫn có thể là dữ liệu không hợp lệ?
3. Vì sao không nên bắt tất cả ngoại lệ bằng except?

### Đáp án gợi ý

1. ValueError, vì văn bản có phần thập phân.
2. Chuyển được thành số nguyên, nhưng còn phải kiểm tra quy tắc miền điểm.
3. Vì có thể vô tình che lỗi do chương trình viết sai, khiến nguyên nhân khó tìm.
