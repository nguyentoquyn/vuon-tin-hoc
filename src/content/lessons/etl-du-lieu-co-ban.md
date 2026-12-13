---
title: "Pipeline ETL: lấy, biến đổi và nạp dữ liệu"
summary: "Tổ chức các bước đọc dữ liệu nguồn, kiểm tra/chuẩn hóa rồi ghi ra định dạng đích."
grades: [12]
topic: "Quy trình xử lý dữ liệu"
keywords: ["lớp 12", "ETL", "CSV", "làm sạch dữ liệu", "pipeline", "JSON"]
---

## Sau bài này

- Kể tên ba bước Extract, Transform, Load.
- Tách đọc dữ liệu nguồn khỏi kiểm tra và ghi kết quả.
- Báo rõ những dòng bị loại thay vì âm thầm bỏ qua.

## Ba chặng có trách nhiệm khác nhau

ETL là viết tắt của:

1. **Extract – lấy**: đọc từ nguồn như CSV hoặc cơ sở dữ liệu.
2. **Transform – biến đổi**: kiểm tra, chuẩn hóa và tính trường cần thiết.
3. **Load – nạp**: ghi dữ liệu đã xử lý vào nơi đích.

Ví dụ nhận CSV điểm, chuẩn hóa khoảng trắng tên, chuyển điểm sang số và chỉ nhận khoảng `0–10`:

```python
import csv
import json
from pathlib import Path


def doc_csv(duong_dan):
    with Path(duong_dan).open(encoding="utf-8", newline="") as tep:
        return list(csv.DictReader(tep))


def lam_sach(cac_dong):
    hop_le = []
    loi = 0
    for dong in cac_dong:
        ten = (dong.get("ten") or "").strip()
        try:
            diem = float(dong.get("diem") or "")
        except ValueError:
            loi += 1
            continue
        if not ten or not 0 <= diem <= 10:
            loi += 1
            continue
        hop_le.append({"ten": ten, "diem": diem})
    return hop_le, loi


cac_dong_nguon = doc_csv("diem.csv")
du_lieu, so_dong_loi = lam_sach(cac_dong_nguon)
Path("diem_sach.json").write_text(
    json.dumps(du_lieu, ensure_ascii=False, indent=2),
    encoding="utf-8",
)
print(f"Đã nạp {len(du_lieu)} dòng; cần xem lại {so_dong_loi} dòng.")
```

Pipeline tốt giữ nguyên dữ liệu nguồn để có thể kiểm tra, ghi lại số dòng thành công/lỗi và không làm mất thông tin quan trọng khi chuẩn hóa. Với dữ liệu nhạy cảm, cần giới hạn quyền truy cập và chỉ nạp trường cần thiết.

## Tự luyện

CSV có 12 dòng dữ liệu. Ba lỗi nằm ở ba dòng khác nhau: hai dòng thiếu tên, một dòng có điểm `11`. Pipeline nạp bao nhiêu dòng hợp lệ và báo mấy dòng cần xem lại?

### Đáp án gợi ý

Nạp `9` dòng; báo `3` dòng cần xem lại. Phần tiêu đề CSV không tính là dòng dữ liệu.
