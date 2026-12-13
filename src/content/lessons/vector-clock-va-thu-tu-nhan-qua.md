---
title: "Dùng vector clock để so quan hệ nhân quả"
summary: "So sánh các bộ đếm theo tiến trình để nhận biết sự kiện nào ảnh hưởng sự kiện nào."
grades: [11]
topic: "Hệ phân tán: đồng hồ vectơ"
keywords: ["lớp 11", "vector clock", "đồng hồ vectơ", "quan hệ nhân quả", "tiến trình"]
---

## Mục tiêu

1. Cập nhật bộ đếm cục bộ khi tiến trình tạo sự kiện.
2. Gộp vector khi nhận thông điệp rồi tăng thành phần của mình.
3. Phân biệt thứ tự nhân quả với các sự kiện độc lập.

## Kiến thức

Mỗi tiến trình giữ vector gồm một bộ đếm cho từng tiến trình. Khi có sự kiện nội bộ hoặc gửi, nó tăng thành phần của mình; khi nhận thông điệp, lấy cực đại từng thành phần giữa vector cục bộ và vector nhận được rồi tăng thành phần của bên nhận. Nếu mọi thành phần của U không lớn hơn V và ít nhất một nhỏ hơn, U có thể xảy ra trước V. Nếu hai vector không so sánh được theo quan hệ này, sự kiện có thể độc lập. Vector clock biểu diễn quan hệ nhân quả nhưng kích thước tăng theo số tiến trình.

## Ví dụ

A và B có vector ban đầu [0,0]. A gửi thông điệp với [1,0]; B có một sự kiện riêng [0,1]. Khi B nhận thông điệp, B gộp max([0,1],[1,0]) rồi tăng thành phần của mình thành [1,2]. Vector nhận biết sự kiện gửi ảnh hưởng lần nhận, còn sự kiện riêng của B vẫn nằm trong lịch sử.

## Luyện tập

1. Nếu vector U=[1,0] và V=[1,2], U có trước V theo quan hệ thành phần không?
2. Vector A=[2,0] và B=[0,3] có thể sắp thứ tự nhân quả từ hai vector này không?

### Đáp án gợi ý

1. Có; mỗi thành phần của U ≤ V và có thành phần nhỏ hơn.
2. Không; mỗi vector lớn hơn ở một thành phần khác, nên chúng không so sánh được.

Xem [cheatsheet của bài](/cheatsheet/vector-clock-va-thu-tu-nhan-qua/).

