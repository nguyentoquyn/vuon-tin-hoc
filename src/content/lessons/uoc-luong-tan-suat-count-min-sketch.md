---
title: "Ước lượng tần suất bằng Count-Min Sketch"
summary: "Đếm gần đúng số lần xuất hiện trong luồng lớn bằng nhiều bảng bộ đếm nhỏ."
grades: [11]
topic: "Cấu trúc dữ liệu xác suất cho luồng"
keywords: ["lớp 11","Count-Min Sketch","luồng dữ liệu","ước lượng tần suất","băm"]
---

## Mục tiêu

1. Mô tả cách cập nhật nhiều bộ đếm theo các hàm băm.
2. Trả lời tần suất gần đúng bằng giá trị nhỏ nhất trong các hàng.
3. Giải thích vì sao va chạm có thể làm ước lượng cao hơn thực tế.

## Kiến thức

Count-Min Sketch dùng một số hàng bộ đếm nhỏ. Mỗi sự kiện cập nhật một ô trong từng hàng bằng một hàm băm riêng. Khi hỏi tần suất của mục x, cấu trúc đọc các ô mà x sẽ cập nhật rồi lấy giá trị nhỏ nhất. Va chạm với mục khác chỉ làm bộ đếm tăng, nên trong mô hình chỉ thêm sự kiện, kết quả không thấp hơn tần suất thật nhưng có thể cao hơn. Tăng số cột giảm va chạm; tăng số hàng làm ước lượng min đáng tin hơn theo xác suất. Cấu trúc tiết kiệm bộ nhớ nhưng không lưu được danh sách chính xác mọi mục.

## Ví dụ

Một luồng có mục A xuất hiện 3 lần, mục B xuất hiện 1 lần. Hai hàm băm của chúng đều va vào cùng ô tương ứng ở hai hàng. Khi hỏi B, hai bộ đếm đều là 4, nên kết quả ước lượng là 4 dù tần suất thật là 1. Sketch đã không đánh giá thấp B, nhưng va chạm làm kết quả tăng.

## Luyện tập

1. Tần suất thật của một mục là 5; các bộ đếm được truy vấn là 7, 9 và 6. Count-Min Sketch trả lời bao nhiêu?
2. Trong mô hình chỉ tăng bộ đếm, va chạm có thể làm ước lượng thấp hơn thực tế không?

### Đáp án gợi ý

1. 6, là giá trị nhỏ nhất trong các hàng.
2. Không; va chạm chỉ cộng thêm các sự kiện khác vào bộ đếm, nên làm tăng hoặc giữ nguyên ước lượng.

Xem [cheatsheet của bài](/cheatsheet/uoc-luong-tan-suat-count-min-sketch/).

