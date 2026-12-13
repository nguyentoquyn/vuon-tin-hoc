---
title: "Gắn hướng dẫn nhập với đúng ô bằng aria-describedby"
summary: "Nối phần hướng dẫn định dạng với ô nhập để người dùng có thể nghe cả tên và hướng dẫn."
grades: [10]
topic: "Mô tả bổ sung cho điều khiển web"
keywords: ["lớp 10", "aria-describedby", "HTML", "biểu mẫu", "trình đọc màn hình"]
---

## Mục tiêu

- Phân biệt tên ô nhập và hướng dẫn cách nhập.
- Liên kết ô nhập với một phần mô tả bằng ID.
- Kiểm tra nội dung mô tả vẫn rõ ràng khi rời vị trí trực quan của nó.

## Giải thích

Một nhãn rõ ràng cho ô nhập biết ô chứa gì. Hướng dẫn thường nêu cách viết, ví dụ hoặc giới hạn. Dùng `<label>` để đặt tên ô, rồi dùng `aria-describedby` tham chiếu đến `id` của đoạn hướng dẫn. Giữ hướng dẫn nhìn thấy được để mọi người đều có thể dùng.

Có thể ghi nhiều ID cách nhau bằng dấu cách nếu cần nhiều đoạn mô tả. Mỗi ID phải tồn tại và trỏ đúng phần liên quan. Tên ô vẫn giữ ngắn gọn để người dùng dễ di chuyển giữa các trường.

## Ví dụ

Biểu mẫu mượn khay có mã dài sáu ký tự, in ở góc nhãn vật tư.

```html
<label for="ma-khay">Mã khay</label>
<input id="ma-khay" name="ma_khay" aria-describedby="goi-y-ma">
<p id="goi-y-ma">Nhập sáu ký tự trên nhãn. Ví dụ AB1234.</p>
```

Khi ô nhận tiêu điểm, công cụ hỗ trợ có thể đọc tên “Mã khay” và nội dung hướng dẫn.

## Luyện tập

1. Nếu đổi `id` của đoạn hướng dẫn thành `quy-tac-ma`, phần tử nào cần sửa theo?
2. Điền giá trị `aria-describedby` nếu còn tham chiếu thêm đoạn có `id="vi-tri-nhan"`.

## Đáp án gợi ý

1. Sửa giá trị `aria-describedby` trên `<input>` thành `quy-tac-ma`.
2. Với ID đã đổi ở câu trước, viết `aria-describedby="quy-tac-ma vi-tri-nhan"`.

Xem [cheatsheet của bài](/cheatsheet/html-gan-huong-dan-nhap-bang-aria-describedby/).
