---
title: "Truy vết khi có nhiều phương án cùng tối ưu"
summary: "Khi nhiều tiền nhiệm cùng đạt giá trị tối ưu, lưu lựa chọn đạt được ô và quy tắc phá hòa để truy vết nhất quán."
grades: [11]
topic: "Thiết kế truy vết quy hoạch động HSG"
keywords: ["lớp 11", "HSG", "quy hoạch động", "truy vết"]
---

## Mục tiêu
Tách giá trị tối ưu khỏi lựa chọn tạo ra nó, đặc biệt khi nhiều chuyển tiếp hòa, để khôi phục đúng một nghiệm và biết khi nào cần giữ nhiều nhánh.

## Nguyên tắc
Với trạng thái v, giả sử dp[v]=min_{u→v}(dp[u]+w(u,v)). Trong lúc tính, lưu choice[v]=u cho một tiền nhiệm đạt min. Cần đặt quy tắc phá hòa rõ ràng, chẳng hạn chọn mã trạng thái nhỏ nhất. Nếu chỉ cần một nghiệm tối ưu, một lựa chọn là đủ; nếu cần đếm mọi nghiệm, cộng số cách từ tất cả tiền nhiệm đạt min. Nếu muốn nghiệm từ điển nhỏ nhất, không tự suy ra rằng tiền nhiệm nhỏ nhất luôn đúng: thứ tự của toàn bộ phần tiếp theo có thể quyết định, nên phải chứng minh quy tắc cục bộ tương thích với mục tiêu toàn cục.

## Ví dụ có lời giải
Hai trạng thái P,Q có dp[P]=4, dp[Q]=6; cả hai đều có chuyển tiếp tới T, chi phí lần lượt 3 và 1. Hai ứng viên đều cho dp[T]=7. Theo quy tắc chọn tiền nhiệm có mã nhỏ hơn, lưu choice[T]=P. Khi truy ngược từ T, đi về P; chỉ lưu giá trị 7 không cho biết nhánh P hay Q đã được chọn. Nếu số đường tối ưu cũng cần trả, số cách tới T bằng ways[P]+ways[Q].

## Bài tập và lời giải
1. Có ba tiền nhiệm cùng đạt min. Muốn trả một phương án bất kỳ cần lưu bao nhiêu lựa chọn tại ô đích? Lời giải: một tiền nhiệm hợp lệ đủ để lần ngược một phương án; cần quy tắc ổn định nếu muốn kết quả lặp lại giống nhau.
2. Muốn đếm mọi đường tối ưu, chỉ lưu một parent có đủ không? Lời giải: không; phải cộng số đường từ cả ba tiền nhiệm hòa đạt min, ngoài parent đại diện nếu vẫn cần dựng một đường.

Xem [cheatsheet](/cheatsheet/hsg11-tach-gia-tri-va-truy-vet-dp/).
