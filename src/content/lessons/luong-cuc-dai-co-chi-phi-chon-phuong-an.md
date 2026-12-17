---
title: "Min-Cost Flow – Chuyển đủ lượng hàng với chi phí thấp nhất"
summary: "Chọn tuyến vận chuyển để giao đủ hàng với tổng chi phí thấp nhất mà không vượt sức chứa của mỗi tuyến."
grades: [9]
topic: "Tối ưu chi phí khi phân phối luồng"
keywords: ["lớp 9","luồng cực đại","chi phí","mạng","tối ưu"]
---

## Sau bài này
- Gắn sức chứa và chi phí cho cạnh trong mạng.
- Nêu mục tiêu gửi đủ lượng với tổng chi nhỏ nhất.
- Nhận ra chọn từng đường rẻ nhất riêng lẻ có thể để lại phương án tổng thể tệ hơn.

## Mỗi đường đi vừa có giới hạn vừa có giá

Bài toán luồng có chi phí gắn lượng gửi qua từng cạnh. Ta cần chuyển một lượng xác định từ nguồn tới đích, không vượt sức chứa, đồng thời giảm tổng của lượng nhân chi phí cạnh. Một cách giải tổng quát tìm đường tăng có chi phí thấp trong mạng dư; cạnh ngược cho phép điều chỉnh lựa chọn đã gửi trước.

Không thể luôn chọn ngay cạnh rẻ nhất tại mỗi bước rồi dừng, vì một đơn vị năng lực có thể cần dành cho nhiệm vụ chỉ đi được qua một lối. Thuật toán đầy đủ cần xét mạng dư và cập nhật khả năng đổi luồng.

## Ví dụ

Hai đơn hàng cần giao tới X và Y. Xe A chở được một kiện tới cả hai nơi, nhưng tới X tốn 1 và Y tốn 3. Xe B chỉ tới X, tốn 2. Chọn A→X vì rẻ nhất ở bước đầu sẽ khiến B không thể tới Y. Phương án A→Y và B→X có tổng chi 5 và giao đủ cả hai.

## Luyện tập
1. Mục tiêu có thể chỉ là chọn cạnh rẻ nhất mà không xét nơi đến còn lại không?
2. Cạnh ngược trong mạng dư giúp thuật toán làm gì?

### Đáp án gợi ý
1. Không. Cần đáp ứng đủ luồng và tối ưu tổng chi dưới mọi ràng buộc.
2. Cho phép đổi một phần lựa chọn luồng trước đó để tìm phương án tổng thể tốt hơn.

Xem [cheatsheet của bài](/cheatsheet/luong-cuc-dai-co-chi-phi-chon-phuong-an/).
