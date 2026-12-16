import type {MultiCase} from './clinicCases.ts';
export const geoCases: MultiCase[] = [
  {
    "id": "p-dot",
    "title": "Góc bị đảo",
    "topic": "Tích vô hướng",
    "task": "Nhập trên một dòng các số nguyên x,y,u,v. In tích vô hướng hai vectơ (x,y), (u,v).",
    "code": "x,y,u,v=map(int,input().split())\np=x*v\nq=y*u\nprint(p+q)",
    "solution": "x,y,u,v=map(int,input().split())\np=x*u\nq=y*v\nprint(p+q)",
    "hints": [
      "Thử hai vectơ đơn vị trùng nhau.",
      "Ghép các thành phần cùng trục.",
      "Cộng x nhân u với y nhân v."
    ],
    "why": "Ghép các thành phần cùng trục. Cộng x nhân u với y nhân v.",
    "tests": [
      {
        "input": "2 3 -1 4",
        "expected": "10"
      },
      {
        "input": "0 0 0 0",
        "expected": "0"
      },
      {
        "input": "3 -4 2 0",
        "expected": "6"
      },
      {
        "input": "1 1 -2 -2",
        "expected": "-4"
      }
    ],
    "symptom": "5"
  },
  {
    "id": "p-turn",
    "title": "Rẽ nhầm đường",
    "topic": "Định hướng",
    "task": "Nhập trên một dòng các số nguyên a,b,c,d,x,y. A(a,b), B(c,d), C(x,y). In 1 nếu ABC rẽ trái, −1 nếu rẽ phải, 0 nếu thẳng hàng.",
    "code": "a,b,c,d,x,y=map(int,input().split())\np=c*(y-b)\nq=d*(x-a)\nprint((p>q)-(p<q))",
    "solution": "a,b,c,d,x,y=map(int,input().split())\np=(c-a)*(y-b)\nq=(d-b)*(x-a)\nprint((p>q)-(p<q))",
    "hints": [
      "Thử tịnh tiến cả ba điểm.",
      "Cần lấy A làm gốc chung.",
      "Dấu của ABx·ACy − ABy·ACx xác định hướng."
    ],
    "why": "Cần lấy A làm gốc chung. Dấu của ABx·ACy − ABy·ACx xác định hướng.",
    "tests": [
      {
        "input": "2 1 2 3 3 4",
        "expected": "-1"
      },
      {
        "input": "1 2 5 4 3 5",
        "expected": "1"
      },
      {
        "input": "0 0 2 2 1 1",
        "expected": "0"
      },
      {
        "input": "2 1 4 1 0 0",
        "expected": "-1"
      },
      {
        "input": "4 4 0 0 6 6",
        "expected": "0"
      }
    ],
    "symptom": "1"
  },
  {
    "id": "p-dist",
    "title": "Bình phương thiếu",
    "topic": "Khoảng cách",
    "task": "Nhập trên một dòng các số nguyên x,y,u,v. In bình phương khoảng cách giữa (x,y) và (u,v).",
    "code": "x,y,u,v=map(int,input().split())\np=x+u\nq=y+v\nprint(p*p+q*q)",
    "solution": "x,y,u,v=map(int,input().split())\np=x-u\nq=y-v\nprint(p*p+q*q)",
    "hints": [
      "Hai điểm trùng nhau cho kết quả gì?",
      "Mỗi cạnh góc vuông là hiệu hai tọa độ cùng trục.",
      "Bình phương hai hiệu rồi cộng lại."
    ],
    "why": "Mỗi cạnh góc vuông là hiệu hai tọa độ cùng trục. Bình phương hai hiệu rồi cộng lại.",
    "tests": [
      {
        "input": "2 3 -1 4",
        "expected": "10"
      },
      {
        "input": "0 0 0 0",
        "expected": "0"
      },
      {
        "input": "3 -4 2 0",
        "expected": "17"
      },
      {
        "input": "1 1 -2 -2",
        "expected": "18"
      }
    ],
    "symptom": "50"
  },
  {
    "id": "p-rot",
    "title": "Quay sai chiều",
    "topic": "Phép quay",
    "task": "Nhập trên một dòng các số nguyên x,y,u,v. Quay (x,y) quanh (u,v) ngược chiều kim đồng hồ 90 độ. In hai tọa độ mới.",
    "code": "x,y,u,v=map(int,input().split())\na=u+(y-v)\nb=v-(x-u)\nprint(a,b)",
    "solution": "x,y,u,v=map(int,input().split())\na=u-(y-v)\nb=v+(x-u)\nprint(a,b)",
    "hints": [
      "Điểm bên phải tâm phải đi lên.",
      "Dời tâm về gốc trước khi quay.",
      "Đổi (dx,dy) thành (−dy,dx) rồi cộng lại tâm."
    ],
    "why": "Dời tâm về gốc trước khi quay. Đổi (dx,dy) thành (−dy,dx) rồi cộng lại tâm.",
    "tests": [
      {
        "input": "2 3 -1 4",
        "expected": "0 7"
      },
      {
        "input": "0 0 0 0",
        "expected": "0 0"
      },
      {
        "input": "3 -4 2 0",
        "expected": "6 1"
      },
      {
        "input": "1 1 -2 -2",
        "expected": "-5 1"
      }
    ],
    "symptom": "-2 1"
  },
  {
    "id": "p-reflect",
    "title": "Gương lệch tâm",
    "topic": "Đối xứng",
    "task": "Nhập trên một dòng các số nguyên x,y,u,v. In tọa độ điểm đối xứng của (x,y) qua tâm (u,v).",
    "code": "x,y,u,v=map(int,input().split())\na=u-x\nb=v-y\nprint(a,b)",
    "solution": "x,y,u,v=map(int,input().split())\na=2*u-x\nb=2*v-y\nprint(a,b)",
    "hints": [
      "Tâm phải nằm chính giữa.",
      "Tổng tọa độ hai điểm bằng hai lần tọa độ tâm.",
      "Nhân đôi từng tọa độ tâm trước khi trừ."
    ],
    "why": "Tổng tọa độ hai điểm bằng hai lần tọa độ tâm. Nhân đôi từng tọa độ tâm trước khi trừ.",
    "tests": [
      {
        "input": "2 3 -1 4",
        "expected": "-4 5"
      },
      {
        "input": "0 0 0 0",
        "expected": "0 0"
      },
      {
        "input": "3 -4 2 0",
        "expected": "1 4"
      },
      {
        "input": "1 1 -2 -2",
        "expected": "-5 -5"
      }
    ],
    "symptom": "-3 1"
  },
  {
    "id": "p-lattice",
    "title": "Đếm cọc hàng rào",
    "topic": "Điểm nguyên",
    "task": "Nhập trên một dòng các số nguyên x,y,u,v. Đếm điểm nguyên thuộc đoạn từ (x,y) tới (u,v), tính cả hai đầu.",
    "code": "x,y,u,v=map(int,input().split())\nfrom math import gcd\ndx=abs(x+u)\ndy=abs(y+v)\nprint(gcd(dx,dy)+1)",
    "solution": "x,y,u,v=map(int,input().split())\nfrom math import gcd\ndx=abs(x-u)\ndy=abs(y-v)\nprint(gcd(dx,dy)+1)",
    "hints": [
      "Thử đoạn thẳng đứng.",
      "ƯCLN hai độ dịch chuyển cho số bước nguyên tối giản.",
      "Lấy hiệu trên mỗi trục rồi cộng một điểm đầu vào số bước."
    ],
    "why": "ƯCLN hai độ dịch chuyển cho số bước nguyên tối giản. Lấy hiệu trên mỗi trục rồi cộng một điểm đầu vào số bước.",
    "tests": [
      {
        "input": "1 1 -2 -2",
        "expected": "4"
      },
      {
        "input": "0 0 0 0",
        "expected": "1"
      },
      {
        "input": "3 -4 2 0",
        "expected": "2"
      },
      {
        "input": "2 3 -1 4",
        "expected": "2"
      }
    ],
    "symptom": "2"
  },
  {
    "id": "p-area",
    "title": "Tam giác ngoài gốc",
    "topic": "Diện tích",
    "task": "Nhập trên một dòng các số nguyên a,b,c,d,x,y. In hai lần diện tích tam giác (a,b), (c,d), (x,y).",
    "code": "a,b,c,d,x,y=map(int,input().split())\np=(c+a)*(y-b)\nq=(d+b)*(x-a)\nprint(abs(p-q))",
    "solution": "a,b,c,d,x,y=map(int,input().split())\np=(c-a)*(y-b)\nq=(d-b)*(x-a)\nprint(abs(p-q))",
    "hints": [
      "Thử ba điểm thẳng hàng.",
      "Trừ tọa độ đỉnh đầu khỏi hai đỉnh còn lại.",
      "Trị tuyệt đối định thức hai vectơ là hai lần diện tích."
    ],
    "why": "Trừ tọa độ đỉnh đầu khỏi hai đỉnh còn lại. Trị tuyệt đối định thức hai vectơ là hai lần diện tích.",
    "tests": [
      {
        "input": "1 2 5 4 3 5",
        "expected": "8"
      },
      {
        "input": "0 0 2 2 1 1",
        "expected": "0"
      },
      {
        "input": "2 1 4 1 0 0",
        "expected": "2"
      },
      {
        "input": "4 4 0 0 6 6",
        "expected": "0"
      }
    ],
    "symptom": "6"
  },
  {
    "id": "p-segment",
    "title": "Thẳng hàng chưa đủ",
    "topic": "Đoạn thẳng",
    "task": "Nhập trên một dòng các số nguyên a,b,c,d,x,y. In 1 nếu (x,y) thuộc đoạn nối (a,b) với (c,d), ngược lại in 0.",
    "code": "a,b,c,d,x,y=map(int,input().split())\nok=(c-a)*(y-b)==(d-b)*(x-a)\nh=min(a,c)<x<max(a,c)\nv=min(b,d)<y<max(b,d)\nprint(int(ok and h and v))",
    "solution": "a,b,c,d,x,y=map(int,input().split())\nok=(c-a)*(y-b)==(d-b)*(x-a)\nh=min(a,c)<=x<=max(a,c)\nv=min(b,d)<=y<=max(b,d)\nprint(int(ok and h and v))",
    "hints": [
      "Thử đoạn ngang.",
      "Hộp bao phải tính cả hai đầu.",
      "Dùng bất đẳng thức không nghiêm ngặt trên cả hai trục."
    ],
    "why": "Hộp bao phải tính cả hai đầu. Dùng bất đẳng thức không nghiêm ngặt trên cả hai trục.",
    "tests": [
      {
        "input": "1 2 4 2 3 2",
        "expected": "1"
      },
      {
        "input": "0 0 0 0 0 0",
        "expected": "1"
      },
      {
        "input": "1 2 4 5 2 2",
        "expected": "0"
      },
      {
        "input": "1 1 3 3 4 4",
        "expected": "0"
      }
    ],
    "symptom": "0"
  },
  {
    "id": "p-intersection",
    "title": "Cửa sổ giao nhau",
    "topic": "Giao hình chữ nhật",
    "task": "Nhập trên một dòng các số nguyên a,b,c,d,x,y,u,v. Hai hình chữ nhật song song trục có góc trái dưới và phải trên lần lượt (a,b),(c,d) và (x,y),(u,v). In diện tích giao.",
    "code": "a,b,c,d,x,y,u,v=map(int,input().split())\nw=max(0,min(c,u)-min(a,x))\nh=max(0,min(d,v)-min(b,y))\nprint(w*h)",
    "solution": "a,b,c,d,x,y,u,v=map(int,input().split())\nw=max(0,min(c,u)-max(a,x))\nh=max(0,min(d,v)-max(b,y))\nprint(w*h)",
    "hints": [
      "Thử hai hình rời nhau.",
      "Đầu trái của giao là đầu trái lớn hơn.",
      "Lấy max cho cả biên trái và biên dưới."
    ],
    "why": "Đầu trái của giao là đầu trái lớn hơn. Lấy max cho cả biên trái và biên dưới.",
    "tests": [
      {
        "input": "0 0 4 3 2 1 6 5",
        "expected": "4"
      },
      {
        "input": "0 0 1 1 2 2 4 4",
        "expected": "0"
      },
      {
        "input": "1 1 3 3 3 2 4 5",
        "expected": "0"
      },
      {
        "input": "0 0 5 5 2 2 3 3",
        "expected": "1"
      }
    ],
    "symptom": "12"
  },
  {
    "id": "p-union",
    "title": "Sơn hai lần",
    "topic": "Diện tích hợp",
    "task": "Nhập trên một dòng các số nguyên a,b,c,d,x,y,u,v. Hai hình chữ nhật song song trục có góc trái dưới và phải trên lần lượt (a,b),(c,d) và (x,y),(u,v). In diện tích hợp.",
    "code": "a,b,c,d,x,y,u,v=map(int,input().split())\ns=(c-a)+(d-b)\nt=(u-x)+(v-y)\nprint(s+t-max(0,min(c,u)-max(a,x))*max(0,min(d,v)-max(b,y)))",
    "solution": "a,b,c,d,x,y,u,v=map(int,input().split())\ns=(c-a)*(d-b)\nt=(u-x)*(v-y)\nprint(s+t-max(0,min(c,u)-max(a,x))*max(0,min(d,v)-max(b,y)))",
    "hints": [
      "Thử hai hình vuông đơn vị rời nhau.",
      "Diện tích mỗi hình là tích hai kích thước.",
      "Dùng phép nhân ở cả s và t trước khi trừ phần giao."
    ],
    "why": "Diện tích mỗi hình là tích hai kích thước. Dùng phép nhân ở cả s và t trước khi trừ phần giao.",
    "tests": [
      {
        "input": "0 0 4 3 2 1 6 5",
        "expected": "24"
      },
      {
        "input": "0 0 1 1 2 2 4 4",
        "expected": "5"
      },
      {
        "input": "1 1 3 3 3 2 4 5",
        "expected": "7"
      },
      {
        "input": "0 0 5 5 2 2 3 3",
        "expected": "25"
      }
    ],
    "symptom": "11"
  },
  {
    "id": "p-box",
    "title": "Hộp bao hụt góc",
    "topic": "Hộp bao",
    "task": "Nhập trên một dòng các số nguyên a,b,c,d,x,y,u,v. Hai hình chữ nhật song song trục có góc trái dưới và phải trên lần lượt (a,b),(c,d) và (x,y),(u,v). In chu vi hộp chữ nhật song song trục nhỏ nhất chứa cả hai.",
    "code": "a,b,c,d,x,y,u,v=map(int,input().split())\nw=min(c,u)-min(a,x)\nh=min(d,v)-min(b,y)\nprint(2*(w+h))",
    "solution": "a,b,c,d,x,y,u,v=map(int,input().split())\nw=max(c,u)-min(a,x)\nh=max(d,v)-min(b,y)\nprint(2*(w+h))",
    "hints": [
      "Thử một hình nằm trong hình kia.",
      "Cần bao trọn cả hai đỉnh phải trên.",
      "Dùng max cho cả tọa độ phải và trên."
    ],
    "why": "Cần bao trọn cả hai đỉnh phải trên. Dùng max cho cả tọa độ phải và trên.",
    "tests": [
      {
        "input": "0 0 4 3 2 1 6 5",
        "expected": "22"
      },
      {
        "input": "0 0 1 1 2 2 4 4",
        "expected": "16"
      },
      {
        "input": "1 1 3 3 3 2 4 5",
        "expected": "14"
      },
      {
        "input": "0 0 5 5 2 2 3 3",
        "expected": "20"
      }
    ],
    "symptom": "14"
  },
  {
    "id": "p-taxi",
    "title": "Đi đường phố",
    "topic": "Manhattan",
    "task": "Nhập trên một dòng các số nguyên x,y,u,v. Từ (x,y) đến (u,v), đi mỗi bước một ô ngang hoặc dọc. In số bước ít nhất.",
    "code": "x,y,u,v=map(int,input().split())\ndx=x-u\ndy=y-v\nprint(dx+dy)",
    "solution": "x,y,u,v=map(int,input().split())\ndx=abs(x-u)\ndy=abs(y-v)\nprint(dx+dy)",
    "hints": [
      "Thử đổi điểm đầu và cuối.",
      "Số bước trên từng trục luôn không âm.",
      "Lấy trị tuyệt đối riêng từng hiệu."
    ],
    "why": "Số bước trên từng trục luôn không âm. Lấy trị tuyệt đối riêng từng hiệu.",
    "tests": [
      {
        "input": "2 3 -1 4",
        "expected": "4"
      },
      {
        "input": "0 0 0 0",
        "expected": "0"
      },
      {
        "input": "3 -4 2 0",
        "expected": "5"
      },
      {
        "input": "1 1 -2 -2",
        "expected": "6"
      }
    ],
    "symptom": "2"
  },
  {
    "id": "p-king",
    "title": "Vua đi chéo",
    "topic": "Chebyshev",
    "task": "Nhập trên một dòng các số nguyên x,y,u,v. Vua đi trên lưới vô hạn theo tám hướng. In số bước ít nhất từ (x,y) đến (u,v).",
    "code": "x,y,u,v=map(int,input().split())\np=abs(x+u)\nq=abs(y+v)\nprint(max(p,q))",
    "solution": "x,y,u,v=map(int,input().split())\np=abs(x-u)\nq=abs(y-v)\nprint(max(p,q))",
    "hints": [
      "Thử hai điểm trùng nhau ngoài gốc.",
      "Bước chéo giảm đồng thời hai độ lệch.",
      "Lấy hiệu theo mỗi trục rồi chọn trị tuyệt đối lớn hơn."
    ],
    "why": "Bước chéo giảm đồng thời hai độ lệch. Lấy hiệu theo mỗi trục rồi chọn trị tuyệt đối lớn hơn.",
    "tests": [
      {
        "input": "2 3 -1 4",
        "expected": "3"
      },
      {
        "input": "0 0 0 0",
        "expected": "0"
      },
      {
        "input": "3 -4 2 0",
        "expected": "4"
      },
      {
        "input": "1 1 -2 -2",
        "expected": "3"
      }
    ],
    "symptom": "7"
  },
  {
    "id": "p-bishop",
    "title": "Tượng đổi màu",
    "topic": "Bàn cờ",
    "task": "Nhập trên một dòng các số nguyên x,y,u,v. Trên bàn cờ vô hạn, in số nước đi tượng ít nhất giữa hai ô (x,y),(u,v), hoặc −1 nếu không tới được.",
    "code": "x,y,u,v=map(int,input().split())\na=abs(x-u)\nb=abs(y-v)\nif a+b==0: print(0)\nelif (a+b)%2==0: print(-1)\nelif a!=b: print(1)\nelse: print(2)",
    "solution": "x,y,u,v=map(int,input().split())\na=abs(x-u)\nb=abs(y-v)\nif a+b==0: print(0)\nelif (a+b)%2: print(-1)\nelif a==b: print(1)\nelse: print(2)",
    "hints": [
      "Kiểm tra màu ô trước.",
      "Hai ô khác màu khi tổng độ lệch lẻ.",
      "Hai độ lệch bằng nhau xác định một đường chéo."
    ],
    "why": "Hai ô khác màu khi tổng độ lệch lẻ. Hai độ lệch bằng nhau xác định một đường chéo.",
    "tests": [
      {
        "input": "2 3 -1 4",
        "expected": "2"
      },
      {
        "input": "0 0 0 0",
        "expected": "0"
      },
      {
        "input": "3 -4 2 0",
        "expected": "-1"
      },
      {
        "input": "1 1 -2 -2",
        "expected": "1"
      }
    ],
    "symptom": "-1"
  },
  {
    "id": "p-cells",
    "title": "Đường cắt ô",
    "topic": "Lưới nguyên",
    "task": "Nhập trên một dòng các số nguyên n,m. In số ô đơn vị có phần trong bị đường chéo hình chữ nhật rộng n, cao m cắt qua. n,m dương.",
    "code": "n,m=map(int,input().split())\nfrom math import gcd\ns=n*m\nk=min(n,m)\nprint(s-k)",
    "solution": "n,m=map(int,input().split())\nfrom math import gcd\ns=n+m\nk=gcd(n,m)\nprint(s-k)",
    "hints": [
      "Thử n=3, m=2.",
      "Các giao điểm nguyên làm hai lần vượt biên trùng nhau.",
      "Cộng hai cạnh rồi trừ ƯCLN."
    ],
    "why": "Các giao điểm nguyên làm hai lần vượt biên trùng nhau. Cộng hai cạnh rồi trừ ƯCLN.",
    "tests": [
      {
        "input": "1 1",
        "expected": "1"
      },
      {
        "input": "3 2",
        "expected": "4"
      },
      {
        "input": "4 6",
        "expected": "8"
      },
      {
        "input": "5 5",
        "expected": "5"
      }
    ],
    "symptom": "0"
  },
  {
    "id": "p-squares",
    "title": "Bỏ sót hình vuông",
    "topic": "Đếm hình",
    "task": "Nhập trên một dòng các số nguyên n,m. In số hình vuông song song trục trong bảng n hàng m cột ô đơn vị, 1 ≤ n,m ≤ 1000.",
    "code": "n,m=map(int,input().split())\ns=0\nfor k in range(1,min(n,m)):\n    s+=(n-k)*(m-k)\nprint(s)",
    "solution": "n,m=map(int,input().split())\ns=0\nfor k in range(1,min(n,m)+1):\n    s+=(n-k+1)*(m-k+1)\nprint(s)",
    "hints": [
      "Thử bảng 1×1.",
      "Cạnh lớn nhất vẫn hợp lệ.",
      "Mỗi chiều dài n cho n−k+1 vị trí đặt cạnh k."
    ],
    "why": "Cạnh lớn nhất vẫn hợp lệ. Mỗi chiều dài n cho n−k+1 vị trí đặt cạnh k.",
    "tests": [
      {
        "input": "3 2",
        "expected": "8"
      },
      {
        "input": "1 1",
        "expected": "1"
      },
      {
        "input": "4 6",
        "expected": "50"
      },
      {
        "input": "5 5",
        "expected": "55"
      }
    ],
    "symptom": "2"
  },
  {
    "id": "p-circle",
    "title": "Tiếp xúc bí ẩn",
    "topic": "Đường tròn",
    "task": "Nhập trên một dòng các số nguyên a,b,r,c,d,s. Hai đường tròn tâm (a,b),(c,d), bán kính r,s dương. In số điểm chung, −1 khi trùng nhau.",
    "code": "a,b,r,c,d,s=map(int,input().split())\nk=(a-c)**2+(b-d)**2\nlo=r-s\nhi=r+s\nif k==0 and r==s: print(-1)\nelif k<lo or k>hi: print(0)\nelif k in (lo,hi): print(1)\nelse: print(2)",
    "solution": "a,b,r,c,d,s=map(int,input().split())\nk=(a-c)**2+(b-d)**2\nlo=(r-s)**2\nhi=(r+s)**2\nif k==0 and r==s: print(-1)\nelif k<lo or k>hi: print(0)\nelif k in (lo,hi): print(1)\nelse: print(2)",
    "hints": [
      "Xét cả tiếp xúc trong và ngoài.",
      "k là bình phương khoảng cách.",
      "Bình phương cả hiệu và tổng bán kính."
    ],
    "why": "k là bình phương khoảng cách. Bình phương cả hiệu và tổng bán kính.",
    "tests": [
      {
        "input": "0 0 5 3 4 2",
        "expected": "2"
      },
      {
        "input": "0 0 1 2 0 1",
        "expected": "1"
      },
      {
        "input": "1 1 1 1 1 4",
        "expected": "0"
      },
      {
        "input": "0 0 1 4 0 1",
        "expected": "0"
      },
      {
        "input": "2 2 2 2 2 2",
        "expected": "-1"
      }
    ],
    "symptom": "0"
  },
  {
    "id": "p-disk",
    "title": "Đĩa nằm trọn",
    "topic": "Bao chứa",
    "task": "Nhập trên một dòng các số nguyên a,b,r,c,d,s. Hai đường tròn tâm (a,b),(c,d), bán kính r,s dương. In 1 nếu đĩa thứ nhất chứa toàn bộ đĩa thứ hai kể cả biên, nếu không in 0.",
    "code": "a,b,r,c,d,s=map(int,input().split())\nk=(a-c)**2+(b-d)**2\nok=r<=s\nlimit=(r+s)**2\nprint(int(ok and k<=limit))",
    "solution": "a,b,r,c,d,s=map(int,input().split())\nk=(a-c)**2+(b-d)**2\nok=r>=s\nlimit=(r-s)**2\nprint(int(ok and k<=limit))",
    "hints": [
      "Thử hai tâm trùng nhau.",
      "Bán kính ngoài phải đủ lớn.",
      "Khoảng cách tâm không vượt quá hiệu bán kính."
    ],
    "why": "Bán kính ngoài phải đủ lớn. Khoảng cách tâm không vượt quá hiệu bán kính.",
    "tests": [
      {
        "input": "0 0 6 3 4 1",
        "expected": "1"
      },
      {
        "input": "0 0 5 3 4 2",
        "expected": "0"
      },
      {
        "input": "0 0 1 2 0 1",
        "expected": "0"
      },
      {
        "input": "1 1 1 1 1 4",
        "expected": "0"
      },
      {
        "input": "0 0 1 4 0 1",
        "expected": "0"
      },
      {
        "input": "2 2 2 2 2 2",
        "expected": "1"
      }
    ],
    "symptom": "0"
  },
  {
    "id": "p-line",
    "title": "Đường song song",
    "topic": "Vị trí tương đối",
    "task": "Nhập trên một dòng các số nguyên a,b,c,x,y. Với đường ax+by+c=0, (a,b) khác (0,0), in dấu của biểu thức tại (x,y) bằng −1, 0 hoặc 1.",
    "code": "a,b,c,x,y=map(int,input().split())\np=a*y+b*x\nv=p-c\nprint((v>0)-(v<0))",
    "solution": "a,b,c,x,y=map(int,input().split())\np=a*x+b*y\nv=p+c\nprint((v>0)-(v<0))",
    "hints": [
      "Thử x=0.",
      "a là hệ số của x và b là hệ số của y.",
      "Giữ dấu của hằng số c."
    ],
    "why": "a là hệ số của x và b là hệ số của y. Giữ dấu của hằng số c.",
    "tests": [
      {
        "input": "2 1 4 0 1",
        "expected": "1"
      },
      {
        "input": "3 4 -5 3 4",
        "expected": "1"
      },
      {
        "input": "1 0 0 0 0",
        "expected": "0"
      },
      {
        "input": "0 2 4 1 -1",
        "expected": "1"
      },
      {
        "input": "1 -1 2 -1 5",
        "expected": "-1"
      }
    ],
    "symptom": "-1"
  },
  {
    "id": "p-projection",
    "title": "Chân đường cao",
    "topic": "Chiếu vuông góc",
    "task": "Nhập trên một dòng các số nguyên a,b,c,x,y. In tọa độ hình chiếu của (x,y) lên đường ax+by+c=0 sau khi nhân cả hai tọa độ với a²+b² > 0.",
    "code": "a,b,c,x,y=map(int,input().split())\nk=a*a+b*b\nt=a*x+b*y+c\nu=x*k+b*t\nv=y*k+a*t\nprint(u,v)",
    "solution": "a,b,c,x,y=map(int,input().split())\nk=a*a+b*b\nt=a*x+b*y+c\nu=x*k-a*t\nv=y*k-b*t\nprint(u,v)",
    "hints": [
      "Đường thẳng đứng phải giữ tung độ trước khi nhân.",
      "Pháp tuyến có tọa độ (a,b).",
      "Trừ t lần pháp tuyến khỏi k lần điểm ban đầu."
    ],
    "why": "Pháp tuyến có tọa độ (a,b). Trừ t lần pháp tuyến khỏi k lần điểm ban đầu.",
    "tests": [
      {
        "input": "3 4 -5 3 4",
        "expected": "15 20"
      },
      {
        "input": "1 0 0 0 0",
        "expected": "0 0"
      },
      {
        "input": "0 2 4 1 -1",
        "expected": "4 -8"
      },
      {
        "input": "1 -1 2 -1 5",
        "expected": "2 6"
      }
    ],
    "symptom": "155 160"
  },
  {
    "id": "p-pick",
    "title": "Điểm trong tam giác",
    "topic": "Định lý Pick",
    "task": "Nhập trên một dòng các số nguyên a,b,c,d. In số điểm nguyên nằm hẳn trong tam giác (0,0),(a,b),(c,d) không suy biến.",
    "code": "a,b,c,d=map(int,input().split())\nfrom math import gcd\nS=abs(a*d+b*c)\nB=gcd(a,b)+gcd(c,d)\nprint((S-B+2)//2)",
    "solution": "a,b,c,d=map(int,input().split())\nfrom math import gcd\nS=abs(a*d-b*c)\nB=gcd(a,b)+gcd(c,d)+gcd(c-a,d-b)\nprint((S-B+2)//2)",
    "hints": [
      "Đếm đủ ba cạnh.",
      "Hai lần diện tích là trị tuyệt đối định thức.",
      "Cộng ƯCLN độ lệch của cả ba cạnh rồi dùng 2I = 2S − B + 2."
    ],
    "why": "Hai lần diện tích là trị tuyệt đối định thức. Cộng ƯCLN độ lệch của cả ba cạnh rồi dùng 2I = 2S − B + 2.",
    "tests": [
      {
        "input": "3 1 1 3",
        "expected": "3"
      },
      {
        "input": "1 0 0 1",
        "expected": "0"
      },
      {
        "input": "4 0 0 4",
        "expected": "3"
      },
      {
        "input": "-2 0 0 3",
        "expected": "1"
      }
    ],
    "symptom": "5"
  },
  {
    "id": "p-shoe",
    "title": "Quên cạnh khép kín",
    "topic": "Dây giày",
    "task": "Nhập trên một dòng các số nguyên a,b,c,d,e,f,g,h. In gấp đôi diện tích tứ giác đơn có bốn đỉnh liên tiếp (a,b),(c,d),(e,f),(g,h).",
    "code": "a,b,c,d,e,f,g,h=map(int,input().split())\np=[(a,b),(c,d),(e,f),(g,h)]\ns=0\nfor i in range(3):\n    x,y=p[i]\n    u,v=p[(i+1)%4]\n    s+=x*v+y*u\nprint(abs(s))",
    "solution": "a,b,c,d,e,f,g,h=map(int,input().split())\np=[(a,b),(c,d),(e,f),(g,h)]\ns=0\nfor i in range(4):\n    x,y=p[i]\n    u,v=p[(i+1)%4]\n    s+=x*v-y*u\nprint(abs(s))",
    "hints": [
      "Thử đảo chiều đi quanh đa giác.",
      "Mỗi cạnh đóng góp một định thức có dấu.",
      "Duyệt cả cạnh cuối về đầu và trừ tích chéo thứ hai."
    ],
    "why": "Mỗi cạnh đóng góp một định thức có dấu. Duyệt cả cạnh cuối về đầu và trừ tích chéo thứ hai.",
    "tests": [
      {
        "input": "1 1 1 3 3 3 3 1",
        "expected": "8"
      },
      {
        "input": "0 0 4 0 4 3 0 3",
        "expected": "24"
      },
      {
        "input": "1 1 1 3 3 3 3 1",
        "expected": "8"
      },
      {
        "input": "0 0 3 0 1 1 0 3",
        "expected": "6"
      },
      {
        "input": "2 0 4 2 2 4 0 2",
        "expected": "16"
      }
    ],
    "symptom": "28"
  },
  {
    "id": "p-proper",
    "title": "Giao thực sự",
    "topic": "Giao đoạn",
    "task": "Nhập trên một dòng các số nguyên a,b,c,d,e,f,g,h. Hai đoạn AB, CD có đầu mút (a,b),(c,d),(e,f),(g,h). In 1 nếu cắt nhau tại một điểm trong cả hai và không cùng đường thẳng, còn lại in 0.",
    "code": "a,b,c,d,e,f,g,h=map(int,input().split())\ndef t(x,y,u,v,p,q):\n    return (u-x)*(q-y)-(v-y)*(p-x)\nr=t(a,b,c,d,e,f)*t(a,b,c,d,g,h)\ns=t(e,f,g,h,a,b)*t(e,f,g,h,c,d)\nok=r<=0\nprint(int(ok and s<=0))",
    "solution": "a,b,c,d,e,f,g,h=map(int,input().split())\ndef t(x,y,u,v,p,q):\n    return (u-x)*(q-y)-(v-y)*(p-x)\nr=t(a,b,c,d,e,f)*t(a,b,c,d,g,h)\ns=t(e,f,g,h,a,b)*t(e,f,g,h,c,d)\nok=r<0\nprint(int(ok and s<0))",
    "hints": [
      "Thử hai đoạn chỉ chạm đầu mút.",
      "Mỗi cặp đầu mút phải nằm ở hai phía khác nhau.",
      "Cả hai tích dấu đều phải âm nghiêm ngặt."
    ],
    "why": "Mỗi cặp đầu mút phải nằm ở hai phía khác nhau. Cả hai tích dấu đều phải âm nghiêm ngặt.",
    "tests": [
      {
        "input": "0 0 2 2 2 2 4 0",
        "expected": "0"
      },
      {
        "input": "0 0 2 2 0 2 2 0",
        "expected": "1"
      },
      {
        "input": "1 1 2 2 3 3 4 4",
        "expected": "0"
      },
      {
        "input": "0 0 4 0 4 3 0 3",
        "expected": "0"
      },
      {
        "input": "1 1 1 3 3 3 3 1",
        "expected": "0"
      },
      {
        "input": "0 0 3 0 1 1 0 3",
        "expected": "0"
      },
      {
        "input": "2 0 4 2 2 4 0 2",
        "expected": "0"
      }
    ],
    "symptom": "1"
  },
  {
    "id": "p-convex",
    "title": "Góc lõm bị bỏ qua",
    "topic": "Đa giác lồi",
    "task": "Nhập trên một dòng các số nguyên a,b,c,d,e,f,g,h. In 1 nếu tứ giác đơn có bốn đỉnh liên tiếp (a,b),(c,d),(e,f),(g,h) lồi nghiêm ngặt, còn lại in 0.",
    "code": "a,b,c,d,e,f,g,h=map(int,input().split())\np=[(a,b),(c,d),(e,f),(g,h)]\nz=[]\nfor i in range(2):\n    x,y=p[i-2]\n    u,v=p[i-1]\n    r,s=p[i]\n    z.append((u-x)*(s-y)-(v-y)*(r-x))\nprint(int(min(z)>=0))",
    "solution": "a,b,c,d,e,f,g,h=map(int,input().split())\np=[(a,b),(c,d),(e,f),(g,h)]\nz=[]\nfor i in range(4):\n    x,y=p[i-2]\n    u,v=p[i-1]\n    r,s=p[i]\n    z.append((u-x)*(s-y)-(v-y)*(r-x))\nprint(int(min(z)>0 or max(z)<0))",
    "hints": [
      "Thử duyệt theo chiều kim đồng hồ.",
      "Mọi góc phải cùng chiều quay và không thẳng hàng.",
      "Kiểm tra đủ bốn định thức, tất cả dương hoặc tất cả âm."
    ],
    "why": "Mọi góc phải cùng chiều quay và không thẳng hàng. Kiểm tra đủ bốn định thức, tất cả dương hoặc tất cả âm.",
    "tests": [
      {
        "input": "1 1 1 3 3 3 3 1",
        "expected": "1"
      },
      {
        "input": "0 0 4 0 4 3 0 3",
        "expected": "1"
      },
      {
        "input": "1 1 1 3 3 3 3 1",
        "expected": "1"
      },
      {
        "input": "0 0 3 0 1 1 0 3",
        "expected": "0"
      },
      {
        "input": "2 0 4 2 2 4 0 2",
        "expected": "1"
      }
    ],
    "symptom": "0"
  }
];
