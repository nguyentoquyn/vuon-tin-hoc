import { alg } from "./missions/alg.ts";
import { graph } from "./missions/graph.ts";
import { math } from "./missions/math.ts";

export type Mission = {
  level: "Cơ bản" | "THPT" | "HSG" | "ICPC";
  topic: string;
  id: string;
  name: string;
  prompt: string;
  code: string;
  hint: string;
  tests: [string,string][];
  lesson: string;
};

const starters: Omit<Mission,"level"|"topic">[] = [
  {
    id:"square", name:"Sân gạch", lesson:"python-lap-trinh-co-ban",
    prompt:"Sân hình vuông có cạnh n mét. Đọc n rồi in diện tích theo mét vuông.",
    code:"n = int(input())\nprint(n + n)",
    hint:"Hai cạnh bằng nhau. Diện tích bằng chiều dài nhân chiều rộng.",
    tests:[["2","4"],["5","25"],["1","1"],["12","144"]]
  },
  {
    id:"teams", name:"Chia đội", lesson:"python-lap-trinh-co-ban",
    prompt:"Mỗi đội cần 4 bạn. Đọc số học sinh n rồi in số đội đủ người và số bạn còn lại, cách nhau một dấu cách.",
    code:"n = int(input())\nprint(n // 4, 0)",
    hint:"Dùng % để tìm phần dư. print(a, b) tự chèn dấu cách.",
    tests:[["8","2 0"],["11","2 3"],["3","0 3"],["0","0 0"]]
  },
  {
    id:"even", name:"Cổng chẵn lẻ", lesson:"re-nhanh",
    prompt:"Đọc số nguyên n. In CHAN nếu n chẵn, in LE nếu n lẻ.",
    code:'n = int(input())\nif n > 0:\n    print("CHAN")\nelse:\n    print("LE")',
    hint:"Kiểm tra phần dư khi chia cho 2. Số 0 cũng là số chẵn.",
    tests:[["4","CHAN"],["5","LE"],["0","CHAN"],["-6","CHAN"],["-3","LE"]]
  },
  {
    id:"steps", name:"Tháp bậc thang", lesson:"vong-lap",
    prompt:"Tầng thứ i có i viên gạch. Đọc số tầng n rồi in tổng số gạch từ tầng 1 đến tầng n.",
    code:"n = int(input())\ns = 0\nfor i in range(1, n):\n    s += i\nprint(s)",
    hint:"range bỏ qua cận cuối. Kiểm tra trường hợp chỉ có một tầng.",
    tests:[["4","10"],["1","1"],["0","0"],["10","55"]]
  },
  {
    id:"digits", name:"Mật mã chữ số", lesson:"python-vong-lap-while",
    prompt:"Đọc số nguyên không âm n rồi in tổng các chữ số của n.",
    code:"n = int(input())\ns = 0\nwhile n > 0:\n    s += n % 10\n    n = 0\nprint(s)",
    hint:"Sau khi lấy chữ số cuối, dùng phép chia lấy phần nguyên cho 10 để bỏ đúng một chữ số.",
    tests:[["123","6"],["0","0"],["909","18"],["10001","2"]]
  },
  {
    id:"peak", name:"Đỉnh nhiệt độ", lesson:"python-chuoi-va-danh-sach",
    prompt:"Đọc một dòng gồm các nhiệt độ nguyên cách nhau bởi dấu cách. In giá trị cao nhất. Dãy có ít nhất một số.",
    code:"a = list(map(int, input().split()))\nbest = 0\nfor x in a:\n    if x > best:\n        best = x\nprint(best)",
    hint:"Khi tất cả nhiệt độ đều âm, 0 không nằm trong dãy. Hãy khởi tạo từ phần tử đầu.",
    tests:[["1 8 2","8"],["-7 -3 -5","-3"],["-1","-1"],["0 0","0"]]
  },
  {
    id:"find", name:"Truy tìm tín hiệu", lesson:"tim-kiem",
    prompt:"Dòng đầu là dãy số nguyên cách nhau bởi dấu cách. Dòng sau là x. In chỉ số đầu tiên của x từ 0, hoặc -1 nếu vắng mặt.",
    code:"a = list(map(int, input().split()))\nx = int(input())\npos = -1\nfor i in range(len(a)):\n    if a[i] == x:\n        pos = i\nprint(pos)",
    hint:"Dùng break ngay khi tìm thấy để tránh ghi đè vị trí đầu tiên.",
    tests:[["3 7 12 19\n12","2"],["7 2 7\n7","0"],["1 2\n3","-1"],["5\n5","0"]]
  },
  {
    id:"window", name:"Cặp năng lượng", lesson:"python-chuoi-va-danh-sach",
    prompt:"Đọc một dòng có ít nhất hai số nguyên cách nhau bởi dấu cách. In tổng lớn nhất của hai phần tử liên tiếp.",
    code:"a = list(map(int, input().split()))\nbest = a[0] + a[1]\nfor i in range(2, len(a)):\n    best = max(best, a[i])\nprint(best)",
    hint:"Cặp kết thúc ở i gồm a[i-1] và a[i]. Nhớ thử dãy toàn số âm.",
    tests:[["3 1 7 5","12"],["-8 -4 -1","-5"],["4 2","6"],["9 3 2 8","12"]]
  }
];

type Exercise = readonly [string,string,string,Mission["level"],string,string,string,string,string,string,readonly (readonly [string,string])[]];
export const exercises: readonly Exercise[] = [...alg,...math,...graph];

const order = {"Cơ bản":0,THPT:1,HSG:2,ICPC:3};
export const missions: Mission[] = [
  ...starters.map((item): Mission => ({...item,level:"Cơ bản",topic:"Nhập môn"})),
  ...exercises.map(([id,name,lesson,level,topic,prompt,solution,correct,bug,hint,tests]): Mission => ({
    id,name,lesson,level,topic,prompt,hint,code:solution.replace(correct,()=>bug),
    tests:tests.map(([input,output])=>[input,output])
  }))
].sort((a,b)=>order[a.level]-order[b.level]);
