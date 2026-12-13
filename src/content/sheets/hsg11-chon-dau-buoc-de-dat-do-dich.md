---
title: "Tra nhanh: Chọn dấu cho các bước để đạt độ dịch mục tiêu"
summary: "Tra nhanh: Chuyển chọn dấu của các bước thành subset sum."
grades: [11]
topic: "Kiến tạo và tìm kiếm HSG"
keywords: ['lớp 11', 'HSG', 'kiến tạo', 'lập trình thi đấu']
lesson: "hsg11-chon-dau-buoc-de-dat-do-dich"
---

## Tra nhanh
- Mô hình: Gọi P là tổng bước và X là tổng các bước chọn đi phải. Độ dịch T=X−(P−X)=2X−P, nên X=(P+T)/2.
- Quy tắc: Chọn tập con tổng X đi phải, các bước khác đi trái. Trước khi DP, kiểm tra |T|≤P và P+T chẵn.
- Trace: Bước 2,3,5 có P=10; muốn T=4 thì X=7. Chọn 2 và 5 đi phải, 3 đi trái: 2−3+5=4.
- Lập luận: Điều kiện biên là cần chứ chưa đủ; subset sum có thể không có tập con X.
- Chi phí: DP subset sum tốn O(nP) thời gian và O(P) bộ nhớ với tổng bước nguyên nhỏ.
- Biên cần kiểm: Mỗi bước chỉ được dùng một lần; cho phép lặp lại là bài toán khác.

Ôn [bài học](/bai-hoc/hsg11-chon-dau-buoc-de-dat-do-dich/).