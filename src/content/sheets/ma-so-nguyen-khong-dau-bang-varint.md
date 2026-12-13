---
title: "Tra nhanh · Varint cơ số 128 cho số không dấu"
summary: "Tách bit tiếp tục, đọc bảy bit dữ liệu và cộng theo trọng số."
grades: [11]
topic: "Mã hóa nhị phân có độ dài biến đổi"
keywords: ["lớp 11", "varint", "base 128", "bit tiếp tục", "Protocol Buffers"]
lesson: "ma-so-nguyen-khong-dau-bang-varint"
---

## Tra nhanh

- Mỗi byte có bảy bit dữ liệu và một bit tiếp tục.
- Bit cao bằng 1 khi giá trị còn byte tiếp theo.
- Bit cao bằng 0 đánh dấu byte cuối của số.
- Nhóm dữ liệu truyền từ phần thấp đến phần cao.
- Nhân nhóm thứ `i` với `128**i`, đếm `i` từ 0.
- Báo thiếu byte nếu nguồn kết thúc ở một byte còn bit tiếp tục.

Ôn [bài học](/bai-hoc/ma-so-nguyen-khong-dau-bang-varint/).
