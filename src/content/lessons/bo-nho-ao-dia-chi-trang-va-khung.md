---
title: "Dịch địa chỉ bộ nhớ ảo qua bảng trang"
summary: "Tách số trang và độ lệch rồi dùng bảng ánh xạ để tìm địa chỉ trong khung trang."
grades: [10]
topic: "Bộ nhớ ảo của hệ điều hành"
keywords: ["lớp 10", "bộ nhớ ảo", "bảng trang", "khung trang", "page fault"]
---

## Mục tiêu

- Tách địa chỉ ảo thành số trang và độ lệch theo kích thước trang.
- Đổi số trang ảo sang số khung vật lý khi bảng trang có ánh xạ.
- Giải thích lỗi trang có thể yêu cầu nạp dữ liệu hoặc báo truy cập sai.

## Giải thích

Tiến trình dùng địa chỉ ảo trong không gian riêng của nó. Bộ nhớ chia địa chỉ thành các trang có kích thước cố định. Với kích thước mỗi trang là `P` byte, số trang là phần nguyên của địa chỉ chia `P`, còn độ lệch là phần dư. Khi ánh xạ tồn tại trong RAM, bảng trang cho số khung vật lý. Độ lệch trong khung giữ nguyên.

Nếu truy cập làm phát sinh lỗi trang, hệ điều hành kiểm tra địa chỉ và quyền truy cập. Một vùng hợp lệ có thể cần được cấp phát hoặc đưa vào RAM. Một truy cập không hợp lệ có thể khiến hệ điều hành báo lỗi cho tiến trình.

## Ví dụ

Dùng trang `1 024 B`, địa chỉ ảo `2 950` có số trang `2` và độ lệch `902`. Nếu bảng trang của tiến trình ánh xạ trang 2 sang khung 6, địa chỉ vật lý là `6 × 1 024 + 902 = 7 046`.

## Luyện tập

1. Với trang `1 024 B`, địa chỉ `4 111` thuộc trang nào và lệch bao nhiêu?
2. Nếu trang ở câu 1 ánh xạ vào khung 9, địa chỉ vật lý là gì?

## Đáp án gợi ý

1. Trang 4, độ lệch `4 111 − 4 × 1 024 = 15`.
2. `9 × 1 024 + 15 = 9 231`.

Xem [cheatsheet của bài](/cheatsheet/bo-nho-ao-dia-chi-trang-va-khung/).
