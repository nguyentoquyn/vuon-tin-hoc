---
title: "Viết mô-đun Python nhập được mà không tự chạy"
summary: "Tách hàm dùng chung khỏi phần lệnh chỉ cần chạy khi tệp được mở trực tiếp."
grades: [10]
topic: "Mô-đun Python và điểm vào chương trình"
keywords: ["lớp 10", "Python", "import", "__name__", "mô-đun"]
---

## Sau bài này

- Phân biệt chạy trực tiếp một tệp với nhập tệp đó thành mô-đun.
- Dùng điều kiện `if __name__ == "__main__":` cho phần chạy thử.
- Tránh tác dụng phụ ngoài ý muốn khi mô-đun được nhập.

## Cùng một tệp có thể được chạy hoặc được nhập

Khi Python chạy một tệp trực tiếp, biến đặc biệt `__name__` của tệp đó có giá trị `"__main__"`. Khi tệp được nhập bằng `import`, `__name__` thường là tên mô-đun. Điều kiện này giúp giữ hàm và hằng số ở phần dùng chung, còn phần trình diễn hoặc chạy thử chỉ thực thi khi gọi tệp trực tiếp.

```python
def tinh_tong(cac_so):
    return sum(cac_so)


def chay_vi_du():
    print(tinh_tong([2, 3, 4]))


if __name__ == "__main__":
    chay_vi_du()
```

Nếu một tệp `main.py` nhập mô-đun trên, hàm `chay_vi_du()` không tự chạy. Việc này giúp tái sử dụng hàm và viết kiểm thử mà không in ra màn hình ngoài dự kiến.

## Ví dụ

Tệp `tinh_toan.py` định nghĩa `tinh_tong`. Khi chạy `python tinh_toan.py`, ví dụ được in. Khi `import tinh_toan` từ tệp khác, Python chỉ nạp hàm.

## Thực hành: tìm tác dụng phụ

Một mô-đun chứa `print("Đang chạy báo cáo...")` ở đầu tệp và khai báo hàm `tao_bao_cao()`. Vì sao dòng `print` có thể gây phiền khi mô-đun được nhập? Đặt phần nào dưới điều kiện `__main__`?

### Đáp án gợi ý

`print` ở đầu tệp chạy ngay khi nhập mô-đun. Đặt lời gọi tạo/chạy báo cáo dưới `if __name__ == "__main__":`; để định nghĩa hàm ở ngoài để mô-đun khác dùng được.
