---
title: "Ghi tệp Python theo cách giảm nguy cơ lưu dở"
summary: "Ghi dữ liệu vào tệp tạm cùng thư mục rồi thay tệp đích khi nội dung đã hoàn tất."
grades: [10]
topic: "Ghi tệp an toàn và thay thế nguyên tử"
keywords: ["lớp 10","Python","ghi tệp","os.replace","tính nguyên tử"]
---

## Mục tiêu

- Giải thích vì sao ghi đè trực tiếp có thể để lại tệp dở nếu chương trình dừng giữa chừng.
- Viết dữ liệu ra tệp tạm trước khi thay tệp chính.
- Nêu điều kiện và giới hạn của thao tác thay thế tệp.

## Giải thích

Nếu chương trình mở tệp chính để ghi đè rồi bị dừng giữa chừng, nội dung cũ có thể đã mất trong khi nội dung mới chưa đầy đủ. Một cách giảm rủi ro là ghi xong vào tệp tạm trong cùng thư mục, đóng tệp, rồi dùng thao tác thay thế tên tệp. Trên nhiều hệ thống tệp, thay thế trong cùng hệ thống tệp là nguyên tử đối với người đọc: họ thấy tệp cũ hoặc tệp mới, không thấy nửa tệp.

Đây không phải bảo đảm tuyệt đối về độ bền sau mất điện; việc đồng bộ dữ liệu xuống thiết bị lưu trữ còn phụ thuộc hệ điều hành và phần cứng. Nếu ghi tệp tạm thất bại, không thay tệp chính và cần dọn tệp tạm còn sót. Giữ bản sao lưu riêng nếu dữ liệu quan trọng.

## Ví dụ

~~~python
from pathlib import Path
from tempfile import NamedTemporaryFile
import os

dich = Path("score.json")
with NamedTemporaryFile("w", encoding="utf-8",
                        dir=dich.parent, delete=False) as tep_tam:
    tep_tam.write('{"score": 17}\n')
    ten_tam = Path(tep_tam.name)

os.replace(ten_tam, dich)
~~~

Tệp tạm nằm cùng thư mục với tệp đích; nó được đóng trước khi thay thế, điều này cũng thuận tiện trên Windows. Chương trình thực tế nên dọn tệp tạm nếu có lỗi.

## Luyện tập

1. Vì sao nên tạo tệp tạm cùng thư mục với tệp đích?
2. Nếu ghi tệp tạm thất bại, có nên thay tệp đích không?
3. Cách này có bảo đảm dữ liệu luôn bền vững sau khi mất điện không?

## Đáp án gợi ý

1. Để thao tác thay tên thường ở cùng hệ thống tệp.
2. Không; giữ tệp chính chưa đổi và báo lỗi.
3. Không tuyệt đối. Tính nguyên tử của đổi tên khác với bảo đảm dữ liệu đã được ghi bền xuống phần cứng.

