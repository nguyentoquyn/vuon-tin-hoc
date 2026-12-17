---
title: "Tra nhanh – Dựng chuỗi nhị phân nhỏ nhất có k bit 1 không kề nhau"
summary: "Kiểm tra k≤ceil(n/2), rồi tham lam đặt bit một về bên phải để thu được chuỗi từ điển nhỏ nhất với 0<1."
grades: [11]
topic: "Kiến tạo chuỗi nhị phân HSG"
keywords: ["lớp 11", "HSG", "kiến tạo", "chuỗi nhị phân"]
lesson: "hsg11-xay-dung-chuoi-k-bit-mot-khong-ke"
---

## Tra nhanh
- Giới hạn số bit một độc lập tối đa là ceil(n/2).
- Với 0<1, bit không được chọn thường nên đặt sớm.
- Giữ đủ sức chứa cho phần đuôi trước khi ghi số không.
- Với n=7,k=3, chuỗi từ điển nhỏ nhất là 0010101.
- Chọn một bit một sẽ buộc vị trí tiếp theo bằng không.
- Nếu cần mọi chuỗi, sinh quay lui theo thứ tự 0 rồi 1.

Ôn [bài học](/bai-hoc/hsg11-xay-dung-chuoi-k-bit-mot-khong-ke/).
