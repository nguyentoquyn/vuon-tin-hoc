---
title: "Đánh dấu đối tượng cần xóa sau mỗi lần cập nhật"
summary: "Giữ danh sách ổn định trong lúc mô phỏng, rồi gom các thực thể còn hoạt động sau lượt."
grades: [8]
topic: "Vòng đời thực thể trong mô phỏng trò chơi"
keywords: ["lớp 8","game loop","thực thể","đánh dấu xóa","cập nhật"]
---

## Sau bài này
- Phân biệt cập nhật trạng thái với việc loại thực thể khỏi danh sách.
- Đánh dấu thực thể cần bỏ trong lượt chạy và dọn sau khi duyệt xong.
- Giải thích vì sao hai pha giúp không bỏ sót vật thể kế tiếp.

## Cập nhật trước, dọn sau

Trò chơi thường duyệt danh sách viên đạn, vật cản hoặc hiệu ứng để cập nhật từng đối tượng. Nếu xóa ngay một phần tử khỏi danh sách đang duyệt, phần tử sau có thể đổi vị trí và bị bỏ qua. Quy trình hai pha giải quyết việc này: trong pha cập nhật, chỉ đặt cờ chờ xóa; sau khi duyệt hết, tạo danh sách mới chỉ gồm đối tượng còn hoạt động.

Cờ chờ xóa mô tả trạng thái trong mô phỏng, không có nghĩa đối tượng đã biến mất giữa lượt. Nếu hai vật thể cùng ra khỏi màn hình, cả hai đều được đánh dấu rồi cùng được dọn cuối lượt.

~~~python
vat_the = [
    {"ten": "A", "x": 12, "cho_xoa": False},
    {"ten": "B", "x": 105, "cho_xoa": False},
    {"ten": "C", "x": 111, "cho_xoa": False},
]
for vat in vat_the:
    vat["x"] += 4
    if vat["x"] > 100:
        vat["cho_xoa"] = True
vat_the = [vat for vat in vat_the if not vat["cho_xoa"]]
~~~

Sau lượt này A còn ở màn hình; B và C được dọn sau vòng duyệt.

## Luyện tập
1. A còn hoạt động, B và C cần dọn. Sau pha dọn, danh sách có tên nào?
2. Vì sao không nên gọi remove ngay khi đang duyệt danh sách từ đầu?

### Đáp án gợi ý
1. Chỉ còn A; B và C được đánh dấu rồi loại ở pha dọn.
2. Sau khi xóa B, C có thể dịch vào vị trí đã duyệt và bị bỏ qua.

Xem [cheatsheet của bài](/cheatsheet/danh-dau-thuc-the-va-don-dep-sau-luot-cap-nhat/).
