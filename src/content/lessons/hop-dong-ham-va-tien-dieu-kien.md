---
title: "Hàm cần đầu vào gì và trả về kết quả nào?"
summary: "Nêu điều kiện đầu vào và kết quả bảo đảm để chia nhiệm vụ thành hàm dễ kiểm tra."
grades: [11]
topic: "Làm mịn dần và mô-đun"
keywords: ["lớp 11", "hợp đồng hàm", "tiền điều kiện", "hậu điều kiện", "mô-đun"]
---

## Sau bài này

- Viết tiền điều kiện cho dữ liệu hàm nhận vào.
- Mô tả hậu điều kiện về kết quả khi tiền điều kiện được thỏa.
- Phân biệt hợp đồng thiết kế với kiểm tra dữ liệu bên ngoài.

## Hàm như một lời hứa có điều kiện

Một **tiền điều kiện** nêu điều gì phải đúng trước khi gọi hàm. **Hậu điều kiện** mô tả điều hàm đảm bảo sau khi chạy nếu tiền điều kiện được thỏa. Hợp đồng giúp chia chương trình thành các phần có trách nhiệm rõ ràng.

Với hàm tính trung bình, có thể nêu:

- Tiền điều kiện: danh sách chứa ít nhất một số.
- Hậu điều kiện: kết quả bằng tổng các số chia cho số lượng.

```python
def tinh_trung_binh(cac_so):
    """Tiền điều kiện: cac_so không rỗng và chứa các số.

    Hậu điều kiện: trả về tổng chia cho số lượng phần tử.
    """
    if not cac_so:
        raise ValueError("cần ít nhất một số")
    return sum(cac_so) / len(cac_so)


assert tinh_trung_binh([6, 8, 10]) == 8
```

Hàm từ chối đầu vào rỗng vì không thể chia cho số lượng 0. Chương trình gọi hàm có thể kiểm tra điều kiện trước, hoặc hàm tự báo lỗi rõ ràng.

## Hợp đồng không thay thế kiểm thử

Tiền/hậu điều kiện cho biết kỳ vọng, còn ca kiểm thử kiểm tra cách cài đặt thực hiện kỳ vọng đó. `assert` hữu ích trong ví dụ và kiểm tra nội bộ; không dùng nó làm cơ chế duy nhất để xác thực dữ liệu tùy ý từ người dùng.

Khi chia một bài thành nhiều hàm, mỗi hàm nên có một nhiệm vụ, đầu vào và kết quả rõ. Hàm khác có thể dùng lại nếu tuân theo hợp đồng đã mô tả.

## Tự kiểm tra

1. Tiền điều kiện của `tinh_trung_binh` là gì?
2. Với `[2, 4]`, hậu điều kiện yêu cầu kết quả nào?
3. Vì sao `assert` không nên là cách duy nhất kiểm tra dữ liệu nhập?

### Đáp án gợi ý

1. Danh sách không rỗng và các phần tử là số.
2. `3`.
3. `assert` có thể bị tắt khi chạy Python tối ưu; cần xử lý lỗi nhập một cách chủ động.
