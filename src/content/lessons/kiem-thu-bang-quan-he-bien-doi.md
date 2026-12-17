---
title: "Metamorphic testing – Kiểm thử bằng cách biến đổi đầu vào"
summary: "Dùng quan hệ mong đợi giữa đầu ra của các đầu vào liên quan khi chưa biết đáp án chính xác."
grades: [11]
topic: "Kiểm thử quan hệ biến đổi"
keywords: ["lớp 11", "metamorphic testing", "kiểm thử", "quan hệ đầu vào", "oracle"]
---

## Mục tiêu

1. Nêu quan hệ đầu ra phải giữ khi đầu vào biến đổi theo quy tắc.
2. Tạo một đầu vào mới từ đầu vào ban đầu để kiểm tra quan hệ.
3. Nhận ra quan hệ sai có thể xuất phát từ giả định của bài toán.

## Kiến thức

Đôi khi khó tính đáp án đúng cho một đầu vào rất lớn. Kiểm thử metamorphic tạo đầu vào liên quan và kiểm tra quan hệ giữa hai kết quả. Với hàm tính tổng, thêm số 0 không đổi tổng; với hàm trung bình, nhân mọi số với 2 thì trung bình cũng nhân 2. Quan hệ phải đúng theo đặc tả và miền dữ liệu; nếu có tràn số, làm tròn hoặc lọc dữ liệu, cần nêu rõ giả định.

## Ví dụ

Chương trình tính tổng một danh sách lớn. Với dãy A, tính S. Tạo A' bằng cách nối thêm 0; kết quả phải vẫn là S. Kiểm tra này không yêu cầu biết trước S, nhưng có thể phát hiện lỗi như bỏ nhầm phần tử cuối.

## Luyện tập

1. Với hàm tính tổng, quan hệ nào phải đúng khi thêm 0 vào danh sách?
2. Nếu hàm bỏ các số âm theo đặc tả, quan hệ nhân đôi mọi đầu vào có chắc còn giữ không?

### Đáp án gợi ý

1. Tổng không đổi.
2. Không nhất thiết; cần xét đặc tả lọc âm và miền dữ liệu trước khi chọn quan hệ.

Xem [cheatsheet của bài](/cheatsheet/kiem-thu-bang-quan-he-bien-doi/).

