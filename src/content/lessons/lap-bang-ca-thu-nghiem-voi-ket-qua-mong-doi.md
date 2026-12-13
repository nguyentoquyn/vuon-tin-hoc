---
title: "Lập bảng ca thử và kết quả mong đợi"
summary: "Ghi đầu vào, kết quả mong đợi và kết quả quan sát để kiểm tra chương trình có hoạt động đúng không."
grades: [5]
topic: "Kiểm thử có kế hoạch"
keywords: ["lớp 5", "kiểm thử", "đầu vào", "kết quả mong đợi"]
---

## Sau bài này

- Nêu được đầu vào dùng trong một lần thử.
- Điền được kết quả mong đợi và kết quả quan sát vào bảng.
- Dùng bảng để nhận ra ca thử nào cần kiểm tra thêm.

## Giải thích

Một ca thử là một tình huống cụ thể để kiểm tra chương trình. Trước khi chạy, ghi đầu vào và kết quả em mong đợi. Sau khi chạy, ghi điều thực sự xảy ra. Đánh dấu “Đạt” nếu hai kết quả giống nhau; đánh dấu “Cần xem lại” nếu chúng khác nhau. Bảng giúp nhóm nhìn thấy ca nào đã thử và không quên đầu vào quan trọng.

## Ví dụ cụ thể

Nhóm kiểm tra trò chơi cộng hai số và ghi kết quả:

| Đầu vào | Mong đợi | Quan sát trên màn hình | Đánh giá |
|---|---:|---:|---|
| 3 và 4 | 7 | 7 | Đạt |
| 8 và 2 | 10 | 9 | Cần xem lại |

Dòng thứ hai cần xem lại vì 9 khác kết quả mong đợi là 10. Bảng cho biết ca thử phát hiện vấn đề, nhưng nhóm vẫn cần xem thêm để tìm nguyên nhân.

## Bài luyện tập

Điền bảng cho hai ca thử của trò chơi cộng. Ca thứ nhất nhập 5 và 3, màn hình hiện 8. Ca thứ hai nhập 9 và 1, màn hình hiện 9.

| Đầu vào | Mong đợi | Quan sát trên màn hình | Đánh giá |
|---|---:|---:|---|
| 5 và 3 | ? | 8 | ? |
| 9 và 1 | ? | 9 | ? |

1. Điền các ô còn thiếu trong bảng.
2. Ca thử nào cần xem lại? Vì sao?

## Đáp án gợi ý

1. Bảng hoàn chỉnh:

| Đầu vào | Mong đợi | Quan sát trên màn hình | Đánh giá |
|---|---:|---:|---|
| 5 và 3 | 8 | 8 | Đạt |
| 9 và 1 | 10 | 9 | Cần xem lại |

2. Ca thử nhập 9 và 1 cần xem lại vì kết quả mong đợi là 10 nhưng màn hình hiện 9.

## Tự kiểm tra

1. Nếu chạy lại ca 9 và 1, lần này màn hình hiện 10, em ghi gì ở cột đánh giá?
2. Nếu ca 5 và 3 hiện 9 thì cần so sánh với giá trị nào?

### Đáp án gợi ý

1. Đạt, vì kết quả quan sát đã khớp với tổng 10.
2. So với 8, kết quả mong đợi tính từ đầu vào. Lần chạy này cần xem lại.
