---
title: "Gom các lượt liên tiếp cùng trạng thái bằng SQL"
summary: "Tìm đầu mạch bằng LAG rồi cộng dồn các mốc để đánh số đoạn theo từng đối tượng."
grades: [12]
topic: "Phân tích chuỗi sự kiện trong SQL"
keywords: ["lớp 12", "LAG", "hàm cửa sổ", "cộng dồn", "chuỗi liên tiếp"]
---

## Mục tiêu

- Đọc trạng thái ngay trước của mỗi đối tượng bằng `LAG`.
- Đánh dấu chỗ trạng thái thay đổi và tạo mã đoạn bằng tổng dồn.
- Giữ thứ tự xác định để các bản ghi cùng thời điểm vẫn được xếp nhất quán.

## Giải thích

Nhóm theo trạng thái trực tiếp sẽ gộp cả những lần xuất hiện cách xa nhau. Để tìm chuỗi liên tiếp, sắp các sự kiện của từng đối tượng theo thứ tự xác định. `LAG` cho trạng thái ngay trước. Đặt cờ `1` ở dòng đầu hoặc khi trạng thái đổi. Tổng dồn cờ là mã của đoạn hiện tại.

Ví dụ dùng trạng thái luôn có giá trị và số thứ tự duy nhất trong mỗi đối tượng. Nếu thời gian có thể trùng, thêm một cột như mã sự kiện vào cả hai phép sắp xếp.

## Ví dụ

Một bảng kiểm tra thiết bị có trạng thái lần lượt `cho, cho, xong, xong, cho`. Hai lần đầu thuộc một đoạn, hai lần tiếp thuộc một đoạn và lần cuối mở đoạn mới.

```sql
WITH nhat_ky(may, lan, trang_thai) AS (
  VALUES ('A', 1, 'cho'), ('A', 2, 'cho'), ('A', 3, 'xong'),
         ('A', 4, 'xong'), ('A', 5, 'cho')
), so_truoc AS (
  SELECT *, LAG(trang_thai) OVER (PARTITION BY may ORDER BY lan) AS truoc
  FROM nhat_ky
), moc AS (
  SELECT *, CASE WHEN truoc IS NULL OR trang_thai <> truoc
                 THEN 1 ELSE 0 END AS dau_doan
  FROM so_truoc
), danh_so AS (
  SELECT *, SUM(dau_doan) OVER (
    PARTITION BY may ORDER BY lan ROWS UNBOUNDED PRECEDING
  ) AS doan
  FROM moc
)
SELECT may, doan, trang_thai, MIN(lan) AS lan_dau, COUNT(*) AS so_luot
FROM danh_so
GROUP BY may, doan, trang_thai
ORDER BY may, doan;
```

Ba đoạn của A bắt đầu ở lần `1`, `3`, `5` và có độ dài `2`, `2`, `1`.

## Luyện tập

1. Nếu thêm lần 6 có trạng thái `cho`, mã đoạn của dòng mới là bao nhiêu?
2. Nếu loại `PARTITION BY may` khi trong bảng có hai máy, phép `LAG` có thể đọc nhầm thế nào?

## Đáp án gợi ý

1. Vẫn là 3 vì lần ngay trước cũng có trạng thái `cho`. Đoạn 3 dài thêm một lượt.
2. Nó có thể đọc trạng thái của một máy khác theo thứ tự chung, tạo mốc đổi trạng thái sai.

Xem [cheatsheet của bài](/cheatsheet/sql-nhom-chuoi-su-kien-lien-tiep-bang-lag/).
