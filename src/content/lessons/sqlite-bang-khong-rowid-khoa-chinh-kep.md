---
title: "Tổ chức bảng SQLite theo khóa chính ghép với WITHOUT ROWID"
summary: "Cân nhắc bảng WITHOUT ROWID khi khóa chính ghép chính là cách nhận diện và tra cứu bản ghi."
grades: [10]
topic: "Cấu trúc lưu trữ bảng SQLite"
keywords: ["lớp 10", "SQLite", "WITHOUT ROWID", "khóa chính ghép", "rowid"]
---

## Sau bài này

- Mô tả khác biệt giữa khóa rowid mặc định và khóa chính của bảng WITHOUT ROWID.
- Chọn thứ tự cột khóa chính ghép theo kiểu tra cứu thường gặp.
- Nêu giới hạn và trường hợp cần đo trước khi chọn cách tổ chức bảng.

## Khóa hàng mặc định và khóa chính ghép

Hầu hết bảng SQLite thông thường có một khóa số nguyên ngầm tên rowid. Nếu bảng còn có khóa chính ghép không phải một cột INTEGER PRIMARY KEY, SQLite thường giữ hàng theo rowid và dùng cấu trúc chỉ mục bổ sung cho khóa chính. WITHOUT ROWID bỏ khóa hàng ngầm, còn khóa chính trở thành cách tổ chức chính của bảng.

Cách này có thể tiết kiệm chỗ hoặc rút bớt một bước tra cứu khi bảng có khóa chính ghép hay khóa chính không phải số nguyên. Nó không luôn nhanh hơn: bảng phải có khóa chính, không còn cột rowid, và khóa dài hoặc hàng lớn có thể làm cấu trúc kém phù hợp. Thứ tự cột trong khóa ghép cũng ảnh hưởng đến kiểu truy vấn có thể dùng tiền tố khóa. Xem [tài liệu SQLite về WITHOUT ROWID](https://www.sqlite.org/withoutrowid.html).

## Ví dụ: một học sinh chỉ đăng ký một lần trong mỗi lớp

Ứng dụng tra cứu học sinh theo lớp rồi theo mã học sinh. Cặp (ma_lop, ma_hv) là nhận diện tự nhiên của một lượt đăng ký.

    CREATE TABLE DangKy (
      ma_lop TEXT NOT NULL,
      ma_hv TEXT NOT NULL,
      ngay TEXT NOT NULL,
      PRIMARY KEY (ma_lop, ma_hv)
    ) WITHOUT ROWID;

    SELECT ngay
    FROM DangKy
    WHERE ma_lop = '10A' AND ma_hv = 'H03';

Bảng không tạo rowid riêng; khóa ghép là khóa tổ chức bảng. Thứ tự khóa phù hợp với truy vấn lọc theo ma_lop, rồi có thể xét tiếp ma_hv. Nếu thường xuyên tìm chỉ theo ma_hv, tiền tố khóa không bắt đầu bằng ma_hv nên có thể cần chỉ mục phụ riêng. Trước khi đổi một bảng lớn, hãy so sánh bộ nhớ và thời gian trên dữ liệu thực tế.

## Luyện tập

1. Bảng DangKy có thể bỏ PRIMARY KEY mà vẫn khai báo WITHOUT ROWID không?
2. Ứng dụng thường tìm tất cả lớp mà học sinh H03 tham gia. Vì sao khóa (ma_lop, ma_hv) chưa chắc hỗ trợ truy vấn đó như mong muốn?

### Đáp án gợi ý

1. Không. Mọi bảng WITHOUT ROWID phải có khóa chính.
2. Ma_hv đứng sau ma_lop trong khóa ghép; truy vấn chỉ biết ma_hv không cung cấp tiền tố đầu. Có thể cân nhắc chỉ mục bắt đầu bằng ma_hv sau khi đo truy vấn.

Xem [cheatsheet của bài](/cheatsheet/sqlite-bang-khong-rowid-khoa-chinh-kep/).
