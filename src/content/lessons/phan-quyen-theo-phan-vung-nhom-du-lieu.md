---
title: "Giới hạn thao tác theo vùng dữ liệu của từng nhóm"
summary: "Kết hợp quyền thực hiện hành động với quyền truy cập đúng nhóm sở hữu bản ghi."
grades: [11]
topic: "Cách ly quyền dữ liệu trong dịch vụ dùng chung"
keywords: ["lớp 11", "phân quyền", "phân vùng", "phía máy chủ", "quyền sở hữu"]
---

## Mục tiêu

- Phân biệt vai trò của người yêu cầu với nhóm sở hữu dữ liệu.
- Diễn đạt điều kiện cho phép bằng cả hành động và phạm vi.
- Lập ca kiểm tra hai người cùng vai trò nhưng ở các nhóm khác nhau.

## Giải thích

Một dịch vụ có thể phục vụ nhiều nhóm với các vai trò giống nhau. Kiểm tra phân quyền cần biết danh tính, hành động, bản ghi và phạm vi nhóm. Máy chủ lấy quan hệ thành viên từ nguồn đã xác thực và đối chiếu với nhóm sở hữu bản ghi, rồi mới kiểm tra quyền thao tác trong nhóm đó.

Các thao tác đọc danh sách và xem từng mục đều phải giữ ranh giới dữ liệu. Một ca kiểm tra sát với yêu cầu là cho một người được phép sửa trong nhóm của mình và bị từ chối với bản ghi thuộc nhóm khác.

## Ví dụ

Nhóm Sao Lục và nhóm Sao Lam dùng chung dịch vụ đăng ký bệ thử. Hai nhóm đều có người giữ vai trò điều phối. Bản ghi `BT-15` thuộc Sao Lam. Điều phối viên Sao Lam có thể dời lịch `BT-15` nếu vai trò cho phép. Điều phối viên Sao Lục chưa được giao quyền trong Sao Lam nên bị từ chối theo phạm vi nhóm.

## Luyện tập

1. Ghi hai điều kiện cần đồng thời đúng để dời lịch một bản ghi trong ví dụ.
2. Khi liệt kê các bệ thử của người điều phối Sao Lục, dịch vụ phải lọc theo thông tin nào?

## Đáp án gợi ý

1. Người đó có quyền dời lịch và quyền đó có hiệu lực trong nhóm sở hữu bản ghi.
2. Dùng phạm vi nhóm đã xác thực của người yêu cầu và quan hệ sở hữu của các bản ghi.

Xem [cheatsheet của bài](/cheatsheet/phan-quyen-theo-phan-vung-nhom-du-lieu/).
