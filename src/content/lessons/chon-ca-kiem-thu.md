---
title: "Chọn ca kiểm thử quanh ranh giới"
summary: "Dùng trường hợp thường, sát ngưỡng và ngoài miền hợp lệ để kiểm tra quyết định của chương trình."
grades: [9]
topic: "Giải bài toán bằng máy tính"
keywords: ["lớp 9", "kiểm thử", "ranh giới", "điều kiện", "dữ liệu hợp lệ"]
---

## Sau bài này

- Chọn được dữ liệu thử đại diện cho từng nhánh của điều kiện.
- Kiểm tra giá trị ngay dưới, đúng tại và ngay trên một ngưỡng.
- Tách đầu vào hợp lệ khỏi kết quả của thuật toán.

## Đừng chỉ thử một trường hợp

Một chương trình xếp kết quả bài luyện tập theo điểm từ 0 đến 10:

```text
nếu điểm < 0 hoặc điểm > 10 thì trả về "không hợp lệ"
nếu điểm >= 5 thì trả về "đạt"
ngược lại trả về "cần luyện thêm"
```

Thử duy nhất điểm `8` chỉ kiểm tra nhánh “đạt”. Chương trình còn phải xử lý điểm thấp, đúng ngưỡng và dữ liệu ngoài phạm vi.

| Điểm thử | Kết quả mong đợi | Điều được kiểm tra |
| ---: | --- | --- |
| `-1` | Không hợp lệ | Cận dưới bị vượt |
| `0` | Cần luyện thêm | Giá trị thấp nhất hợp lệ |
| `4.9` | Cần luyện thêm | Ngay dưới ngưỡng đạt |
| `5` | Đạt | Đúng tại ngưỡng |
| `10` | Đạt | Giá trị cao nhất hợp lệ |
| `10.1` | Không hợp lệ | Cận trên bị vượt |

Với điều kiện `điểm >= 5`, các giá trị `4.9`, `5` và `5.1` làm rõ ranh giới. Nếu dữ liệu chỉ nhận số nguyên, hãy chọn `4`, `5`, `6` thay cho số thập phân.

## Lập bộ thử từ yêu cầu

Trước khi chạy chương trình:

1. Ghi rõ miền đầu vào hợp lệ.
2. Liệt kê các nhánh hoặc ngưỡng trong quy tắc.
3. Chọn ít nhất một dữ liệu cho mỗi nhánh.
4. Ghi kết quả mong đợi độc lập với kết quả chương trình.
5. So sánh, rồi bổ sung ca nếu tìm thấy một tình huống chưa được bao phủ.

Kiểm thử có chủ đích tìm lỗi tốt hơn chọn số ngẫu nhiên, nhưng một bộ thử nhỏ vẫn không chứng minh chương trình đúng với mọi đầu vào.

## Thực hành và tự kiểm tra

Thêm kiểm thử cho điểm `5.1` và cho dữ liệu không phải số, ví dụ chữ `"năm"`. Trước khi thử, hãy quy định chương trình có nhận điểm thập phân không và thông báo gì khi dữ liệu sai kiểu.

1. Vì sao nên thử đúng giá trị `5`?
2. Điểm `10.1` thuộc nhánh nào?
3. Kết quả chương trình chạy được có tự cho biết kết quả đó đúng không?

### Đáp án gợi ý

1. Để biết điều kiện `>= 5` có xử lý ngưỡng đúng như quy định không.
2. “Không hợp lệ”, vì vượt cận trên `10`.
3. Không; cần so với kết quả mong đợi đã xác định từ yêu cầu.
