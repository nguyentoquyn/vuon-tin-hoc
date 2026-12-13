---
title: "Entropy và giới hạn nén trung bình của dữ liệu"
summary: "Liên hệ mức độ bất ngờ của nguồn với số bit trung bình cần để mã hóa."
grades: [12]
topic: "Lý thuyết thông tin và entropy"
keywords: ["lớp 12", "entropy", "lý thuyết thông tin", "nén dữ liệu", "xác suất"]
---

## Mục tiêu

1. Tính entropy của nguồn có hai ký hiệu theo xác suất đã cho.
2. Giải thích nguồn lệch xác suất thường có mã trung bình ngắn hơn.
3. Phân biệt giới hạn lý thuyết với kích thước của một tệp cụ thể.

## Kiến thức

Entropy Shannon H = −Σ p(x) log₂ p(x) đo lượng thông tin trung bình mỗi ký hiệu của nguồn theo phân bố đã biết. Nếu hai ký hiệu đều xuất hiện xác suất 1/2, H = 1 bit mỗi ký hiệu. Nếu A xuất hiện 3/4 và B 1/4, H xấp xỉ 0,811 bit mỗi ký hiệu. Với mã không mất dữ liệu cho chuỗi dài, entropy là giới hạn dưới trung bình; bộ mã thực tế phải dùng số bit nguyên cho từng từ mã nên trung bình có thể cao hơn.

## Ví dụ

Một nguồn tạo A với xác suất 3/4 và B với xác suất 1/4. Mã A là 0, mã B là 1 luôn cần 1 bit mỗi ký hiệu. Entropy 0,811 cho biết có thể mã hóa khối dài hiệu quả hơn, không có nghĩa một ký hiệu đơn luôn dùng phân số bit.

## Luyện tập

1. Nguồn có bốn ký hiệu đồng xác suất có entropy bao nhiêu bit mỗi ký hiệu?
2. Entropy 0,8 bit/ký hiệu có nghĩa một ký hiệu đơn được lưu bằng đúng 0,8 bit không?

### Đáp án gợi ý

1. 2 bit mỗi ký hiệu vì log₂ 4 = 2.
2. Không; đó là mức trung bình/giới hạn dưới trên chuỗi dài, không phải kích thước nguyên của từng mã đơn.

Xem [cheatsheet của bài](/cheatsheet/entropy-va-gioi-han-nen-du-lieu/).

