---
title: "Khi hai tác vụ cùng cập nhật một dữ liệu"
summary: "Theo dõi cách lệnh xen kẽ có thể làm mất kết quả và cách bảo vệ vùng cập nhật chung."
grades: [12]
topic: "Lập trình nâng cao: đồng thời và chia sẻ trạng thái"
keywords: ["lớp 12", "đồng thời", "concurrency", "tranh chấp", "khóa"]
---

## Sau bài này

- Phân biệt nhiều tác vụ đang tiến triển đồng thời với việc chúng thật sự chạy song song.
- Lần theo một tình huống hai tác vụ cùng cập nhật bộ đếm.
- Nêu được cách giảm tranh chấp khi cùng dùng dữ liệu.

## Lệnh xen kẽ có thể làm mất một lần tăng

Giả sử hai tác vụ cùng tăng biến điểm từ 0 lên 1. Mỗi thao tác tăng thường gồm ba bước: đọc giá trị, cộng 1, ghi lại. Nếu hai tác vụ xen kẽ như sau, cả hai cùng đọc 0:

| Thời điểm | Tác vụ A | Tác vụ B | Điểm trong bộ nhớ |
| --- | --- | --- | ---: |
| 1 | Đọc 0 |  | 0 |
| 2 |  | Đọc 0 | 0 |
| 3 | Tính 0 + 1 | Tính 0 + 1 | 0 |
| 4 | Ghi 1 |  | 1 |
| 5 |  | Ghi 1 | 1 |

Ta mong đợi điểm là 2, nhưng kết quả chỉ là 1. Đây là **tranh chấp dữ liệu**: kết quả phụ thuộc vào thứ tự các thao tác xen kẽ. Lỗi có thể khó tái hiện vì lần chạy khác có thể sắp xếp khác.

**Đồng thời** nghĩa là nhiều tác vụ cùng được tiến hành trong một khoảng thời gian; hệ điều hành có thể luân phiên chúng trên một lõi. **Song song** là thực sự thực hiện cùng lúc trên nhiều lõi. Cả hai trường hợp đều cần chú ý khi nhiều tác vụ dùng chung dữ liệu có thể thay đổi.

Một cách là khóa một đoạn cập nhật để chỉ một tác vụ vào tại một thời điểm. Đoạn đó gọi là **vùng tới hạn**. Cách khác là giảm dữ liệu dùng chung, chia việc để mỗi tác vụ ghi vùng riêng, rồi gộp kết quả sau. Khóa cần được mở cả khi có lỗi; nếu quên nhả khóa, các tác vụ khác có thể chờ mãi.

## Luyện tập: đếm lượt truy cập

Hai tác vụ cùng tăng số lượt một lần. Mỗi lệnh được tách thành đọc rồi ghi. Nếu cả hai cùng đọc giá trị 7 trước khi tác vụ nào kịp ghi, giá trị cuối có thể là bao nhiêu? Hãy nêu một cách bảo vệ cập nhật.

### Đáp án gợi ý

- Cả hai tính 8 rồi ghi 8; kết quả cuối có thể là 8 thay vì 9.
- Khóa vùng đọc–cộng–ghi, hoặc để mỗi tác vụ đếm riêng rồi cộng các bộ đếm sau.
