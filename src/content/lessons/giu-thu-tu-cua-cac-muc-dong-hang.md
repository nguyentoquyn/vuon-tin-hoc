---
title: "Giữ thứ tự gốc khi các mục có khóa bằng nhau"
summary: "Theo dõi các mục đồng khóa để phân biệt cách sắp xếp ổn định và cách có thể đảo chỗ chúng."
grades: [7]
topic: "Tính ổn định của sắp xếp"
keywords: ["lớp 7","sắp xếp ổn định","khóa bằng nhau","thứ tự gốc"]
---

## Sau bài này

- Nhận biết các mục đồng khóa qua nhãn riêng của từng mục.
- Mô phỏng sắp xếp lân cận và giữ đúng thứ tự của các mục đồng khóa.

## Các nhãn giúp nhìn thấy thứ tự được giữ

Giả sử mỗi thẻ có độ ưu tiên và một tên. Khóa xếp của bài là độ ưu tiên. Hai thẻ cùng độ ưu tiên có thể khác tên. Khi thứ tự tương đối của mọi cặp đồng khóa được giữ sau sắp xếp, ta gọi kết quả giữ tính **ổn định** theo khóa này.

Với một cách sắp xếp chỉ đổi chỗ các cặp liền kề, đặt quy tắc đổi khi khóa bên trái lớn hơn khóa bên phải. Các cặp bằng khóa giữ nguyên, nên hai mục đồng khóa không đi qua nhau. Khi dùng quy tắc đổi cả đối với khóa bằng, đặc tính này có thể mất.

## Ví dụ

Có ba thẻ `2-An`, `1-Bình`, `2-Châu`. Xếp tăng bằng cách chỉ đổi cặp sai thứ tự cho kết quả `1-Bình`, `2-An`, `2-Châu`. An đứng trước Châu theo thứ tự ban đầu, dù cả hai có khóa 2.

## Tự luyện

1. Xếp ổn định dãy `3-Hoa, 1-Đạt, 3-Khôi, 1-Ly` theo số tăng dần.
2. Dãy kết quả `1-Ly, 1-Đạt, 3-Hoa, 3-Khôi` đã tăng theo số. Cặp nào chứng tỏ thứ tự gốc bị đổi?

### Đáp án gợi ý

1. Kết quả là `1-Đạt, 1-Ly, 3-Hoa, 3-Khôi`. Hai cặp đồng khóa đều giữ thứ tự ban đầu.
2. Ly và Đạt cùng khóa 1. Đạt vốn trước Ly, nhưng kết quả đặt Ly trước Đạt.
