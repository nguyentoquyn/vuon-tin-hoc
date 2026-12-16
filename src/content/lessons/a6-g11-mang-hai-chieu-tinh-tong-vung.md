---
title: "Bài thực hành: Tính tổng vùng trên bảng hai chiều"
summary: "Tin học 11 CS · Mảng hai chiều: Mảng hai chiều dùng chỉ số hàng và
  cột; vòng lặp lồng duyệt từng ô. Cần xác định số hàng/cột và kiểm tra biên
  trước khi truy cập."
grades:
  - 11
topic: Tin học 11 CS · Mảng hai chiều
keywords:
  - lớp 11
  - Tin học 11 CS · Mảng hai chiều
  - thực hành
  - bài luyện
  - Kết nối tri thức
---

## Mục tiêu học tập

- Giải thích được trọng tâm của Tin học 11 CS · Mảng hai chiều.
- Áp dụng kiến thức vào tình huống mới bằng lập luận có thể kiểm tra.
- Tạo được bằng chứng học tập và nêu giới hạn của kết luận.

## Kiến thức trọng tâm

Mảng hai chiều dùng chỉ số hàng và cột; vòng lặp lồng duyệt từng ô. Cần xác định số hàng/cột và kiểm tra biên trước khi truy cập.

## Ví dụ có hướng giải

Bảng 3×4 điểm giả: duyệt từng hàng, cộng 12 ô, rồi tính riêng tổng một cột. Đổi nhầm `bang[i][j]` thành `bang[j][i]` có thể vượt số hàng.

## Nhiệm vụ luyện tập

Cho ma trận 2×3 `[[1,2,3],[4,5,6]]`; tính tổng hàng 2 và tổng cột 2 theo đánh số người dùng từ 1.

### Gợi ý đáp án

Tổng hàng 2 là 4+5+6=15; cột 2 là 2+5=7. Trong Python chỉ số bắt đầu 0 nên hàng người dùng số 2 là `m[1]`.

## Tự rà soát

- Không đảo hàng/cột và không truy cập ngoài kích thước.
- Bảng trace i,j và tổng từng vùng.
- Dữ liệu nhỏ tự tạo để luyện vòng lặp lồng.
