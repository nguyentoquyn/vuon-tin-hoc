---
title: "Tìm khâu giới hạn tốc độ khi sao chép"
summary: "Dùng tốc độ đọc và ghi trong mô hình để ước lượng mốc thời gian ngắn nhất."
grades: [9]
topic: "Giới hạn tốc độ trong đường sao chép tệp"
keywords: ["lớp 9","lưu trữ","tốc độ đọc","tốc độ ghi","nút thắt"]
---

## Mục tiêu

- Tìm khâu chậm nhất khi dữ liệu được truyền lần lượt qua các khâu.
- Tính cận dưới cho thời gian từ dung lượng và tốc độ giới hạn.

## Giải thích

Mỗi khâu trên đường sao chép có tốc độ tối đa, ví dụ tốc độ đọc từ nguồn và tốc độ ghi vào đích. Với một luồng truyền dài, tốc độ toàn đường không thể cao hơn khâu chậm nhất. Nếu các khâu chạy chồng lên nhau hoàn hảo, cận dưới của thời lượng là dung lượng chia cho tốc độ chậm nhất.

Trong thực tế còn có khởi động, cập nhật thông tin tệp, xử lý nhiều tệp nhỏ và thay đổi mức sử dụng. Kết quả tính là mốc lý tưởng để so sánh.

## Ví dụ

Đọc tối đa 80 MB/s, khâu nối tối đa 50 MB/s, ghi tối đa 30 MB/s. Việc sao chép bị giới hạn bởi phần ghi. Tệp 600 MB cần ít nhất `600 / 30 = 20` giây trong mô hình này.

## Luyện tập

1. Nếu khâu ghi tăng lên 100 MB/s còn các khâu khác giữ nguyên, tốc độ toàn đường nhiều nhất là bao nhiêu?
2. Vì sao không thể cam kết tệp 600 MB luôn chép xong đúng thời gian tính theo mốc lý tưởng?

### Đáp án gợi ý

1. 50 MB/s do khâu nối trở thành giới hạn.
2. Chi phí điều khiển, tốc độ thay đổi và việc xử lý các tệp có thể làm thời gian thực lớn hơn.

Xem [cheatsheet của bài](/cheatsheet/tinh-toc-do-toi-da-qua-hai-khau-sao-chep/).
