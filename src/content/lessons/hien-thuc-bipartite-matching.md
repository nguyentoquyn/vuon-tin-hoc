---
title: "Ghép cặp lớn nhất trên đồ thị hai phía"
summary: "Tìm số cặp lớn nhất khi mỗi đối tượng chỉ được ghép với một lựa chọn hợp lệ."
grades: [11]
topic: "Thuật toán ghép cặp trên đồ thị"
keywords: ["lớp 11", "bipartite matching", "đường tăng", "đồ thị hai phía"]
---

## Sau bài này

- Mô hình hóa hai loại đối tượng bằng hai phía của đồ thị.
- Giải thích đường tăng giúp đổi một số cặp cũ để ghép thêm.
- Tìm ghép cặp cực đại với DFS đơn giản.

## Đổi đường cũ để thêm một cặp

Giả sử học sinh chọn được những câu lạc bộ phù hợp. Một ghép cặp hợp lệ nối mỗi học sinh với tối đa một câu lạc bộ và ngược lại. Nếu một học sinh chỉ thích câu lạc bộ đang được bạn khác giữ, ta có thể thử chuyển bạn kia sang lựa chọn khác. Chuỗi đổi này gọi là đường tăng.

```python
def ghep_cuc_dai(ds_hoc_sinh, lua_chon):
    cau_lac_bo_giu = {}

    def tim_duong(hoc_sinh, da_xem):
        for clb in lua_chon[hoc_sinh]:
            if clb in da_xem:
                continue
            da_xem.add(clb)
            if clb not in cau_lac_bo_giu or tim_duong(
                cau_lac_bo_giu[clb], da_xem
            ):
                cau_lac_bo_giu[clb] = hoc_sinh
                return True
        return False

    for hs in ds_hoc_sinh:
        tim_duong(hs, set())
    return cau_lac_bo_giu
```

Mỗi học sinh được thử một đường tăng; `da_xem` ngăn lặp lại câu lạc bộ trong cùng lần tìm. Mã tìm ghép cặp cực đại cho đồ thị hai phía nhưng chưa tối ưu cho dữ liệu lớn. Nếu một người có thể nhận nhiều vị trí, hoặc có điểm ưu tiên, cần mô hình khác như luồng cực đại có chi phí.

## Tự luyện

Học sinh A chỉ chọn X; B chọn X hoặc Y. Nếu A được ghép X trước, còn ghép cặp đủ hai người không?

### Đáp án gợi ý

Có. Đường tăng chuyển A sang X, rồi ghép B với Y; phải đổi cặp hiện tại thay vì dừng ở lựa chọn đầu tiên.
