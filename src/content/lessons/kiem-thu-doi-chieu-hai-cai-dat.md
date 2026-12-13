---
title: "Đối chiếu hai cách cài đặt cùng một thuật toán"
summary: "Dùng kiểm thử vi sai để tìm đầu vào khiến hai chương trình cho kết quả khác nhau."
grades: [11]
topic: "Kiểm thử vi sai"
keywords: ["lớp 11", "kiểm thử", "differential testing", "đối chiếu", "thuật toán"]
---

## Mục tiêu

1. Chọn một cách cài đặt đã được tin cậy làm chuẩn so sánh.
2. Tạo cùng đầu vào cho hai chương trình và so kết quả theo cùng quy ước.
3. Giảm đầu vào gây khác biệt để xác định lỗi.

## Kiến thức

Kiểm thử vi sai so sánh kết quả của hai cách cài đặt cho cùng dữ liệu. Có thể dùng thư viện chuẩn làm đối chiếu cho hàm tự viết, hoặc so hai thuật toán độc lập. Cần chuẩn hóa thứ tự nếu kết quả là một tập hợp, đặt giới hạn cho sinh dữ liệu và kiểm tra trường hợp biên. Nếu cả hai chương trình cùng sai theo một cách, phép đối chiếu không phát hiện được lỗi; vì thế nguồn chuẩn phải đáng tin hoặc có tính chất độc lập để kiểm tra.

## Ví dụ

Hàm sắp xếp tự viết được thử với danh sách số ngẫu nhiên. So danh sách đầu ra với sorted(danh_sach), đồng thời kiểm tra rằng độ dài không đổi. Nếu kết quả khác, lưu hạt giống tạo dữ liệu để chạy lại lỗi.

## Luyện tập

1. Hai hàm sắp xếp trả cùng kết quả trên 10 000 ca. Điều đó chứng minh cả hai đúng với mọi đầu vào không?
2. Nếu đầu ra là tập hợp không có thứ tự, cần làm gì trước khi so sánh?

### Đáp án gợi ý

1. Không; chỉ các ca đã thử được kiểm tra, và hai cài đặt có thể cùng mắc lỗi.
2. Chuẩn hóa, chẳng hạn sắp xếp hai tập kết quả theo cùng một quy tắc rồi mới đối chiếu.

Xem [cheatsheet của bài](/cheatsheet/kiem-thu-doi-chieu-hai-cai-dat/).

