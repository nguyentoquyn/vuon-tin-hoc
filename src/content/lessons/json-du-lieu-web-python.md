---
title: "Trao đổi dữ liệu web bằng JSON trong Python"
summary: "Đọc và tạo JSON để biểu diễn dữ liệu trao đổi giữa ứng dụng và dịch vụ web."
grades: [12]
topic: "Tạo trang web và giao tiếp trên mạng"
keywords: ["lớp 12", "JSON", "API", "HTTP", "Python", "dữ liệu web"]
---

## Sau bài này

- Nhận biết các kiểu dữ liệu cơ bản trong JSON.
- Chuyển chuỗi JSON thành cấu trúc Python và ngược lại.
- Giải thích vì sao cần kiểm tra kiểu và trường dữ liệu nhận được.

## Dữ liệu có cấu trúc

JSON là định dạng văn bản phổ biến để trao đổi dữ liệu. Nó có đối tượng với cặp khóa–giá trị, mảng, chuỗi, số, giá trị đúng/sai và `null`. JSON không chứa mã Python để thực thi.

```json
{
  "ma_mon": "TIN12",
  "diem": 9.25,
  "da_nop": true,
  "nhan_xet": null
}
```

Trong Python, `json.loads` đọc chuỗi JSON; `json.dumps` tạo chuỗi JSON từ giá trị Python:

```python
import json

noi_dung = '{"ma_mon":"TIN12","diem":9.25,"da_nop":true}'
ban_ghi = json.loads(noi_dung)
assert ban_ghi["ma_mon"] == "TIN12"
assert ban_ghi["da_nop"] is True

chuoi_gui_di = json.dumps(ban_ghi, ensure_ascii=False)
assert json.loads(chuoi_gui_di) == ban_ghi
```

Khi chuyển kiểu, đối tượng JSON thành `dict`, mảng thành `list`, `true/false` thành `True/False`, và `null` thành `None`.

## Kiểm tra dữ liệu nhận được

Kết nối web có thể trả dữ liệu thiếu trường hoặc sai kiểu. Hãy kiểm tra trước khi dùng:

```python
diem = ban_ghi.get("diem")
if isinstance(diem, (int, float)):
    print(f"Điểm: {diem}")
```

Trong dịch vụ thực tế, còn cần xử lý phản hồi lỗi, timeout, quyền truy cập và dữ liệu không tin cậy. Không đưa mật khẩu hoặc khóa bí mật vào JSON gửi công khai.

## Tự kiểm tra

1. JSON `null` chuyển thành giá trị Python nào?
2. Vì sao cần kiểm tra kiểu của `diem` trước khi tính toán?
3. Hàm nào chuyển chuỗi JSON thành đối tượng Python?

### Đáp án gợi ý

1. `None`.
2. Dữ liệu có thể thiếu hoặc chứa kiểu không phù hợp.
3. `json.loads`.
