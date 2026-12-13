---
title: "Tra nhanh về gỡ lỗi với pdb"
summary: "Đặt điểm dừng, xem biến và chọn giữa đi vào hàm hoặc chạy qua lời gọi."
grades: [10]
topic: "Đọc hiểu và gỡ lỗi"
keywords: ["lớp 10", "Python", "pdb", "breakpoint", "gỡ lỗi"]
lesson: "go-loi-tung-buoc-voi-pdb"
---

## Chọn lệnh tại dấu nhắc `(Pdb)`

| Lệnh | Việc cần làm |
| --- | --- |
| `p ten_bien` | Xem biến đã được gán |
| `s` | Đi từng bước, có thể vào hàm được gọi |
| `n` | Chạy qua lời gọi và dừng ở dòng kế tiếp trong hàm hiện tại |
| `c` | Tiếp tục đến điểm dừng tiếp theo hoặc kết thúc |

Đặt `breakpoint()` trước đoạn cần theo dõi rồi chạy tệp Python trong terminal. Ví dụ, trước phép chia trung bình, `p so_luong` cho giá trị 4 dù danh sách có 3 điểm. Sau khi sửa cách tính số lượng, bỏ điểm dừng và chạy lại để kiểm tra kết quả.

Ôn [bài Gỡ lỗi từng bước với pdb trong Python](/bai-hoc/go-loi-tung-buoc-voi-pdb/).
