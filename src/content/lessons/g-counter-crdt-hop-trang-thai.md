---
title: "G-counter CRDT hợp bộ đếm mà không mất lượt tăng"
summary: "Ghi số lần tăng riêng ở từng bản sao rồi hợp nhất bằng giá trị lớn nhất theo thành phần."
grades: [12]
topic: "Hợp nhất trạng thái đơn điệu trong hệ phân tán"
keywords: ["lớp 12", "CRDT", "G-counter", "hợp nhất", "bản sao"]
---

## Mục tiêu

- Mô tả cách mỗi bản sao chỉ tăng bộ đếm thành phần của chính nó.
- Hợp nhất hai trạng thái bằng phép lấy lớn nhất theo từng thành phần.
- Tính tổng toàn cục sau khi hợp nhất và nêu giả định các bản sao sẽ trao đổi.

## Mỗi bản sao giữ một thành phần

G-counter là một bộ đếm CRDT tăng đơn điệu. Mỗi bản sao giữ một số không âm cho chính nó. Khi bản sao tăng bộ đếm, nó chỉ tăng thành phần của mình. Khi nhận trạng thái từ nơi khác, nó lấy giá trị lớn hơn ở mỗi thành phần. Phép lấy lớn nhất có tính giao hoán, kết hợp và lặp lại không đổi kết quả, nên thứ tự nhận thông điệp không làm mất lần tăng đã ghi.

Giá trị tổng là tổng các thành phần. G-counter hỗ trợ tăng nhưng không hỗ trợ giảm một cách đơn giản; thao tác giảm cần một mô hình khác. Các máy cần dùng định danh thành phần duy nhất và cuối cùng trao đổi trạng thái để thấy cùng kết quả.

## Ví dụ

Bản sao A giữ [A: 3, B: 0], còn B giữ [A: 1, B: 2]. Sau khi hợp nhất từng vị trí bằng giá trị lớn nhất, cả hai có [A: 3, B: 2], tổng bằng 5. Các lần tăng độc lập ở mỗi máy được giữ lại.

## Luyện tập

1. A giữ [A: 4, B: 1], B giữ [A: 2, B: 3]. Trạng thái sau khi hợp nhất và tổng là gì?
2. Nếu một bản sao giảm thành phần của nó từ 5 xuống 2 rồi gửi trạng thái, quy tắc lấy lớn nhất có thể làm giá trị toàn cục giảm không?

## Đáp án gợi ý

1. [A: 4, B: 3], tổng 7.
2. Không. Bản sao khác vẫn có thể giữ 5; phép lấy lớn nhất giữ giá trị 5. G-counter chỉ được thiết kế cho thao tác tăng.

Xem [cheatsheet của bài](/cheatsheet/g-counter-crdt-hop-trang-thai/).
