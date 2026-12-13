---
title: "Nhận diện chuỗi bit kết thúc bằng 01"
summary: "Thiết kế máy trạng thái hữu hạn xác định để kiểm tra một mẫu ở cuối chuỗi."
grades: [11]
topic: "Máy trạng thái hữu hạn xác định"
keywords: ["lớp 11", "DFA", "trạng thái", "chuỗi bit", "tự động hữu hạn"]
---

## Mục tiêu

1. Mô tả trạng thái bằng phần thông tin của quá khứ cần giữ lại.
2. Lập chuyển trạng thái cho hai ký hiệu 0 và 1.
3. Xác định chấp nhận hay từ chối sau khi đọc hết chuỗi.

## Kiến thức

Một DFA có trạng thái bắt đầu, bảng chuyển cho mỗi ký hiệu và tập trạng thái chấp nhận. Để nhận chuỗi nhị phân kết thúc bằng 01, chỉ cần nhớ hậu tố hiện tại có thể là đầu của mẫu: q0 chưa giữ được số 0 ở cuối; q1 ký tự cuối là 0; q2 chuỗi vừa kết thúc bằng 01. Chấp nhận khi dừng ở q2. Trạng thái không lưu toàn bộ chuỗi đã đọc.

| Trạng thái | Đọc 0 | Đọc 1 | Chấp nhận? |
|---|---|---|---|
| q0: chưa giữ hậu tố 0 | q1 | q0 | Không |
| q1: hậu tố hiện tại là 0 | q1 | q2 | Không |
| q2: vừa đọc 01 | q1 | q0 | Có |

Ở q2, một ký tự 0 làm hậu tố mới thành 0; ký tự 1 không còn giữ hậu tố phù hợp với 01. Chuỗi rỗng kết thúc ở q0 nên bị từ chối.

## Ví dụ

Bắt đầu q0 với chuỗi 1101: đọc 1 ở q0 vẫn q0; đọc 1 vẫn q0; đọc 0 sang q1; đọc 1 sang q2. Vì q2 là trạng thái chấp nhận, chuỗi kết thúc bằng 01.

## Luyện tập

1. Chuỗi 1001 kết thúc ở trạng thái nào?
2. Nếu đang ở q1 và đọc thêm 0, trạng thái mới là gì?

### Đáp án gợi ý

1. q2, nên được chấp nhận.
2. q1; hậu tố mới vẫn là một số 0 ở cuối.

Xem [cheatsheet của bài](/cheatsheet/dfa-nhan-dien-chuoi-bit-ket-thuc-bang-01/).

