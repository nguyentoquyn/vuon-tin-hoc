---
title: "Tra nhanh – Python – asyncio TaskGroup: quản lý vòng đời nhóm tác vụ"
summary: "Quản lý tác vụ con trong cùng một phạm vi bất đồng bộ."
grades: [10]
topic: "Điều phối tác vụ bất đồng bộ trong Python"
keywords: ["lớp 10","Python","TaskGroup"]
lesson: "python-asyncio-taskgroup-quan-ly-vong-doi-nhom"
---

## Tra nhanh
- asyncio.TaskGroup có từ Python 3.11.
- Dùng async with để mở phạm vi của nhóm.
- Tạo tác vụ con bằng group.create_task(...).
- Rời khối sẽ chờ mọi tác vụ con kết thúc.
- Lỗi ở một con thường khiến các con còn lại bị hủy.
- Dọn tài nguyên trong finally và không nuốt lỗi hủy.

Ôn [bài học](/bai-hoc/python-asyncio-taskgroup-quan-ly-vong-doi-nhom/).
