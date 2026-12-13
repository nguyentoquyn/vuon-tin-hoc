---
title: "Đọc đồng thời và checkpoint trong SQLite WAL"
summary: "Theo dõi snapshot đọc, tệp WAL và checkpoint khi nhiều kết nối dùng cùng cơ sở dữ liệu."
grades: [10]
topic: "Nhật ký WAL trong SQLite"
keywords: ["lớp 10", "SQLite", "WAL", "checkpoint", "đọc đồng thời"]
---

## Sau bài này

- Giải thích vì sao reader có thể đọc trong lúc writer commit ở chế độ WAL.
- Mô tả checkpoint chuyển nội dung từ WAL về tệp cơ sở dữ liệu chính.
- Nhận biết giao dịch đọc dài có thể làm WAL khó được đặt lại.

## Từ nhật ký sang tệp chính

Trong chế độ WAL, writer ghi các thay đổi đã commit nối tiếp vào tệp -wal. Reader ghi nhận mốc snapshot khi bắt đầu đọc; vì vậy nó tiếp tục thấy dữ liệu nhất quán từ mốc đó trong khi writer khác có thể commit. SQLite vẫn chỉ cho phép một writer tại một thời điểm.

Checkpoint chép các trang đã commit từ WAL trở lại tệp cơ sở dữ liệu chính. Checkpoint có thể chạy cùng reader, nhưng không thể vượt qua một mốc mà reader đang cần. Một giao dịch đọc kéo dài có thể ngăn WAL được đặt lại hoàn toàn, khiến tệp WAL tiếp tục lớn. Theo cấu hình mặc định, SQLite tự checkpoint khi WAL đạt khoảng 1000 trang và khi kết nối cuối cùng đóng; ngưỡng này có thể đổi hoặc tự checkpoint có thể bị tắt. Xem [tài liệu SQLite về WAL](https://www.sqlite.org/wal.html) và [PRAGMA wal_checkpoint](https://www.sqlite.org/pragma.html#pragma_wal_checkpoint).

## Ví dụ: reader giữ snapshot cũ

Chuyển cơ sở dữ liệu sang WAL trước khi mở các giao dịch đọc và ghi:

    PRAGMA journal_mode = WAL;

Reader A bắt đầu một transaction rồi đọc điểm của H03. Writer B cập nhật điểm và commit. Khi Reader A đọc lần nữa trong chính transaction đang mở, nó vẫn thấy snapshot ban đầu. Sau khi Reader A commit, một transaction đọc mới sẽ thấy điểm mới.

    -- Kết nối A
    BEGIN;
    SELECT diem FROM KetQua WHERE ma_hv = 'H03';

    -- Kết nối B
    UPDATE KetQua SET diem = 9 WHERE ma_hv = 'H03';
    COMMIT;

    -- Kết nối A, vẫn trong transaction cũ
    SELECT diem FROM KetQua WHERE ma_hv = 'H03';
    COMMIT;

Để yêu cầu SQLite thử checkpoint, có thể chạy PRAGMA wal_checkpoint(PASSIVE). Kiểu PASSIVE làm phần có thể hoàn tất mà không chờ reader hoặc writer dừng. Nếu snapshot đọc còn mở, checkpoint có thể chưa chuyển được toàn bộ phần WAL hoặc chưa đặt lại tệp.

## Luyện tập

1. Writer B đã commit nhưng Reader A vẫn ở transaction đọc ban đầu. Reader A thấy giá trị mới hay snapshot cũ?
2. Vì sao một ứng dụng có reader chạy rất lâu nên theo dõi kích thước WAL và thời điểm checkpoint?

### Đáp án gợi ý

1. Reader A vẫn thấy snapshot cũ đã bắt đầu trước lần commit của B; transaction đọc mới sau đó mới thấy giá trị mới.
2. Reader dài có thể ngăn checkpoint vượt qua trang snapshot đang cần và ngăn WAL được đặt lại hoàn toàn, khiến WAL tích lũy dữ liệu.

Xem [cheatsheet của bài](/cheatsheet/sqlite-wal-doc-dong-thoi-va-checkpoint/).
