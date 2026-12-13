---
title: "Wear leveling phân phối số lần ghi trên SSD"
summary: "Giải thích vì sao bộ điều khiển SSD di chuyển dữ liệu để giảm mòn không đều."
grades: [11]
topic: "Lưu trữ thể rắn và độ bền ghi"
keywords: ["lớp 11", "SSD", "wear leveling", "NAND", "write amplification"]
---

## Mục tiêu

1. Nêu mỗi vùng nhớ flash có giới hạn chu kỳ xóa/ghi.
2. Mô tả wear leveling phân phối thao tác ghi giữa nhiều khối.
3. Giải thích write amplification là lượng ghi nội bộ so với ghi từ máy chủ.

## Kiến thức

Bộ nhớ flash NAND được xóa theo khối trước khi ghi lại và mỗi khối chịu số chu kỳ hữu hạn. Nếu một số khối bị ghi lặp liên tục còn khối khác ít dùng, chúng mòn không đều. Bộ điều khiển SSD ánh xạ địa chỉ logic tới vị trí vật lý và dùng wear leveling để phân phối ghi. Việc di chuyển và gom dữ liệu cũng tạo ghi nội bộ; write amplification là tỉ số byte thực ghi trong NAND so với byte hệ thống gửi. Các con số phụ thuộc bộ điều khiển, dữ liệu và trạng thái ổ.

## Ví dụ

Hệ thống gửi 100 GB dữ liệu ghi, bộ điều khiển thực tế ghi 140 GB vào NAND sau khi sắp xếp và chuyển khối. Write amplification trong giai đoạn đó là 1,4. Đây không phải hằng số cố định cho mọi lần ghi.

## Luyện tập

1. Wear leveling hướng tới giải quyết vấn đề gì?
2. Nếu máy chủ ghi 20 GB và NAND ghi nội bộ 30 GB, hệ số write amplification là bao nhiêu?

### Đáp án gợi ý

1. Giảm mòn không đều bằng cách phân phối chu kỳ ghi trên nhiều khối flash.
2. 30/20 = 1,5.

Xem [cheatsheet của bài](/cheatsheet/wear-leveling-va-luong-ghi-ssd/).

