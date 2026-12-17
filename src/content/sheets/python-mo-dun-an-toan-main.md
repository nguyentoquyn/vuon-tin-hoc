---
title: "Tra nhanh – Viết mô-đun Python nhập được mà không tự chạy"
summary: "Giữ phần chạy thử tách khỏi các hàm được tái sử dụng qua import."
grades: [10]
topic: "Mô-đun Python và điểm vào chương trình"
keywords: ["lớp 10", "Python", "import", "__main__"]
lesson: "python-mo-dun-an-toan-main"
---

```python
def chay():
    print("Ví dụ")

if __name__ == "__main__":
    chay()
```

- Chạy trực tiếp: `__name__ == "__main__"`.
- Được nhập: `__name__` là tên mô-đun.
- Đặt lệnh chạy thử trong điều kiện; để hàm dùng chung ở ngoài.

Ôn [bài mô-đun Python nhập an toàn](/bai-hoc/python-mo-dun-an-toan-main/).
