---
title: "Tra nhanh – SQLite – Dùng khóa chính ghép với WITHOUT ROWID"
summary: "Dùng khóa chính làm cấu trúc hàng khi khóa tự nhiên phù hợp với kiểu tra cứu."
grades: [10]
topic: "Cấu trúc lưu trữ bảng SQLite"
keywords: ["lớp 10", "SQLite", "WITHOUT ROWID", "PRIMARY KEY", "cheatsheet"]
lesson: "sqlite-bang-khong-rowid-khoa-chinh-kep"
---

    CREATE TABLE DangKy (
      ma_lop TEXT NOT NULL,
      ma_hv TEXT NOT NULL,
      ngay TEXT NOT NULL,
      PRIMARY KEY (ma_lop, ma_hv)
    ) WITHOUT ROWID;

- WITHOUT ROWID bỏ khóa hàng ngầm và dùng khóa chính làm cấu trúc chính của bảng.
- Bảng kiểu này bắt buộc có PRIMARY KEY.
- Có thể hợp với khóa chính ghép hoặc khóa không phải số nguyên; lợi ích phụ thuộc dữ liệu.
- Thứ tự cột trong khóa ghép quan trọng; các truy vấn theo tiền tố khóa thường phù hợp hơn.
- Không dùng được các hành vi gắn với rowid, như AUTOINCREMENT.
- Đo không gian và tốc độ trước khi chọn; khóa dài hoặc hàng lớn có thể làm lợi ích biến mất.

Ôn [bài Tổ chức bảng SQLite theo khóa chính ghép với WITHOUT ROWID](/bai-hoc/sqlite-bang-khong-rowid-khoa-chinh-kep/).
