---
title: "Cập nhật trung vị trực tuyến bằng hai heap"
summary: "Duy trì nửa nhỏ và nửa lớn để lấy trung vị mỗi khi dữ liệu mới đến."
grades: [9]
topic: "Thống kê trực tuyến bằng hai heap"
keywords: ["lớp 9","trung vị","heap","dữ liệu trực tuyến","cấu trúc dữ liệu"]
---

## Sau bài này
- Giữ nửa dưới trong max-heap và nửa trên trong min-heap.
- Cân bằng kích thước hai heap sau mỗi lần thêm số.
- Tính trung vị theo quy ước đã nêu khi số mục chẵn.

## Không cần sắp xếp lại toàn bộ dữ liệu

Giữ mọi giá trị nhỏ hơn hoặc bằng đỉnh heap dưới ở nửa dưới; nửa trên chứa các giá trị còn lại. Đỉnh heap dưới không lớn hơn đỉnh heap trên. Sau mỗi lần chèn, chuyển một đỉnh nếu cần để hai heap có kích thước bằng nhau hoặc heap dưới nhiều hơn đúng một mục.

Khi có số mục lẻ, đỉnh heap dưới là trung vị. Khi có số mục chẵn, bài này lấy trung bình hai đỉnh. Nếu cần trung vị dưới hoặc trên, phải nêu quy ước khác.

## Ví dụ

Nhận các số 5, 1, 9, 3. Sau khi cân bằng, nửa dưới là 1 và 3, nửa trên là 5 và 9. Trung vị theo quy ước trung bình hai giá trị giữa là (3+5)/2 = 4.

## Luyện tập
1. Sau khi nhận 2, 8, 4, trung vị là bao nhiêu?
2. Vì sao phải cân bằng số phần tử ở hai heap?

### Đáp án gợi ý
1. Sắp thứ tự là 2, 4, 8 nên trung vị là 4.
2. Để đỉnh heap đại diện đúng vị trí giữa; nếu lệch nhiều, đỉnh không còn là trung vị.

Xem [cheatsheet của bài](/cheatsheet/cap-nhat-trung-vi-truc-tuyen-bang-hai-heap/).
