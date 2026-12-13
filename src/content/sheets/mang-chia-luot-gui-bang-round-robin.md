---
title: "Tra nhanh · Round-robin theo gói"
summary: "Xếp lịch luân phiên và kiểm tra cân bằng ở cả số lượt lẫn dung lượng."
grades: [11]
topic: "Điều phối gói tin theo hàng đợi"
keywords: ["lớp 11", "round-robin", "hàng đợi", "gói tin", "công bằng"]
lesson: "mang-chia-luot-gui-bang-round-robin"
---

## Tra nhanh

- Duy trì một hàng đợi cho mỗi luồng trong mô hình.
- Lấy gói đầu của hàng tới lượt nếu hàng chưa rỗng.
- Bỏ qua hàng rỗng và tiếp tục vòng.
- Ghi thứ tự gói theo lượt để kiểm tra lịch.
- Đếm byte riêng nếu cần so lưu lượng đã truyền.
- Gói khác kích thước có thể tạo chênh lệch số byte giữa các luồng.

Ôn [bài học](/bai-hoc/mang-chia-luot-gui-bang-round-robin/).
