---
title: "Khóa ngoại và hành động khi xóa dữ liệu"
summary: "Giữ liên kết giữa các bảng và chọn phản ứng phù hợp khi bản ghi được tham chiếu bị xóa."
grades: [11]
topic: "Toàn vẹn tham chiếu trong cơ sở dữ liệu"
keywords: ["lớp 11", "SQL", "khóa ngoại", "foreign key", "CASCADE"]
---

## Sau bài này

- Nêu vai trò của khóa ngoại giữa hai bảng.
- Phân biệt `RESTRICT`, `SET NULL` và `CASCADE`.
- Chọn hành động xóa theo ý nghĩa dữ liệu.

## Không để liên kết trỏ vào hàng đã mất

Một phiếu mượn tham chiếu mã bạn đọc. Khóa ngoại yêu cầu mã được ghi trong phiếu phải tồn tại ở bảng bạn đọc:

```sql
CREATE TABLE BanDoc(ma_ban_doc INTEGER PRIMARY KEY);
INSERT INTO BanDoc VALUES (1);

CREATE TABLE PhieuMuon (
  ma_phieu INTEGER PRIMARY KEY,
  ma_ban_doc INTEGER,
  FOREIGN KEY (ma_ban_doc)
    REFERENCES BanDoc(ma_ban_doc)
    ON DELETE RESTRICT
);
INSERT INTO PhieuMuon VALUES (1,1);
SELECT * FROM PhieuMuon;
```

`RESTRICT` từ chối xóa bạn đọc còn phiếu liên quan. `SET NULL` giữ phiếu nhưng bỏ liên kết, nếu cột cho phép `NULL`. `CASCADE` xóa các hàng con theo hàng cha; điều này có thể hữu ích cho dữ liệu phụ thuộc hoàn toàn, nhưng nguy hiểm nếu xóa hồ sơ lịch sử. Cú pháp và thời điểm kiểm tra ràng buộc tùy hệ quản trị. Không áp dụng thao tác trên dữ liệu thật khi chưa có quyền và bản sao an toàn.

## Tự luyện

Phiếu điểm cần giữ để kiểm tra lịch sử dù học sinh đã chuyển trường. `CASCADE` có phù hợp không?

### Đáp án gợi ý

Thường không, vì xóa hồ sơ học sinh sẽ kéo theo xóa phiếu điểm. Cần chọn quy tắc lưu trữ phù hợp, chẳng hạn khóa thao tác xóa hoặc ẩn danh theo chính sách.
