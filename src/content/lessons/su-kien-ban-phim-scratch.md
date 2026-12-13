---
title: "Điều khiển nhân vật bằng phím mũi tên"
summary: "Dùng sự kiện bàn phím để biến một lần nhấn thành hành động của nhân vật Scratch."
grades: [4]
topic: "Lập trình trực quan: sự kiện bàn phím"
keywords: ["lớp 4", "Scratch", "bàn phím", "sự kiện", "điều khiển nhân vật"]
---

## Sau bài này

- Ghép một phím với một hành động.
- Phân biệt chương trình bắt đầu một lần với lệnh điều khiển lặp liên tục.
- Lập kế hoạch điều khiển nhân vật bằng nhiều phím.

## Một lần nhấn, một phản hồi

Trong Scratch có khối sự kiện **khi phím [ ] được nhấn**. Các khối đặt dưới nó chạy mỗi khi phím đó được bấm. Ví dụ:

```text
khi phím [mũi tên phải] được nhấn
    thay đổi x một lượng 10
```

Nhân vật dịch sang phải 10 đơn vị tọa độ cho mỗi lần nhấn. Có thể tạo thêm script cho mũi tên trái, lên và xuống. Nếu mỗi script bắt đầu bằng một phím khác nhau, em có thể thử hướng đi độc lập.

## Chọn cách điều khiển

- **Nhấn từng bước:** đặt lệnh di chuyển dưới sự kiện bàn phím. Hợp với trò chơi đi theo ô.
- **Giữ phím để đi liên tục:** dùng vòng lặp kiểm tra khối `phím [ ] được nhấn?`, rồi di chuyển khi câu trả lời là đúng.

Hai cách cho cảm giác khác nhau. Hãy thử với mức dịch chuyển nhỏ trước; nếu nhân vật nhảy quá xa, giảm số đơn vị.

## Thực hành và tự kiểm tra

Thêm điều khiển trái/phải cho một nhân vật. Thử mỗi phím năm lần và vẽ vị trí bắt đầu, vị trí kết thúc.

1. Khối “khi phím được nhấn” chạy lúc nào?
2. Muốn nhân vật di chuyển khi đang giữ phím, nên kiểm tra gì lặp lại?
3. Nếu dịch chuyển 10 mỗi lần, bấm phải 3 lần thì x tăng tổng cộng bao nhiêu?

### Đáp án gợi ý

1. Mỗi lần bấm phím.
2. Kiểm tra khối `phím [ ] được nhấn?` trong một vòng lặp.
3. Tăng 30 đơn vị tọa độ x.
