---
title: "Có thể tách chuỗi thành các từ trong từ điển không?"
summary: "Kiểm tra tiền tố có thể tách thành các từ từ điển bằng DP."
grades: [11]
topic: "Quy hoạch động tiền tố"
keywords: ['lớp 11', 'HSG', 'quy hoạch động', 'lập trình thi đấu']
---

## Mục tiêu
Kiểm tra tiền tố có thể tách thành các từ từ điển bằng DP.

## Bài toán và giả định
Cho chuỗi s và tập từ không rỗng. can[i] đúng nếu tiền tố s[0..i−1] tách được thành các từ; can[0]=true ứng với cách tách rỗng.

## Thiết kế
Với từng i từ 1 tới n, thử j<i. Nếu can[j] và s[j..i−1] có trong từ điển thì can[i]=true. Có thể giới hạn độ dài từ; trie dò từ bắt đầu tại mỗi vị trí.

## Ví dụ từng bước
s=abac, từ điển {a,ba,c}: can[0]=true; can[1]=true nhờ a; can[2]=false; can[3]=true nhờ a|ba; can[4]=true nhờ a|ba|c.

## Vì sao đúng
Mọi cách tách tiền tố i có một từ cuối bắt đầu tại j. Phần trước phải tách được và đoạn cuối thuộc từ điển; thử mọi j nên điều kiện vừa cần vừa đủ.

## Độ phức tạp và biên
Với DP hai vòng và so sánh chuỗi tường minh, có O(n²) lần thử và O(n³) ký tự so sánh trong xấu nhất. Trie có thể dò trong O(nM) bước với độ dài từ tối đa M. Từ điển không có từ rỗng để tránh vòng lặp không tiến. Chuỗi rỗng tách được theo can[0]=true. Đoạn s[j..i−1] là nửa kín.

## Bài tập
1. s=abc, từ điển {a,bc} có tách được không?
2. s=ab, từ điển {a,bb} có tách được không?

## Lời giải có giải thích
1. Có: a|bc; tiền tố 1 đạt được rồi thêm từ bc.
2. Không; sau từ a còn b không thuộc từ điển và ab cũng không phải một từ.

Xem [cheatsheet](/cheatsheet/hsg11-dp-tu-dien-tach-chuoi/).
