---
title: "Mã hóa đồng cấu cho phép tính trên dữ liệu mã hóa"
summary: "Tìm hiểu ý tưởng tính một số phép toán trên ciphertext và giới hạn chi phí."
grades: [12]
topic: "Mã hóa bảo toàn tính toán"
keywords: ["lớp 12", "homomorphic encryption", "mã hóa đồng cấu", "ciphertext", "quyền riêng tư"]
---

## Mục tiêu

- Phân biệt dữ liệu rõ với bản mã trong một phép tính bảo toàn cấu trúc.
- Mô tả ví dụ cộng các đóng góp mã hóa rồi chỉ giải mã tổng.
- Nêu chi phí và giới hạn của sơ đồ mã hóa đồng cấu thực tế.

## Tính toán mà không mở dữ liệu từng người

Mã hóa đồng cấu là một họ kỹ thuật cho phép thực hiện một số phép toán trên bản mã sao cho khi giải mã kết quả, ta nhận được kết quả tương ứng trên dữ liệu gốc. Ví dụ đơn giản về ý tưởng: mỗi lớp gửi số đóng góp đã mã hóa; máy chủ kết hợp các bản mã theo phép được hỗ trợ; người có khóa phù hợp giải mã tổng.

Các sơ đồ thực tế có điều kiện, độ phức tạp và dạng phép toán hỗ trợ khác nhau. Mã đồng cấu không tự che mọi metadata, không bảo đảm đầu ra được tính đúng nếu máy chủ gian lận và thường tốn thời gian/dung lượng hơn phép tính rõ. Cần mô hình đe dọa, thư viện đã kiểm chứng và thử nghiệm trên dữ liệu giả; không tự thiết kế thuật toán mã hóa.

## Ví dụ

Ba lớp muốn tính tổng số câu trả lời “có” mà không gửi riêng số của từng lớp cho máy chủ. Mỗi lớp mã hóa số của mình. Máy chủ áp dụng phép cộng bản mã được sơ đồ hỗ trợ rồi gửi bản mã tổng cho người có quyền giải mã. Kết quả là tổng chung; máy chủ không đọc từng đóng góp rõ.

## Luyện tập

1. Máy chủ kết hợp ba bản mã bằng phép cộng được sơ đồ hỗ trợ. Ai cần khóa giải mã để xem tổng rõ?
2. Vì sao không thể kết luận hệ thống bảo mật toàn diện chỉ vì máy chủ không thấy dữ liệu rõ?

## Đáp án gợi ý

1. Người giữ khóa giải mã được cấp quyền, chẳng hạn bên phụ trách thống kê.
2. Metadata có thể vẫn lộ; máy chủ có thể làm sai phép tính; sơ đồ có giới hạn và chi phí riêng.

Xem [cheatsheet của bài](/cheatsheet/homomorphic-encryption-tinh-tren-du-lieu-ma-hoa/).
