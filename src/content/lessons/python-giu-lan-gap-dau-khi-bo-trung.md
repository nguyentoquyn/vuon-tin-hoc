---
title: "Giữ thứ tự gặp đầu khi loại trùng bằng Python"
summary: "Duyệt từ trái sang phải và phối hợp danh sách với tập hợp để giữ mỗi giá trị đúng một lần."
grades: [9]
topic: "Khử trùng có giữ thứ tự đầu vào"
keywords: ["lớp 9","Python","loại trùng","set","thứ tự xuất hiện"]
---

## Mục tiêu

- Tách vai trò của tập đã gặp và danh sách kết quả.
- Dự đoán thứ tự đầu ra khi một giá trị xuất hiện nhiều lần.

## Giải thích

Bắt đầu với `da_gap = set()` và `ket_qua = []`. Với mỗi giá trị theo thứ tự nguồn, tra trong `da_gap`. Nếu đây là lần đầu, thêm vào cả tập và danh sách. Tập phục vụ việc tra đã gặp. Danh sách lưu thứ tự sẽ hiển thị.

Cách này dùng được với mã chuỗi hoặc số nguyên. Với dữ liệu chứa bản ghi, hãy chọn một khóa phù hợp và ghi rõ hai bản ghi có khóa giống nhau được xử lý thế nào.

## Ví dụ

Bảng trạm gửi chuỗi mã `['N3', 'K1', 'N3', 'M8', 'K1']`. Duyệt từ trái sang phải, nhóm lần lượt thêm `N3`, `K1`, bỏ lần lặp của `N3`, thêm `M8` và bỏ lần lặp của `K1`. Kết quả là `['N3', 'K1', 'M8']`.

## Luyện tập

1. Dự đoán kết quả với `['x', 'y', 'x', 'z', 'y', 'x']`.
2. Mã `Q4` có hai bản ghi với ghi chú `lần đầu` và `đã bổ sung`. Lọc theo mã bằng quy tắc trong bài sẽ giữ ghi chú nào?

### Đáp án gợi ý

1. `['x', 'y', 'z']`.
2. Giữ ghi chú `lần đầu`. Bản ghi thứ hai có cùng khóa nên bị bỏ theo quy tắc gặp đầu.

Xem [cheatsheet của bài](/cheatsheet/python-giu-lan-gap-dau-khi-bo-trung/).
