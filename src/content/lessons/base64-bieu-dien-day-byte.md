---
title: "Biểu diễn chuỗi byte dưới dạng văn bản Base64"
summary: "Nhóm các bit theo sáu, đọc ký tự mã và hiểu ký tự đệm ở cuối."
grades: [11]
topic: "Biểu diễn và trao đổi dữ liệu nhị phân"
keywords: ["lớp 11","Base64","byte","nhóm 6 bit","ký tự đệm","Python"]
---

## Mục tiêu

- Chuyển một nhóm byte thành các chỉ số Base64.
- Xác định số ký tự đệm từ số byte cuối.
- Đổi qua lại giữa byte và Base64 bằng thư viện chuẩn.

## Ba byte tạo bốn ký tự

Ba byte có 24 bit. Chia thành bốn nhóm 6 bit rồi dùng mỗi nhóm làm chỉ số tra bảng ký tự. Bảng chuẩn lần lượt là `A–Z`, `a–z`, `0–9`, `+`, `/`. Khi nhóm cuối chỉ có một hoặc hai byte, bổ sung bit 0 để đủ nhóm sáu bit cuối và dùng `=` để đủ bốn ký tự mã. [RFC 4648 về Base64](https://www.rfc-editor.org/rfc/rfc4648.html#section-4)

Chuỗi Base64 giúp đưa byte vào định dạng văn bản. Bất cứ ai có chuỗi và quy tắc Base64 đều có thể giải mã dữ liệu gốc.

## Ví dụ mã hai byte OK

Hai byte `4F 4B` có bit `01001111 01001011`. Chia thành `010011 110100 1011`, đệm hai bit 0 ở cuối nhóm thứ ba được `101100`. Ba nhóm mang các chỉ số 19, 52, 44, đúng với `T`, `0` và `s`. Vì chỉ có hai byte, thêm một dấu `=` để được `T0s=`.

```python
import base64

ma = base64.b64encode(b"OK")
print(ma.decode("ascii"))
print(base64.b64decode(ma, validate=True))
```

## Thực hành

1. Dữ liệu có 7 byte. Base64 chuẩn có bao nhiêu ký tự và đuôi có mấy dấu `=`?
2. Tự tách bit của byte `0x41`, sau đó kiểm tra mã bằng Python.
3. Cần lưu bí mật. Việc chỉ đổi sang Base64 đạt được gì về tính bí mật?

### Đáp án gợi ý

1. Ba nhóm, mỗi nhóm 4 ký tự, tổng 12. Nhóm cuối còn một byte nên có hai dấu đệm.
2. `01000001` thành `010000 010000` sau khi thêm bit 0. Cả hai nhóm là 16, tương ứng `Q`. Mã là `QQ==`.
3. Base64 chỉ thay cách biểu diễn. Người có chuỗi có thể khôi phục byte gốc bằng bộ giải mã.

Xem [cheatsheet của bài](/cheatsheet/base64-bieu-dien-day-byte/).
