---
title: "Bài tập: Tìm lần xuất hiện đầu/cuối trong dãy"
summary: "Tin học 11 CS · Thực hành tìm kiếm: Khi dãy có giá trị trùng, một kết
  quả tìm thấy bất kỳ chưa chắc là vị trí đầu/cuối. Có thể tiếp tục tìm ở nửa
  phù hợp hoặc dùng lower/upper bound."
grades:
  - 11
topic: Tin học 11 CS · Thực hành tìm kiếm
keywords:
  - lớp 11
  - Tin học 11 CS · Thực hành tìm kiếm
  - thực hành
  - bài luyện
  - Kết nối tri thức
---

## Mục tiêu học tập

- Giải thích được trọng tâm của Tin học 11 CS · Thực hành tìm kiếm.
- Áp dụng kiến thức vào tình huống mới bằng lập luận có thể kiểm tra.
- Tạo được bằng chứng học tập và nêu giới hạn của kết luận.

## Kiến thức trọng tâm

Khi dãy có giá trị trùng, một kết quả tìm thấy bất kỳ chưa chắc là vị trí đầu/cuối. Có thể tiếp tục tìm ở nửa phù hợp hoặc dùng lower/upper bound.

## Ví dụ có hướng giải

Trong `[2,4,4,4,9]`, tìm nhị phân gặp 4 ở chỉ số giữa nhưng lần đầu là 1 và lần cuối là 3.

## Nhiệm vụ luyện tập

Thiết kế thuật toán tìm vị trí đầu tiên của 7 trong `[1,7,7,7,10]`; nêu bất biến vùng tìm.

### Gợi ý đáp án

Khi gặp 7, ghi vị trí và tiếp tục tìm phía trái; dừng khi vùng trái không còn ứng viên. Kết quả 1 theo chỉ số 0-based.

## Tự rà soát

- Thuật toán không bỏ lỡ bản sao ở phía cần tìm.
- Trace biên mỗi vòng và ca trùng.
- Nâng sâu tìm kiếm trong dãy đã sắp; không dùng cho dữ liệu chưa sắp.
