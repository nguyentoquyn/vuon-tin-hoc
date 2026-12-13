---
title: "Chọn GPU cho phép tính song song cùng kiểu"
summary: "Phân biệt xử lý nhiều phần tử độc lập với luồng điều khiển rẽ nhánh phức tạp."
grades: [11]
topic: "Kiến trúc tính toán CPU và GPU"
keywords: ["lớp 11", "GPU", "SIMT", "song song", "tính toán"]
---

## Mục tiêu

1. Mô tả GPU thực hiện cùng thao tác trên nhiều phần tử dữ liệu.
2. Nhận ra việc truyền dữ liệu tới GPU có chi phí.
3. Chọn dạng công việc phù hợp với CPU hoặc GPU theo cấu trúc và kích thước.

## Kiến thức

GPU có thể chạy nhiều luồng theo kiểu một lệnh trên nhiều luồng (SIMT), phù hợp khi hàng nghìn phần tử áp dụng cùng phép tính độc lập, như cộng hai mảng. Tải dữ liệu lên GPU, khởi chạy kernel và chép kết quả về đều tốn thời gian. Với danh sách rất nhỏ, CPU có thể nhanh hơn vì tránh chi phí đó. Các nhánh điều kiện khác nhau giữa luồng trong cùng nhóm cũng có thể làm một phần luồng chờ nhau.

## Ví dụ

Cộng 8 số trên CPU có thể xong trước khi chi phí truyền dữ liệu tới GPU được bù lại. Với 10 triệu cặp số và phép cộng giống nhau, GPU có nhiều việc độc lập để xử lý song song; vẫn cần đo thời gian truyền và tính riêng.

## Luyện tập

1. Vì sao GPU không nhất thiết nhanh hơn với danh sách chỉ có 8 số?
2. Nêu một đặc tính khiến phép cộng hai mảng lớn hợp với kiểu SIMT.

### Đáp án gợi ý

1. Chi phí truyền dữ liệu và khởi chạy có thể lớn hơn thời gian tính trên CPU.
2. Mỗi phần tử thực hiện cùng phép cộng độc lập, nên có nhiều luồng dữ liệu song song.

Xem [cheatsheet của bài](/cheatsheet/kieu-tai-simt-va-khoi-luong-cpu-gpu/).

