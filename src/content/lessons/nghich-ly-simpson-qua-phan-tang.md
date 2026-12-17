---
title: "Nghịch lý Simpson – Khi kết quả chung trái với từng nhóm"
summary: "Tìm trường hợp kết luận đổi chiều khi gộp nhóm có tỷ trọng khác nhau."
grades: [11]
topic: "Thống kê và phân tích dữ liệu"
keywords: ["lớp 11","nghịch lý Simpson","phân tầng","tỷ lệ","trọng số","so sánh"]
---

## Mục tiêu

- Tính tỷ lệ theo tầng và tỷ lệ gộp từ số đếm.
- Giải thích vì sao tỷ trọng mỗi tầng có thể đổi chiều so sánh.
- Chọn mức phân tích phù hợp với câu hỏi.

## Tỷ lệ gộp chịu tác động của tỷ trọng

Tỷ lệ gộp bằng tổng số ca đạt chia tổng số ca. Nó tương đương trung bình các tỷ lệ từng tầng có trọng số là số ca của tầng đó. Nếu hai nhóm có tỷ trọng giữa các tầng rất khác nhau, xếp hạng chung có thể đảo chiều so với xếp hạng ở từng tầng.

## Ví dụ hai cách tổ chức buổi luyện tin

| Độ khó nhiệm vụ | Cách A đạt trên tổng | Cách B đạt trên tổng |
| --- | ---: | ---: |
| Dễ | 9/10 = 90% | 80/100 = 80% |
| Khó | 25/100 = 25% | 2/10 = 20% |
| Gộp | 34/110 ≈ 30,9% | 82/110 ≈ 74,5% |

A có tỷ lệ cao hơn ở cả hai độ khó. Tuy nhiên, phần lớn ca của A là bài khó và phần lớn ca của B là bài dễ. Dòng tổng phản ánh hỗn hợp đó. Để so sánh trong cùng độ khó, ưu tiên đọc hai dòng theo tầng. Muốn suy luận tác động của cách tổ chức còn cần biết cách phân nhóm và những yếu tố khác.

## Thực hành

1. Nếu hai tầng được lấy trọng số bằng nhau cho cả A và B, tính trung bình tỷ lệ của mỗi cách.
2. Vì sao lấy trung bình đơn giản 90% và 25% cho A không cho đúng tỷ lệ thực tế gộp của A?
3. Với câu hỏi “Có bao nhiêu lượt đạt trong cả buổi của A?”, lấy số nào?

### Đáp án gợi ý

1. A đạt `(90% + 25%) / 2 = 57,5%`. B đạt `(80% + 20%) / 2 = 50%`.
2. Hai tầng có 10 ca và 100 ca. Tỷ lệ gộp thực tế cần dùng số ca làm trọng số.
3. Có `9 + 25 = 34` lượt đạt. Đó là tổng số lượt thực tế.

Xem [cheatsheet của bài](/cheatsheet/nghich-ly-simpson-qua-phan-tang/).
