---
title: "Chọn CSV hay JSON cho dữ liệu"
summary: "So sánh bảng phẳng với cấu trúc có thể lồng nhau để chọn định dạng phù hợp."
grades: [8]
topic: "Định dạng dữ liệu có cấu trúc"
keywords: ["lớp 8", "CSV", "JSON", "bảng", "dữ liệu lồng nhau"]
---

## Sau bài này

- Mô tả dữ liệu dạng hàng-cột trong CSV.
- Nhận ra JSON có thể chứa danh sách và các nhóm giá trị lồng nhau.
- Chọn định dạng dựa trên hình dạng dữ liệu và nêu giới hạn của lựa chọn.

## Hai định dạng văn bản, hai cách tổ chức

CSV thường lưu một bảng phẳng: hàng đầu ghi tên cột, mỗi hàng sau là một bản ghi. Nó phù hợp khi các bản ghi có cùng loại trường, chẳng hạn mỗi lần đo có mã cảm biến, thời điểm và nhiệt độ. Dấu phẩy trong nội dung cần được xử lý theo quy tắc trích dẫn; không phải cứ tách bằng dấu phẩy là đọc đúng mọi tệp.

JSON biểu diễn cặp tên–giá trị, danh sách và các nhóm lồng nhau. Nó phù hợp khi một đối tượng có các phần con, chẳng hạn một chuyến đi có tên, điểm dừng và danh sách hành khách. JSON vẫn là văn bản; phần mềm cần đọc đúng cú pháp và cấu trúc đã thống nhất.

Hai định dạng không tự bảo vệ quyền riêng tư. Người nhận có thể mở và đọc nội dung nếu có tệp. Trước khi chia sẻ, kiểm tra có thông tin cá nhân nào không cần thiết hay không.

## Ví dụ: theo dõi chuyến xe

Nếu mỗi hàng chỉ cần một chuyến với mã xe, ngày và số khách, CSV là cấu trúc phẳng dễ đọc. Nếu mỗi chuyến còn có danh sách nhiều điểm dừng, JSON có thể ghi danh sách đó bên trong bản ghi chuyến. Chọn định dạng theo hệ thống sẽ nhận dữ liệu và cách các trường được dùng.

    CSV:
    ma_xe,ngay,so_khach
    XE08,12/10,4

    JSON:
    {"ma_xe":"XE08","ngay":"12/10","diem_dung":["Bến A","Bến B"]}

## Luyện tập

Chọn định dạng phù hợp hơn và giải thích: (a) danh sách ba cảm biến có cùng các trường mã, giờ và nhiệt độ; (b) một bản ghi sự kiện có danh sách nhiều người tham gia. Nêu một điều cần kiểm tra trước khi chia sẻ mỗi tệp.

### Đáp án gợi ý

(a) CSV phù hợp với bảng phẳng cùng trường; (b) JSON có thể chứa danh sách người tham gia. Cả hai cần kiểm tra cú pháp/nhãn và loại bỏ dữ liệu cá nhân không cần thiết trước khi gửi.
