---
title: "Theo dõi parity bất biến qua các phép biến đổi"
summary: "Dùng parity để loại trạng thái đích không thể đạt trong trò chơi."
grades: [11]
topic: "Bất biến và trò chơi HSG"
keywords: ['lớp 11', 'HSG', 'lập luận', 'toán rời rạc']
---

## Mục tiêu
Dùng parity để loại trạng thái đích không thể đạt trong trò chơi.

## Mô hình
Theo dõi số mặt ngửa mod 2; mỗi lượt lật đúng hai xu đổi −2, 0 hoặc +2.

## Cách làm
Tính parity đầu, chứng minh mỗi nước giữ parity rồi so với đích.

## Theo dấu
Từ 7 mặt ngửa, trạng thái luôn lẻ; 0 mặt ngửa là chẵn nên không thể tới.

## Vì sao đúng
Nếu được lật một xu riêng, parity đảo được và không còn bất biến.

## Độ phức tạp và điều kiện
Mỗi nước kiểm tra O(1); bất biến chỉ loại trạng thái khác parity, không chứng minh mọi trạng thái cùng parity đạt được. Nêu đầy đủ tập thao tác được phép trước khi khẳng định parity bất biến.

## Luyện tập
1. Từ 5 mặt ngửa có thể tới 2 nếu mỗi lượt lật đúng hai xu?
2. Mỗi lượt lật đúng bốn xu có đổi parity không?

## Đáp án có giải thích
1. Không; parity lẻ giữ nguyên.
2. Không; thay đổi số mặt ngửa là số chẵn.

Xem [cheatsheet](/cheatsheet/hsg11-bat-bien-parity/).