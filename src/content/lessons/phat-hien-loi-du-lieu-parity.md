---
title: "Phát hiện lỗi dữ liệu bằng bit chẵn lẻ và checksum"
summary: "Thêm thông tin kiểm tra để nhận ra một số lỗi có thể xảy ra khi lưu hoặc truyền dữ liệu."
grades: [11]
topic: "Biểu diễn và truyền dữ liệu: phát hiện lỗi"
keywords: ["lớp 11", "bit chẵn lẻ", "parity", "checksum", "lỗi dữ liệu"]
---

## Sau bài này

- Tạo bit chẵn lẻ cho một dãy bit ngắn.
- Dùng tổng kiểm tra đơn giản để phát hiện một số thay đổi dữ liệu.
- Nêu được giới hạn: phát hiện lỗi không đồng nghĩa sửa lỗi hay chống giả mạo.

## Một bit phụ có thể báo dữ liệu bị đổi

Khi lưu hoặc gửi dữ liệu, nhiễu hay lỗi phần cứng có thể làm một bit đổi từ 0 thành 1 hoặc ngược lại. **Bit chẵn lẻ** là bit thêm vào để tổng số bit 1 thỏa quy ước.

Với **chẵn lẻ chẵn**, người gửi chọn bit phụ sao cho tổng số bit 1 trong cả dãy là số chẵn. Ví dụ dữ liệu 1011001 có bốn bit 1, nên bit chẵn lẻ là 0. Dãy gửi thành 10110010. Nếu một bit bị lật, số bit 1 trở thành lẻ và bên nhận phát hiện có lỗi.

Với quy ước kiểm tra lẻ, quy tắc ngược lại: tổng số bit 1 phải lẻ. Hai bên cần dùng cùng một quy ước. Bit chẵn lẻ đơn giản không chỉ ra bit nào sai để sửa, và nếu hai bit cùng bị lật thì tính chẵn lẻ có thể vẫn đúng nên lỗi không được phát hiện.

**Checksum** cũng thêm giá trị kiểm tra được tính từ dữ liệu. Một ví dụ đơn giản là cộng các số trong khối rồi lấy phần dư theo một giới hạn cố định:

```text
dữ liệu: 12, 8, 4
checksum = (12 + 8 + 4) mod 256 = 24
```

Bên nhận tự tính lại rồi so sánh với checksum đã gửi. Cách này có thể phát hiện nhiều lỗi vô tình, nhưng hai dữ liệu khác nhau đôi khi vẫn cho cùng kết quả kiểm tra.

Checksum thông thường không phải cách bảo vệ trước người cố ý sửa dữ liệu. Muốn kiểm tra tính toàn vẹn trước hành vi giả mạo cần cơ chế mật mã phù hợp, như mã xác thực hoặc chữ ký số.

## Luyện tập: chọn bit kiểm tra

1. Với quy ước chẵn lẻ chẵn, dữ liệu 110010 cần thêm bit nào?
2. Nếu một bit bị lật sau khi gửi, quy tắc có thể giúp bên nhận biết điều gì?
3. Nếu hai bit cùng bị lật, có chắc bit chẵn lẻ phát hiện được không?

### Đáp án gợi ý

1. Dữ liệu có ba bit 1, nên thêm 1 để tổng thành bốn bit 1.
2. Tổng số bit 1 đổi từ chẵn sang lẻ, báo rằng có lỗi.
3. Không chắc; hai lần lật có thể giữ tổng chẵn lẻ như cũ.
