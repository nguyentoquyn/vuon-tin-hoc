---
title: "Danh sách, cây tìm kiếm và đồ thị"
summary: "Chọn cách tổ chức dữ liệu phù hợp và theo dõi tìm kiếm trong cây, duyệt trong đồ thị nhỏ."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: cấu trúc dữ liệu"
keywords: ["lớp 12", "danh sách liên kết", "cây tìm kiếm nhị phân", "đồ thị", "duyệt"]
---

## Sau bài này

- Chọn được cấu trúc dữ liệu phù hợp với quan hệ cần biểu diễn.
- Theo dấu tìm kiếm trong cây tìm kiếm nhị phân.
- Mô phỏng duyệt đồ thị bằng hàng đợi và tập đỉnh đã thăm.

## Cấu trúc dữ liệu diễn tả cách tổ chức

Danh sách hoặc mảng biểu diễn một dãy có thứ tự. Danh sách liên kết lưu mỗi nút cùng liên kết tới nút tiếp theo; muốn đến một vị trí thường phải đi qua các nút trước. Cấu trúc phù hợp tùy thao tác cần làm thường xuyên, chứ không có một loại tốt nhất cho mọi bài toán.

**Cây tìm kiếm nhị phân** đặt giá trị nhỏ hơn nút hiện tại về bên trái và lớn hơn về bên phải. Ở bài này, các giá trị không trùng; nếu cho phép trùng, cần thống nhất quy tắc đặt chúng. Tìm kiếm bắt đầu ở gốc và mỗi lần đi trái hoặc phải dựa trên phép so sánh.

Chèn lần lượt `8, 4, 12, 2, 6, 10, 14` tạo cây có gốc `8`, hai nhánh `4` và `12`, rồi các lá `2, 6, 10, 14`. Tìm `6` đi theo đường `8 → 4 → 6`. Duyệt cây theo thứ tự trái–nút–phải cho ra `2, 4, 6, 8, 10, 12, 14`, tức các giá trị đã sắp.

## Đồ thị biểu diễn các mối nối

Đồ thị có **đỉnh** (đối tượng) và **cạnh** (mối nối). Ví dụ, đỉnh là địa điểm, cạnh là con đường. Đồ thị có thể có chu trình, khác với cây không chu trình.

Với danh sách kề sau, các cạnh là hai chiều:

```text
A: B, C
B: A, D
C: A, D
D: B, C
```

**Duyệt theo chiều rộng** dùng hàng đợi: thêm điểm xuất phát, lấy điểm đầu hàng, rồi xếp các hàng xóm chưa thăm vào cuối hàng. Đánh dấu đỉnh đã thăm khi xếp vào hàng để không thêm nó nhiều lần. Bắt đầu ở A và duyệt hàng xóm theo thứ tự đã ghi:

1. Hàng đợi `[A]`; thăm A, thêm B và C.
2. Hàng đợi `[B, C]`; thăm B, thêm D.
3. Hàng đợi `[C, D]`; thăm C, không thêm lại A hoặc D.
4. Thăm D. Thứ tự là `A, B, C, D`.

Trong đồ thị không trọng số, duyệt theo chiều rộng có thể tìm đường có ít cạnh nhất từ điểm bắt đầu. Trong đồ thị có trọng số khác nhau, cần thuật toán khác để tính đường ngắn nhất.

## Thực hành và tự kiểm tra

Vẽ lại cây ở trên rồi đánh dấu đường tìm `6`. Sau đó dùng danh sách kề để mô phỏng duyệt theo chiều rộng từ B. Giữ nguyên thứ tự hàng xóm như đã liệt kê.

1. Khi tìm `6` trong cây, lần lượt đi qua những nút nào?
2. Đồ thị gồm các thành phần nào?
3. Vì sao phải đánh dấu đỉnh đã xếp vào hàng đợi?

### Đáp án gợi ý

1. `8 → 4 → 6`.
2. Đỉnh và cạnh nối các đỉnh.
3. Để tránh xếp cùng một đỉnh nhiều lần, nhất là khi đồ thị có chu trình hoặc nhiều đường dẫn tới nó.
