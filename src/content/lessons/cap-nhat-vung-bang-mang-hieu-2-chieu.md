---
title: "Cộng nhiều hình chữ nhật bằng mảng hiệu hai chiều"
summary: "Ghi bốn góc cho mỗi lần cập nhật vùng, rồi cộng tích lũy để khôi phục lưới."
grades: [11]
topic: "Cập nhật hàng loạt trên lưới"
keywords: ["lớp 11", "mảng hiệu hai chiều", "cập nhật hình chữ nhật", "prefix sum"]
---

## Sau bài này

- Biểu diễn phép cộng trên một vùng chữ nhật bằng bốn thay đổi ở góc.
- Khôi phục giá trị từng ô bằng tổng tích lũy theo hai chiều.
- Dùng các khoảng nửa mở để thống nhất ranh giới.

## Từ cập nhật vùng sang cập nhật góc

Giả sử lưới có H hàng, W cột và cần cộng x vào mọi ô thuộc [r1,r2) × [c1,c2). Tạo mảng hiệu có thêm hàng, cột đệm; ghi +x tại (r1,c1), -x tại (r2,c1), -x tại (r1,c2), +x tại (r2,c2). Các cặp dấu làm phần tăng triệt tiêu ở ngoài vùng.

Sau khi ghi tất cả cập nhật, lấy tổng tích lũy theo hàng rồi theo cột. Chỉ giữ H × W ô đầu làm lưới kết quả.

Ví dụ lưới 3 × 4 ban đầu bằng 0. Cộng 5 vào [0,2) × [1,3), rồi cộng 2 vào [1,3) × [2,4). Kết quả là:

    0 5 5 0
    0 5 7 2
    0 0 2 2

Ghi mỗi lần cập nhật mất O(1); dựng lưới cuối mất O(HW). Kỹ thuật phù hợp khi có nhiều phép cộng trước lúc cần đọc kết quả.

## Tự kiểm tra

1. Cộng 3 vào hình [1,3) × [0,2) trên lưới 3 × 2 ban đầu bằng 0. Viết bốn thay đổi góc.
2. Vì sao góc (r2,c2) được cộng lại x?

### Đáp án gợi ý

1. +3 tại (1,0), -3 tại (3,0), -3 tại (1,2), +3 tại (3,2).
2. Hai lần trừ loại bỏ phần tăng ở phía dưới và bên phải; góc ngoài cả hai hướng bị trừ hai lần nên được cộng lại một lần.

## Giới hạn

Đây là cách gom cập nhật trước khi dựng kết quả. Nếu cần hỏi tổng sau mỗi lần cập nhật xen kẽ, mảng hiệu tĩnh không đủ.

