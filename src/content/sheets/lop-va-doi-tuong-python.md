---
title: "Tra nhanh – Lớp và đối tượng Python"
summary: "Lớp mô tả trạng thái và hành vi; mỗi đối tượng giữ dữ liệu riêng."
grades: [10]
topic: "Lập trình cơ bản"
keywords: ["lớp 10", "Python", "class", "__init__", "self"]
lesson: "lop-va-doi-tuong-python"
---

## Khung tối thiểu

~~~python
class BoDem:
    def __init__(self, bat_dau=0):
        self.gia_tri = bat_dau

    def tang(self):
        self.gia_tri += 1
~~~

- class khai báo khuôn.
- __init__ khởi tạo trạng thái khi tạo đối tượng.
- self là đối tượng nhận lời gọi phương thức.
- Mỗi lần gọi BoDem(...) tạo đối tượng có thuộc tính riêng.

Ôn [bài Lớp và đối tượng Python](/bai-hoc/lop-va-doi-tuong-python/).
