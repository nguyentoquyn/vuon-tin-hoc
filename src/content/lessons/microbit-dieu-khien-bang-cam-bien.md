---
title: "Điều khiển micro:bit bằng cảm biến gia tốc"
summary: "Dùng sự kiện lắc của micro:bit làm đầu vào vật lý để thay đổi điểm trên màn hình LED."
grades: [8]
topic: "Lập trình cảm biến vật lý bằng micro:bit"
keywords: ["lớp 8", "micro:bit", "cảm biến gia tốc", "sự kiện", "đầu vào vật lý"]
---

## Sau bài này

- Phân biệt đầu vào vật lý với thao tác chuột trên màn hình.
- Dùng sự kiện lắc để chạy một đoạn chương trình.
- Kết nối đầu vào cảm biến với biến và đầu ra LED.

## Dùng cảm biến để ghi nhận chuyển động

Micro:bit có cảm biến gia tốc để nhận biết chuyển động như lắc hoặc nghiêng. Thay vì liên tục hỏi “thiết bị có đang lắc không?”, ta có thể dùng một sự kiện: khi cảm biến nhận ra cử chỉ lắc, chương trình chạy phần lệnh tương ứng.

Ví dụ: mỗi lần lắc, tăng biến `soLanLac` rồi hiện số trên màn hình LED. Trong MakeCode, có thể dùng các khối **khi lắc**, **thay đổi soLanLac một lượng 1** và **hiện số**.

```javascript
let soLanLac = 0
basic.showNumber(soLanLac)

input.onGesture(Gesture.Shake, function () {
    soLanLac += 1
    basic.showNumber(soLanLac)
})

input.onButtonPressed(Button.A, function () {
    soLanLac = 0
    basic.showNumber(soLanLac)
})
```

Nút A đặt lại bộ đếm. Cảm biến là đầu vào, biến giữ trạng thái và màn hình LED là đầu ra. Có thể dùng trình mô phỏng micro:bit nếu chưa có thiết bị.

## Sự kiện khác với vòng lặp hỏi liên tục

Khối xử lý sự kiện chỉ chạy khi cử chỉ tương ứng xảy ra. Cách này giúp tách hành động thành những phần dễ đọc: một phần cho lắc, một phần cho nút A. Thử lắc nhẹ, lắc nhiều lần liên tiếp và bấm A để xem biến thay đổi ra sao.

Ngưỡng nhận biết chuyển động và số lần sự kiện có thể phụ thuộc thiết bị hoặc mô phỏng. Nếu một lần lắc bị ghi nhận thành nhiều lần, hãy thử chuyển động chậm hơn và quan sát kết quả trước khi điều chỉnh chương trình.

## Tự kiểm tra

1. Trong ví dụ, cảm biến gia tốc làm nhiệm vụ gì?
2. Lệnh nào đặt lại bộ đếm?
3. Nêu một đầu ra khác ngoài số LED mà chương trình có thể điều khiển.

### Đáp án gợi ý

1. Nhận biết chuyển động và kích hoạt sự kiện lắc.
2. `soLanLac = 0` trong sự kiện nút A.
3. Có thể phát âm thanh nếu thiết bị/phần mở rộng phù hợp có loa.
