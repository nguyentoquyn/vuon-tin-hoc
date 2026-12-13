---
title: "DNSSEC kiểm tra tính xác thực của bản ghi DNS"
summary: "Theo chuỗi chữ ký để nhận biết dữ liệu DNS bị thay đổi hoặc không có nguồn xác nhận."
grades: [9]
topic: "Xác thực dữ liệu tên miền bằng DNSSEC"
keywords: ["lớp 9","DNSSEC","DNS","chữ ký số","xác thực"]
---

## Sau bài này
- Phân biệt xác thực dữ liệu DNS với mã hóa truy vấn.
- Mô tả vì sao chữ ký cần được nối với khóa tin cậy.
- Nêu điều DNSSEC không chứng minh về một trang web.

## Chữ ký kiểm tra nguồn dữ liệu, không giấu truy vấn

DNS thông thường trả lời câu hỏi tên miền ánh xạ tới địa chỉ nào. DNSSEC bổ sung chữ ký số cho một số bản ghi và chuỗi khóa, giúp bộ phân giải kiểm tra dữ liệu có được ký theo chuỗi tin cậy và có bị sửa hay không.

DNSSEC không làm nội dung truy vấn bí mật; người quan sát mạng vẫn có thể biết tên miền đang được hỏi nếu giao thức mã hóa riêng không được dùng. Chữ ký cũng không chứng minh trang đích vô hại: một tên miền độc hại vẫn có thể có bản ghi được ký hợp lệ.

## Ví dụ

Bộ phân giải nhận địa chỉ cho lop.example nhưng chữ ký không khớp với dữ liệu và khóa đã kiểm. Nó từ chối câu trả lời không xác thực thay vì dùng địa chỉ bị sửa.

## Luyện tập
1. DNSSEC tự nó có che tên miền em hỏi khỏi người quan sát mạng không?
2. Chữ ký hợp lệ có chứng minh trang web không chứa lừa đảo không?

### Đáp án gợi ý
1. Không; nó xác thực dữ liệu DNS, không mã hóa truy vấn.
2. Không. Nó chỉ kiểm tra nguồn và tính toàn vẹn của bản ghi theo chuỗi tin cậy.

Xem [cheatsheet của bài](/cheatsheet/dnssec-xac-minh-ban-ghi-bang-chu-ky/).
