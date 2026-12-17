---
title: "Python – Gọi chương trình ngoài an toàn bằng subprocess"
summary: "Truyền lệnh và đối số thành danh sách để tránh diễn giải chuỗi qua shell."
grades: [10]
topic: "Tự động hóa an toàn trong Python"
keywords: ["lớp 10", "Python", "subprocess", "an toàn"]
---

## Sau bài này

- Gọi một chương trình ngoài bằng `subprocess.run`.
- Truyền tên chương trình và đối số thành danh sách riêng.
- Nhận biết rủi ro khi đưa dữ liệu chưa tin cậy vào shell.

## Tách lệnh khỏi dữ liệu

Python có thể chạy công cụ bên ngoài như một tiến trình riêng. Khi truyền đối số dưới dạng danh sách, hệ điều hành nhận từng phần riêng biệt. Tránh `shell=True` khi không cần, đặc biệt nếu dữ liệu có thể đến từ người khác.

```python
import subprocess
import sys

ket_qua = subprocess.run(
    [sys.executable, "--version"],
    check=True,
    capture_output=True,
    text=True,
)
print((ket_qua.stdout or ket_qua.stderr).strip())
```

`check=True` làm chương trình báo lỗi nếu lệnh kết thúc với mã khác 0. Không chạy lệnh tùy ý từ thông báo, biểu mẫu hay tệp lạ; chỉ gọi chương trình và đối số đã định nghĩa rõ. Kết quả ngoài vẫn cần kiểm tra trước khi sử dụng.

## Tự luyện

Vì sao nên truyền ` ["chương_trình", tham_so] ` thay vì ghép thành một chuỗi shell có dữ liệu người dùng?

### Đáp án gợi ý

Danh sách giữ lệnh và đối số tách biệt, tránh một phần dữ liệu bị shell diễn giải như cú pháp hoặc lệnh khác.
