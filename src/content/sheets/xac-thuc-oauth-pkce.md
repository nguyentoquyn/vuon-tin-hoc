---
title: "Tra nhanh – OAuth và PKCE"
summary: "Dùng code challenge/verifier để bảo vệ bước đổi authorization code."
grades: [12]
topic: "Ủy quyền an toàn cho ứng dụng web"
keywords: ["lớp 12", "OAuth", "PKCE", "scope"]
lesson: "xac-thuc-oauth-pkce"
---

## Luồng cơ bản

- Ứng dụng tạo `code_verifier` và `code_challenge`.
- Chuyển người dùng tới nhà cung cấp ủy quyền.
- Nhận authorization code sau khi người dùng đồng ý.
- Đổi code cùng verifier để nhận token.
- Dùng `state`, redirect URI chính xác và scope tối thiểu.

Ôn [bài Luồng OAuth Authorization Code với PKCE](/bai-hoc/xac-thuc-oauth-pkce/).
