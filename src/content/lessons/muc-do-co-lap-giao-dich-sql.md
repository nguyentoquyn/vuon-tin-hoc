---
title: "Mức cô lập giao dịch và lỗi cập nhật mất"
summary: "Quan sát hai giao dịch cùng sửa dữ liệu và chọn cách tránh ghi đè thay đổi của nhau."
grades: [11]
topic: "Giao dịch và đồng thời trong cơ sở dữ liệu"
keywords: ["lớp 11", "SQL", "isolation", "lost update", "giao dịch"]
---

## Sau bài này

- Mô phỏng cập nhật mất khi hai phiên cùng đọc rồi ghi một giá trị.
- Giải thích vì sao giao dịch không tự loại bỏ mọi xung đột.
- Nêu cách dùng cập nhật nguyên tử hoặc cơ chế cô lập phù hợp.

## Hai lượt cùng đọc một giá trị

Kho còn 5 chỗ. Giao dịch A đọc 5; gần như cùng lúc giao dịch B cũng đọc 5. Cả hai trừ 1 rồi ghi 4. Kỳ vọng còn 3, nhưng kết quả là 4: một cập nhật bị ghi đè. Đây gọi là **lost update**.

Một số hệ quản trị phát hiện hoặc ngăn kiểu xung đột này bằng khóa hay mức cô lập thích hợp; chi tiết tùy hệ. Với phép trừ, một cập nhật nguyên tử có điều kiện giảm nguy cơ đọc-sửa-ghi riêng rẽ:

```sql
CREATE TABLE SuKien(ma_su_kien TEXT PRIMARY KEY, so_cho INTEGER);
INSERT INTO SuKien VALUES ('SK01', 5);

UPDATE SuKien
SET so_cho = so_cho - 1
WHERE ma_su_kien = 'SK01' AND so_cho > 0;
SELECT * FROM SuKien;
```

Ứng dụng cần kiểm tra có đúng một hàng được cập nhật hay không. Giao dịch `COMMIT`/`ROLLBACK` vẫn cần, nhưng lựa chọn cô lập và cách cập nhật phải phù hợp thao tác đồng thời.

## Tự luyện

Hai phiên đọc số dư 100. Mỗi phiên trừ 10 và ghi 90. Kết quả đúng nếu cả hai giao dịch thành công là bao nhiêu? Vì sao ghi 90 hai lần sai?

### Đáp án gợi ý

Kết quả đúng là 80. Nếu cả hai cùng ghi 90 từ giá trị cũ 100 thì một lần trừ bị mất.
