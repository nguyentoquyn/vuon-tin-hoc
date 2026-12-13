---
title: "Trực quan hóa dữ liệu bằng Matplotlib"
summary: "Chọn biểu đồ, nhãn trục và đơn vị để người đọc kiểm tra được câu chuyện trong dữ liệu."
grades: [12]
topic: "Khoa học dữ liệu và trực quan hóa"
keywords: ["lớp 12", "Python", "Matplotlib", "biểu đồ"]
---

## Sau bài này

- Chọn biểu đồ đường cho sự thay đổi theo thời gian và biểu đồ cột để so sánh nhóm.
- Gắn nhãn, đơn vị và tiêu đề rõ ràng.
- Phân biệt biểu đồ minh họa với kết luận đã được chứng minh.

## Vẽ dữ liệu có ngữ cảnh

Matplotlib là thư viện Python thường dùng để tạo biểu đồ. Ví dụ dưới đây hiển thị thời lượng đọc sách của ba ngày. Trục ngang ghi ngày, trục đứng có đơn vị phút:

```python
import matplotlib.pyplot as plt


ngay = ["Thứ 2", "Thứ 3", "Thứ 4"]
phut_doc = [20, 30, 25]

plt.plot(ngay, phut_doc, marker="o")
plt.title("Thời lượng đọc sách")
plt.xlabel("Ngày")
plt.ylabel("Thời gian (phút)")
plt.grid(True)
plt.tight_layout()
plt.show()
```

Biểu đồ đường gợi thay đổi theo thứ tự thời gian. Nếu so sánh các câu lạc bộ không có thứ tự, biểu đồ cột thường dễ đọc hơn. Không cắt trục hoặc bỏ đơn vị để làm chênh lệch trông lớn hơn. Khi chia sẻ, nêu nguồn và giới hạn của dữ liệu.

## Tự luyện

Muốn so sánh số thành viên của bốn câu lạc bộ tại cùng một thời điểm, em chọn biểu đồ đường hay biểu đồ cột?

### Đáp án gợi ý

Biểu đồ cột phù hợp vì các câu lạc bộ là những nhóm riêng cần so sánh.
