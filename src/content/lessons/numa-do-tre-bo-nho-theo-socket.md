---
title: "NUMA khiến RAM ở socket khác có độ trễ khác"
summary: "So sánh truy cập bộ nhớ cục bộ và từ xa trên máy nhiều socket."
grades: [11]
topic: "Kiến trúc nhiều socket và NUMA"
keywords: ["lớp 11", "NUMA", "socket", "độ trễ bộ nhớ", "máy nhiều bộ xử lý"]
---

## Mục tiêu

1. Mô tả bộ xử lý và vùng RAM gắn với từng socket.
2. Phân biệt truy cập RAM cục bộ với RAM ở socket khác.
3. Nêu vì sao vị trí đặt dữ liệu có thể ảnh hưởng thời gian chương trình.

## Kiến thức

Trong máy chủ nhiều socket, mỗi socket có bộ điều khiển và vùng RAM gần nó. Một lõi có thể truy cập vùng RAM gắn với socket khác qua liên kết giữa các socket. NUMA nghĩa là thời gian truy cập bộ nhớ không đồng nhất theo vị trí; thường truy cập local có độ trễ thấp hơn remote. Đây là đặc tính riêng theo socket, khác với dữ liệu nằm cạnh nhau trong cache CPU. Hệ điều hành và bộ cấp phát có thể chọn vị trí; con số thật phụ thuộc máy.

## Ví dụ

Giả sử đo minh họa cho thấy đọc RAM local mất 80 ns còn đọc RAM ở socket xa mất 140 ns. Với 10 triệu lần chờ truy cập tuần tự, chênh lệch có thể đáng kể; phép đo thực tế phải tách thời gian tính toán, cache hit và truy cập RAM.

## Luyện tập

1. Nếu dữ liệu được cấp phát ở socket 0 nhưng luồng chạy ở socket 1, kiểu truy cập nào có thể xảy ra?
2. Trong ví dụ, mỗi lần truy cập remote chậm hơn bao nhiêu ns?

### Đáp án gợi ý

1. Truy cập RAM remote qua liên kết giữa các socket.
2. 140 − 80 = 60 ns.

Xem [cheatsheet của bài](/cheatsheet/numa-do-tre-bo-nho-theo-socket/).

