---
title: "So khớp mẫu có dấu sao bằng quy hoạch động"
summary: "So khớp mẫu với ? khớp một ký tự và * khớp mọi chuỗi con."
grades: [11]
topic: "Quy hoạch động trên chuỗi"
keywords: ['lớp 11', 'HSG', 'quy hoạch động', 'lập trình thi đấu']
---

## Mục tiêu
So khớp mẫu với ? khớp một ký tự và * khớp mọi chuỗi con.

## Bài toán và giả định
Mẫu chỉ gồm chữ thường, ? và *. ? khớp đúng một ký tự; * khớp chuỗi rỗng hoặc một chuỗi ký tự bất kỳ. dp[i][j] cho biết i ký tự đầu văn bản khớp j ký tự đầu mẫu.

## Thiết kế
Khởi tạo dp[0][0]=true. Hàng văn bản rỗng chỉ khớp tiền tố mẫu toàn dấu *: dp[0][j]=dp[0][j−1] nếu p[j−1]=*. Với chữ thường hoặc ?, cần ký tự hiện tại khớp và dp[i−1][j−1]. Với *, dùng dp[i][j−1] để khớp rỗng hoặc i>0 và dp[i−1][j] để tiêu thụ thêm ký tự.

## Ví dụ từng bước
Văn bản abc, mẫu a*c khớp: sau a, * tiêu thụ b, rồi c khớp c. Mẫu a?c cũng khớp abc vì ? tiêu thụ đúng b.

## Vì sao đúng
Mỗi chuyển phản ánh ký tự cuối: * hoặc không lấy ký tự văn bản, hoặc lấy thêm một ký tự nhưng giữ nguyên *. Thường và ? rút cả hai tiền tố một ký tự; cơ sở cho phép * rỗng.

## Độ phức tạp và biên
O(nm) thời gian và bộ nhớ với n độ dài văn bản, m độ dài mẫu; có thể nén xuống O(m) nếu giữ đúng thứ tự cập nhật. Văn bản rỗng chỉ khớp mẫu toàn *. ? không khớp rỗng. Chỉ dùng dp[i−1][j] khi i>0 để không truy cập ngoài biên.

## Bài tập
1. Mẫu *a có khớp văn bản rỗng không? Mẫu ** thì sao?
2. Mẫu a?d có khớp văn bản abcd không?

## Lời giải có giải thích
1. *a không khớp vì a cần một ký tự. ** khớp rỗng vì hai dấu * đều có thể chọn chuỗi rỗng.
2. Không. ? tiêu thụ đúng một ký tự, còn mẫu chỉ có ba vị trí.

Xem [cheatsheet](/cheatsheet/hsg11-dp-khop-chuoi-voi-ky-tu-tuy-chon/).
