---
title: "Tra nhanh: Tối thiểu số xu khi mỗi mệnh giá có số lượng hữu hạn"
summary: "Tra nhanh: Tối thiểu số xu khi mỗi mệnh giá có số lượng hữu hạn."
grades: [11]
topic: "Quy hoạch động HSG"
keywords: ['lớp 11', 'HSG', 'quy hoạch động', 'đổi tiền giới hạn']
lesson: "hsg11-dp-doi-tien-so-dong-xu-it-nhat"
---

## Tra nhanh
- Mô hình: Cho các mệnh giá v_i, mỗi loại có c_i đồng, cần tạo tổng T. dp[s] là số xu ít nhất tạo s từ các loại đã xử lý; tổng không thể đạt được gán INF.
- Quy tắc: Xử lý từng loại một lần. Từ bảng cũ old, thử q=0..c_i đồng loại i: new[s]=min(old[s−q·v_i]+q) khi s≥q·v_i. Bảng mới ngăn dùng vượt kho.
- Trace: Có xu 1,3,4, mỗi loại một đồng, cần tạo 8. Cách 4+4 cần hai đồng nhưng vượt kho; 4+3+1 hợp lệ và dùng 3 xu, nên dp[8]=3.
- Lập luận: Mọi lời giải dùng loại i một số q từ 0 đến c_i. Bỏ q xu còn bài toán các loại trước với tổng s−qv_i; thử hết q rồi lấy min đảm bảo tối ưu trong giới hạn kho.
- Chi phí: Duyệt q đơn giản mất O(T·Σc_i) thời gian và O(T) bộ nhớ với hai hàng. Có thể tối ưu loại xu bằng binary splitting khi cần.
- Biên cần kiểm: Khởi tạo old[0]=0, các tổng khác INF. Nếu T không đạt được thì giữ INF. Đây là đổi tiền có kho hữu hạn, khác bài toán xu vô hạn.

Ôn [bài học](/bai-hoc/hsg11-dp-doi-tien-so-dong-xu-it-nhat/).
