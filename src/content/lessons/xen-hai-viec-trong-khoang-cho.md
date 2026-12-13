---
title: "Xen việc độc lập vào khoảng chờ"
summary: "Vẽ dòng thời gian cho hai việc để thực hiện một nhiệm vụ độc lập trong lúc nhiệm vụ kia đang chờ."
grades: [6]
topic: "Sắp thứ tự các việc có thời gian chờ"
keywords: ["lớp 6","thuật toán","khoảng chờ","thứ tự"]
---

## Sau bài này

- Chỉ ra phần nào phải chờ và việc nào có thể diễn ra trong thời gian đó.
- Tính thời điểm kết thúc của một cách xếp việc tuần tự và một cách xếp xen.

## Đọc điều kiện trước khi xếp việc

Khi một việc có bước chờ, khoảng chờ có thể dùng cho một việc khác nếu hai việc tách rời. Trước hết ghi điều kiện của mỗi bước. Nếu việc B cần kết quả của việc A, đặt B sau khi A xong. Nếu B dùng đồ riêng và chưa cần đầu ra của A, thử đặt B vừa bên trong khoảng chờ.

Dùng một dòng thời gian bắt đầu từ mốc 0. Đánh dấu lúc khởi động, lúc rảnh tay và lúc cần quay lại. Cộng thời lượng cho các bước nối tiếp. Đối với những việc có phần trùng thời gian, đọc mốc hoàn tất cuối cùng trên dòng thời gian.

## Ví dụ

Máy mô phỏng cần 2 phút để em chuẩn bị mẫu và 5 phút tự xử lý. Trong lúc đó em có thể ghi tóm tắt 3 phút của phần khác. Nếu làm tuần tự, mất `2 + 5 + 3 = 10` phút. Nếu viết từ phút 2 đến phút 5 khi máy đang xử lý, cả hai việc xong ở phút 7.

## Tự luyện

1. Bắt đầu một tiến trình mất 1 phút, rồi máy chạy tự động 4 phút. Một việc giấy 2 phút có thể làm ngay. Xếp việc giấy vào lúc nào để kết thúc ở phút 5?
2. Nếu việc giấy cần in số báo cáo do tiến trình tạo cuối phút 5, khi nào có thể bắt đầu việc giấy?

### Đáp án gợi ý

1. Có thể làm việc giấy từ phút 1 đến phút 3. Máy hoàn thành ở phút 5 nên cả hai xong ở phút 5.
2. Từ phút 5, khi kết quả đã có. Nếu việc giấy mất 2 phút, cả hai hoàn tất ở phút 7.
