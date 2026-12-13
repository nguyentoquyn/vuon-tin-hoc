---
title: "Kiểm chứng lời giải khi đề có nhiều đáp án đúng"
summary: "Đọc đầu ra như một chứng chỉ rồi xác minh điều kiện và mục tiêu."
grades: [12]
topic: "Kiểm chứng lời giải khi đề có nhiều đáp án đúng"
keywords: ["lớp 12","HSG Tin học","ICPC","Bài tổng hợp HSG và ICPC","validator","constructive output"]
---

## Sau bài này

Đọc đầu ra như một chứng chỉ rồi xác minh điều kiện và mục tiêu.

## Ý tưởng và điều kiện áp dụng

Bài dựng cấu hình có thể cho nhiều đầu ra đúng, nên không thể so chuỗi nguyên văn với đáp án mẫu. Trình kiểm chứng đọc số lượng, miền chỉ số và ràng buộc cấu trúc trước khi tính giá trị. Với bài tối ưu, còn so giá trị với đáp án tối ưu hoặc một cận được chứng minh. Khi tự luyện, nên xác minh độc lập với thuật toán sinh kết quả.

## Ví dụ có lời giải

Đề yêu cầu một tô pô cho a→c,b→c. Hai kết quả a b c và b a c đều đúng. Trình kiểm chứng lưu pos, kiểm đây là hoán vị và kiểm pos[u]<pos[v] cho mỗi cung.

## Luyện tập

1. Đầu ra a a c có thỏa riêng hai bất đẳng thức không và vì sao vẫn phải loại?
2. Với bài chọn tập tối đa, tập hợp lệ thôi đã đủ chấp nhận chưa?

## Đáp án

1. Không có pos[b] hợp lệ vì b bị thiếu. Cần kiểm tính hoán vị để phát hiện lỗi trước khi đọc vị trí.
2. Chưa. Cần kiểm thêm tổng điểm bằng mức tối ưu mong đợi.

Xem [phiếu tra nhanh](/cheatsheet/icpc-kiem-chung-dap-an-khong-duy-nhat/).
