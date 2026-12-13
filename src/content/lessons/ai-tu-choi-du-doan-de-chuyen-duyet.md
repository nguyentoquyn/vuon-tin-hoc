---
title: "Đo độ bao phủ khi mô hình chuyển ca khó cho người duyệt"
summary: "So tỉ lệ dự đoán tự động và độ chính xác trên nhóm mô hình chấp nhận ở mỗi ngưỡng."
grades: [11]
topic: "Phân loại có lựa chọn từ chối"
keywords: ["lớp 11", "độ bao phủ", "điểm tin cậy", "ngưỡng", "duyệt thủ công"]
---

## Mục tiêu

- Tách mẫu tự động gắn nhãn khỏi mẫu chuyển cho người duyệt.
- Tính độ bao phủ và độ chính xác trên các mẫu được tự động xử lý.
- So hai ngưỡng với lượng công việc có thể duyệt thủ công.

## Giải thích

Có thể yêu cầu mô hình chỉ nhận một nhãn tự động khi điểm của dự đoán đạt ngưỡng. Những mẫu còn lại được chuyển cho người duyệt. **Độ bao phủ** là số mẫu được xử lý tự động chia cho tổng số mẫu. Độ chính xác của nhóm tự động lấy số mẫu tự động đúng chia cho số mẫu tự động.

Tăng ngưỡng thường giảm hoặc giữ nguyên độ bao phủ với cùng một tập điểm. Độ chính xác trên nhóm tự động phải được đo bằng nhãn thật vì nó phụ thuộc mô hình và dữ liệu. Ghi thêm số ca cần người duyệt để biết phương án có dùng được trong thực tế.

## Ví dụ

Trong 50 ảnh cần phân loại khay, ngưỡng A cho 40 ảnh tự động, 36 ảnh đúng. Độ bao phủ là `80%`, độ chính xác nhóm tự động là `90%`, còn 10 ca phải duyệt. Ngưỡng B chỉ cho 30 ảnh tự động, 29 ảnh đúng. Các số tương ứng là `60%`, khoảng `96,7%` và 20 ca phải duyệt.

## Luyện tập

1. Tổ trực chỉ duyệt kịp 12 ca trong một lượt. Ngưỡng nào trong ví dụ phù hợp với sức xử lý đó?
2. Khi không có mẫu nào đạt ngưỡng, độ bao phủ và độ chính xác nhóm tự động là bao nhiêu?

## Đáp án gợi ý

1. Ngưỡng A chuyển 10 ca nên phù hợp. Ngưỡng B chuyển 20 ca, vượt sức xử lý của tổ.
2. Độ bao phủ bằng 0% nếu tập có mẫu. Độ chính xác nhóm tự động chưa xác định vì mẫu số là 0.

Xem [cheatsheet của bài](/cheatsheet/ai-tu-choi-du-doan-de-chuyen-duyet/).
