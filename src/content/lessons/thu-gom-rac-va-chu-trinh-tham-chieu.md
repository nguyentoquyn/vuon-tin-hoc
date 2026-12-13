---
title: "Thu gom bộ nhớ khi các đối tượng tham chiếu lẫn nhau"
summary: "So sánh đếm tham chiếu với truy vết từ các đối tượng còn dùng được."
grades: [11]
topic: "Quản lý bộ nhớ tự động"
keywords: ["lớp 11", "garbage collection", "đếm tham chiếu", "truy vết", "bộ nhớ"]
---

## Mục tiêu

1. Giải thích vì sao chu trình có thể còn số tham chiếu dương dù không dùng được.
2. Mô tả cách bộ thu gom truy vết từ các gốc đang hoạt động.
3. Nhận biết bộ nhớ tự động vẫn cần quản lý tài nguyên ngoài bộ nhớ.

## Kiến thức

Đếm tham chiếu giảm số đếm khi một tham chiếu bị bỏ; đối tượng đạt 0 có thể được thu hồi. Nhưng nếu A trỏ tới B và B trỏ lại A, hai số đếm vẫn dương dù chương trình không còn đường nào từ biến đang sống tới chúng. Bộ thu gom truy vết bắt đầu từ các gốc như biến toàn cục và ngăn xếp, đánh dấu mọi đối tượng reachable, rồi thu hồi vùng không được đánh dấu. Cơ chế thực tế có thể kết hợp nhiều chiến lược; thu gom bộ nhớ không tự đóng tệp hay giải phóng mọi tài nguyên bên ngoài.

## Ví dụ

Sau khi hàm tạo cặp A↔B kết thúc và không trả chúng ra ngoài, A và B không còn reachable từ gốc. Đếm tham chiếu thuần túy có thể giữ cả cặp vì mỗi đối tượng còn một tham chiếu nội bộ; truy vết có thể nhận ra cả hai không còn dùng.

## Luyện tập

1. A trỏ B và B trỏ A, không đối tượng nào còn được chương trình giữ. Vì sao đếm tham chiếu thuần túy có thể chưa thu hồi?
2. Bộ thu gom truy vết bắt đầu kiểm tra từ đâu?

### Đáp án gợi ý

1. Mỗi đối tượng vẫn có một tham chiếu từ đối tượng kia nên số đếm chưa về 0.
2. Từ các gốc đang hoạt động như biến toàn cục và vùng ngăn xếp.

Xem [cheatsheet của bài](/cheatsheet/thu-gom-rac-va-chu-trinh-tham-chieu/).

