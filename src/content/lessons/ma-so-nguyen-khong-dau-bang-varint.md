---
title: "Đọc số nguyên không dấu mã hóa bằng varint"
summary: "Ghép các nhóm bảy bit theo thứ tự từ thấp đến cao và dùng bit tiếp tục để tìm cuối số."
grades: [11]
topic: "Mã hóa nhị phân có độ dài biến đổi"
keywords: ["lớp 11", "varint", "base 128", "bit tiếp tục", "Protocol Buffers"]
---

## Mục tiêu

- Tách giá trị thành các nhóm bảy bit từ thấp tới cao.
- Đọc bit tiếp tục của từng byte để biết còn byte thuộc cùng giá trị.
- Tính lại số nguyên từ các nhóm bảy bit.

## Giải thích

Dạng varint cơ số 128 dùng bảy bit thấp của mỗi byte để chứa dữ liệu. Bit cao bằng 1 nếu giá trị còn byte tiếp và bằng 0 ở byte cuối. Nhóm đầu tiên có trọng số `128**0`, nhóm sau là `128**1`, rồi tiếp tục tăng theo vị trí.

Bài này dùng varint cho số nguyên không dấu. Nếu chỉ toàn byte có bit tiếp tục mà nguồn dữ liệu đã hết, bộ đọc phải báo giá trị chưa hoàn chỉnh. [Tài liệu mã hóa Protocol Buffers](https://protobuf.dev/programming-guides/encoding/#base-128-varints).

## Ví dụ

Số `300 = 44 + 2 × 128`. Nhóm đầu là `44`, viết thập lục phân là `2C`. Đặt bit tiếp tục cho byte đầu được `AC`. Nhóm sau là `02` và kết thúc giá trị. Dãy mã hóa là `AC 02`. Khi đọc, bỏ bit tiếp tục của `AC` để lấy 44, rồi tính `44 + 2 × 128`.

## Luyện tập

1. Mã hóa số `128` thành các byte viết thập lục phân.
2. Giải mã hai byte `85 03`.

## Đáp án gợi ý

1. `80 01` vì nhóm thấp bằng 0 cần byte tiếp tục, nhóm cao bằng 1 và kết thúc.
2. `85` chứa nhóm thấp bằng 5, `03` chứa nhóm cao bằng 3. Giá trị là `5 + 3 × 128 = 389`.

Xem [cheatsheet của bài](/cheatsheet/ma-so-nguyen-khong-dau-bang-varint/).
