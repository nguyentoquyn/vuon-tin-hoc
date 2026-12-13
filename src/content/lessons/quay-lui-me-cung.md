---
title: "Tìm đường trong mê cung bằng quay lui"
summary: "Dùng DFS để thử đường đi, đánh dấu ô và quay lại khi gặp ngõ cụt."
grades: [11]
topic: "Chuyên đề lựa chọn Khoa học máy tính: duyệt và quay lui"
keywords: ["lớp 11", "quay lui", "mê cung", "DFS", "đệ quy", "đường đi"]
---

## Sau bài này

- Mô hình hóa mê cung thành các ô có thể đi hoặc bị chặn.
- Dùng tìm kiếm theo chiều sâu để thử đường từ đầu tới đích.
- Giải thích vai trò của tập ô đã thăm và việc quay lui.

## Mê cung là một đồ thị

Mỗi ô trống là một đỉnh; hai ô kề nhau theo cạnh trên, dưới, trái hoặc phải được nối bằng cạnh. Từ ô bắt đầu, ta thử ô kề chưa bị chặn và chưa thăm. Nếu gặp ngõ cụt, bỏ ô cuối khỏi đường hiện tại rồi thử hướng khác.

    S . # .
    # . # .
    . . . .
    # # # E

S là điểm xuất phát, E là đích, # là tường, . là ô trống. Chỉ đi trong ranh giới bảng và không đi xuyên tường.

## Cài đặt tìm một đường

    def tim_duong(luoi, bat_dau, dich):
        so_hang, so_cot = len(luoi), len(luoi[0])
        duong = []
        da_tham = set()

        def thu(r, c):
            if not (0 <= r < so_hang and 0 <= c < so_cot):
                return False
            if luoi[r][c] == "#" or (r, c) in da_tham:
                return False
            da_tham.add((r, c))
            duong.append((r, c))
            if (r, c) == dich:
                return True
            for dr, dc in ((-1, 0), (1, 0), (0, -1), (0, 1)):
                if thu(r + dr, c + dc):
                    return True
            duong.pop()
            return False

        return duong.copy() if thu(*bat_dau) else None

    luoi = ["S.#.", "#.#.", "....", "###E"]
    assert tim_duong(luoi, (0, 0), (3, 3)) is not None

Tập da_tham ngăn việc quay vòng giữa các ô. Danh sách duong chỉ chứa đường hiện tại; khi một nhánh thất bại, pop hoàn tác bước vừa thêm. Khi tìm thấy đích, các lời gọi trả về ngay và giữ đường thành công.

## Điều kiện và giới hạn

Thứ tự thử các hướng quyết định đường nào được trả về đầu tiên; DFS không đảm bảo đường ngắn nhất. Để tìm đường ít bước nhất trong mê cung không trọng số, dùng BFS. Mê cung lớn có thể làm đệ quy quá sâu; khi đó nên dùng ngăn xếp tường minh.

1. Vì sao cần tập da_tham?
2. pop thực hiện việc gì?
3. DFS có đảm bảo tìm đường ít bước nhất không?

### Đáp án gợi ý

1. Tránh lặp vô hạn giữa ô và không xét lại ô đã chứng minh không dẫn tới đích.
2. Hoàn tác lựa chọn cuối trên nhánh thất bại.
3. Không; BFS phù hợp để tìm đường ít cạnh nhất khi mọi bước có cùng chi phí.
