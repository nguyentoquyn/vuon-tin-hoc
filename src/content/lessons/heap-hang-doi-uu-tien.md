---
title: "Hàng đợi ưu tiên dùng Min-Heap"
summary: "Lấy phần tử có độ ưu tiên cao nhất trước bằng heap, thay vì xử lý theo thứ tự đến."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: cấu trúc dữ liệu"
keywords: ["lớp 12", "heap", "hàng đợi ưu tiên", "Python", "heapq", "độ ưu tiên"]
---

## Sau bài này

- Phân biệt hàng đợi FIFO với hàng đợi ưu tiên.
- Mô tả được tính chất heap tối thiểu.
- Thêm và lấy phần tử ưu tiên bằng `heapq`.

## Ưu tiên không đồng nghĩa đến trước

Hàng đợi thông thường phục vụ người đến trước. Hàng đợi ưu tiên chọn mục có mức ưu tiên cao hơn, ví dụ tác vụ cần xử lý gấp. **Heap tối thiểu** giữ phần tử nhỏ nhất ở đầu; trong Python, `heapq` dùng danh sách để lưu heap.

Trong heap tối thiểu, mỗi nút cha không lớn hơn các nút con. Danh sách bên trong không được sắp hoàn toàn; điều cần giữ là tính chất heap để lấy phần tử nhỏ nhất nhanh.

```python
import heapq

hang = []
heapq.heappush(hang, (2, "chặn lỗi đăng nhập"))
heapq.heappush(hang, (5, "đổi màu giao diện"))
heapq.heappush(hang, (1, "khôi phục dữ liệu"))

assert heapq.heappop(hang) == (1, "khôi phục dữ liệu")
assert heapq.heappop(hang) == (2, "chặn lỗi đăng nhập")
```

Ở đây số nhỏ hơn nghĩa là ưu tiên cao hơn. Nếu hai phần tử có cùng số, Python sẽ so sánh trường kế tiếp trong bộ tuple; cần chọn khóa phụ có thể so sánh hoặc thêm số thứ tự để xử lý hòa.

## Hiệu quả và lựa chọn

Xem phần tử ưu tiên nhất ở đầu heap là thao tác hằng số; thêm hoặc lấy một phần tử thường tốn khoảng `log₂(n)` bước. Heap phù hợp khi liên tục thêm mục và cần lấy mục nhỏ nhất; nếu dãy rất nhỏ hoặc chỉ lấy một lần, cách đơn giản khác có thể đủ.

## Thực hành và tự kiểm tra

Tạo hàng đợi cho ba tác vụ giả với mức ưu tiên `3, 1, 4`. Lấy chúng ra và ghi thứ tự. Đổi quy ước để số lớn hơn là ưu tiên cao rồi giải thích cách cần thay đổi.

1. Phần tử nào ở đầu min-heap?
2. Heap có đồng nghĩa toàn bộ danh sách đã sắp xếp không?
3. Hàng đợi ưu tiên khác FIFO ở điểm nào?

### Đáp án gợi ý

1. Phần tử nhỏ nhất.
2. Không; chỉ cần thỏa quan hệ cha–con của heap.
3. Chọn theo mức ưu tiên, không nhất thiết theo thời gian đến.
