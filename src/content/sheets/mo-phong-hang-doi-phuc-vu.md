---
title: "Tra nhanh – Mô phỏng hàng đợi"
summary: "Duy trì thời điểm quầy rảnh để tính thời gian chờ và kết thúc phục vụ."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: mô phỏng"
keywords: ["lớp 12", "mô phỏng", "hàng đợi", "thời gian chờ"]
lesson: "mo-phong-hang-doi-phuc-vu"
---

## Cập nhật từng khách

```text
bắt_đầu = max(giờ_đến, quầy_rảnh_lúc)
chờ = bắt_đầu - giờ_đến
kết_thúc = bắt_đầu + thời_lượng
quầy_rảnh_lúc = kết_thúc
```

- Giờ đến cần được xử lý theo thứ tự.
- Nếu tính từ mốc `0`, giờ đến và thời lượng phục vụ phải không âm.
- Nêu rõ số quầy và quy tắc xếp hàng.
- Tính thời gian chờ, thời điểm bắt đầu/kết thúc.
- Mọi kết luận chỉ đúng theo giả định của mô hình.

Ôn [bài Mô phỏng hàng đợi](/bai-hoc/mo-phong-hang-doi-phuc-vu/).
