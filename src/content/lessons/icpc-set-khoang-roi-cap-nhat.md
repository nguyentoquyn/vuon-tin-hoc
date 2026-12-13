---
title: "Duy trì hợp đoạn rời nhau bằng tập có thứ tự"
summary: "Chèn một khoảng rồi gộp các đoạn giao hoặc liền kề với nó."
grades: [12]
topic: "Duy trì hợp đoạn rời nhau bằng tập có thứ tự"
keywords: ["lớp 12","HSG Tin học","ICPC","Cấu trúc dữ liệu thi đấu","interval set","ordered map"]
---

## Sau bài này

Chèn một khoảng rồi gộp các đoạn giao hoặc liền kề với nó.

## Ý tưởng và điều kiện áp dụng

Giữ các khoảng đóng nguyên [l,r] cách nhau ít nhất một số nguyên chưa phủ, theo thứ tự đầu trái. Dùng lower_bound tìm đoạn đầu có l không nhỏ hơn l mới, rồi lùi một vị trí nếu đoạn trước còn kề hoặc giao. Gộp và xóa liên tiếp khi đầu đoạn kế tiếp không quá r mới+1, sau đó chèn đoạn gộp. Với k đoạn bị xóa, cận đơn giản O((k+1) log n). Mỗi đoạn đã xóa từng được chèn, cho phép tính khấu hao qua nhiều lần.

## Ví dụ có lời giải

Tập {[1,3],[7,9]}, chèn [4,7]. Khoảng đầu kề ở 3 và 4, khoảng sau giao tại 7. Kết quả {[1,9]}.

## Luyện tập

1. Nếu chèn [11,12] sau đó, có gộp với [1,9] không?
2. Nếu dùng khoảng thực và chỉ muốn gộp khi giao, vì sao bỏ +1?

## Đáp án

1. Không. Số 10 chưa được phủ, nên hai đoạn vẫn tách.
2. Vì liền kề số nguyên dựa vào không có số nguyên ở giữa, còn miền thực vẫn có các điểm ở giữa.

Xem [phiếu tra nhanh](/cheatsheet/icpc-set-khoang-roi-cap-nhat/).
