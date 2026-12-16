import {fun} from "./studioFun.ts";
import {science} from "./studioScience.ts";
import {algo} from "./studioAlgo.ts";
import {advancedMath} from "./studioAdvancedMath.ts";
import {advancedGraph} from "./studioAdvancedGraph.ts";
import {advancedSeq} from "./studioAdvancedSeq.ts";

export const advancedTemplates = [...advancedMath,...advancedGraph,...advancedSeq];
export const templates = [
  {topic:"Khởi động",level:"Cơ bản",idea:"Đổi số mầm mỗi hàng để vẽ một kim tự tháp.",name:"Vườn mầm", input:"", code:`mam = [2, 5, 1, 4, 3]
tong = 0
for so in mam:
    tong += so
    print("🌱" * so)
print("Tổng số mầm:", tong)`},
  {topic:"Khởi động",level:"Cơ bản",idea:"Thêm mệnh giá 3 và thử đổi 6 đồng. Kết quả có ít tờ nhất chưa?",name:"Máy đổi tiền", input:"87", code:`tien = int(input())
for menh_gia in [50, 20, 10, 5, 2, 1]:
    so_to, tien = divmod(tien, menh_gia)
    if so_to:
        print(menh_gia, "×", so_to)`},
  {topic:"Khởi động",level:"THPT",idea:"Đảo dấu so sánh để xếp từ cao xuống thấp.",name:"Xếp hàng", input:"7 2 5 1 4", code:`a = list(map(int, input().split()))
for i in range(1, len(a)):
    j = i
    while j > 0 and a[j] < a[j - 1]:
        a[j], a[j - 1] = a[j - 1], a[j]
        j -= 1
print(*a)`},
  {topic:"Khởi động",level:"THPT",idea:"Nếu được leo 3 bậc một lượt, công thức sẽ thay đổi thế nào?",name:"Đường lên đỉnh", input:"5", code:`n = int(input())
# Mỗi lượt leo 1 hoặc 2 bậc
cach = [1, 1]
for i in range(2, n + 1):
    cach.append(cach[i-1] + cach[i-2])
print(cach[n])`},
  ...fun, ...science, ...algo, ...advancedTemplates
];
