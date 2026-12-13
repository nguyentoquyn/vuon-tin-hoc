---
title: "Liên kết các bảng bằng mã định danh"
summary: "Dùng một mã ổn định để nối bản ghi giữa hai bảng mà không lặp lại mọi thông tin."
grades: [8]
topic: "Mô hình dữ liệu có quan hệ"
keywords: ["lớp 8", "bảng dữ liệu", "mã định danh", "liên kết", "bản ghi"]
---

## Sau bài này

- Nêu được vì sao nhiều bảng có thể cùng tham chiếu một mã định danh.
- Đọc mối liên hệ một-nhiều giữa hai loại bản ghi.
- Giải thích vì sao cần kiểm tra mã được tham chiếu có tồn tại.

## Dùng mã để nối các bản ghi

Khi một bảng chứa nhiều loại thông tin, việc chép cùng một tên hoặc mô tả vào mọi hàng dễ tạo sai khác. Ta có thể lưu mỗi đối tượng một lần và gán cho nó một mã ổn định. Bảng khác ghi mã đó để chỉ đúng đối tượng liên quan.

Ví dụ thư viện có bảng bạn đọc và bảng lượt mượn. Mỗi bạn đọc có một mã riêng. Mỗi lượt mượn ghi mã bạn đọc, mã cuốn sách và ngày mượn. Một bạn đọc có thể xuất hiện trong nhiều lượt mượn; đó là quan hệ một-nhiều.

Mã cần duy nhất trong bảng đối tượng và không nên thay đổi tùy tiện. Bảng lượt mượn không nên trỏ tới mã không có trong bảng bạn đọc. Nếu mã thiếu, không thể biết lượt mượn thuộc về ai. Mô hình này chỉ mô tả cách tổ chức; quyền xem hoặc sửa dữ liệu vẫn cần được quy định riêng.

## Ví dụ: thiết bị trong phòng thí nghiệm

| Thiết bị | Tên |
| --- | --- |
| TB07 | Nhiệt kế |
| TB12 | Cân điện tử |

| Lần kiểm tra | Mã thiết bị | Ngày |
| --- | --- | --- |
| KT01 | TB07 | 10/09 |
| KT02 | TB07 | 12/09 |
| KT03 | TB12 | 12/09 |

Hai lần kiểm tra cùng tham chiếu TB07, nên nhóm có thể đổi tên hiển thị của thiết bị ở một nơi mà không sửa từng lượt kiểm tra.

## Luyện tập

Một bảng câu lạc bộ lưu mã thành viên và tên; bảng tham dự lưu ngày cùng mã thành viên. Vì sao nên dùng mã thay vì chỉ ghi tên? Điều gì cần làm nếu bảng tham dự ghi mã MT99 nhưng bảng thành viên không có mã đó?

### Đáp án gợi ý

Hai người có thể trùng tên, nên mã phân biệt đúng thành viên. Cần kiểm tra và sửa dữ liệu với người phụ trách; không tự đoán người tham dự. Mọi mã được tham chiếu phải có bản ghi tương ứng.
