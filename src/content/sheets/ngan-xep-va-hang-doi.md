---
title: "Tra nhanh – Ngăn xếp và hàng đợi"
summary: "Chọn LIFO/FIFO, mô phỏng thao tác thêm lấy và kiểm tra trạng thái cấu trúc dữ liệu."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: cấu trúc tuyến tính"
keywords: ["lớp 12", "ngăn xếp", "hàng đợi", "LIFO", "FIFO", "phiếu tra nhanh"]
lesson: "ngan-xep-va-hang-doi"
---

## Chọn cấu trúc

- **Ngăn xếp:** phần tử mới nhất được lấy trước; dùng khi cần quay lui hoặc xử lí ngoặc.
- **Hàng đợi:** phần tử đến trước được lấy trước; dùng khi phục vụ theo lượt.
- Ghi rõ thao tác thêm/lấy xảy ra ở đầu nào.

## Trace thao tác

1. Ghi cấu trúc ban đầu là rỗng.
2. Thực hiện từng lệnh thêm hoặc lấy đúng thứ tự.
3. Sau mỗi lệnh, ghi các phần tử từ đầu lấy đến cuối.
4. Nếu lấy khi rỗng, dừng và mô tả cách xử lí thay vì tự bịa giá trị.

## Tự kiểm tra

- Ngăn xếp dùng quy tắc LIFO; hàng đợi dùng FIFO.
- Nêu cấu trúc phù hợp và lí do cho mỗi tình huống.
- Thử chuỗi `thêm A`, `thêm B`, `lấy` và so phần tử nhận được giữa hai cấu trúc.

**Đối chiếu:** ngăn xếp lấy B trước; hàng đợi lấy A trước. Mỗi thao tác thay đổi trạng thái theo đúng đầu thêm/lấy đã chọn.

## Ghi lại kết quả

Tạo bảng gồm lệnh, trạng thái sau lệnh và câu hỏi còn vướng. Dùng dữ liệu giả khi thử chương trình.
