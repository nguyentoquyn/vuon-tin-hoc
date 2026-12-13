---
title: "Độ phủ mã kiểm thử và giới hạn của con số phần trăm"
summary: "Dùng độ phủ để tìm phần mã chưa chạy nhưng không xem đó là bằng chứng chương trình đúng."
grades: [11]
topic: "Đánh giá chất lượng kiểm thử"
keywords: ["lớp 11", "test coverage", "độ phủ", "kiểm thử"]
---

## Sau bài này

- Phân biệt độ phủ dòng lệnh với độ phủ nhánh.
- Nhận ra ca chạy qua mã chưa chắc kiểm tra kết quả.
- Dùng báo cáo độ phủ để đặt câu hỏi, không chạy theo phần trăm.

## Đã đi qua chưa có nghĩa là đã kiểm tra

Độ phủ cho biết phần nào của mã được thực thi bởi bộ kiểm thử. Một ca duy nhất có thể chạy qua mọi dòng nhưng chỉ đi theo một nhánh. Ví dụ:

```python
def mien_phi(tuoi):
    if tuoi < 6:
        return True
    return False

assert mien_phi(4) is True
```

Hai dòng `return` chưa chắc đều được chạy. Ca `tuoi=4` không kiểm tra ranh giới tuổi 6. Độ phủ nhánh yêu cầu thử cả điều kiện đúng lẫn sai, nhưng vẫn không chứng minh kết quả phù hợp mọi quy tắc. Một kiểm thử có thể gọi hàm mà không kiểm tra đầu ra. Hãy kết hợp ca biên, giá trị mong đợi, kiểm tra tính chất và đánh giá yêu cầu.

## Tự luyện

Một báo cáo cho biết 100% dòng lệnh đã chạy. Em có thể kết luận tính phí đúng không?

### Đáp án gợi ý

Không. Có thể thiếu nhánh, giá trị biên hoặc kiểm tra kết quả. Độ phủ chỉ giúp tìm chỗ chưa được thực thi.
