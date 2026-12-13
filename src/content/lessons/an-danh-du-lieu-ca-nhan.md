---
title: "Ẩn danh và giả danh dữ liệu khác nhau ra sao?"
summary: "Nhận biết dữ liệu vẫn có thể nhận ra một người qua tổ hợp thuộc tính dù đã xóa tên."
grades: [12]
topic: "Quyền riêng tư và quản lý dữ liệu"
keywords: ["lớp 12", "ẩn danh", "giả danh", "dữ liệu cá nhân", "liên kết dữ liệu"]
---

## Sau bài này

- Phân biệt định danh trực tiếp và thuộc tính có thể giúp nhận diện gián tiếp.
- Giải thích giả danh không đồng nghĩa dữ liệu đã ẩn danh.
- Chọn cách giảm dữ liệu thu thập và hạn chế khả năng liên kết.

## Xóa tên chưa chắc đã xóa dấu nhận diện

Tên, số điện thoại và mã học sinh là **định danh trực tiếp**. Ngày sinh, khu vực nhỏ và thời điểm có thể là **thuộc tính gián tiếp**: một mình chúng chưa chắc nhận ra ai, nhưng kết hợp nhiều cột hoặc ghép với nguồn khác có thể khoanh đúng một người.

Ví dụ bảng khảo sát bỏ cột `ho_ten` nhưng vẫn giữ `ngay_sinh`, `phuong` và `lop`. Nếu trong lớp chỉ có một bạn sinh ngày đó ở phường đó, bạn ấy vẫn dễ nhận ra.

- **Giả danh**: thay tên bằng mã như `HS-014`, nhưng bảng ánh xạ mã–tên vẫn còn ở nơi khác. Người giữ bảng có thể nối lại dữ liệu.
- **Ẩn danh**: giảm khả năng liên kết dữ liệu với một người đến mức phù hợp với mục đích và rủi ro cụ thể. Không có một thao tác xóa cột đơn giản nào bảo đảm an toàn tuyệt đối.

Trước khi chia sẻ dữ liệu, hãy hỏi:

1. Có thật cần từng dòng chi tiết không?
2. Có thể chỉ chia sẻ số liệu tổng hợp hoặc khoảng giá trị không?
3. Có thể bỏ bớt ngày chính xác, địa chỉ nhỏ hoặc thuộc tính hiếm không?
4. Ai có quyền truy cập và dữ liệu được xóa khi nào?

Chỉ dùng dữ liệu giả trong bài tập. Với dữ liệu thật, phải có căn cứ, quyền phù hợp và quy trình bảo vệ; không tự đăng tải dữ liệu cá nhân lên nơi công cộng.

## Tự luyện

Một bảng bỏ tên nhưng giữ ngày sinh đầy đủ, lớp và địa chỉ phường. Hãy nêu hai cách giảm nguy cơ nhận diện và giải thích vì sao đổi tên thành mã chưa đủ.

### Đáp án gợi ý

Có thể giảm độ chi tiết ngày sinh, gộp khu vực thành vùng lớn hơn, bỏ cột không cần thiết hoặc chỉ chia sẻ số liệu tổng hợp. Mã vẫn có thể nối lại với người nếu bảng ánh xạ còn tồn tại hoặc dữ liệu khác giúp suy ra danh tính.
