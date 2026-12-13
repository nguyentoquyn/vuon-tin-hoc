---
title: "Xác định khi tập bản sao đọc và ghi bắt buộc giao nhau"
summary: "Tính điều kiện quorum trong tập bản sao cố định và phân tích ảnh hưởng của máy không phản hồi."
grades: [12]
topic: "Đọc và ghi trên dữ liệu nhân bản"
keywords: ["lớp 12", "quorum", "bản sao", "hệ phân tán", "phiên bản"]
---

## Mục tiêu

- Đặt `N`, `R`, `W` cho một tập bản sao cố định.
- Chứng minh giao nhau bằng điều kiện `R + W > N`.
- Nhận diện lần đọc hoặc ghi bị chặn khi không đủ phản hồi.

## Giải thích

Giả sử mỗi khóa có đúng `N` bản sao cố định. Lần ghi chờ `W` bản sao xác nhận, lần đọc chờ phản hồi từ `R` bản sao. Nếu hai tập rời nhau, chúng phải chứa tổng cộng `R + W` bản sao khác nhau. Vì chỉ có `N` bản sao, `R + W > N` buộc hai tập có ít nhất một thành viên chung.

Với giả thiết mỗi bản sao xác nhận sau khi lưu và còn giữ phiên bản tương ứng, lần đọc sau một lần ghi đã hoàn thành có chỗ giao để nhận biết phiên bản. Hệ thống vẫn cần quy tắc so phiên bản, xử lý ghi đồng thời và đọc trong lúc ghi. [Bài báo Dynamo về nhân bản và quorum](https://cdn.amazon.science/ac/1d/eb50c4064c538c8ac440ce6a1d91/dynamo-amazons-highly-available-key-value-store.pdf#page=8).

## Ví dụ

Có 5 bản sao A đến E. Với `W = 3`, cập nhật phiên bản 7 được A, B, C xác nhận. Với `R = 3`, lần đọc nhận C, D, E. C thuộc cả hai tập, nên trong ví dụ lần đọc thấy bản 7 từ C và có thể chọn nó theo thứ tự phiên bản.

## Luyện tập

1. Với `N = 5`, `R = 2`, `W = 3`, nêu một cặp tập có thể rời nhau.
2. Nếu `R = 1` và `W = 5` trong mô hình năm bản sao, một máy không phản hồi ảnh hưởng ra sao tới lần ghi?

## Đáp án gợi ý

1. Tập ghi có thể là `{A, B, C}` còn tập đọc là `{D, E}`. Tổng kích thước bằng N nên điều kiện giao nhau chưa đạt.
2. Lần ghi không đủ 5 xác nhận để báo thành công. Có thể nhận được phản hồi đọc khi còn một máy sẵn sàng.

Xem [cheatsheet của bài](/cheatsheet/ban-sao-phan-tan-quorum-doc-va-ghi/).
