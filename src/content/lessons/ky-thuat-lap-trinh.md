---
title: "Kiểm thử, làm mịn dần và mô-đun"
summary: "Chia bài toán thành phần nhỏ, viết và kiểm thử từng hàm rồi kết hợp để tạo chương trình dễ bảo trì."
grades: [11]
topic: "Chuyên đề lựa chọn Khoa học máy tính: kĩ thuật lập trình"
keywords: ["lớp 11", "mô-đun", "làm mịn dần", "kiểm thử", "độ phức tạp"]
---

## Sau bài này

- Chia một chương trình thành các phần có trách nhiệm rõ ràng.
- Thiết kế ca kiểm thử cho trường hợp thường, biên và không hợp lệ.
- So sánh được một lượt duyệt tuyến tính với hai vòng lặp lồng nhau khi dữ liệu tăng.

## Làm mịn dần và mô-đun

**Làm mịn dần** bắt đầu bằng mục tiêu lớn, rồi tách thành việc nhỏ đủ rõ để thực hiện. **Mô-đun hóa** đặt mỗi trách nhiệm vào một hàm hoặc mô-đun có giao diện xác định.

Với chương trình tính điểm trung bình, có thể tách thành:

1. Đọc danh sách điểm.
2. Kiểm tra dữ liệu có nằm trong khoảng cho phép không.
3. Tính trung bình.
4. Hiển thị kết quả hoặc thông báo lỗi.

Khi hàm tính trung bình không đọc trực tiếp từ bàn phím hay tự in kết quả, ta có thể thử hàm độc lập và tái sử dụng nó ở màn hình khác.

```python
def trung_binh(diem):
    if len(diem) == 0:
        return None
    return sum(diem) / len(diem)
```

Với `[7, 8, 9]`, hàm trả `8.0`; với `[5]` trả `5.0`. Danh sách rỗng trả `None` theo quy ước ở đây, thay vì chia cho 0. Chương trình hoàn chỉnh còn phải kiểm tra điểm ngoài phạm vi trước khi gọi hàm.

## Kiểm thử có chủ đích

Một bộ kiểm thử nên gắn với yêu cầu. Nếu mỗi điểm cần nằm từ 0 đến 10, thử:

- Dữ liệu thường: `[7, 8, 9]`.
- Biên hợp lệ: danh sách có điểm `0` và `10`.
- Một phần tử: `[5]`.
- Danh sách rỗng: `[]`.
- Ngoài miền hợp lệ: có điểm `-1` hoặc `11`.

Kiểm thử kết quả “đạt” không chứng minh chương trình đúng với mọi dữ liệu. Nó cho biết chương trình đúng với các ca đã chọn; ta cần chọn ca theo yêu cầu và rủi ro.

## So sánh lượng việc khi dữ liệu tăng

Một vòng lặp cộng từng phần tử của danh sách dài `n` thường thực hiện khoảng `n` lượt. Nếu `n` tăng gấp đôi, số lượt cũng tăng khoảng gấp đôi. Hai vòng lặp lồng nhau, mỗi vòng chạy khoảng `n` lượt, có thể thực hiện khoảng `n × n` cặp lượt. Khi `n` tăng gấp đôi, số cặp có thể tăng khoảng bốn lần.

Đây là cách ước lượng để so sánh xu hướng, không phải đồng hồ đo chính xác; máy, dữ liệu và chi tiết triển khai cũng ảnh hưởng thời gian.

## Thực hành: thống kê lớp

Chia bài toán thành hàm kiểm tra điểm, hàm tính trung bình và phần nhập/xuất. Viết ca thử cho danh sách thường, rỗng, một phần tử và giá trị ngoài khoảng. Ghi trước kết quả mong đợi rồi mới chạy chương trình.

## Tự kiểm tra

1. Một hàm có một trách nhiệm rõ giúp ích gì khi cần thay đổi chương trình?
2. Kiểm thử thành công có chứng minh chương trình đúng với mọi đầu vào không?
3. Một vòng lặp đơn và hai vòng lặp lồng nhau lần lượt có xu hướng tăng công việc thế nào theo `n`?

### Đáp án gợi ý

1. Ta biết phần nào cần sửa và có thể thử phần đó riêng.
2. Không. Kết quả chỉ xác nhận các ca đã chạy.
3. Khoảng `n` và `n²` lượt/cặp lượt.
