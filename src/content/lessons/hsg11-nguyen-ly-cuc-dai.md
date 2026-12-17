---
title: "Phương pháp cực trị trong chứng minh tổ hợp"
summary: "Chọn đối tượng ngắn nhất theo một tiêu chí, rồi loại chu trình bằng trọng số dương hoặc quy tắc phá hòa."
grades: [11]
topic: "Phương pháp cực trị HSG"
keywords: ["lớp 11", "HSG", "chứng minh", "cực trị"]
---

## Mục tiêu
Chọn một đối tượng cực trị trong tập hữu hạn và dùng mâu thuẫn để chứng minh nó có cấu trúc mong muốn.

## Cách lập luận
Tập hữu hạn không rỗng có phần tử đạt cực tiểu hoặc cực đại theo một tiêu chí số nguyên. Chọn tiêu chí sao cho một giả định vi phạm cho phép tạo đối tượng tốt hơn nghiêm ngặt. Không thể chỉ tạo một đối tượng khác cùng giá trị tiêu chí; khi đó chưa có mâu thuẫn.
Ví dụ xét các đường đi từ s đến t trong đồ thị hữu hạn có trọng số cạnh dương. Chọn một đường có tổng trọng số nhỏ nhất. Nếu đường lặp đỉnh, đoạn giữa hai lần gặp là một chu trình có trọng số dương; bỏ đoạn đó tạo đường s-t nhẹ hơn, mâu thuẫn. Nếu trọng số chỉ không âm, bỏ chu trình có thể giữ nguyên trọng số; hãy chọn trong các đường nhẹ nhất đường có ít cạnh nhất, rồi việc bỏ chu trình làm giảm số cạnh và tạo mâu thuẫn ở tiêu chí phụ.

## Ví dụ có lời giải
Trên cạnh s-a trọng số 2, a-b trọng số 0, b-a trọng số 0, b-t trọng số 3, đường s-a-b-a-b-t lặp đỉnh a,b. Với trọng số không âm, bỏ chu trình giữa hai lần xuất hiện cho đường s-a-b-t có cùng tổng 5 nhưng ít cạnh hơn. Vì vậy đường được chọn theo cặp tiêu chí (tổng trọng số, số cạnh) không thể lặp đỉnh.

## Bài tập và lời giải
1. Tập các số nguyên dương không rỗng có phần tử nhỏ nhất không? Lời giải: có, theo tính thứ tự tốt của số nguyên dương.
2. Khi chọn một cấu hình có giá trị cực tiểu, một phép sửa giữ nguyên giá trị đã đủ mâu thuẫn chưa? Lời giải: chưa. Chỉ có đối tượng khác cùng giá trị; cần giảm nghiêm ngặt hoặc thêm tiêu chí phụ để phá hòa.

Xem [cheatsheet](/cheatsheet/hsg11-nguyen-ly-cuc-dai/).
