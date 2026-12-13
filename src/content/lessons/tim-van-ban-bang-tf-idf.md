---
title: "Xếp hạng đoạn văn theo trọng số TF-IDF"
summary: "Tính trọng số từ dựa trên số lần xuất hiện và mức độ phổ biến trong tập tài liệu."
grades: [12]
topic: "Khoa học dữ liệu và truy xuất thông tin"
keywords: ["lớp 12","TF-IDF","tần số từ","tần số tài liệu","tìm kiếm","xếp hạng"]
---

## Mục tiêu

- Phân biệt tần số từ trong một tài liệu với số tài liệu chứa từ.
- Tính trọng số bằng công thức TF-IDF đã cho.
- Xếp hạng các đoạn ngắn theo điểm của từ truy vấn.

## Một từ xuất hiện ở đâu và bao nhiêu lần

Trong bài này, `TF(t, d)` là số lần từ `t` xuất hiện trong tài liệu `d`. `df(t)` là số tài liệu chứa từ ít nhất một lần. Với `N` tài liệu và từ có trong tập, dùng `IDF(t) = ln(N / df(t))`. Khi một từ xuất hiện ở mọi tài liệu, IDF theo công thức này bằng 0.

Trọng số TF-IDF là tích của TF và IDF. Ví dụ đơn giản tính điểm bằng tổng trọng số các từ truy vấn phân biệt đã biết. Mô hình thật có thể chuẩn hóa độ dài đoạn hoặc chọn công thức làm trơn khác. Giữ cùng quy tắc tách từ khi lập chỉ mục và khi đọc truy vấn.

## Ví dụ tìm tài liệu robot

D1 có các từ `robot robot sân`, D2 có `robot cảm_biến` và D3 có `sân lịch`. Từ `robot` ở hai tài liệu nên IDF khoảng 0,405. Từ `cảm_biến` ở một tài liệu nên IDF khoảng 1,099. Với truy vấn `robot cảm_biến`, D1 đạt `2 × ln(3/2) ≈ 0,811`. D2 đạt `ln(3/2) + ln(3) ≈ 1,504`, đứng đầu. D3 có điểm 0.

## Thực hành

1. Tính `df` và `IDF` của `sân` trong tập trên.
2. Nếu chỉ truy vấn `robot`, tài liệu nào đứng trước theo cách tính của bài?
3. Thêm D4 có từ `cảm_biến`. IDF của từ đó đổi thế nào?

### Đáp án gợi ý

1. `df = 2`, `IDF = ln(3/2) ≈ 0,405`.
2. D1 đứng trước vì có TF bằng 2, còn D2 có TF bằng 1. Hai tài liệu dùng cùng IDF của từ đó.
3. `N = 4` và `df = 2`, nên IDF mới là `ln(2) ≈ 0,693`, thấp hơn `ln(3)`.

Xem [cheatsheet của bài](/cheatsheet/tim-van-ban-bang-tf-idf/).
