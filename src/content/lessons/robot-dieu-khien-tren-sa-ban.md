---
title: "Thực hành điều khiển robot trên sa bàn"
summary: "Chuyển tuyến đường trên sa bàn thành các trạng thái cảm biến, điều kiện và hành động kiểm tra được."
grades: [10]
topic: "Chuyên đề học tập Khoa học máy tính · robot giáo dục"
keywords: ["lớp 10", "robot", "sa bàn", "cảm biến siêu âm", "cảm biến dò đường"]
---

## Sau bài này

- Đọc được tuyến đường đơn giản trên sa bàn hoặc bản đồ ô.
- Kết hợp thông tin từ cảm biến dò đường và cảm biến siêu âm vào một kế hoạch điều khiển.
- Ghi lại kết quả từng lượt và điều chỉnh một yếu tố có căn cứ.

## Từ bản đồ sang thuật toán

Sa bàn có thể là đường kẻ, nút giao và vật cản. Trước khi chạy, đánh dấu điểm bắt đầu, đích, vạch cần theo và vùng cấm. Lập một bảng lệnh rời rạc: “theo vạch”, “dừng ở giao điểm”, “nếu vật cản gần thì đứng yên”. Không giả định số đo cảm biến luôn chính xác; thử trước trên bản giấy hoặc trình mô phỏng.

Ví dụ bản đồ 4 × 4, §S§ là điểm bắt đầu, §G§ là đích, §X§ là ô cấm:

§§§text
S . X .
. . X G
. . . .
X . . .
§§§

Một tuyến hợp lệ có thể đi xuống, sang phải, xuống, sang phải hai ô rồi lên đích. Khi robot đến giao điểm, cảm biến dò đường cho biết robot đang lệch hay đang trên vạch; cảm biến siêu âm có thể giúp phát hiện vật cản phía trước. Hành vi cụ thể còn tùy vị trí và cách lắp cảm biến.

| Điểm kiểm tra | Tín hiệu cần đọc | Hành động dự kiến | Đã thử? |
| --- | --- | --- | --- |
| Trước đoạn thẳng | Vạch ở giữa | Theo vạch ở tốc độ thấp |  |
| Trước vật cản | Khoảng cách dưới ngưỡng đã hiệu chỉnh | Dừng, báo giáo viên |  |
| Tại đích | Dấu đích hoặc điều kiện hoàn tất | Dừng đầu ra |  |

## Thực hành theo lượt

1. Mô phỏng tuyến đường bằng bút trên bản đồ.
2. Với giáo viên, hiệu chỉnh cách đọc vạch và ngưỡng khoảng cách theo cảm biến đang dùng.
3. Chạy từng đoạn ngắn; ghi tín hiệu, lệnh và kết quả.
4. Nếu robot rời vạch hoặc dừng muộn, dừng lại và rà nguyên nhân trước khi thử tiếp.

Không đặt sa bàn sát mép bàn, cầu thang hay lối đi. Chỉ chạy robot thật khi khu vực được kiểm soát và giáo viên cho phép.

### Tự kiểm tra

Vì sao cần thử riêng cảm biến dò đường và cảm biến siêu âm trước khi ghép hai tín hiệu?

### Đáp án gợi ý

Để biết từng cảm biến trả kết quả nào trong điều kiện lớp học; nhờ đó phân biệt lỗi cảm biến với lỗi điều kiện/kết hợp.
