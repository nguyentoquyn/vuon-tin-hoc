---
title: "Embedding tìm đoạn văn gần nghĩa"
summary: "Biểu diễn văn bản thành vector để xếp hạng đoạn có ý nghĩa gần với câu hỏi."
grades: [12]
topic: "Truy xuất thông tin bằng biểu diễn vector"
keywords: ["lớp 12", "embedding", "vector", "tìm kiếm ngữ nghĩa", "similarity"]
---

## Mục tiêu

- Mô tả embedding ánh xạ văn bản thành vector số có kích thước cố định.
- Xếp hạng ứng viên bằng độ tương đồng vector.
- Nhận biết kết quả gần nghĩa là gợi ý, không phải bằng chứng câu trả lời đúng.

## Từ khóa khác nhau vẫn có thể gần nghĩa

Embedding được tạo bởi một mô hình đã huấn luyện để văn bản có ý nghĩa liên quan thường nằm gần nhau trong không gian vector. Hệ thống biến câu hỏi và các đoạn tài liệu thành vector, rồi xếp hạng theo một thước đo như cosine similarity. Có thể tìm được đoạn phù hợp dù câu hỏi và tài liệu không dùng đúng cùng từ khóa.

Vector gần nhau không bảo đảm hai đoạn tương đương hoặc tài liệu đáng tin. Bộ truy xuất có thể chọn nhầm, bỏ sót hoặc ưu tiên đoạn trùng từ nhưng sai ngữ cảnh. Cần kiểm tra nội dung nguồn và mục đích sử dụng; với tập lớn, chỉ mục gần đúng có thể tăng tốc nhưng có thể làm thay đổi danh sách ứng viên.

## Ví dụ

Câu hỏi “Bàn phím bị kẹt một phím thì thử gì?” có thể gần nghĩa với đoạn “Vệ sinh nút không nhận khi gõ”. Hai đoạn dùng từ khác nhưng mô tả sự cố liên quan. Trước khi hướng dẫn, người dùng vẫn cần mở đoạn nguồn và kiểm tra thiết bị có đúng loại không.

## Luyện tập

1. Hai câu hỏi có từ ngữ khác nhưng cùng nói về cách khôi phục tệp đã xóa. Embedding có thể giúp gì?
2. Một kết quả đứng đầu theo similarity nhưng nói về thiết bị khác. Có nên xem nó là câu trả lời chắc chắn không?

## Đáp án gợi ý

1. Vector có thể xếp đoạn liên quan lên cao dù không trùng từ khóa hoàn toàn.
2. Không. Cần mở nguồn, xác nhận ngữ cảnh và tìm đoạn phù hợp hơn.

Xem [cheatsheet của bài](/cheatsheet/embedding-search-tim-doan-gan-nghia/).
