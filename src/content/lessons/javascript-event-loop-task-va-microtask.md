---
title: "Event loop trong JavaScript – Thứ tự chạy task và microtask"
summary: "Dự đoán callback Promise chạy trước timer mà không nhầm thời gian chờ với thứ tự hàng đợi."
grades: [10]
topic: "Hàng đợi sự kiện của JavaScript trong trình duyệt"
keywords: ["lớp 10","JavaScript","event loop","task","microtask"]
---

## Sau bài này
- Phân biệt task với microtask trong trình duyệt.
- Dự đoán thứ tự log sau khi ngăn xếp hiện tại kết thúc.
- Giải thích vì sao timer 0 ms không chạy ngay lập tức.

## Hoàn thành mã hiện tại, rồi xử lý microtask

JavaScript chạy một tác vụ hiện tại trên luồng chính. Khi ngăn xếp cuộc gọi trống, trình duyệt xử lý microtask đang chờ, như callback của Promise.then, rồi mới chuyển sang task tiếp theo, chẳng hạn callback timer. Một microtask có thể thêm microtask khác; hàng đợi thường được làm trống trước task mới.

setTimeout với 0 ms chỉ yêu cầu chạy ở lượt task phù hợp sớm nhất, không cam kết thời điểm chính xác. Công việc dài trên luồng chính vẫn có thể trì hoãn xử lý sự kiện và vẽ giao diện.

~~~javascript
console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => console.log("C"));
console.log("D");
~~~

Kết quả là A, D, C, B: mã đồng bộ chạy trước, sau đó callback Promise, rồi task timer.

## Luyện tập
1. Trong ví dụ, dòng nào chạy ngay trước callback timer?
2. Timer 0 ms có bảo đảm chạy sau đúng 0 mili giây không?

### Đáp án gợi ý
1. Callback microtask in C.
2. Không. Nó chỉ được đưa vào hàng đợi task, thời gian thực còn phụ thuộc việc luồng đang bận.

Tham khảo: [MDN về microtasks](https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide).

Xem [cheatsheet của bài](/cheatsheet/javascript-event-loop-task-va-microtask/).
