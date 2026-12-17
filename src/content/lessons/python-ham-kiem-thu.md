---
title: "Python – Hàm nhỏ, thư viện và kiểm thử"
summary: "Chia chương trình Python thành hàm có tên rõ ràng, gọi lại hàm và kiểm tra lỗi bằng dữ liệu thử."
grades: [10]
topic: "Chương trình con, đọc hiểu và gỡ lỗi"
keywords: ["lớp 10", "Python", "hàm", "thư viện", "kiểm thử", "gỡ lỗi"]
---

## Sau bài này

- Phân biệt được tham số, đối số và giá trị hàm trả về.
- Chia một thao tác thành hàm nhỏ có tên mô tả mục đích.
- Chọn được dữ liệu kiểm thử thông thường và dữ liệu biên.

## Hàm có đầu vào và kết quả

Hàm gom một việc thành khối có tên để gọi lại. **Tham số** là tên nhận dữ liệu trong phần định nghĩa; **đối số** là giá trị cụ thể truyền vào lúc gọi. `return` gửi kết quả về nơi gọi, còn `print` chỉ hiển thị nội dung.

```python
def tien_sau_giam_gia(gia, phan_tram):
    return gia * (100 - phan_tram) / 100

ket_qua = tien_sau_giam_gia(50000, 10)
print(ket_qua)
```

Ở lời gọi, `50000` và `10` là đối số. Hàm trả `45000.0` vì phép chia `/` trong Python cho kết quả kiểu số thực. Nếu cần hiển thị tiền theo số nguyên đồng, có thể định dạng hoặc làm tròn theo quy tắc đã chọn.

Hàm có thể dùng hàm thư viện chuẩn. Ví dụ, `math.sqrt(25)` tính căn bậc hai của `25` sau khi viết `import math`. Hãy đọc tài liệu hoặc gợi ý của môi trường để biết hàm cần đầu vào gì.

## Chọn ca kiểm thử

Ta thử hàm với nhiều nhóm dữ liệu, không chỉ một ví dụ:

- Trường hợp thông thường: giảm 10% của `50000` là `45000.0`.
- Biên: giảm `0%` thì giá không đổi.
- Biên khác: giảm `100%` thì giá còn `0`.
- Dữ liệu ngoài phạm vi: giảm `120%` có được cho phép không? Chương trình cần quy định và kiểm tra điều này.

Kiểm thử cho biết kết quả với những dữ liệu đã thử. Nó giúp tìm lỗi nhưng không chứng minh rằng mọi đầu vào đều đúng.

## Thực hành: trung bình an toàn

Viết hàm nhận một danh sách điểm. Nếu danh sách rỗng, trả `None` vì không có điểm nào để lấy trung bình; nếu không, trả tổng chia cho số phần tử:

```python
def trung_binh(ds):
    if len(ds) == 0:
        return None
    return sum(ds) / len(ds)
```

Kiểm tra `[6, 8, 10]` cho `8.0`, `[5]` cho `5.0`, và `[]` cho `None`.

## Tự kiểm tra

1. `return` khác `print` thế nào?
2. Trong `tien_sau_giam_gia(50000, 10)`, đâu là tham số và đâu là đối số?
3. Vì sao nên thử cả danh sách một điểm và danh sách rỗng?

### Đáp án gợi ý

1. `return` trả giá trị để chương trình dùng tiếp; `print` đưa nội dung ra màn hình.
2. Tham số là `gia`, `phan_tram`; đối số là `50000`, `10`.
3. Danh sách một phần tử kiểm tra ca nhỏ; danh sách rỗng kiểm tra trường hợp dễ gây chia cho 0.
