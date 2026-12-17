---
title: "Tra nhanh – Chống phát lại bằng nonce"
summary: "Nhớ mã dùng một lần, thời hạn và ngữ cảnh chữ ký."
grades: [12]
topic: "Bảo vệ yêu cầu xác thực khỏi bị phát lại"
keywords: ["lớp 12", "nonce", "replay", "expiry", "chữ ký"]
lesson: "replay-protection-bang-nonce-va-expiry"
---

## Tra cứu nhanh

- Yêu cầu đã ký vẫn có thể bị ghi lại rồi gửi lần nữa.
- Nonce ngẫu nhiên phân biệt từng yêu cầu trong khoảng thời gian.
- Máy chủ ghi nhận nonce đã dùng và từ chối lần lặp.
- Thời hạn ngắn giới hạn cửa sổ phát lại.
- Chữ ký cần bao phủ method, đích, thân và thời gian quan trọng.
- Idempotency giúp tránh lặp nghiệp vụ nhưng không thay xác thực nonce.

Ôn [bài học](/bai-hoc/replay-protection-bang-nonce-va-expiry/).
