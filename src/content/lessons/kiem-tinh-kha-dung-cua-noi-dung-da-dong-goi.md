---
title: "Kiểm liên kết tương đối sau khi chuyển một bộ học liệu"
summary: "Dự đoán liên kết nội bộ còn dùng được khi di chuyển cả cây hoặc chỉ rời một tệp."
grades: [7]
topic: "Tính di động của liên kết tương đối"
keywords: ["lớp 7","đường dẫn","bộ tệp","liên kết"]
---

## Sau bài này

- Theo một liên kết mẫu từ tệp chứa nó đến đích.
- Phân biệt di chuyển cả cấu trúc với làm đứt quan hệ giữa hai tệp.

## Kiến thức

Một tệp huong-dan.html có thể gọi hinh/so-do.png theo đường dẫn tính từ vị trí của nó. Khi chuyển cả thư mục mà giữ nguyên cấu trúc bên trong, quan hệ ấy giữ nguyên. Nếu chỉ chuyển huong-dan.html tới một thư mục không có hinh, đường dẫn sẽ không tìm thấy ảnh ở nơi mới.

## Ví dụ

Bộ mẫu có bai/huong-dan.html và bai/hinh/so-do.png. Chuyển cả bai sang thư mục nộp vẫn giữ ảnh ở dưới hinh. Chuyển riêng huong-dan.html thì ảnh có thể mất.

## Tự luyện

1. Nếu đổi tên thư mục hinh thành anh mà không sửa liên kết, chuyện gì xảy ra?
2. Vì sao mở tệp từ bộ đã sao chép quan trọng hơn mở bản gốc lần nữa?

### Đáp án gợi ý

1. Đường hinh/so-do.png không còn khớp vị trí thật. Cần sửa liên kết và thử lại.
2. Bản gốc vẫn có thể giữ cấu trúc đúng dù bộ sao chép thiếu tệp. Cần thử từ đúng nơi sẽ giao.
