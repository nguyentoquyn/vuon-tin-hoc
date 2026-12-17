---
title: "Python – Quản lý đường dẫn tệp bằng pathlib"
summary: "Tạo và kiểm tra đường dẫn Python theo cách rõ ràng, ít phụ thuộc vào dấu phân cách của hệ điều hành."
grades: [10]
topic: "Đường dẫn tệp di động trong Python"
keywords: ["lớp 10","Python","pathlib","đường dẫn","tệp"]
---

## Mục tiêu

- Tạo đường dẫn bằng các thành phần thư mục thay vì nối chuỗi thủ công.
- Tìm tệp dữ liệu tương đối với vị trí chương trình.
- Phân biệt đường dẫn với nội dung tệp.

## Giải thích

Đường dẫn mô tả nơi tìm một tệp. Dấu gạch chéo, thư mục hiện hành và cách viết đường dẫn tuyệt đối có thể khác giữa các hệ điều hành. Trong Python, lớp **Path** của thư viện chuẩn giúp ghép và kiểm tra đường dẫn theo nền tảng đang chạy.

Một đường dẫn tương đối được tính từ thư mục hiện hành của tiến trình; thư mục đó có thể thay đổi tùy cách mở chương trình. Nếu dữ liệu đi cùng mã nguồn, có thể lấy thư mục của tệp Python bằng __file__ rồi ghép phần còn lại. Luôn kiểm tra tệp tồn tại và xử lý trường hợp thiếu thay vì giả định.

## Ví dụ

~~~python
from pathlib import Path

thu_muc_du_an = Path(__file__).parent
tep = thu_muc_du_an / "data" / "scores.txt"

if tep.exists():
    noi_dung = tep.read_text(encoding="utf-8")
    print(noi_dung)
else:
    print("Chưa có tệp điểm.")
~~~

Toán tử / ở đây ghép các phần đường dẫn; nó không mở tệp. read_text mới đọc nội dung.

## Luyện tập

1. Vì sao Path("data") / "scores.txt" dễ dùng trên nhiều hệ điều hành hơn tự thêm dấu gạch chéo?
2. Nếu dữ liệu nằm cạnh tệp Python, biểu thức nào tìm thư mục chứa mã?
3. Điều gì cần làm nếu tệp chưa tồn tại?

## Đáp án gợi ý

1. pathlib chọn cách ghép đường dẫn phù hợp với hệ điều hành.
2. Path(__file__).parent.
3. Kiểm tra exists() hoặc bắt lỗi phù hợp rồi báo rõ, không tiếp tục đọc như thể tệp đã có.

