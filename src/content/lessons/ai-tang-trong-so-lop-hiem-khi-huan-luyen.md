---
title: "Tăng ảnh hưởng của lớp hiếm bằng trọng số khi huấn luyện"
summary: "Tính hàm mất mát trung bình có trọng số và phân biệt trọng số với số lượng mẫu."
grades: [11]
topic: "Học máy với dữ liệu mất cân bằng"
keywords: ["lớp 11", "trọng số lớp", "loss", "lớp hiếm", "huấn luyện"]
---

## Mục tiêu

- Tính mất mát trung bình có trọng số từ mất mát từng mẫu.
- Giải thích vì sao trọng số đổi ảnh hưởng của một lớp tới mục tiêu tối ưu.
- So sánh mô hình bằng chỉ số đánh giá riêng cho từng lớp sau khi huấn luyện.

## Giải thích

Hàm mất mát đánh giá mức sai của dự đoán. Trong bài này, mỗi mẫu thuộc lớp `c` nhận trọng số dương `w_c`. Mất mát có trọng số bằng tổng `w_c × loss` của mọi mẫu chia tổng trọng số. Khi nâng trọng số lớp hiếm, sai số ở các mẫu lớp đó có ảnh hưởng lớn hơn trong phép tính.

Trọng số thay đổi mục tiêu tối ưu trên cùng dữ liệu đầu vào. Sau khi huấn luyện, đánh giá riêng trên tập giữ lại theo cách xác định trước. Xem chỉ số từng lớp để phát hiện tình huống một lớp cải thiện còn lớp khác giảm.

## Ví dụ

Tám mẫu thông thường có mất mát trung bình `0,2`. Hai mẫu hiếm có trung bình `0,6`. Mất mát không trọng số là `(8 × 0,2 + 2 × 0,6) / 10 = 0,28`. Với trọng số 1 và 4 tương ứng, kết quả là `(8 × 0,2 + 2 × 4 × 0,6) / (8 × 1 + 2 × 4) = 0,4`. Cả hai lớp đóng góp tổng trọng số 8.

## Luyện tập

1. Có ba mẫu thường trọng số 1 và một mẫu hiếm. Đặt trọng số mẫu hiếm bao nhiêu để hai lớp có cùng tổng trọng số?
2. Hai mô hình có độ chính xác chung bằng nhau. Quan sát nào giúp biết mô hình có trọng số xử lý lớp hiếm ra sao?

## Đáp án gợi ý

1. Đặt trọng số 3 cho lớp hiếm vì nhóm thường đã có tổng trọng số 3.
2. Xem số mẫu hiếm đoán đúng, recall của lớp hiếm và các nhầm lẫn liên quan trên cùng tập đánh giá.

Xem [cheatsheet của bài](/cheatsheet/ai-tang-trong-so-lop-hiem-khi-huan-luyen/).
