---
title: "Nối sự kiện với bản ghi có hiệu lực tại thời điểm xảy ra"
summary: "Dùng mốc bắt đầu bao gồm, mốc kết thúc loại trừ và kiểm soát khoảng hiệu lực chồng nhau."
grades: [12]
topic: "Truy vấn dữ liệu lịch sử theo thời điểm"
keywords: ["lớp 12", "SQL", "khoảng hiệu lực", "temporal join", "lịch sử"]
---

## Mục tiêu

- Diễn đạt khoảng hiệu lực nửa mở bằng điều kiện SQL.
- Ghép một sự kiện với trạng thái có hiệu lực vào ngày xảy ra.
- Giải thích khoảng hiệu lực chồng nhau có thể nhân đôi kết quả.

## Giải thích

Một vật tư có thể chuyển khu lưu trữ nhiều lần. Mỗi dòng lịch sử có ngày bắt đầu và ngày kết thúc. Dùng khoảng `[tu_ngay, den_ngay)` để ngày chuyển tiếp chỉ thuộc dòng mới. `den_ngay IS NULL` có thể biểu thị khoảng chưa đặt ngày kết thúc. Các ngày trong ví dụ ở cùng định dạng `YYYY-MM-DD`.

Điều kiện nối dùng cả khóa của vật tư và thời gian sự kiện. Kiểm tra các khoảng trong cùng khóa để phát hiện chồng lấn hoặc lỗ hổng. Nếu cần thấy cả sự kiện chưa tra được lịch sử, dùng `LEFT JOIN`.

## Ví dụ

Thiết bị `G-3` ở khu Tây từ `2028-01-01` tới trước `2028-02-10`. Từ ngày `2028-02-10`, nó ở khu Đông và dòng mới có `den_ngay = NULL`.

```sql
CREATE TABLE muon(ma_luot INTEGER PRIMARY KEY, ma_thiet_bi TEXT, ngay TEXT);
CREATE TABLE lich_su_vi_tri(ma_thiet_bi TEXT, tu_ngay TEXT, den_ngay TEXT, khu TEXT);
INSERT INTO muon VALUES (1,'G-3','2028-02-09'), (2,'G-3','2028-02-10');
INSERT INTO lich_su_vi_tri VALUES ('G-3','2028-01-01','2028-02-10','Tây'), ('G-3','2028-02-10',NULL,'Đông');

SELECT m.ma_luot, s.khu
FROM muon AS m
LEFT JOIN lich_su_vi_tri AS s
  ON s.ma_thiet_bi = m.ma_thiet_bi
 AND m.ngay >= s.tu_ngay
 AND (s.den_ngay IS NULL OR m.ngay < s.den_ngay);
```

Một lượt ngày `2028-02-09` ghép với Tây. Lượt ngay ngày `2028-02-10` ghép với Đông.

## Luyện tập

1. Nếu không có dòng lịch sử nào khớp một lượt mượn, `LEFT JOIN` cho cột khu giá trị gì?
2. Nếu cả hai dòng lịch sử có hiệu lực vào `2028-02-10`, truy vấn có thể trả bao nhiêu dòng cho một lượt ngày đó?

## Đáp án gợi ý

1. Cột `khu` ở phía lịch sử nhận `NULL` và lượt mượn vẫn xuất hiện.
2. Có thể trả hai dòng. Cần sửa hai khoảng chồng hoặc xác định quy tắc chọn theo nghiệp vụ trước khi tổng hợp.

Xem [cheatsheet của bài](/cheatsheet/sql-noi-bang-theo-khoang-hieu-luc/).
