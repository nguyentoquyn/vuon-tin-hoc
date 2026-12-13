---
title: "Giới hạn độ dài dòng đọc bằng đơn vị ch"
summary: "Đặt chiều rộng tối đa cho đoạn văn và kiểm tra sự thay đổi khi đổi phông chữ hoặc kích thước cửa sổ."
grades: [9]
topic: "Chiều rộng dòng đọc theo phông chữ"
keywords: ["lớp 9","CSS","ch","độ dài dòng","đoạn văn"]
---

## Mục tiêu

- Đọc giá trị `max-width` dùng đơn vị `ch`.
- Thử một đoạn trên vùng hiển thị rộng và hẹp để điều chỉnh dòng đọc.

## Giải thích

Trong CSS, `1ch` dựa trên độ tiến ngang của chữ số `0` trong phông đang dùng. Có thể dùng `max-width` với `ch` để giới hạn dòng theo cỡ chữ. Với phông có chữ rộng hẹp khác nhau, `56ch` là một số đo chiều rộng dựa vào 56 chữ số 0. Số ký tự thực tế trên từng dòng phụ thuộc chữ, khoảng trắng và cách ngắt dòng.

Vùng văn bản vẫn có thể co khi cửa sổ hẹp hơn giá trị giới hạn. Quan sát cả trường hợp có chữ có dấu và ví dụ có từ dài.

## Ví dụ

~~~css
.bai-doc {
  max-width: 56ch;
  margin-inline: auto;
}
~~~

Đoạn văn dừng mở rộng khi tới 56ch. Khi vùng chứa hẹp hơn, nó vẫn có thể chiếm chiều rộng sẵn có nhỏ hơn.

## Luyện tập

1. Một đoạn `max-width: 56ch` hiện dòng dài 50 ký tự. Điều đó có thể đúng không?
2. Trên màn hình rộng, mắt khó tìm dòng tiếp theo vì đoạn văn kéo quá dài. Nêu một bước chỉnh sửa và một điều cần kiểm lại.

### Đáp án gợi ý

1. Có. `ch` dựa trên số 0 của phông hiện tại và không đếm các ký tự thực trên từng dòng.
2. Thử giảm `max-width` cho vùng đọc. Kiểm tra lại đoạn dài khi thu hẹp cửa sổ và phóng chữ.

Xem [cheatsheet của bài](/cheatsheet/css-gioi-han-do-dai-dong-doc-bang-ch/).
