---
title: "Rẽ nhánh: chọn hành động theo điều kiện"
summary: "Mô tả quyết định bằng cấu trúc nếu–thì và nếu–thì–ngược lại trong trò chơi hỏi đáp."
grades: [5]
topic: "Cấu trúc rẽ nhánh"
keywords: ["lớp 5", "điều kiện", "nếu thì", "rẽ nhánh"]
---

## Sau bài này

- Nhận ra điều kiện là câu hỏi có kết quả đúng hoặc sai.
- Mô tả được cách chương trình chọn một trong hai nhánh.
- Thử điều kiện với dữ liệu làm cho nó đúng và dữ liệu làm cho nó sai.

## Chương trình có thể chọn

Trong trò chơi hỏi đáp, nhân vật có thể khen khi câu trả lời đúng và khuyến khích khi câu trả lời sai. Điều kiện giúp chương trình chọn hành động:

```text
nếu câu_trả_lời = 8 thì
    nói "Chính xác!"
ngược lại
    nói "Thử lại nhé."
```

Điều kiện `câu_trả_lời = 8` được kiểm tra một lần. Nếu kết quả đúng, chạy nhánh đầu; nếu sai, chạy nhánh `ngược lại`. Hai nhánh không chạy cùng lúc. Sau đó, chương trình tiếp tục ở khối bên dưới.

Một điều kiện có thể so sánh một giá trị với ngưỡng. Ví dụ `điểm >= 5` hỏi “điểm có lớn hơn hoặc bằng 5 không?”. Với điểm `7`, câu trả lời là đúng; với điểm `4`, câu trả lời là sai. Dấu `>=` bao gồm cả trường hợp bằng 5.

Trong mô phỏng, chọn **So sánh điểm** với điều kiện `>= 5`. Nhập `4`, bấm **Áp dụng** rồi chạy đến cuối. Lặp lại với `5` và quan sát đường đi qua hai nhánh. Điểm `4` cho kết quả **Thử lại** và điểm `5` cho kết quả **Đạt**.

Nếu chỉ có khối “nếu” mà không có “ngược lại”, điều kiện sai thì chương trình bỏ qua phần thân của khối đó. Không có nghĩa là chương trình bị dừng.

## Thực hành: câu đố có phản hồi

Tạo một câu hỏi mà đáp án là `8`. Khi người chơi trả lời, chương trình kiểm tra đáp án và nói “Chính xác!” hoặc “Thử lại nhé.”

1. Viết câu hỏi và đáp án trước khi ghép khối.
2. Chạy một lượt với đáp án `8`.
3. Chạy thêm lượt với đáp án khác, chẳng hạn `6`.
4. Nếu cả hai lượt đều nhận cùng phản hồi, kiểm tra điều kiện và khối `ngược lại`.

Thử đổi đáp án đúng thành `12`. Câu hỏi, điều kiện và nội dung phản hồi cần cùng nói về một đáp án.

## Tự kiểm tra

1. `điểm >= 5` đúng với điểm `7` không? Còn điểm `5` thì sao?
2. Điều gì xảy ra khi điều kiện sai mà khối không có nhánh `ngược lại`?
3. Viết điều kiện hỏi xem `so` có bằng 0 hay không.

### Đáp án gợi ý

1. Đúng trong cả hai trường hợp; dấu `>=` có nghĩa là lớn hơn hoặc bằng.
2. Phần thân của khối “nếu” được bỏ qua, rồi chương trình chạy tiếp.
3. `so = 0` trong ngôn ngữ khối có khối so sánh bằng. Trong Python, phép so sánh bằng viết `so == 0`.
