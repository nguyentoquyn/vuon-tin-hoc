---
title: "Mô hình trò chơi bằng máy trạng thái hữu hạn"
summary: "Biểu diễn trạng thái, sự kiện và chuyển tiếp để tránh trò chơi rơi vào trạng thái mâu thuẫn."
grades: [9]
topic: "Mô hình hóa chương trình"
keywords: ["lớp 9", "máy trạng thái hữu hạn", "trạng thái", "sự kiện", "chuyển tiếp", "trò chơi"]
---

## Sau bài này

- Xác định trạng thái và sự kiện của một trò chơi nhỏ.
- Đọc bảng chuyển tiếp từ trạng thái hiện tại sang trạng thái kế tiếp.
- Giải thích vì sao cần quy định phản ứng với sự kiện không hợp lệ.

## Chương trình có thể ở những trạng thái khác nhau

Một trò chơi câu đố có thể ở trạng thái `CHO_BAT_DAU`, `DANG_CHOI`, `TAM_DUNG`, `THANG` hoặc `THUA`. Trạng thái mô tả điều chương trình đang xem là đúng tại thời điểm hiện tại. Sự kiện như bấm nút bắt đầu, hết giờ hay trả lời đúng có thể làm chương trình chuyển trạng thái.

Một **máy trạng thái hữu hạn** gồm một tập trạng thái hữu hạn và các quy tắc chuyển tiếp. Mỗi quy tắc trả lời câu hỏi: “Nếu đang ở trạng thái này và sự kiện kia xảy ra, trạng thái tiếp theo là gì?”

| Trạng thái hiện tại | Sự kiện | Trạng thái tiếp theo |
| --- | --- | --- |
| `CHO_BAT_DAU` | `BAT_DAU` | `DANG_CHOI` |
| `DANG_CHOI` | `TAM_DUNG` | `TAM_DUNG` |
| `TAM_DUNG` | `TIEP_TUC` | `DANG_CHOI` |
| `DANG_CHOI` | `TRA_LOI_DUNG` | `THANG` |
| `DANG_CHOI` | `HET_GIO` | `THUA` |

`THANG` và `THUA` là trạng thái kết thúc. Nếu người chơi bấm `TAM_DUNG` khi trò chơi chưa bắt đầu, quy tắc nào áp dụng? Ta cần quyết định rõ. Ví dụ này chọn giữ nguyên trạng thái hiện tại khi không có quy tắc phù hợp.

## Cài đặt chuyển tiếp bằng hàm

~~~python
def chuyen_trang_thai(trang_thai, su_kien):
    if trang_thai == "CHO_BAT_DAU" and su_kien == "BAT_DAU":
        return "DANG_CHOI"
    if trang_thai == "DANG_CHOI" and su_kien == "TAM_DUNG":
        return "TAM_DUNG"
    if trang_thai == "TAM_DUNG" and su_kien == "TIEP_TUC":
        return "DANG_CHOI"
    if trang_thai == "DANG_CHOI" and su_kien == "TRA_LOI_DUNG":
        return "THANG"
    if trang_thai == "DANG_CHOI" and su_kien == "HET_GIO":
        return "THUA"
    return trang_thai
~~~

Hàm chỉ tính trạng thái mới. Phần khác của trò chơi có thể dựa vào trạng thái đó để hiện màn hình, bật đồng hồ hoặc khóa nút. Tách quy tắc chuyển tiếp ra giúp kiểm tra dễ hơn; chẳng hạn thử rằng `HET_GIO` khi đang chơi dẫn tới `THUA`, còn khi đang tạm dừng thì không tự kết thúc.

## Luyện tập

Một ứng dụng học bài có các trạng thái `DANG_HOC`, `DA_HOAN_THANH`. Sự kiện `NOP_BAI` chỉ được chấp nhận khi đáp án đã đủ. Hãy viết hai quy tắc chuyển tiếp và cho biết điều gì xảy ra nếu nhận `NOP_BAI` khi còn thiếu câu.

### Đáp án gợi ý

- (`DANG_HOC`, `NOP_BAI` và đã đủ đáp án) → `DA_HOAN_THANH`.
- Khi chưa đủ đáp án, giữ `DANG_HOC` và có thể hiện thông báo nhắc làm tiếp.
- Trạng thái kết thúc không nên tự quay lại `DANG_HOC` nếu không có sự kiện được thiết kế rõ.
