---
title: "Khoanh vùng sự cố mạng bằng công cụ chẩn đoán"
summary: "Kiểm tra lần lượt phân giải tên, khả năng tới máy đích và đường truyền để tìm lớp gây lỗi."
grades: [9]
topic: "Chẩn đoán sự cố mạng"
keywords: ["lớp 9","ping","traceroute","nslookup","DNS","khắc phục mạng"]
---

## Mục tiêu

- Chọn nslookup, ping hoặc traceroute cho câu hỏi chẩn đoán phù hợp.
- Kiểm tra sự cố theo thứ tự từ tên miền tới đường đi.
- Nêu giới hạn của kết quả từ các lệnh kiểm tra.

## Giải thích

Khi một trang không mở được, đừng vội kết luận toàn bộ Internet đang hỏng. Có thể kiểm tra từng lớp. Trước hết, nslookup hỏi DNS tên miền phân giải ra địa chỉ nào. Sau đó ping thử gửi thông điệp tới địa chỉ đích và đo thời gian phản hồi nếu mạng cho phép. Traceroute (trên Windows thường là tracert) cho thấy một phần các bộ định tuyến trên đường tới đích.

Mỗi công cụ trả lời một câu hỏi hẹp. Máy chủ có thể chặn gói ping dù trang web vẫn hoạt động; một bước nhảy trong traceroute không trả lời cũng chưa chứng minh đường đi đã đứt. Hãy so sánh với một địa chỉ khác, thời điểm khác hoặc thiết bị được phép kiểm tra, rồi báo người quản trị khi cần.

## Ví dụ

~~~text
nslookup portal.example.test
ping 192.0.2.40
tracert portal.example.test
~~~

Nếu DNS không trả địa chỉ, hãy kiểm tra tên và DNS trước. Nếu DNS trả địa chỉ nhưng trang vẫn lỗi, kiểm tra kết nối và dịch vụ web; không dùng kết quả ping làm bằng chứng duy nhất.

## Luyện tập

1. Lệnh nào giúp kiểm tra tên miền phân giải ra địa chỉ nào?
2. Ping không nhận phản hồi có luôn chứng minh máy chủ tắt không?
3. Nếu tên miền không phân giải nhưng một địa chỉ IP kiểm tra được, nên kiểm tra phần nào trước?

## Đáp án gợi ý

1. nslookup.
2. Không; gói ping có thể bị chặn hoặc bỏ qua.
3. Kiểm tra DNS, tên miền và cache DNS theo hướng dẫn quản trị.

