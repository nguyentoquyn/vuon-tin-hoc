---
title: "Hash nhất quán để chia khóa giữa các máy"
summary: "Đặt máy chủ và khóa trên một vòng hash để khi thêm máy chỉ chuyển một phần khóa."
grades: [12]
topic: "Phân phối khóa và mở rộng cụm máy"
keywords: ["lớp 12", "consistent hashing", "phân mảnh", "shard", "mở rộng"]
---

## Mục tiêu

- Mô tả cách ánh xạ cả máy chủ và khóa lên cùng một vòng hash.
- Tìm máy chịu trách nhiệm cho khóa bằng cách đi theo một chiều quanh vòng.
- Giải thích vì sao thêm máy thường chỉ làm một phần khóa đổi nơi lưu.

## Tìm máy kế tiếp trên vòng

Hash nhất quán sắp các vị trí máy chủ trên một vòng có thứ tự. Mỗi khóa cũng được băm lên vòng. Khóa được gán cho máy chủ đầu tiên gặp khi đi theo chiều kim đồng hồ. Khi một máy mới được thêm, nó chỉ nhận các khóa nằm trong đoạn giữa vị trí trước đó và chính nó; phần còn lại giữ nguyên chủ sở hữu.

Nếu mỗi máy chỉ có một vị trí, phân bố có thể lệch. Hệ thống có thể đặt nhiều điểm ảo cho mỗi máy để cân bằng hơn. Khi máy bị bỏ, các khóa thuộc máy đó chuyển tới máy kế tiếp. Cách phân bổ thật còn cần xử lý bản sao và lỗi máy.

## Ví dụ

Trên vòng số 0–99, máy A ở 10, B ở 50, C ở 80. Khóa X ở 42 thuộc B; khóa Y ở 72 thuộc C. Thêm máy D ở 60 thì một phần khóa trong đoạn sau B tới D chuyển sang D, còn X ở 42 vẫn thuộc B.

## Luyện tập

1. Các máy A, B, C lần lượt ở vị trí 12, 45, 76. Khóa ở 50 được gán cho máy nào?
2. Vì sao cách chia khóa bằng hash(key) chia lấy dư cho số máy có thể phải phân phối lại nhiều khóa khi thêm một máy?

## Đáp án gợi ý

1. C, là máy tiếp theo sau vị trí 50 khi đi theo chiều kim đồng hồ.
2. Mẫu số thay đổi nên phần dư của nhiều khóa đổi; hash nhất quán chỉ chuyển các khóa trong đoạn bị ảnh hưởng trên vòng.

Xem [cheatsheet của bài](/cheatsheet/hash-nhat-quan-phan-shard/).
