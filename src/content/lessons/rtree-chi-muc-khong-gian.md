---
title: "R-tree tìm các đối tượng trong một vùng"
summary: "Dùng hộp giới hạn lồng nhau để lọc ứng viên có thể giao với truy vấn không gian."
grades: [12]
topic: "Chỉ mục truy vấn dữ liệu không gian"
keywords: ["lớp 12", "R-tree", "bounding box", "dữ liệu không gian", "truy vấn vùng"]
---

## Mục tiêu

- Đọc hộp giới hạn của nhóm đối tượng trên mặt phẳng.
- Loại nhánh có hộp không giao với vùng truy vấn.
- Giải thích vì sao một ứng viên giao hộp vẫn cần kiểm tra hình học chính xác.

## Chỉ đi vào nhánh có thể chứa kết quả

R-tree tổ chức các đối tượng không gian theo các hộp chữ nhật bao ngoài. Nút trong chứa hộp bao các hộp con; lá chứa hộp bao của đối tượng thật. Khi truy vấn vùng, nếu hộp nút không giao với vùng hỏi thì có thể bỏ qua cả nhánh đó.

Hộp của các nhóm có thể chồng lên nhau, nên một truy vấn có thể phải đi vào nhiều nhánh. Giao hộp chỉ cho biết một đối tượng là ứng viên; hình học thật có thể vẫn không giao với vùng truy vấn. Bước lọc chính xác sau đó loại ứng viên thừa.

## Ví dụ

Một truy vấn hình chữ nhật Q chỉ nằm ở góc đông nam bản đồ. Nút gốc có ba hộp con; hai hộp phía bắc không giao Q nên bỏ qua. Hộp thứ ba giao Q và chứa hai khu đất. Một khu đất thật giao Q; khu còn lại chỉ có hộp bao giao Q, nên bước kiểm tra hình học loại nó.

## Luyện tập

1. Một nhánh có hộp giới hạn nằm hoàn toàn ngoài truy vấn. Có cần kiểm tra từng đối tượng trong nhánh không?
2. Hộp của một hồ nước giao hình chữ nhật truy vấn, nhưng hồ thật nằm ngoài. Kết quả bước lọc hộp có ý nghĩa gì?

## Đáp án gợi ý

1. Không; không đối tượng nào trong hộp đó có thể giao truy vấn.
2. Hồ chỉ là ứng viên do hộp bao; phải kiểm tra hình học chính xác trước khi trả kết quả.

Xem [cheatsheet của bài](/cheatsheet/rtree-chi-muc-khong-gian/).
