---
title: "Chọn trường an toàn trước khi ghi nhật ký"
summary: "Giữ thông tin đủ truy vết sự cố bằng danh sách trường cho phép và kiểm tra nơi nhật ký có thể bị sao chép."
grades: [11]
topic: "Bảo vệ dữ liệu trong phần mềm"
keywords: ["lớp 11","nhật ký","dữ liệu nhạy cảm","danh sách cho phép","mã tương quan"]
---

## Mục tiêu

- Xác định trường tối thiểu để nối các sự kiện của một yêu cầu.
- Giữ dữ liệu nhạy cảm ngoài bản ghi bằng danh sách trường cho phép.
- Kiểm tra các đường ghi phụ như nhật ký ngoại lệ.

## Lập bản ghi từ những trường đã chọn

Nhật ký có thể được thu gom và giữ ở hệ thống khác. Mỗi trường gửi đi có thể xuất hiện ở nhiều bản sao. Hãy tạo bản ghi từ danh sách trường phù hợp, như loại sự kiện, kết quả chuẩn hóa và mã tương quan ngẫu nhiên do hệ thống cấp. Dùng mã đó để nối các bản ghi liên quan đến cùng yêu cầu.

Nội dung nhập tự do, mật khẩu, mã đăng nhập và địa chỉ liên hệ cần được giữ ngoài bản ghi chẩn đoán mẫu. Kiểm tra cả mã xử lý ngoại lệ vì thông báo lỗi có thể lặp nguyên dữ liệu đầu vào.

## Ví dụ chẩn đoán chức năng đọc lịch

Yêu cầu giả có mã tương quan R058, địa chỉ liên hệ và một chuỗi nhập tự do. Nhân viên kỹ thuật chỉ cần biết kết quả của thao tác đọc lịch. Bản ghi có thể là:

```json
{"su_kien": "doc_lich", "ma_tuong_quan": "R058", "ket_qua": "het_han"}
```

Dịch vụ kế tiếp cũng ghi R058 nếu xử lý cùng yêu cầu. Kết quả dùng mã cố định như `het_han` để người trực có thể tìm sự kiện mà không đọc dữ liệu gốc.

## Thực hành

1. Nhóm cần biết số lần hết hạn trong một giờ. Ngoài loại sự kiện, mã kết quả và mã tương quan, có thể thêm trường nào?
2. Một bộ xử lý lỗi ghi cả đối tượng yêu cầu thật để tiện gỡ lỗi. Thay nó bằng những trường nào?
3. Làm sao kiểm tra thông tin nhập tự do có xuất hiện trong nhật ký thử nghiệm?

### Đáp án gợi ý

1. Thêm thời điểm sự kiện theo cùng múi giờ hoặc UTC.
2. Dùng loại sự kiện, mã tương quan, mã lỗi cố định và thời điểm. Chọn đồng nhất các trường mà người trực thực sự cần.
3. Nhập một chuỗi giả dễ nhận ra trong môi trường thử, tạo cả ca thành công và ca lỗi rồi đối chiếu bản ghi đã thu. Kiểm tra lại nhánh ghi nếu gặp chuỗi đó.

Xem [cheatsheet của bài](/cheatsheet/loai-bo-thong-tin-nhay-cam-khoi-nhat-ky/).
