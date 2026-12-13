---
title: "Tối thiểu số xu khi mỗi mệnh giá có số lượng hữu hạn"
summary: "Tối thiểu số xu khi mỗi mệnh giá có số lượng hữu hạn."
grades: [11]
topic: "Quy hoạch động HSG"
keywords: ['lớp 11', 'HSG', 'quy hoạch động', 'đổi tiền giới hạn']
---

## Mục tiêu
Tối thiểu số xu khi mỗi mệnh giá có số lượng hữu hạn.

## Bài toán và giả định
Cho các mệnh giá v_i, mỗi loại có c_i đồng, cần tạo tổng T. dp[s] là số xu ít nhất tạo s từ các loại đã xử lý; tổng không thể đạt được gán INF.

## Thiết kế
Xử lý từng loại một lần. Từ bảng cũ old, thử q=0..c_i đồng loại i: new[s]=min(old[s−q·v_i]+q) khi s≥q·v_i. Bảng mới ngăn dùng vượt kho.

## Ví dụ từng bước
Có xu 1,3,4, mỗi loại một đồng, cần tạo 8. Cách 4+4 cần hai đồng nhưng vượt kho; 4+3+1 hợp lệ và dùng 3 xu, nên dp[8]=3.

## Vì sao đúng
Mọi lời giải dùng loại i một số q từ 0 đến c_i. Bỏ q xu còn bài toán các loại trước với tổng s−qv_i; thử hết q rồi lấy min đảm bảo tối ưu trong giới hạn kho.

## Độ phức tạp và biên
Duyệt q đơn giản mất O(T·Σc_i) thời gian và O(T) bộ nhớ với hai hàng. Có thể tối ưu loại xu bằng binary splitting khi cần. Khởi tạo old[0]=0, các tổng khác INF. Nếu T không đạt được thì giữ INF. Đây là đổi tiền có kho hữu hạn, khác bài toán xu vô hạn.

## Bài tập
1. Với xu 1,3,4 và kho lần lượt 3,1,1, cần tạo 7. Số xu ít nhất là bao nhiêu?
2. Trong ví dụ kho mỗi loại 1 đồng, có thể tạo 8 bằng hai xu không?

## Lời giải có giải thích
1. 2 xu: 3+4; cả hai có trong kho.
2. Không. Chỉ 4+4 có vẻ đủ nhưng kho chỉ có một xu 4; ba xu 1+3+4 tạo được 8.

Xem [cheatsheet](/cheatsheet/hsg11-dp-doi-tien-so-dong-xu-it-nhat/).
