---
title: "Dùng fuzzing để tìm đầu vào làm chương trình lỗi"
summary: "Sinh nhiều dữ liệu biên hoặc biến đổi đầu vào để phát hiện crash và vi phạm tính chất."
grades: [11]
topic: "Kiểm thử fuzzing"
keywords: ["lớp 11", "fuzz testing", "kiểm thử", "đầu vào", "lỗi chương trình"]
---

## Mục tiêu

1. Tạo đầu vào tự động thay vì chỉ chọn vài ví dụ bằng tay.
2. Định nghĩa tín hiệu lỗi như crash, ngoại lệ hoặc vi phạm bất biến.
3. Lưu seed và thu nhỏ ca lỗi để tái hiện.

## Kiến thức

Fuzzing liên tục đưa đầu vào được sinh hoặc biến đổi vào một chương trình. Bộ kiểm thử cần oracle, tức tiêu chí nhận ra lỗi: chương trình dừng bất thường, đọc vượt kích thước, trả kết quả trái bất biến hoặc khác kết quả chuẩn. Có thể giới hạn độ dài và giữ seed để lặp lại ca gây lỗi. Fuzzing tìm được nhiều lỗi nhưng không chứng minh không còn lỗi; dữ liệu sinh phải hợp với định dạng để đi sâu tới phần cần kiểm tra.

## Ví dụ

Bộ phân tích gói tin nhận chuỗi byte tối đa 128 byte. Fuzzer sinh các chuỗi có độ dài từ 0 đến 128; mỗi lượt kiểm tra rằng chương trình không crash và nếu chấp nhận gói thì trường độ dài không vượt tổng số byte.

## Luyện tập

1. Vì sao cần nêu tiêu chí lỗi trước khi chạy fuzzer?
2. Fuzzer tìm thấy một crash với seed 42. Em cần lưu gì để tái hiện?

### Đáp án gợi ý

1. Không có oracle thì không biết đầu ra nào được xem là lỗi.
2. Seed, đầu vào đã sinh, phiên bản chương trình và thông tin môi trường liên quan.

Xem [cheatsheet của bài](/cheatsheet/kiem-thu-fuzzing-cho-bo-phan-tich-dau-vao/).

