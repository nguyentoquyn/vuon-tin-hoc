---
title: "False sharing làm chậm các bộ đếm độc lập"
summary: "Nhận ra hai luồng sửa biến khác nhau nhưng cùng một cache line có thể gây tranh chấp."
grades: [11]
topic: "Bộ nhớ đệm đa lõi và false sharing"
keywords: ["lớp 11", "false sharing", "đa lõi", "cache line", "đồng thời"]
---

## Mục tiêu

1. Phân biệt chia sẻ cùng biến với chia sẻ cùng cache line.
2. Giải thích cơ chế nhất quán cache làm các lõi trao đổi khối dữ liệu.
3. Nêu cách bố trí hoặc gom kết quả giúp giảm tranh chấp.

## Kiến thức

Hai luồng có thể cập nhật hai bộ đếm khác nhau nhưng các biến nằm cạnh nhau trong cùng một cache line. Hệ thống giữ nhất quán cache theo khối, nên việc một lõi ghi có thể làm bản cache ở lõi kia mất hiệu lực dù biến của nó khác. Hiện tượng giảm hiệu năng này gọi là false sharing: không có chia sẻ logic trực tiếp nhưng vị trí vật lý chung gây trao đổi. Có thể đặt bộ đếm xa nhau hoặc dùng biến riêng từng luồng rồi cộng sau; chỉ tối ưu khi đo thấy vấn đề.

## Ví dụ

Lõi 1 tăng counter_A, lõi 2 tăng counter_B. Nếu cả hai biến ở cùng khối 64 byte, mỗi lần ghi có thể yêu cầu chuyển quyền sở hữu khối. Đặt chúng ở các khối riêng hoặc tích lũy riêng theo lõi có thể giảm chuyển khối.

## Luyện tập

1. Trong false sharing, hai luồng nhất thiết phải ghi cùng một biến không?
2. Vì sao đặt bộ đếm độc lập ở khối khác có thể giúp?

### Đáp án gợi ý

1. Không; chúng có thể ghi hai biến khác nhau nằm trên cùng cache line.
2. Các lần ghi ít làm bản cache của lõi kia mất hiệu lực và giảm trao đổi khối.

Xem [cheatsheet của bài](/cheatsheet/false-sharing-giua-cac-loi-cpu/).

