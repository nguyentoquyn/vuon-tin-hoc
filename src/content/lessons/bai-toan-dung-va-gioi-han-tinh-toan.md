---
title: "Bài toán dừng và giới hạn của chương trình tổng quát"
summary: "Hiểu vì sao không thể viết một bộ phân tích luôn đoán đúng mọi chương trình có dừng hay không."
grades: [12]
topic: "Tính toán được và bài toán dừng"
keywords: ["lớp 12", "bài toán dừng", "khả năng tính toán", "chương trình", "giới hạn lý thuyết"]
---

## Mục tiêu

1. Phân biệt câu hỏi về một lần chạy với câu hỏi cho mọi chương trình và đầu vào.
2. Mô tả ý tưởng tự tham chiếu trong lập luận về bài toán dừng.
3. Không nhầm tính không quyết định được với chạy chậm.

## Kiến thức

Bài toán dừng hỏi liệu chương trình P có kết thúc khi chạy với dữ liệu x hay không. Có thể mô phỏng một chương trình và nhận ra nó dừng nếu nó thật sự dừng; nhưng nếu nó chạy mãi, ta không thể chỉ chờ một số bước cố định rồi kết luận. Lập luận của Turing cho thấy không tồn tại thuật toán tổng quát luôn trả lời đúng cho mọi cặp (P, x). Đây là giới hạn về khả năng quyết định, không phải lời khẳng định rằng mọi chương trình đều không thể phân tích.

## Ví dụ

Giả sử có công cụ D(P,x) luôn dự đoán đúng chương trình P dừng hay chạy mãi. Ta tạo chương trình Q nhận mã chương trình A, hỏi D(A,A), rồi cố tình chạy mãi nếu D nói dừng và kết thúc nếu D nói chạy mãi. Khi chạy Q với chính mã Q, cả hai câu trả lời của D đều dẫn đến mâu thuẫn.

## Luyện tập

1. Nếu chương trình chưa dừng sau một triệu bước, ta đã biết chắc nó chạy mãi chưa?
2. Bài toán dừng nói về một chương trình cụ thể hay mọi chương trình và đầu vào?

### Đáp án gợi ý

1. Chưa; nó có thể dừng ở bước sau đó.
2. Không có bộ quyết định tổng quát đúng cho mọi chương trình và đầu vào.

Xem [cheatsheet của bài](/cheatsheet/bai-toan-dung-va-gioi-han-tinh-toan/).

