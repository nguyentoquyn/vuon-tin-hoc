---
title: "Ghi chú kiểu dữ liệu cho tham số và kết quả"
summary: "Dùng type hints để giúp người đọc, trình soạn thảo và công cụ kiểm tra hiểu hợp đồng của hàm."
grades: [10]
topic: "Lập trình cơ bản"
keywords: ["lớp 10", "Python", "type hints", "kiểu dữ liệu", "hàm"]
---

## Sau bài này

- Thêm chú thích kiểu cho tham số và giá trị trả về.
- Đọc type hint như một hợp đồng giúp hiểu cách dùng hàm.
- Phân biệt chú thích kiểu với kiểm tra bắt buộc lúc chạy.

## Làm rõ dữ liệu vào và ra

Chú thích kiểu (type hint) cho người đọc biết một tham số nên nhận kiểu nào và hàm dự định trả về kiểu gì:

```python
def diem_trung_binh(diem: list[float]) -> float:
    if not diem:
        raise ValueError("cần ít nhất một điểm")
    return sum(diem) / len(diem)


assert diem_trung_binh([8.0, 10.0]) == 9.0
```

`list[float]` mô tả danh sách số thực; `-> float` mô tả kiểu kết quả dự định. Trong Python, chú thích này **không tự ngăn** chương trình truyền dữ liệu sai kiểu khi chạy.

## Viết hợp đồng rõ ràng

- Chọn kiểu sát với dữ liệu hàm cần.
- Tên tham số và type hint nên bổ sung cho nhau, không thay nhau.
- Với điều kiện nghiệp vụ, vẫn cần kiểm tra như `if not diem` ở ví dụ.
- Trình soạn thảo hoặc công cụ phân tích tĩnh có thể dùng chú thích để cảnh báo sớm.

Type hints hữu ích trong nhóm và dự án lớn vì giúp đọc lời gọi hàm mà không cần đoán cấu trúc dữ liệu.

## Tự kiểm tra

1. Trong `def chao(ten: str) -> str`, kết quả được dự định thuộc kiểu nào?
2. Type hint có tự gây lỗi nếu người dùng truyền số nguyên vào `ten` không?
3. Vì sao vẫn cần kiểm tra dữ liệu rỗng trong ví dụ?

### Đáp án gợi ý

1. Chuỗi `str`.
2. Không; chú thích kiểu không phải kiểm tra bắt buộc lúc chạy.
3. Vì phép chia cho độ dài danh sách rỗng không hợp lệ theo yêu cầu hàm.
