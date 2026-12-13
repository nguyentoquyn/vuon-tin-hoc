---
title: "Minimax và cắt tỉa alpha–beta trong trò chơi"
summary: "Chọn nước đi an toàn khi hai người chơi luân phiên tối đa hóa lợi ích của mình."
grades: [11]
topic: "Tìm kiếm trong cây trò chơi"
keywords: ["lớp 11", "minimax", "alpha-beta", "cây trò chơi"]
---

## Sau bài này

- Phân biệt lượt của người tối đa hóa và người tối thiểu hóa.
- Tính giá trị minimax trên cây nhỏ.
- Giải thích alpha–beta bỏ nhánh không thể thay đổi quyết định.

## Giả sử đối thủ cũng chọn tốt

Trong trò chơi hai người, tổng lợi ích có thể xem là đối nghịch: một bên muốn điểm cao, bên kia muốn điểm thấp. Ở nút MAX, chọn nhánh có giá trị lớn nhất; ở nút MIN, chọn nhỏ nhất. Nếu hai lựa chọn cuối cho MAX lần lượt là 3 và 5, MIN sẽ chọn 3, nên MAX phải tính trước phản ứng này.

```text
             MAX
           /     \
        MIN       MIN
       /  \      /  \
      3    5    2    8
      →3       →2
MAX chọn max(3, 2) = 3
```

Alpha–beta theo dõi `alpha` (điểm tốt nhất MAX đã bảo đảm) và `beta` (điểm tốt nhất MIN đã bảo đảm). Khi `alpha >= beta`, nhánh còn lại không thể đổi lựa chọn nên có thể bỏ qua. Kết quả quyết định vẫn như minimax, nhưng số nút thăm phụ thuộc thứ tự duyệt. Mô hình giả định lượt luân phiên, trò chơi hữu hạn và có cách chấm trạng thái kết thúc hoặc ước lượng.

## Tự luyện

Nếu MIN đã có lựa chọn giá trị 2, còn MAX đã bảo đảm ít nhất 4 ở nhánh khác, nhánh hiện tại có thể bị cắt khi nào?

### Đáp án gợi ý

Khi `alpha` của MAX đạt 4 và `beta` của MIN là 2, ta có `alpha >= beta`; nhánh không thể cải thiện quyết định MAX.
