---
title: "Tra nhanh – Có thể tách chuỗi thành các từ trong từ điển không?"
summary: "Tra nhanh: Kiểm tra tiền tố có thể tách thành các từ từ điển bằng DP."
grades: [11]
topic: "Quy hoạch động tiền tố"
keywords: ['lớp 11', 'HSG', 'quy hoạch động', 'lập trình thi đấu']
lesson: "hsg11-dp-tu-dien-tach-chuoi"
---

## Tra nhanh
- Mô hình: Cho chuỗi s và tập từ không rỗng. can[i] đúng nếu tiền tố s[0..i−1] tách được thành các từ; can[0]=true ứng với cách tách rỗng.
- Quy tắc: Với từng i từ 1 tới n, thử j<i. Nếu can[j] và s[j..i−1] có trong từ điển thì can[i]=true. Có thể giới hạn độ dài từ; trie dò từ bắt đầu tại mỗi vị trí.
- Trace: s=abac, từ điển {a,ba,c}: can[0]=true; can[1]=true nhờ a; can[2]=false; can[3]=true nhờ a|ba; can[4]=true nhờ a|ba|c.
- Lập luận: Mọi cách tách tiền tố i có một từ cuối bắt đầu tại j. Phần trước phải tách được và đoạn cuối thuộc từ điển; thử mọi j nên điều kiện vừa cần vừa đủ.
- Chi phí: Với DP hai vòng và so sánh chuỗi tường minh, có O(n²) lần thử và O(n³) ký tự so sánh trong xấu nhất. Trie có thể dò trong O(nM) bước với độ dài từ tối đa M.
- Biên cần kiểm: Từ điển không có từ rỗng để tránh vòng lặp không tiến. Chuỗi rỗng tách được theo can[0]=true. Đoạn s[j..i−1] là nửa kín.

Ôn [bài học](/bai-hoc/hsg11-dp-tu-dien-tach-chuoi/).
