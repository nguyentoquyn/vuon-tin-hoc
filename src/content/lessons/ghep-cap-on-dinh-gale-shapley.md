---
title: "Ghép cặp ổn định bằng thuật toán Gale–Shapley"
summary: "Ghép hai nhóm theo danh sách ưu tiên và kiểm tra vì sao không còn cặp muốn đổi."
grades: [9]
topic: "Ghép cặp ổn định theo sở thích"
keywords: ["lớp 9","Gale-Shapley","ghép cặp","ưu tiên","thuật toán"]
---

## Sau bài này
- Mô tả thuật toán đề xuất trì hoãn giữa hai nhóm.
- Cập nhật lựa chọn tạm thời khi một người nhận được đề xuất tốt hơn.
- Phân biệt ghép ổn định với tối đa tổng điểm ưa thích.

## Giữ lựa chọn tốt nhất cho đến lúc có phương án tốt hơn

Mỗi người ở nhóm đề xuất lần lượt gửi lời mời theo danh sách ưu tiên. Người nhận tạm giữ đề xuất tốt nhất trong số đã nhận và từ chối đề xuất còn lại. Người bị từ chối tiếp tục với lựa chọn kế tiếp. Khi không còn đề xuất mới, mỗi người được ghép tối đa một người.

Với danh sách đầy đủ, không có cặp nào cùng muốn rời ghép hiện tại để ghép với nhau hơn; đó là tính ổn định theo ưu tiên đã cho. Kết quả không nhất thiết tối đa tổng mức hài lòng cho cả hai phía.

## Ví dụ

A thích X hơn Y; B cũng thích X hơn Y. X thích B hơn A, còn Y chỉ có A. A đề xuất X, rồi B đề xuất X. X đổi lựa chọn tạm từ A sang B; A bị từ chối và đề xuất Y. Kết quả B–X, A–Y.

## Luyện tập
1. Nếu X đang giữ A nhưng X thích B hơn, chuyện gì xảy ra khi B đề xuất?
2. Ghép ổn định có đảm bảo tổng mức ưa thích lớn nhất không?

### Đáp án gợi ý
1. X giữ B, từ chối A; A tiếp tục đề xuất lựa chọn kế tiếp.
2. Không. Thuật toán bảo đảm ổn định theo danh sách ưu tiên, không tối ưu tổng điểm.

Xem [cheatsheet của bài](/cheatsheet/ghep-cap-on-dinh-gale-shapley/).
