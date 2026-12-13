---
title: "Tạo môi trường ảo riêng cho dự án Python"
summary: "Tách gói cài đặt của từng dự án để các chương trình không dùng nhầm phiên bản thư viện."
grades: [10]
topic: "Lập trình cơ bản"
keywords: ["lớp 10", "Python", "venv", "môi trường ảo", "pip", "thư viện"]
---

## Sau bài này

- Giải thích môi trường ảo như một nơi cài gói riêng cho dự án.
- Tạo và kích hoạt môi trường bằng `venv`.
- Cài gói bằng Python của môi trường đang dùng.

## Mỗi dự án một bộ thư viện

Hai dự án có thể cần các phiên bản thư viện khác nhau. Cài tất cả vào môi trường Python chung dễ gây xung đột. Môi trường ảo tạo thư mục cài đặt riêng, giúp mỗi dự án quản lý thư viện độc lập hơn.

Tạo môi trường trong thư mục dự án:

```text
python -m venv .venv
```

Kích hoạt tùy hệ điều hành:

```powershell
# Windows PowerShell
.\.venv\Scripts\Activate.ps1
```

```bash
# macOS/Linux
source .venv/bin/activate
```

Khi môi trường đã kích hoạt, cài gói bằng:

```text
python -m pip install ten-goi
```

Dùng `python -m pip` giúp pip gắn với trình thông dịch Python hiện tại. Có thể xem các gói đã cài bằng `python -m pip list`.

## Giữ dự án gọn

- Thêm `.venv/` vào `.gitignore`; không chia sẻ cả thư mục môi trường.
- Ghi danh sách phụ thuộc cần thiết nếu dự án cần cài lại trên máy khác.
- Nếu lệnh kích hoạt bị hệ điều hành chặn, dùng lệnh hướng dẫn phù hợp với máy và hỏi người quản trị trước khi đổi thiết lập bảo mật.
- Gói lấy từ Internet có thể chạy mã trên máy; chỉ cài từ nguồn đáng tin cậy.

## Tự kiểm tra

1. Vì sao hai dự án có thể cần hai môi trường ảo khác nhau?
2. Lệnh `python -m pip install ...` giúp điều gì?
3. Có nên chép thư mục `.venv` sang máy bạn không?

### Đáp án gợi ý

1. Chúng có thể dùng phiên bản thư viện khác nhau.
2. Cài gói bằng pip thuộc trình thông dịch Python đang được gọi.
3. Không nên; tạo lại môi trường từ danh sách phụ thuộc trên máy đích.
