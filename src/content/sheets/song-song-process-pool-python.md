---
title: "Tra nhanh – ProcessPoolExecutor"
summary: "Gửi các phép tính độc lập tới nhóm tiến trình khi khối lượng đủ lớn."
grades: [11]
topic: "Lập trình đồng thời và xử lý dữ liệu"
keywords: ["lớp 11", "multiprocessing", "Python"]
lesson: "song-song-process-pool-python"
---

## Lưu ý

- Dùng `ProcessPoolExecutor` cho tác vụ CPU độc lập, đủ lớn.
- `pool.map(func, values)` trả kết quả theo thứ tự đầu vào.
- Đặt lệnh khởi chạy trong `if __name__ == "__main__":`.
- Ví dụ chạy từ tệp `.py`; notebook/môi trường tương tác có thể cần cấu hình khác.
- Hàm nên ở mức mô-đun để tiến trình khác truy cập được.
- Đo thời gian; chi phí tạo tiến trình có thể lớn hơn tác vụ nhỏ.

Ôn [bài Chạy tác vụ CPU song song bằng ProcessPoolExecutor](/bai-hoc/song-song-process-pool-python/).
