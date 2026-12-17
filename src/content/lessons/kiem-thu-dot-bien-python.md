---
title: "Kiểm thử đột biến – Bộ kiểm thử có phát hiện được lỗi?"
summary: "Thay đổi nhỏ trong mã rồi xem bộ kiểm thử có phát hiện hành vi sai hay không."
grades: [11]
topic: "Đánh giá chất lượng kiểm thử"
keywords: ["lớp 11", "mutation testing", "kiểm thử đột biến", "test"]
---

## Sau bài này

- Giải thích một đột biến là thay đổi nhỏ có chủ ý trong mã.
- Phân biệt đột biến bị phát hiện với đột biến còn sống.
- Nhận ra kiểm thử đột biến không thay thế việc đọc yêu cầu.

## Thử làm bộ kiểm thử thất bại

Giả sử quy tắc miễn phí là tuổi nhỏ hơn 6. Bộ kiểm thử có thể kiểm tra tuổi 5 và 6. Nếu sửa nhầm `<` thành `<=`, chỉ kiểm tra tuổi 5 có thể vẫn qua; ca tuổi 6 sẽ phát hiện lỗi:

```python
def mien_phi(tuoi):
    return tuoi < 6

assert mien_phi(5) is True
assert mien_phi(6) is False
```

Trong kiểm thử đột biến, công cụ tạo biến thể như đổi `<` thành `<=`. Nếu bộ kiểm thử thất bại, đột biến bị “diệt”; nếu vẫn qua, cần xem có thiếu ca kiểm tra hay không. Một số đột biến không đổi kết quả nào với dữ liệu hợp lệ nên có thể tương đương. Tỷ lệ đột biến không phải điểm đúng tuyệt đối; xác minh quy tắc nghiệp vụ vẫn quan trọng.

## Tự luyện

Hàm trả `n > 0`. Đề xuất một đột biến nhỏ và một ca kiểm thử có khả năng phát hiện nó.

### Đáp án gợi ý

Đổi `>` thành `>=`; thử `n = 0`, giá trị đúng phải là `False`.
