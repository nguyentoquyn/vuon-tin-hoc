---
title: "Phát hiện ghi đè bằng cột phiên bản trong SQL"
summary: "Dùng phiên bản hàng để biết dữ liệu đã đổi sau khi ứng dụng đọc hay chưa."
grades: [11]
topic: "Kiểm soát cập nhật đồng thời"
keywords: ["lớp 11", "SQL", "optimistic locking", "version"]
---

## Sau bài này

- Giải thích cách một cột phiên bản phát hiện cập nhật cũ.
- Đọc điều kiện `WHERE` dùng mã hàng và phiên bản.
- Xử lý trường hợp không có hàng nào được cập nhật.

## Chỉ ghi nếu bản cũ còn đúng

Ứng dụng đọc một hồ sơ với `phien_ban = 4`. Trong lúc người dùng sửa, người khác có thể đã cập nhật hồ sơ và tăng phiên bản lên 5. Câu lệnh dưới đây chỉ ghi nếu giá trị vẫn là 4:

```sql
CREATE TABLE HoSo(ma INTEGER PRIMARY KEY, ten TEXT, phien_ban INTEGER);
INSERT INTO HoSo VALUES (12, 'An', 4);

UPDATE HoSo
SET ten = 'An mới', phien_ban = phien_ban + 1
WHERE ma = 12 AND phien_ban = 4;
SELECT changes() AS so_hang_da_sua, * FROM HoSo;
```

Nếu số hàng thay đổi là 1, cập nhật đã khớp phiên bản. Nếu là 0, hồ sơ có thể đã bị sửa hoặc xóa; ứng dụng nên tải lại và cho người dùng xem khác biệt. Cách này thường gọi là khóa lạc quan: đọc không khóa dài, nhưng kiểm tra xung đột lúc ghi. Dùng trong transaction và theo cú pháp hệ quản trị; không âm thầm ghi đè bằng phiên bản cũ.

## Tự luyện

Ứng dụng chạy `UPDATE` nhưng số hàng bị ảnh hưởng bằng 0. Vì sao không nên báo “lưu thành công” ngay?

### Đáp án gợi ý

Điều kiện mã và phiên bản không khớp, nên thay đổi của ứng dụng chưa được lưu. Cần tải lại dữ liệu hoặc báo xung đột để người dùng quyết định.
