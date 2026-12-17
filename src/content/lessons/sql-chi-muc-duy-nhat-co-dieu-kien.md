---
title: "Đặt ràng buộc duy nhất cho một nhóm bản ghi trong SQLite"
summary: "Dùng chỉ mục duy nhất có điều kiện để giữ tối đa một lượt đang mở mà vẫn lưu được lịch sử."
grades: [12]
topic: "Ràng buộc và tổ chức cơ sở dữ liệu"
keywords: ["lớp 12","SQLite","UNIQUE INDEX","chỉ mục một phần","WHERE","ràng buộc duy nhất"]
---

## Mục tiêu

- Xác định những hàng thuộc phạm vi của chỉ mục có điều kiện.
- Dùng `CREATE UNIQUE INDEX ... WHERE` để ràng buộc khóa trong tập hàng đó.
- Dự đoán kết quả khi thêm hàng hoặc sửa trạng thái.

## Đặt tính duy nhất đúng phạm vi

Một thiết bị có thể xuất hiện trong nhiều lượt mượn cũ nhưng chỉ có tối đa một lượt đang giữ. Chỉ mục một phần chứa hàng thỏa `WHERE`. Khi chỉ mục có `UNIQUE`, các khóa trong số hàng được đưa vào chỉ mục phải duy nhất. Một lệnh cập nhật trạng thái có thể đưa hàng vào phạm vi ràng buộc hoặc đưa nó ra ngoài. [Tài liệu SQLite về chỉ mục một phần duy nhất](https://www.sqlite.org/partialindex.html#unique_partial_indexes)

## Ví dụ giữ một máy ảnh tại phòng thiết bị

```sql
CREATE TABLE LuotGiu (
    id INTEGER PRIMARY KEY,
    ma_may TEXT NOT NULL,
    trang_thai TEXT NOT NULL CHECK (trang_thai IN ('Đang giữ', 'Đã trả'))
);

CREATE UNIQUE INDEX mot_luot_mo_moi_may
ON LuotGiu(ma_may)
WHERE trang_thai = 'Đang giữ';

INSERT INTO LuotGiu VALUES
    (1, 'M01', 'Đã trả'),
    (2, 'M01', 'Đang giữ'),
    (3, 'M02', 'Đang giữ');
SELECT * FROM LuotGiu;
```

Hàng 1 giữ lịch sử và nằm ngoài chỉ mục. Hai hàng đang giữ có khóa M01 và M02, nên cả hai hợp lệ. Nếu thêm một hàng M01 đang giữ, khóa M01 sẽ trùng trong chỉ mục.

## Thực hành

Xét từng câu độc lập, bắt đầu từ dữ liệu của ví dụ.

1. Thêm `(4, 'M01', 'Đã trả')` được không? Vì sao?
2. Sửa hàng 1 thành “Đang giữ” ngay lúc này gây kết quả gì?
3. Muốn đóng lượt 2 và mở lượt mới cho M01 trong cùng một giao dịch, thao tác theo thứ tự nào?

### Đáp án gợi ý

1. Được. Hàng đã trả vắng trong chỉ mục nên có thể lưu thêm lịch sử cho M01.
2. SQLite từ chối cập nhật vì hàng 1 sẽ tạo thêm khóa M01 trùng với hàng 2 trong chỉ mục.
3. Đặt lượt 2 thành “Đã trả” trước, rồi thêm lượt mới ở trạng thái “Đang giữ”. Xác nhận giao dịch sau khi cả hai bước thành công.

Xem [cheatsheet của bài](/cheatsheet/sql-chi-muc-duy-nhat-co-dieu-kien/).
