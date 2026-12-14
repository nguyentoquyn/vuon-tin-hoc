---
title: "Tạo và ghép đối tượng trong Inkscape"
summary: "Điều chỉnh hình khối, màu tô, nét viền và thứ tự lớp để dựng hình từ các thành phần đơn giản."
grades: [10]
topic: "Ứng dụng tin học · đồ họa"
keywords: ["lớp 10", "Tin học 10", "Bài 13", "Inkscape", "đối tượng", "Fill and Stroke", "Path", "Union"]
---

## Sau bài này

- Chọn và điều chỉnh một số thuộc tính của hình chữ nhật, hình tròn, ngôi sao/đa giác.
- Phân biệt màu tô với nét viền và biết chúng có thể độc lập.
- Giải thích vì sao thứ tự lớp làm một hình bị che.
- Dùng phép ghép phù hợp để tạo hình mới từ các hình cơ bản.

## Một hình vẽ gồm nhiều đối tượng

Mỗi hình chữ nhật, ngôi sao, đường và dòng chữ có thể là một đối tượng riêng. Đối tượng tạo sau thường nằm trên đối tượng tạo trước. Nếu một phần biến mất, hãy kiểm tra thứ tự lớp trước khi vẽ lại: có thể đối tượng trên đang che khuất đối tượng dưới. Lệnh đưa lên/đưa xuống lớp thay đổi thứ tự hiển thị.

Các hình dựng sẵn có những thuộc tính riêng. Với hình chữ nhật, có thể đổi rộng/cao và độ bo góc; với hình tròn/elip có thể chỉnh bán kính ngang/dọc; với sao/đa giác có thể đổi số cánh/đỉnh và độ cong. Tên tham số cụ thể phụ thuộc công cụ đang chọn.

## Tô và viền là hai lựa chọn

- **Màu tô** lấp bên trong đối tượng.
- **Màu viền** tạo đường bao; kiểu viền còn có thể đổi độ dày.
- Một đối tượng có thể không tô nhưng có viền, tô đặc nhưng không viền, hoặc dùng màu chuyển.

Trong Inkscape, hộp thoại **Fill and Stroke** gom các tùy chọn này. Chọn đúng đối tượng trước khi mở hộp thoại; nếu không thấy thay đổi, kiểm tra trạng thái chọn và xem có đối tượng khác nằm phía trên hay không.

## Ghép hình có chủ đích

Các phép ghép trong **Path** tạo kết quả mới từ hai hay nhiều hình. Sắp xếp lớp và chọn hình đúng trước khi gọi lệnh:

| Phép | Kết quả dễ hình dung |
| --- | --- |
| Union (hợp) | Gộp phần phủ của các hình thành một hình chung |
| Difference (hiệu) | Lấy hình ở lớp dưới trừ phần bị hình ở lớp trên che phủ |
| Intersection (giao) | Chỉ giữ vùng hai hình cùng chồng lên nhau |
| Exclusion (hiệu đối xứng) | Giữ phần thuộc từng hình nhưng bỏ vùng giao |

Một số phép khác có thể chia/cắt đối tượng. Sau phép ghép, hình kết quả có thể không còn chỉnh như đối tượng ban đầu; hãy nhân bản bản gốc trước khi thử nếu cần giữ lại.

## Thực hành: làm biểu tượng đám mây

1. Vẽ ba hình tròn hoặc elip chồng một phần để tạo các ụ mây.
2. Chọn cả ba hình và áp dụng Union.
3. Thêm một hình chữ nhật mảnh nếu cần làm đáy phẳng, rồi ghép lại.
4. Chọn màu tô dễ nhìn và bỏ viền nếu viền làm hình rối.
5. Lưu tệp SVG. Thử đổi màu, di chuyển hình trước khi ghép và sau khi ghép để nhận ra khác biệt.

**Câu hỏi tự kiểm tra:** Nếu chọn Difference mà kết quả ngược ý muốn, cần kiểm tra điều gì? Nếu muốn chỉ lấy phần chồng nhau thì chọn phép nào?

### Đáp án gợi ý

Difference phụ thuộc hình nào ở dưới và hình nào ở trên; kiểm tra thứ tự lớp và thứ tự chọn, sau đó hoàn tác nếu cần. Muốn lấy riêng phần chồng nhau, dùng Intersection.
