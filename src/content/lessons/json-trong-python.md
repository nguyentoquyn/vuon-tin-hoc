---
title: "Lưu trạng thái ứng dụng vào tệp JSON"
summary: "Dùng json.dump và json.load để lưu tiến độ đơn giản rồi khôi phục khi chương trình mở lại."
grades: [10]
topic: "Lập trình cơ bản"
keywords: ["lớp 10", "Python", "JSON", "lưu trạng thái", "json.dump", "json.load"]
---

## Sau bài này

- Phân biệt json.dump/json.load với json.dumps/json.loads.
- Lưu từ điển trạng thái ứng dụng vào tệp UTF-8 rồi đọc lại.
- Nhận ra JSON là văn bản thường, không thích hợp để cất bí mật.

## Giữ tiến độ sau khi đóng chương trình

Biến trong bộ nhớ thường mất khi ứng dụng kết thúc. Một trò chơi nhỏ có thể cần giữ điểm cao, màn đang mở hoặc âm lượng. JSON phù hợp với trạng thái đơn giản gồm các giá trị như số, chuỗi, danh sách và từ điển.

~~~python
import json
from pathlib import Path

duong_dan = Path("trang_thai.json")
trang_thai = {
    "diem_cao": 120,
    "man_da_mo": 3,
    "am_luong": 7,
}

with duong_dan.open("w", encoding="utf-8") as tep:
    json.dump(trang_thai, tep, ensure_ascii=False, indent=2)
~~~

json.dump nhận dữ liệu Python và một tệp đang mở để ghi. Dùng encoding UTF-8 để lưu văn bản Unicode; ensure_ascii=False giúp chữ tiếng Việt dễ đọc nếu tệp được mở bằng trình soạn thảo.

## Đọc lại khi ứng dụng khởi động

~~~python
with duong_dan.open("r", encoding="utf-8") as tep:
    trang_thai = json.load(tep)

assert trang_thai["diem_cao"] == 120
~~~

json.load đọc từ một đối tượng tệp. Trong khi đó, json.loads phân tích một chuỗi đã có trong bộ nhớ. Khi chạy lần đầu, tệp có thể chưa tồn tại; ứng dụng thường dùng trạng thái mặc định. Tệp cũng có thể bị hỏng, nên cần báo lỗi dễ hiểu thay vì âm thầm ghi đè dữ liệu.

~~~python
def doc_trang_thai(duong_dan):
    try:
        with duong_dan.open("r", encoding="utf-8") as tep:
            return json.load(tep)
    except FileNotFoundError:
        return {"diem_cao": 0, "man_da_mo": 1, "am_luong": 5}
    except json.JSONDecodeError as loi:
        raise ValueError("Tệp trạng thái không phải JSON hợp lệ") from loi
~~~

## Giới hạn cần nhớ

Tệp JSON là văn bản thường. Không lưu mật khẩu, mã truy cập hoặc dữ liệu nhạy cảm trong đó. Chỉ đọc đường dẫn mà ứng dụng dự kiến sử dụng; không lấy tên tệp tùy ý từ nguồn không tin cậy. JSON cũng chỉ bảo toàn các kiểu dữ liệu được định nghĩa trong định dạng: ví dụ tuple Python sẽ trở thành list khi đọc lại.

## Thực hành và tự kiểm tra

Thiết kế từ điển trạng thái cho trò chơi đoán số, gồm điểm cao và số lượt chơi. Nêu thao tác dùng để lưu và thao tác dùng để đọc.

1. Hàm nào ghi dữ liệu trực tiếp vào tệp đang mở?
2. Hàm nào đọc dữ liệu trực tiếp từ tệp đang mở?
3. Vì sao không lưu mật khẩu người chơi trong tệp JSON?

### Đáp án gợi ý

1. json.dump(data, tep).
2. json.load(tep).
3. Tệp là văn bản thường; người mở được tệp có thể đọc nội dung.
