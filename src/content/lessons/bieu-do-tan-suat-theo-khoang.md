---
title: "Đọc phân bố bằng biểu đồ tần số theo khoảng"
summary: "Chia giá trị số thành các khoảng liền nhau và đọc nơi dữ liệu tập trung."
grades: [9]
topic: "Tổ chức và tóm tắt dữ liệu"
keywords: ["lớp 9","histogram","tần số","khoảng giá trị","phân bố"]
---

## Mục tiêu

- Xếp mỗi giá trị vào đúng một khoảng.
- Đọc tần số, khoảng tập trung nhiều giá trị và khoảng rỗng.
- Nêu ảnh hưởng của việc thay đổi độ rộng khoảng.

## Chia trục số thành các khoảng

Biểu đồ tần số theo khoảng, hay histogram, chia một trục số thành các khoảng liền kề. Trong bài này các khoảng có cùng độ rộng, nên chiều cao cột biểu thị số giá trị trong khoảng. Quy ước `[a, b)` tính mốc `a` và loại mốc `b`, giúp một giá trị đúng ranh giới chỉ thuộc một khoảng.

Khoảng quá rộng có thể gộp hai chỗ tập trung. Khoảng quá hẹp dễ tạo nhiều cột ít giá trị khi mẫu nhỏ. Luôn ghi đơn vị và các mốc khoảng để người khác đọc lại.

## Ví dụ thời gian chờ lấy sách

Dãy phút là `[1, 3, 4, 5, 6, 7, 7, 12, 14]`.

| Khoảng, phút | Tần số |
| --- | ---: |
| [0, 5) | 3 |
| [5, 10) | 4 |
| [10, 15) | 2 |

Giá trị 5 vào khoảng thứ hai. Cột cao nhất ứng với [5, 10), có 4 trong 9 lượt. Tổng chiều cao ba cột bằng 9 vì mỗi lượt được đếm một lần trong biểu đồ dùng thang tần số này.

## Thực hành

1. Thêm các số đo 9 và 10 vào dữ liệu ví dụ. Viết ba tần số mới.
2. Gộp hai khoảng đầu thành `[0, 10)` thì tần số của khoảng mới là bao nhiêu với dữ liệu ban đầu?
3. Nếu biểu đồ có khoảng `[15, 20)` với tần số 0, điều đó cho biết gì về lượt đã ghi?

### Đáp án gợi ý

1. `3, 5, 3`. Số 9 vào khoảng thứ hai và 10 vào khoảng thứ ba.
2. `3 + 4 = 7`.
3. Mẫu đang xét không có lượt chờ từ 15 phút đến dưới 20 phút.

Xem [cheatsheet của bài](/cheatsheet/bieu-do-tan-suat-theo-khoang/).
