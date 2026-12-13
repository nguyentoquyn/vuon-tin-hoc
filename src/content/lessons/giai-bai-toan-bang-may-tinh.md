---
title: "Từ bài toán đến chương trình"
summary: "Phân rã một nhiệm vụ thực tế thành dữ liệu vào, bước xử lí và kết quả có thể giao cho máy tính."
grades: [9]
topic: "Giải bài toán bằng máy tính"
keywords: ["lớp 9", "phân rã", "thuật toán", "mô tả chương trình", "kiểm thử"]
---

## Sau bài này

- Tách một nhiệm vụ thành dữ liệu vào, xử lí và kết quả ra.
- Viết các bước giải đủ rõ trước khi chọn ngôn ngữ lập trình.
- Chọn dữ liệu thử để kiểm tra kết quả và nhận ra giới hạn của chương trình.

## Ba câu hỏi trước khi viết chương trình

Khi nhận một bài toán, đừng vội bắt đầu gõ lệnh. Hãy xác định:

1. **Đã biết gì?** Đây là dữ liệu vào.
2. **Cần tìm hoặc tạo ra gì?** Đây là kết quả ra.
3. **Làm thế nào để chuyển từ dữ liệu vào tới kết quả?** Đây là cách xử lí hay thuật toán.

Một máy tính làm tốt việc có quy tắc và dữ liệu đủ rõ. Nếu yêu cầu như “chọn món ngon nhất” chưa có tiêu chí, chương trình chưa biết phải dựa vào đâu.

## Ví dụ: tính tiền mua vở

**Bài toán:** Biết số quyển vở và giá của một quyển, hãy tính tổng tiền.

```text
Đầu vào: số_lượng, giá_mỗi_quyển
Xử lí: tổng_tiền = số_lượng × giá_mỗi_quyển
Đầu ra: tổng_tiền
```

Với 4 quyển, mỗi quyển 8 000 đồng, kết quả là `4 × 8 000 = 32 000` đồng. Trước khi tin kết quả, thử một trường hợp đơn giản: 1 quyển giá 8 000 đồng phải cho 8 000. Thử số lượng 0 thì tổng tiền phải là 0.

Ta cũng cần nêu giả định: số lượng là số nguyên không âm, giá không âm và chưa tính giảm giá hay phí khác. Nếu không ghi điều này, người dùng có thể nhập `-3` quyển mà chương trình vẫn tính ra một con số.

## Từ lời giải đến kiểm thử

Một bộ dữ liệu thử nên có kết quả dự kiến để so sánh. Với phép tính trên, có thể dùng:

- 1 quyển × 8 000 → 8 000.
- 4 quyển × 8 000 → 32 000.
- 0 quyển × 8 000 → 0.

Nếu dữ liệu cần kiểm tra điều kiện, hãy thử cả hai phía của điều kiện. Khi chương trình sai, xác định đầu vào, từng bước trung gian và kết quả để tìm chỗ lệch.

## Thực hành: tính điểm trung bình

Thiết kế lời giải cho ba điểm kiểm tra. Giả sử mỗi điểm từ 0 đến 10:

- Dữ liệu vào là ba điểm.
- Xử lí là cộng ba điểm rồi chia cho 3.
- Kết quả ra là điểm trung bình.

Tính tay trước với `8, 7, 9`; sau đó nghĩ thêm một bộ điểm ngoài giới hạn để chương trình có thể từ chối.

## Tự kiểm tra

1. Đầu ra của bài toán mua vở là gì?
2. Vì sao cần thử cả số lượng 0 và một số lượng dương?
3. Nếu điểm trung bình lớn hơn 10, em nên kiểm tra điều gì?

### Đáp án gợi ý

1. Tổng tiền phải trả.
2. Để kiểm tra cả trường hợp không mua quyển nào và phép nhân với số dương.
3. Kiểm tra từng điểm có nằm từ 0 đến 10 không, chương trình có cộng đúng ba điểm và chia đúng cho 3 không.
