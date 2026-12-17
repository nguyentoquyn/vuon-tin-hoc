---
title: "Truy vết đường đi ngắn nhất trong Dijkstra"
summary: "Lưu đỉnh đi trước mỗi lần cập nhật để dựng lại tuyến đường ngắn nhất."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: đồ thị và thuật toán"
keywords: ["lớp 12", "Dijkstra", "khôi phục đường đi", "đỉnh trước", "đồ thị"]
---

## Sau bài này

- Phân biệt khoảng cách ngắn nhất với dãy đỉnh tạo thành đường đi.
- Lưu đỉnh trước mỗi lần cập nhật được khoảng cách tốt hơn.
- Lần ngược từ đích để khôi phục đường đi sau khi thuật toán kết thúc.

## Lưu dấu vết khi cập nhật

Thuật toán Dijkstra có thể tính khoảng cách tới từng đỉnh nhưng chỉ giữ khoảng cách thì chưa biết tuyến đường cụ thể. Khi tìm được đường tốt hơn từ u tới v, lưu truoc[v] = u cùng lúc cập nhật khoang_cach[v].

    from math import inf

    def dijkstra_co_duong(do_thi, bat_dau, dich):
        khoang_cach = {d: inf for d in do_thi}
        truoc = {d: None for d in do_thi}
        khoang_cach[bat_dau] = 0
        da_xet = set()

        while len(da_xet) < len(do_thi):
            con_lai = [d for d in do_thi if d not in da_xet]
            u = min(con_lai, key=lambda d: khoang_cach[d])
            if khoang_cach[u] == inf:
                break
            da_xet.add(u)
            for v, trong_so in do_thi[u]:
                moi = khoang_cach[u] + trong_so
                if moi < khoang_cach[v]:
                    khoang_cach[v] = moi
                    truoc[v] = u

        if khoang_cach[dich] == inf:
            return None, inf
        duong = []
        u = dich
        while u is not None:
            duong.append(u)
            u = truoc[u]
        duong.reverse()
        return duong, khoang_cach[dich]

Nếu khoảng cách đích vẫn vô cùng, không có đường đi và hàm trả (None, inf). Nếu có đường, bắt đầu từ đích, lần theo truoc cho tới None, rồi đảo danh sách để có thứ tự từ nguồn tới đích.

## Ví dụ và điều kiện

Với các cạnh hai chiều A—B:2, A—C:5, B—C:1, B—D:4, C—D:2, đường ngắn nhất từ A tới D là A → B → C → D, tổng trọng số 5. Mỗi khi đường tới một đỉnh cải thiện, cập nhật cả khoảng cách lẫn đỉnh trước.

Điều kiện trọng số không âm của Dijkstra vẫn áp dụng. Khi có nhiều đường cùng độ dài, một đường ngắn nhất bất kỳ đều chấp nhận được nếu đề không yêu cầu quy tắc phá hòa.

1. Khi nào gán truoc[v] = u?
2. Theo cấu trúc truoc, lần ngược từ đâu để dựng đường?
3. Vì sao phải đảo danh sách sau khi lần ngược?

### Đáp án gợi ý

1. Cùng lúc cập nhật khoang_cach[v] vì đường mới tốt hơn.
2. Bắt đầu từ đỉnh đích.
3. Lần ngược tạo thứ tự từ đích về nguồn; đảo để nhận đường từ nguồn tới đích.
