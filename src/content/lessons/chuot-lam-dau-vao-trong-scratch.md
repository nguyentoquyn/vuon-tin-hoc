---
title: "Dùng chuột làm đầu vào cho nhân vật Scratch"
summary: "Cho chương trình phản hồi khi người học bấm nhân vật hoặc đưa con trỏ tới một vùng."
grades: [4]
topic: "Lập trình trực quan: nhận đầu vào từ chuột"
keywords: ["lớp 4", "Scratch", "chuột", "đầu vào", "sự kiện", "cảm biến"]
---

## Sau bài này

- Phân biệt sự kiện bấm nhân vật với việc kiểm tra con trỏ đang chạm nhân vật.
- Tạo phản hồi khi người chơi bấm vào một nhân vật.
- Thử chương trình ở nhiều vị trí con trỏ khác nhau.

## Chuột gửi hành động vào chương trình

Trong trò chơi, người chơi có thể bấm vào một món đồ để chọn nó. Scratch có sự kiện **khi bấm vào nhân vật này** để bắt đầu kịch bản đúng lúc có thao tác nhấn.

```text
khi bấm vào nhân vật này
nói "Bạn đã chọn mình!" trong 2 giây
```

Sự kiện này khác với kiểm tra liên tục: khối cảm biến `đang chạm con trỏ chuột?` chỉ trả lời đúng hoặc sai tại thời điểm chương trình kiểm tra. Có thể dùng điều kiện đó trong vòng lặp để làm nhân vật sáng lên khi con trỏ đang ở trên nó.

## Chọn đúng loại đầu vào

- Dùng sự kiện bấm khi cần phản ứng một lần cho mỗi lần nhấn.
- Dùng cảm biến chạm con trỏ khi cần biết con trỏ đang ở trên nhân vật hay không.
- Nếu cần kéo đồ vật, chương trình còn phải kiểm tra nút chuột đang giữ và cập nhật vị trí.

## Luyện tập

Tạo hai nhân vật hình ngôi sao. Khi bấm mỗi ngôi sao, nó nói tên riêng của mình. Thử bấm ở giữa nhân vật, rồi bấm vào vùng sân khấu trống.

1. Sự kiện “khi bấm vào nhân vật” chạy khi nào?
2. Khối “đang chạm con trỏ chuột?” cho kết quả dạng nào?
3. Có nên đặt sự kiện bấm lên vùng sân khấu trống nếu muốn chọn một nhân vật cụ thể không?

### Đáp án gợi ý

1. Khi người chơi nhấn chuột lên nhân vật đó.
2. Đúng hoặc sai.
3. Không; đặt sự kiện ở từng nhân vật cần chọn.
