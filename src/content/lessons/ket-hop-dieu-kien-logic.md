---
title: "Kết hợp điều kiện với AND, OR và NOT"
summary: "Ghép các điều kiện có/không thành quy tắc rõ ràng và kiểm tra bằng bảng chân trị."
grades: [8]
topic: "Lập trình trực quan và cấu trúc điều khiển"
keywords: ["lớp 8", "điều kiện logic", "AND", "OR", "NOT", "bảng chân trị"]
---

## Sau bài này

- Kết hợp được hai điều kiện bằng AND hoặc OR.
- Dùng NOT để đảo kết quả đúng/sai.
- Tự kiểm tra một điều kiện ghép bằng các tổ hợp đầu vào.

## Mỗi điều kiện cho kết quả đúng hoặc sai

Chương trình có thể cần kiểm tra nhiều điều trước khi chọn hành động. Ví dụ, một trò chơi chỉ cho nhân vật mở cửa khi đã tìm thấy chìa khóa **và** cửa chưa bị khóa từ phía bên kia.

- **AND** đúng khi cả hai điều kiện đều đúng.
- **OR** đúng khi ít nhất một điều kiện đúng.
- **NOT** đảo kết quả: đúng thành sai, sai thành đúng.

| A | B | A AND B | A OR B |
| --- | --- | --- | --- |
| Sai | Sai | Sai | Sai |
| Sai | Đúng | Sai | Đúng |
| Đúng | Sai | Sai | Đúng |
| Đúng | Đúng | Đúng | Đúng |

`NOT A` đúng khi A sai và ngược lại.

## Viết điều kiện sao cho dễ đọc

Giả sử người chơi cần có chìa khóa và còn ít nhất một lượt:

```text
có_thể_mở_cửa = đã_tìm_chìa_khóa AND lượt_còn_lại > 0
```

Nếu điều kiện dài, đặt ngoặc để người đọc thấy rõ nhóm nào được xét cùng nhau:

```text
(đã_tìm_chìa_khóa OR có_mã_mở_cửa) AND cửa_đang_đóng
```

Hãy tự thay các giá trị đúng/sai vào từng phần trước khi kết luận. Đừng dựa vào cách câu văn “nghe có vẻ đúng”; bảng chân trị giúp phát hiện nhầm AND với OR.

## Thực hành: quyền vào khu vực

Người chơi được vào phòng nếu đã có thẻ **hoặc** giáo viên mở cửa. Hãy viết điều kiện, lập bảng bốn trường hợp và khoanh các trường hợp được vào. Sau đó thêm yêu cầu “phòng không đang bảo trì” bằng AND.

## Tự kiểm tra

1. `Đúng AND Sai` cho kết quả gì?
2. `Sai OR Đúng` cho kết quả gì?
3. `NOT (3 < 2)` là đúng hay sai?

### Đáp án gợi ý

1. Sai, vì AND cần cả hai điều kiện đúng.
2. Đúng, vì OR cần ít nhất một điều kiện đúng.
3. Đúng; `3 < 2` sai nên NOT đảo thành đúng.
