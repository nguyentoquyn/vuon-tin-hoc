---
title: "Dùng tham số để truy vấn SQL an toàn"
summary: "Truyền dữ liệu người dùng riêng khỏi câu lệnh SQL để tránh ghép chuỗi không an toàn."
grades: [11]
topic: "Chuyên đề lựa chọn Tin học ứng dụng: cơ sở dữ liệu"
keywords: ["lớp 11", "SQL", "truy vấn tham số", "placeholder", "SQL injection", "bảo mật"]
---

## Sau bài này

- Phân biệt giá trị dữ liệu với phần cấu trúc của câu SQL.
- Dùng placeholder và tham số trong ví dụ SQLite.
- Nhận ra vì sao không nên ghép trực tiếp đầu vào vào câu truy vấn.

## Giá trị không phải là câu lệnh

Ứng dụng có thể cần tìm thành viên theo mã do người dùng nhập. Nếu ghép trực tiếp chuỗi đó vào SQL, ký tự nhập vào có thể bị hiểu thành một phần câu lệnh. Đây là một dạng lỗ hổng **SQL injection**.

Với thư viện `sqlite3`, dùng dấu `?` làm chỗ giữ chỗ và truyền giá trị ở đối số riêng:

```python
def tim_thanh_vien(conn, ma_tv):
    return conn.execute(
        "SELECT ma_tv, ten_hien_thi FROM ThanhVien WHERE ma_tv = ?",
        (ma_tv,),
    ).fetchall()
```

`sqlite3` gửi câu lệnh và giá trị tách biệt; nội dung `ma_tv` được xem là dữ liệu cần so sánh. Với một tham số, `(ma_tv,)` cần dấu phẩy để Python tạo tuple một phần tử.

## Không nối chuỗi đầu vào vào SQL

Đừng viết dạng:

```python
sql = "SELECT * FROM ThanhVien WHERE ma_tv = '" + ma_tv + "'"
```

Khi dữ liệu chứa dấu nháy hoặc ký hiệu đặc biệt, ghép chuỗi có thể làm đổi ý nghĩa truy vấn. Placeholder an toàn xử lý việc thoát giá trị theo thư viện cơ sở dữ liệu.

Tên bảng, tên cột và chiều sắp xếp là cấu trúc SQL, không phải giá trị thông thường để truyền vào placeholder. Nếu cần chọn cột động, dùng danh sách cho phép đã viết sẵn trong chương trình; không chèn nguyên văn lựa chọn tùy ý từ người dùng.

## Luyện tập

Với bảng giả `ThanhVien`, viết truy vấn tìm một mã thành viên bằng placeholder. Giải thích điều gì xảy ra nếu người dùng nhập chuỗi `x' OR '1'='1`.

1. Giá trị tham số được truyền ở đâu trong ví dụ `sqlite3`?
2. Vì sao ghép trực tiếp `ma_tv` vào câu SQL nguy hiểm?
3. Có truyền tên cột tùy ý bằng dấu `?` được không?

### Đáp án gợi ý

1. Trong tuple thứ hai của `conn.execute`.
2. Đầu vào có thể bị diễn giải như một phần cú pháp truy vấn.
3. Không; placeholder dành cho giá trị. Tên cột động cần danh sách cho phép.
