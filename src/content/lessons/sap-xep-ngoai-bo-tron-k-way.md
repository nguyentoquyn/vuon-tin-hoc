---
title: "External Merge Sort – Sắp xếp dữ liệu lớn hơn bộ nhớ"
summary: "Sắp xếp tệp lớn hơn RAM bằng cách tạo các khối đã xếp rồi trộn theo thứ tự."
grades: [12]
topic: "Xử lý tệp dữ liệu lớn hơn bộ nhớ"
keywords: ["lớp 12", "external sort", "trộn k đường", "RAM", "tệp lớn"]
---

## Mục tiêu

- Chia tệp lớn thành các khối vừa bộ nhớ và ghi từng khối đã sắp xếp.
- Trộn nhiều luồng đã có thứ tự để tạo đầu ra tăng dần.
- Ước lượng vì sao số lượt đọc ghi phụ thuộc dung lượng khối và số luồng.

## Dùng đĩa làm vùng trung gian

Khi tệp lớn hơn RAM, không thể nạp toàn bộ rồi gọi một phép sắp xếp trong bộ nhớ. Sắp xếp ngoài bộ nhớ đọc từng khối vừa giới hạn, sắp xếp khối đó và ghi thành một tệp tạm đã có thứ tự. Sau khi các khối được tạo, hệ thống trộn chúng: mỗi lượt lấy phần tử nhỏ nhất hiện ở đầu các khối, thường bằng một heap, rồi ghi sang tệp kết quả.

Nếu có quá nhiều khối, trộn theo nhiều tầng với số luồng hữu hạn. Cần tính dung lượng tạm và tránh ghi đè tệp nguồn trước khi kết quả được xác minh. Ví dụ dưới đây minh họa phương pháp, không thay cho tối ưu phụ thuộc hệ thống lưu trữ.

## Ví dụ

Tệp 12 GB được xử lý bằng RAM tối đa 3 GB. Chia thành bốn khối 3 GB, sắp xếp riêng rồi ghi ra bốn tệp tạm. Khi trộn, giữ một giá trị đầu từ mỗi tệp; mỗi lần ghi giá trị nhỏ nhất ra đích, đọc giá trị tiếp theo từ tệp vừa chọn. Kết quả cuối tăng dần mà không cần giữ cả 12 GB trong RAM.

## Luyện tập

1. Một tệp 8 GB được chia thành các khối 2 GB. Cần ít nhất bao nhiêu tệp khối đã sắp xếp trước lượt trộn đầu tiên?
2. Khi trộn ba luồng tăng dần, vì sao chỉ cần so sánh ba giá trị đầu hiện tại để chọn phần tử tiếp theo?

## Đáp án gợi ý

1. Bốn khối.
2. Mỗi luồng đã tăng dần nên phần tử nhỏ nhất còn lại của luồng chỉ có thể ở đầu luồng; so ba đầu sẽ tìm được nhỏ nhất toàn cục.

Xem [cheatsheet của bài](/cheatsheet/sap-xep-ngoai-bo-tron-k-way/).
