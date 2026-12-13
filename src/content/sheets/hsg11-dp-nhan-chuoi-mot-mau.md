---
title: "Tra nhanh: Đếm dãy con khớp mẫu bằng DP cập nhật ngược"
summary: "Tra nhanh: Đếm số cách chọn dãy con văn bản khớp một mẫu bằng DP cập nhật ngược."
grades: [11]
topic: "Quy hoạch động trên chuỗi"
keywords: ['lớp 11', 'HSG', 'quy hoạch động', 'chuỗi', 'dãy con']
lesson: "hsg11-dp-nhan-chuoi-mot-mau"
---

## Tra nhanh
- Mô hình: Cho văn bản s và mẫu p. Cần đếm cách bỏ ký tự khỏi s để còn đúng p, giữ nguyên thứ tự; các tập vị trí chọn khác nhau là cách khác nhau.
- Quy tắc: dp[j] là số cách khớp j ký tự đầu mẫu sau khi xét một tiền tố văn bản. Khởi tạo dp[0]=1. Với mỗi ký tự c của s, duyệt j giảm từ |p| xuống 1; nếu c=p[j−1] thì dp[j]+=dp[j−1]. Duyệt ngược để không dùng một ký tự hai lần.
- Trace: Văn bản babgbag, mẫu bag. Sau khi xét từng ký tự, dp cuối là [1,3,4,5]: có 3 cách chọn b, 4 cách hoàn tất ba ký tự bag trước g cuối, và tổng cộng 5 cách hoàn tất mẫu.
- Lập luận: Mọi cách khớp mẫu dài j hoặc không dùng ký tự hiện tại, hoặc dùng nó làm ký tự cuối nếu trùng p[j−1]; phần còn lại là một cách khớp j−1 ký tự trước đó. Cập nhật giảm giữ dp[j−1] của tiền tố cũ.
- Chi phí: O(nm) thời gian, O(m) bộ nhớ với n=|s|,m=|p|. Số cách có thể lớn; dùng modulo hoặc số nguyên lớn.
- Biên cần kiểm: dp[0]=1 kể cả văn bản rỗng vì mẫu rỗng có một cách khớp. Nếu cập nhật j tăng, ký tự hiện tại có thể bị dùng nhiều lần trong cùng lượt.

Ôn [bài học](/bai-hoc/hsg11-dp-nhan-chuoi-mot-mau/).
