---
title: "MapReduce chia việc rồi gom kết quả theo khóa"
summary: "Theo dõi map, shuffle và reduce trên nhiều máy bằng một ví dụ đếm tần suất."
grades: [12]
topic: "Xử lý dữ liệu phân tán theo lô"
keywords: ["lớp 12", "MapReduce", "map", "shuffle", "reduce", "dữ liệu lớn"]
---

## Mục tiêu

- Tạo cặp khóa–giá trị trung gian từ từng phần dữ liệu.
- Gom các giá trị cùng khóa trước khi tính kết quả cuối.
- Giải thích vì sao reduce phải xử lý mọi giá trị của cùng một khóa.

## Ba bước của một lượt xử lý

MapReduce chia đầu vào thành các phần. Hàm map đọc từng phần và phát ra cặp khóa–giá trị. Giai đoạn shuffle chuyển các cặp có cùng khóa tới cùng nhóm reducer. Hàm reduce kết hợp các giá trị của một khóa thành kết quả.

Ví dụ đếm từ: map phát ra (tin,1) cho mỗi lần gặp từ tin. Shuffle gom tất cả số 1 của khóa tin. Reduce cộng chúng để tính tổng. Nếu một tác vụ map lỗi, nền tảng có thể chạy lại; vì vậy phép xử lý thường cần có đầu ra xác định và không gây tác dụng phụ trùng lặp ở hệ ngoài.

## Ví dụ

Đầu vào gồm hai dòng: “tin học vui” và “tin học”. Các map phát ra (tin,1), (học,1), (vui,1), (tin,1), (học,1). Sau shuffle, tin nhận [1,1], học nhận [1,1], vui nhận [1]. Reduce cộng được tin:2, học:2, vui:1.

## Luyện tập

1. Map phát ra (cam,1), (tao,1), (cam,1). Kết quả reduce theo khóa là gì?
2. Vì sao các giá trị của cùng một khóa phải được gửi tới cùng một reducer hoặc cùng một nhóm reduce?

## Đáp án gợi ý

1. cam:2, tao:1.
2. Để một phép reduce có thể kết hợp đủ các giá trị cùng khóa và tạo kết quả hoàn chỉnh.

Xem [cheatsheet của bài](/cheatsheet/mapreduce-phan-tan-gom-nhom/).
