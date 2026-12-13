---
title: "So sánh lớp bài toán P và NP"
summary: "Phân biệt tìm lời giải với kiểm tra nhanh một lời giải được đưa ra."
grades: [12]
topic: "Độ phức tạp tính toán"
keywords: ["lớp 12", "P", "NP", "độ phức tạp", "lời giải kiểm chứng"]
---

## Mục tiêu

1. Mô tả P qua thuật toán giải trong thời gian đa thức.
2. Mô tả NP qua khả năng kiểm tra chứng cứ trong thời gian đa thức.
3. Nêu đúng câu hỏi mở P có bằng NP hay không.

## Kiến thức

P là lớp bài toán quyết định có thể giải bằng thuật toán thời gian đa thức theo kích thước đầu vào. NP là lớp bài toán mà một câu trả lời “có” có thể được kiểm tra trong thời gian đa thức nếu được đưa kèm chứng cứ. P nằm trong NP vì lời giải tính nhanh cũng có thể được kiểm tra nhanh. Chưa biết liệu mọi bài trong NP có lời giải nhanh hay không; câu hỏi P = NP vẫn chưa được giải. NP không có nghĩa là “không đa thức”.

## Ví dụ

Với bài toán đường đi qua tất cả các thành phố có tổng độ dài không vượt một ngưỡng, một tuyến đường được đưa ra có thể được kiểm tra: mỗi thành phố xuất hiện đúng một lần và tổng độ dài đạt ngưỡng. Việc kiểm tra tuyến đã cho dễ hơn nhiều so với tìm tuyến trong mọi trường hợp.

## Luyện tập

1. Nếu một lời giải được kiểm tra nhanh, điều đó có chứng minh rằng ta tìm được lời giải nhanh không?
2. Mối quan hệ nào luôn đúng giữa P và NP?

### Đáp án gợi ý

1. Không; kiểm tra nhanh và tìm lời giải nhanh là hai việc khác nhau.
2. P ⊆ NP.

Xem [cheatsheet của bài](/cheatsheet/do-phuc-tap-p-va-np/).

