---
title: "Python – Async generator: đọc luồng dữ liệu từng phần"
summary: "Dùng async for để xử lý từng mục ngay khi dữ liệu bất đồng bộ sẵn sàng."
grades: [10]
topic: "Luồng dữ liệu bất đồng bộ trong Python"
keywords: ["lớp 10","Python","async generator","async for","stream"]
---

## Sau bài này
- Phân biệt generator thường với async generator.
- Dùng await và yield trong cùng một hàm async def.
- Duyệt dữ liệu bất đồng bộ bằng async for.

## Chờ nguồn dữ liệu rồi mới trả từng mục

Hàm async def có yield là async generator. Khi chạy async for, Python yêu cầu phần tử tiếp theo theo cách bất đồng bộ; nguồn có thể cần chờ I/O trước khi trả mục đó.

~~~python
async def doc_dong(reader):
    while True:
        dong = await reader.readline()
        if not dong:
            return
        yield dong

async def hien_thi(reader):
    async for dong in doc_dong(reader):
        print(dong.decode("utf-8").rstrip())
~~~

Mỗi lần reader.readline() có thể chờ mạng hoặc luồng. Sau đó yield trả một dòng cho vòng lặp; chương trình không cần gom toàn bộ nội dung vào danh sách trước khi xử lý. Điều này giảm bộ nhớ trung gian, nhưng không làm nguồn nhanh hơn và không tự chạy tính toán CPU song song.

Nếu generator sở hữu tài nguyên riêng và vòng lặp có thể dừng sớm, cần đóng generator có chủ đích, chẳng hạn dùng contextlib.aclosing hoặc gọi aclose() theo đúng vòng đời tài nguyên.

## Luyện tập
1. Vì sao dùng async for thay vì vòng for thường để duyệt async generator?
2. Async generator có tạo sẵn toàn bộ dòng trong bộ nhớ trước khi trả dòng đầu không?

### Đáp án gợi ý
1. Việc lấy phần tử tiếp theo có thể cần await, nên vòng lặp phải biết chờ bất đồng bộ.
2. Không. Nó lấy và trả từng dòng theo yêu cầu.

Tham khảo: [Hàm async generator trong tài liệu Python](https://docs.python.org/3/reference/expressions.html#asynchronous-generator-functions).

Xem [cheatsheet của bài](/cheatsheet/python-async-generator-doc-lan-luot-du-lieu/).
---