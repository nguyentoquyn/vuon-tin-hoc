---
title: "Tìm nghịch đảo modulo bằng Euclid mở rộng"
summary: "Tìm số x sao cho a nhân x có dư 1 khi chia cho m."
grades: [9]
topic: "Nghịch đảo nhân trong số học modulo"
keywords: ["lớp 9","modulo","nghịch đảo","Euclid mở rộng"]
---

## Sau bài này
- Nêu điều kiện để một số có nghịch đảo modulo.
- Dùng hệ số Bézout để tìm nghịch đảo.
- Chuẩn hóa kết quả về phần dư không âm.

## Khi nào phép nhân có thể đảo ngược?

Nghịch đảo của a theo modulo m là số x thỏa a×x ≡ 1 (mod m). Nghịch đảo tồn tại đúng khi UCLN(a,m)=1. Euclid mở rộng tìm x,y sao cho ax+my=1; lấy x theo modulo m để nhận phần dư từ 0 tới m-1.

Ví dụ 3×5=15, chia 7 dư 1, nên 5 là nghịch đảo của 3 modulo 7. Nhưng 2 và 6 có UCLN bằng 2; mọi bội của 2 đều chẵn nên không thể có dư 1 khi chia 6.

## Luyện tập
1. Nghịch đảo của 4 modulo 7 là số nào?
2. 6 có nghịch đảo modulo 9 không? Giải thích bằng UCLN.

### Đáp án gợi ý
1. 2 vì 4×2=8 chia 7 dư 1.
2. Không; UCLN(6,9)=3 khác 1.

Xem [cheatsheet của bài](/cheatsheet/tim-nghich-dao-modulo-bang-euclid-mo-rong/).
