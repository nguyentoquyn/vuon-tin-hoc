---
title: "Sao chép mảng JavaScript bằng spread"
summary: "Tạo mảng mới ở mức nông để sửa thứ tự hoặc phần tử mà không đổi mảng gốc."
grades: [9]
topic: "Tham chiếu và sao chép mảng JavaScript"
keywords: ["lớp 9","JavaScript","spread","mảng","tham chiếu"]
---

## Sau bài này
- Phân biệt gán thêm tên với tạo một mảng mới.
- Dùng spread để sao chép phần tử cấp một.
- Nhận ra bản sao nông vẫn dùng chung object bên trong.

## Tạo bản sao mới khi cần giữ nguồn

Phép gán const ban = goc không sao chép mảng; hai tên cùng trỏ tới một mảng nên sửa qua tên nào cũng đổi dữ liệu chung. Cú pháp [...goc] tạo một mảng khác có phần tử cùng thứ tự.

Đây là bản sao nông. Nếu một phần tử là object, bản sao và nguồn vẫn cùng tham chiếu tới object đó. Hãy dùng cách sao chép sâu phù hợp khi cần tách dữ liệu lồng nhau.

~~~javascript
const goc = [3, 1, 2];
const cungMang = goc;
const banSao = [...goc];
banSao.sort((a, b) => a - b);
~~~

goc vẫn là [3, 1, 2], còn banSao là [1, 2, 3]. cungMang vẫn trỏ tới goc.

## Luyện tập
1. Nếu đổi banSao[0] thành 9, goc[0] có đổi không?
2. Nếu mảng chứa object, spread có tạo bản sao riêng của object đó không?

### Đáp án gợi ý
1. Không. Hai mảng là hai cấu trúc khác nhau.
2. Không. Đây là bản sao nông; object lồng bên trong vẫn được chia sẻ.

Xem [cheatsheet của bài](/cheatsheet/javascript-sao-chep-mang-bang-spread/).
