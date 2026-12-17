---
title: "Tra nhanh – Dùng song ánh để chứng minh hai tập có cùng số phần tử"
summary: "Tra nhanh: Đếm một tập bằng cách ghép mỗi đối tượng với đúng một phần tử của tập khác."
grades: [11]
topic: "Tổ hợp HSG"
keywords: ['lớp 11', 'HSG', 'lập luận', 'toán rời rạc']
lesson: "hsg11-chung-minh-bang-song-anh"
---

## Tra nhanh
- Mô hình: Song ánh f:A→B là hàm vừa đơn ánh vừa toàn ánh. Hai tập hữu hạn có song ánh thì có cùng số phần tử; mô tả ánh xạ ngược thường giúp kiểm chứng cả hai chiều.
- Quy tắc: Tìm quy tắc ghép thuận tiện. Sau đó nêu ánh xạ ngược tường minh hoặc chứng minh riêng tính đơn ánh và toàn ánh; chỉ nêu ảnh duy nhất là chưa đủ.
- Trace: Xâu nhị phân độ dài 4 có đúng hai bit 1 được ghép với tập vị trí đặt bit 1. Xâu 1010 ↔ {1,3}; từ {1,3} dựng ngược duy nhất 1010. Do đó số xâu bằng C(4,2)=6.
- Lập luận: Mỗi xâu xác định duy nhất tập vị trí có bit 1; mỗi tập con vị trí xác định duy nhất một xâu bằng cách đặt 1 trong tập, 0 ngoài tập. Hai quy tắc nghịch đảo nhau nên là song ánh.
- Chi phí: Chứng minh không cần chạy chương trình. Nếu tính C(n,k), đổi k thành min(k,n−k), rồi tính bằng O(k) phép toán với số nguyên đủ lớn.
- Biên cần kiểm: Song ánh cần cả đơn ánh và toàn ánh. Dùng chỉ số từ 0 hay 1 đều được nhưng phải nhất quán khi dựng ánh xạ ngược.

Ôn [bài học](/bai-hoc/hsg11-chung-minh-bang-song-anh/).
