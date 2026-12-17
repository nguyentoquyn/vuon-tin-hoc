---
title: "Python – ExceptionGroup: lọc nhiều loại lỗi bất đồng bộ"
summary: "Dùng except* để xử lý nhóm lỗi khác kiểu và vẫn báo lỗi chưa khớp."
grades: [10]
topic: "Xử lý lỗi trong tác vụ bất đồng bộ"
keywords: ["lớp 10","Python","ExceptionGroup","except*"]
---

## Sau bài này
- Nhận biết một exception group có thể chứa nhiều lỗi.
- Dùng except* để xử lý từng nhóm con theo kiểu lỗi.
- Giải thích điều gì xảy ra với lỗi không khớp handler.

## Tách nhóm lỗi theo kiểu

Khi nhiều tác vụ cùng lỗi, báo một ngoại lệ đơn có thể che khuất lỗi còn lại. Python 3.11 bổ sung ExceptionGroup để chứa nhiều ngoại lệ và except* để tách các ngoại lệ phù hợp với từng handler.

~~~python
try:
    raise ExceptionGroup(
        "hai bước cùng lỗi",
        [ValueError("dữ liệu sai"), TypeError("sai kiểu")],
    )
except* ValueError as nhom:
    print("lỗi dữ liệu:", len(nhom.exceptions))
except* TypeError as nhom:
    print("lỗi kiểu:", len(nhom.exceptions))
~~~

Cả hai nhánh đều chạy, mỗi nhánh nhận một nhóm con có một lỗi. Lỗi không khớp handler nào tiếp tục được báo sau các handler. Không trộn except thường và except* trong cùng một try. except* phù hợp để xử lý một số loại lỗi riêng mà vẫn giữ lại các lỗi chưa xử lý.

TaskGroup có thể gom lỗi từ tác vụ con theo cách này. Không nên bắt mọi nhóm rồi bỏ qua: cần ghi nhận, khôi phục hoặc truyền tiếp lỗi phù hợp.

## Luyện tập
1. Với nhóm trong ví dụ, handler except* ValueError nhận lỗi nào?
2. Nếu nhóm còn có OSError mà không có handler tương ứng, điều gì xảy ra?

### Đáp án gợi ý
1. Nhận nhóm con chỉ chứa ValueError("dữ liệu sai").
2. OSError chưa được xử lý tiếp tục được báo sau các handler.

Tham khảo: [Exception groups trong tài liệu Python](https://docs.python.org/3/library/exceptions.html#exception-groups).

Xem [cheatsheet của bài](/cheatsheet/python-exceptiongroup-loc-nhieu-loai-loi/).
---