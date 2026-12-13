---
title: "Tìm trong văn bản bằng SQLite FTS5"
summary: "Dùng bảng tìm kiếm toàn văn để tìm tài liệu theo từ và cụm từ đã được tách token."
grades: [10]
topic: "Tìm kiếm toàn văn trong SQLite"
keywords: ["lớp 10", "SQLite", "FTS5", "tìm kiếm văn bản", "MATCH"]
---

## Sau bài này

- Phân biệt tìm theo token với tìm chuỗi con tùy ý.
- Tạo bảng FTS5 và viết điều kiện MATCH cho từ khóa.
- Nhận ra FTS5 cần có trong bản SQLite đang sử dụng.

## Khi cần tìm trong nội dung

Điều kiện LIKE với mẫu bắt đầu bằng phần trăm thường phải xét nhiều văn bản. FTS5 là mô-đun bảng ảo của SQLite, tạo cấu trúc tìm kiếm toàn văn trên các cột chữ. Bộ tách token biến văn bản thành các đơn vị tìm kiếm. Với cấu hình mặc định, có thể tìm tài liệu chứa các từ riêng lẻ hoặc một cụm từ; dấu ngoặc kép trong biểu thức MATCH đánh dấu cụm từ.

FTS5 tìm theo token sau khi tách chữ, không mặc định tìm mọi chuỗi con ở giữa một từ. Nếu cần tìm chuỗi con tùy ý, phải chọn cách tìm khác hoặc cấu hình tokenizer phù hợp, chẳng hạn tokenizer trigram. FTS5 có trong SQLite từ phiên bản 3.9.0, nhưng tùy cách đóng gói mà mô-đun có thể không được bật; nếu không có, lệnh tạo bảng ảo sẽ báo không có mô-đun fts5. Xem [tài liệu FTS5 của SQLite](https://www.sqlite.org/fts5.html).

## Ví dụ: tìm tài liệu nói về robot và Python

Giả sử thư viện SQLite có FTS5. Bảng dưới đây tự lưu nội dung và lập chỉ mục hai cột chữ.

    CREATE VIRTUAL TABLE BaiDoc USING fts5(tieu_de, noi_dung);

    INSERT INTO BaiDoc(tieu_de, noi_dung) VALUES
      ('robot lab', 'Python controls a small robot'),
      ('python list', 'Lists store several values'),
      ('robot circuit', 'Build a circuit for a robot');

    SELECT rowid, tieu_de
    FROM BaiDoc
    WHERE BaiDoc MATCH 'robot AND python';

Kết quả là tài liệu “robot lab”: văn bản có cả token robot lẫn python. Biểu thức MATCH hỗ trợ toán tử tìm kiếm riêng của FTS5. Dữ liệu được chèn, sửa hoặc xóa trực tiếp trong bảng ảo sẽ cập nhật nội dung và chỉ mục của bảng này. Cách dùng bảng nội dung bên ngoài có quy tắc đồng bộ riêng, nên không dùng ở ví dụ nhập môn.

## Luyện tập

1. Với dữ liệu mẫu, điều kiện BaiDoc MATCH 'robot' trả về những tiêu đề nào?
2. Vì sao tìm chuỗi bot ở giữa một từ không phải là mục tiêu mặc định của tokenizer toàn văn thông thường?

### Đáp án gợi ý

1. robot lab và robot circuit.
2. Tokenizer tách văn bản thành token để tìm từ hoặc cụm token; một phần bất kỳ nằm giữa token không nhất thiết là token được lập chỉ mục. Có thể chọn tokenizer trigram nếu bài toán cần tìm chuỗi con.

Xem [cheatsheet của bài](/cheatsheet/sqlite-tim-van-ban-toan-van-fts5/).

