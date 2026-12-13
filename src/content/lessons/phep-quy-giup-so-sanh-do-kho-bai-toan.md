---
title: "Dùng phép quy để so sánh độ khó bài toán"
summary: "Biến đổi một bài toán thành bài khác nhưng phải giữ nguyên câu trả lời cần tìm."
grades: [12]
topic: "Phép quy đa thức và độ khó bài toán"
keywords: ["lớp 12", "phép quy", "độ phức tạp", "NP-đầy đủ", "biến đổi bài toán"]
---

## Mục tiêu

1. Nêu điều kiện phép biến đổi phải bảo toàn câu trả lời có/không.
2. Suy ra bài toán A giải nhanh nếu quy được sang bài B giải nhanh.
3. Tránh đảo chiều kết luận về độ khó.

## Kiến thức

Phép quy đa thức từ A sang B biến mỗi đầu vào A thành một đầu vào B trong thời gian đa thức, sao cho đáp án có/không được giữ nguyên. Nếu đã có thuật toán nhanh cho B, ta có thể biến đổi đầu vào A rồi giải B; vì vậy A không khó hơn B theo phép quy đó. Nếu một bài toán khó A quy được sang B, B ít nhất khó như A. Chiều mũi tên rất quan trọng: A ≤p B không tự cho biết B ≤p A.

## Ví dụ

Giả sử ta đã chứng minh bài A quy được sang bài B. Nếu một nhóm tìm thuật toán đa thức cho B, ta có thể dùng chuỗi biến đổi để giải A trong thời gian đa thức cộng với thời gian giải B.

## Luyện tập

1. A ≤p B và B thuộc P. Ta suy ra gì về A?
2. A ≤p B có đủ để kết luận B ≤p A không?

### Đáp án gợi ý

1. A cũng thuộc P vì có thể biến đổi rồi dùng thuật toán giải B.
2. Không; phép quy chỉ được chứng minh theo một chiều.

Xem [cheatsheet của bài](/cheatsheet/phep-quy-giup-so-sanh-do-kho-bai-toan/).

