---
title: CSS và bộ chọn cơ bản
summary: Tách kiểu trình bày khỏi nội dung, áp dụng bộ chọn phần tử, lớp và định danh đúng mục đích.
grades:
  - 12
topic: "Tin học 12: xây dựng trang web"
keywords:
  - lớp 12
  - CSS
  - bộ chọn
  - class
  - id
---

## Sau bài này

- Giải thích vai trò của CSS so với HTML.
- Viết quy tắc gồm bộ chọn, thuộc tính và giá trị.
- Dùng class để áp dụng kiểu cho nhóm phần tử.

## Ý tưởng cốt lõi

CSS mô tả cách trình bày nội dung HTML. Quy tắc gồm bộ chọn và khối khai báo `thuộc-tính: giá-trị`. Bộ chọn phần tử áp dụng theo tên thẻ; `.class` áp dụng cho nhóm; `#id` nhắm tới một định danh duy nhất trên trang. Tách tệp CSS giúp giữ cấu trúc nội dung và kiểu dáng dễ bảo trì.

## Ví dụ có hướng giải

`p { line-height: 1.6; }` làm dòng đoạn dễ đọc; `.notice { border-left: 4px solid; }` áp dụng cho các thông báo; `#main-title` nhắm tiêu đề chính nếu trang chỉ có một id đó.

Viết nội dung HTML trước; đặt class theo ý nghĩa như `notice` thay vì vẻ ngoài như `red-text`; tạo quy tắc CSS; tải trang; kiểm tra phần tử có class đúng; xem quy tắc khác có ghi đè không.

## Thử áp dụng

Viết một quy tắc để mọi phần tử có class `note` có lề trong 1rem và một quy tắc cho tất cả đoạn có khoảng cách dòng 1.5.

### Gợi ý đáp án

`.note { padding: 1rem; }` và `p { line-height: 1.5; }`. Dùng dấu chấm trước class; đơn vị rem theo cỡ chữ gốc.

## Tự rà soát

- Class nêu nhóm/mục đích và có thể tái sử dụng nhiều lần.
- CSS không sửa ý nghĩa của HTML; đừng dùng kiểu dáng thay cho cấu trúc semantic.
