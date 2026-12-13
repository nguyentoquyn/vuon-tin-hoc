---
title: "Tìm điểm chậm bằng cProfile"
summary: "Đo thời gian theo hàm để chọn đúng phần chương trình cần tối ưu."
grades: [11]
topic: "Công cụ phát triển và phân tích chương trình"
keywords: ["lớp 11", "Python", "cProfile", "hiệu năng"]
---

## Sau bài này

- Phân biệt đoán điểm chậm với đo đạc có dữ liệu.
- Đọc số lần gọi và thời gian tích lũy trong báo cáo profiler.
- Chọn một nút thắt để tối ưu rồi đo lại trên cùng dữ liệu.

## Đo trước khi sửa

Profiler ghi thời gian thực thi ở mức hàm. `cProfile` có sẵn trong Python. Có thể bật profiler cho chương trình và sắp báo cáo theo thời gian tích lũy:

```python
import cProfile
import pstats


def dem_cap(so):
    return sum(a * b for a in range(so) for b in range(so))


profiler = cProfile.Profile()
profiler.enable()
dem_cap(200)
profiler.disable()
pstats.Stats(profiler).strip_dirs().sort_stats("cumulative").print_stats(5)
```

`ncalls` là số lần gọi; `tottime` đo thời gian trong chính hàm; `cumtime` gồm cả các hàm được gọi bên trong. Kết quả có thể thay đổi theo máy, hệ điều hành và tải nền. Đo nhiều lần, dùng cùng dữ liệu và tránh tối ưu một dòng chỉ vì nó “trông chậm”.

## Tự luyện

Một hàm được gọi 100.000 lần nhưng mỗi lần rất nhanh; hàm khác được gọi một lần nhưng chiếm phần lớn `cumtime`. Nên xem hàm nào trước?

### Đáp án gợi ý

Xem hàm có `cumtime` lớn trước vì nó chiếm nhiều thời gian tổng thể. Sau đó kiểm tra liệu số lần gọi lớn có đóng góp vào chi phí hay không.
