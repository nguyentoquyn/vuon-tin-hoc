---
title: Định dạng văn bản với HTML có ngữ nghĩa
summary: Dùng tiêu đề, đoạn, nhấn mạnh và ngắt dòng theo cấu trúc nội dung thay vì chỉ theo hình thức.
grades:
  - 12
topic: "Tin học 12: xây dựng trang web"
keywords:
  - lớp 12
  - HTML
  - văn bản
  - tiêu đề
  - ngữ nghĩa
---

## Sau bài này

- Tổ chức nội dung bằng tiêu đề theo cấp bậc.
- Phân biệt nhấn mạnh ngữ nghĩa với chỉ đổi kiểu chữ.
- Kiểm tra cấu trúc HTML và khả năng đọc.

## Ý tưởng cốt lõi

HTML mô tả cấu trúc và ý nghĩa nội dung. `h1`–`h6` tạo cấp tiêu đề; `p` tạo đoạn; `strong` thể hiện mức quan trọng và `em` nhấn mạnh. Dùng thẻ theo ý nghĩa giúp trình duyệt, công cụ tìm kiếm và công nghệ hỗ trợ hiểu nội dung tốt hơn; không dùng tiêu đề chỉ để làm chữ to.

## Ví dụ có hướng giải

Bài giới thiệu câu lạc bộ có một tiêu đề chính, tiêu đề phụ “Lịch sinh hoạt”, một đoạn mô tả và một câu nhấn mạnh hạn đăng ký. Mỗi ý là đoạn riêng; không tạo khoảng cách bằng nhiều thẻ xuống dòng rỗng.

Tách văn bản thành tiêu đề, đoạn và điểm cần nhấn; gán một `h1` cho chủ đề trang; xếp `h2` theo phần; đặt `strong` hoặc `em` ở cụm thực sự cần; xem trang bằng bàn phím và kiểm tra tiêu đề có thể đọc như một dàn ý.

## Thử áp dụng

Viết cấu trúc HTML ngắn cho trang có tiêu đề “Câu lạc bộ thiên văn”, mục “Hoạt động” và đoạn mô tả.

### Gợi ý đáp án

Ví dụ: `<h1>Câu lạc bộ thiên văn</h1><h2>Hoạt động</h2><p>Quan sát bầu trời và ghi nhật kí.</p>`. Cần có khung tài liệu HTML đầy đủ khi tạo trang thực.

## Tự rà soát

- Thứ tự tiêu đề vẫn có nghĩa khi đổi kiểu chữ hoặc đọc bằng trình đọc màn hình.
- HTML sai cấu trúc đôi khi vẫn hiển thị; cần kiểm tra nguồn và dùng validator phù hợp.
