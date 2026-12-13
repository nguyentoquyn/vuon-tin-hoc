---
title: "Cây thư mục và đường dẫn tệp"
summary: "Đọc sơ đồ thư mục và xác định đường dẫn từ vị trí gốc hoặc thư mục hiện tại."
grades: [8]
topic: "Tổ chức và định vị tệp trong dự án"
keywords: ["lớp 8", "thư mục", "đường dẫn", "tệp", "dự án"]
---

## Sau bài này

- Đọc cây thư mục để tìm vị trí một tệp.
- Phân biệt đường dẫn tuyệt đối với đường dẫn tương đối.
- Xác định thư mục gốc được dùng làm mốc khi đọc đường dẫn tương đối.

## Thư mục tạo thành một cây

Một thư mục có thể chứa tệp và thư mục con. Ta có thể vẽ cấu trúc đó như một cái cây:

```text
du_an/
├── main.py
└── tai_nguyen/
    ├── tranh.png
    └── am_thanh/
        └── ting.wav
```

Nếu lấy `du_an` làm thư mục gốc, đường dẫn tương đối tới hình là `tai_nguyen/tranh.png`; tới âm thanh là `tai_nguyen/am_thanh/ting.wav`. Dấu `/` trong ví dụ dùng để dễ đọc; hệ điều hành có thể hiển thị dấu phân cách khác.

Đường dẫn tuyệt đối mô tả vị trí bắt đầu từ một mốc của thiết bị, chẳng hạn `D:\HocTap\du_an\tai_nguyen\tranh.png` trên một máy Windows. Nó thường gắn với máy cụ thể. Đường dẫn tương đối ngắn hơn nhưng phải biết đang tính từ thư mục nào. Nếu đang ở `tai_nguyen/am_thanh`, `../../main.py` đi lên hai thư mục để tới `main.py`.

## Ví dụ: chuyển dự án sang máy khác

Nếu chương trình tìm ảnh bằng đường dẫn tuyệt đối `D:\HocTap\du_an\tai_nguyen\tranh.png`, trên máy khác ảnh có thể nằm ở ổ đĩa hoặc thư mục khác. Đặt tệp trong dự án và dùng đường dẫn tương đối từ thư mục gốc thường giúp chia sẻ cấu trúc dễ hơn. Hãy giữ nguyên tên và vị trí thư mục khi đóng gói dự án.

## Thực hành: tìm tệp từ thư mục hiện tại

Với cây thư mục ở trên:

1. Nếu đang ở `du_an`, viết đường dẫn tương đối tới `ting.wav`.
2. Nếu đang ở `tai_nguyen/am_thanh`, viết đường dẫn tương đối tới `main.py`.
3. Vì sao đường dẫn tuyệt đối có thể không hoạt động trên máy bạn cùng nhóm?

### Đáp án gợi ý

1. `tai_nguyen/am_thanh/ting.wav`.
2. `../../main.py`: đi lên từ `am_thanh` tới `tai_nguyen`, rồi lên `du_an`.
3. Tệp có thể ở ổ đĩa hoặc thư mục khác trên máy bạn; phần đầu của đường dẫn tuyệt đối không giống nhau.
