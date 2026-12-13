---
title: "Ba vai trò trong nhóm làm phần mềm"
summary: "Theo dõi cách người thiết kế giao diện, lập trình và kiểm thử phối hợp từ yêu cầu đến phiên bản sửa."
grades: [9]
topic: "Tin học và định hướng nghề nghiệp"
keywords: ["lớp 9", "nghề tin học", "thiết kế giao diện", "lập trình viên", "kiểm thử phần mềm"]
---

## Sau bài này

- Nêu công việc và sản phẩm của người thiết kế giao diện, lập trình và kiểm thử phần mềm.
- Mô tả cách ba vai trò trao đổi khi một tính năng hoạt động sai.
- Liên hệ một công việc với kĩ năng hoặc sở thích của em.

## Một tính năng qua ba vai trò

Câu lạc bộ làm một trang tìm đồ thất lạc. Mỗi món có mã, tên và trạng thái “Chưa nhận” hoặc “Đã nhận”. Nhóm muốn người dùng có thể lọc nhanh các món đang chờ người nhận.

| Vai trò | Công việc trong dự án | Sản phẩm bàn giao |
| --- | --- | --- |
| Thiết kế giao diện | Tìm hiểu người dùng muốn tra cứu gì, đặt tên nút và phác bố cục | Bản phác có nút “Chưa nhận” và cách hiện danh sách rỗng |
| Lập trình | Biến bản phác và quy tắc lọc thành chức năng chạy được | Mã nguồn và trang có bộ lọc |
| Kiểm thử phần mềm | Dùng các bộ dữ liệu mẫu, đối chiếu kết quả với yêu cầu và ghi nhận lỗi | Ca kiểm thử và báo cáo kết quả |

Trong một nhóm nhỏ, một người có thể đảm nhiệm nhiều vai trò. Cả nhóm cùng đối chiếu công việc của mình với yêu cầu “khi người dùng chọn Chưa nhận, danh sách chỉ hiện các món có cùng trạng thái”.

## Ví dụ bàn giao một lỗi chức năng

Bản thử có hộp bút `A01` chưa nhận và bình nước `A02` đã nhận. Người kiểm thử chọn “Chưa nhận”. Trang hiện cả hai món, trong khi kết quả dự kiến chỉ có `A01`. Báo cáo ghi phiên bản, hai mục dữ liệu, thao tác và kết quả để đồng đội có thể kiểm tra cùng tình huống.

Người lập trình sửa điều kiện lọc. Người kiểm thử chạy lại ca đó và kiểm tra cả chế độ “Tất cả”. Nếu nhiều người dùng hiểu nhầm nhãn lọc, người thiết kế thử cách đặt tên rõ hơn với bạn trong lớp. Mỗi người bàn giao một kết quả mà người tiếp theo có thể sử dụng.

## Luyện tập

Với cùng dữ liệu `A01` và `A02`, nút “Tất cả” chỉ hiện `A01` dù cả hai món đều có trong danh sách.

1. Viết báo cáo ngắn gồm thao tác, kết quả dự kiến và kết quả quan sát.
2. Sau khi lập trình viên sửa nút, em sẽ thử lại hai chế độ nào? Mỗi chế độ cần hiện những mục nào?
3. Chọn một trong ba vai trò. Nêu một kĩ năng em muốn luyện và một sản phẩm em có thể làm thử.

### Đáp án gợi ý

1. Với dữ liệu gồm `A01` chưa nhận và `A02` đã nhận, chọn “Tất cả”. Dự kiến hiện `A01` và `A02`. Trang hiện `A01`.
2. “Tất cả” phải hiện cả hai. “Chưa nhận” phải hiện `A01`.
3. Ví dụ, nếu em thích thiết kế giao diện, hãy luyện viết nhãn nút dễ hiểu và phác hai màn hình, một có kết quả và một khi danh sách rỗng.
