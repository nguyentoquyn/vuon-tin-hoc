---
title: "Tra nhanh – Python – Viết iterable có thể duyệt lại và iterator giữ vị trí"
summary: "Tạo iterator mới khi bắt đầu một lượt và trả từng giá trị cho đến hết."
grades: [12]
topic: "Lập trình hướng đối tượng bằng Python"
keywords: ["lớp 12","Python","iterator","iterable","__iter__","__next__","StopIteration"]
lesson: "python-tu-cai-iterator-va-iterable"
---

## Vòng đời một lượt duyệt

- **Iterable** cho phép gọi `iter(obj)`.
- **Iterator** có `__next__` để trả giá trị kế tiếp.
- **Iterator.__iter__** trả lại chính đối tượng đó.
- **Iterable có thể duyệt lại** tạo iterator mới khi bắt đầu lượt.
- **StopIteration** đánh dấu hết dữ liệu.
- **Trạng thái vị trí** thuộc iterator để các lượt duyệt độc lập.

Ôn [bài học đầy đủ](/bai-hoc/python-tu-cai-iterator-va-iterable/).
