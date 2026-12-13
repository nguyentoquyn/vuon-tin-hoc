---
title: "Bloom filter: lọc nhanh khả năng một phần tử đã xuất hiện"
summary: "Dùng mảng bit và nhiều hàm băm để tiết kiệm bộ nhớ, chấp nhận kết quả dương tính giả."
grades: [11]
topic: "Cấu trúc dữ liệu xác suất"
keywords: ["lớp 11", "Bloom filter", "mảng bit", "cấu trúc dữ liệu"]
---

## Sau bài này

- Mô tả cách Bloom filter đánh dấu nhiều vị trí bit.
- Phân biệt dương tính giả với âm tính giả.
- Chọn Bloom filter làm bước lọc, không làm nguồn xác nhận cuối.

## Trả lời nhanh bằng vài bit

Bloom filter khởi đầu bằng mảng bit bằng 0. Khi thêm một phần tử, nhiều hàm băm chọn vị trí để bật thành 1. Khi tra cứu, nếu một vị trí cần thiết còn 0 thì phần tử chắc chắn chưa được thêm; nếu tất cả là 1, phần tử có thể có mặt hoặc các phần tử khác đã bật những vị trí đó.

```text
Thêm "mèo": bật bit 2, 5, 8
Tra "chó": bit cần là 2, 4, 8
Bit 4 đang 0 → chắc chắn chưa được thêm
```

Với Bloom filter chuẩn, dương tính giả có thể xảy ra, nhưng không có âm tính giả đối với phần tử đã thêm (nếu cấu trúc và hàm băm không bị thay đổi). Nó hữu ích để bỏ qua một số lần tra cứu đắt tiền. Nếu bộ lọc nói “có thể có”, vẫn phải kiểm tra kho dữ liệu thật. Không dùng nó một mình để quyết định quyền truy cập hay tính tiền.

## Tự luyện

Bloom filter báo một tệp có thể đã tải. Có thể bỏ qua bước kiểm tra kho lưu trữ thật không?

### Đáp án gợi ý

Không. Kết quả dương tính có thể là dương tính giả; cần tra kho thật để xác nhận.
