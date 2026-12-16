import type {MultiCase} from './clinicCases.ts';
export const mathCases: MultiCase[] =
[
  {
    "id": "m-div",
    "title": "Cặp ước thất lạc",
    "topic": "Số học",
    "task": "Đếm các ước dương của n (1 ≤ n ≤ 10⁹).",
    "code": "n=int(input())\ns=1\ni=1\nwhile i*i<n:\n    if n%i==0: s+=1 if i*i==n else 2\n    i+=1\nprint(s)",
    "solution": "n=int(input())\ns=0\ni=1\nwhile i*i<=n:\n    if n%i==0: s+=1 if i*i==n else 2\n    i+=1\nprint(s)",
    "symptom": "7",
    "hints": [
      "Ghép i với n//i.",
      "Thử n=9.",
      "Đếm từ 0 và xét cả căn bậc hai."
    ],
    "why": "Mỗi cặp đóng góp hai ước trừ cặp trùng ở số chính phương. Không có ước nào được đếm sẵn.",
    "tests": [
      {
        "input": "12",
        "expected": "6"
      },
      {
        "input": "1",
        "expected": "1"
      },
      {
        "input": "2",
        "expected": "2"
      },
      {
        "input": "9",
        "expected": "3"
      },
      {
        "input": "25",
        "expected": "3"
      },
      {
        "input": "30",
        "expected": "8"
      },
      {
        "input": "17",
        "expected": "2"
      }
    ]
  },
  {
    "id": "m-phi",
    "title": "Những người bạn nguyên tố",
    "topic": "Phi Euler",
    "task": "Đếm i từ 1 tới n nguyên tố cùng nhau với n (n ≤ 10⁶).",
    "code": "n=int(input())\ns=n+2\np=2\nwhile p*p<=n:\n    if n%p==0:\n        s-=1\n        while n%p==0: n//=p\n    p+=1\nif n>1: s-=s//n\nprint(s)",
    "solution": "n=int(input())\ns=n\np=2\nwhile p*p<=n:\n    if n%p==0:\n        s-=s//p\n        while n%p==0: n//=p\n    p+=1\nif n>1: s-=s//n\nprint(s)",
    "symptom": "9",
    "hints": [
      "Ban đầu có bao nhiêu ứng viên?",
      "Loại bội của từng số nguyên tố.",
      "Mỗi p loại s//p ứng viên."
    ],
    "why": "Bắt đầu với n, nhân lần lượt với (p−1)/p cho từng thừa số nguyên tố phân biệt.",
    "tests": [
      {
        "input": "12",
        "expected": "4"
      },
      {
        "input": "1",
        "expected": "1"
      },
      {
        "input": "2",
        "expected": "1"
      },
      {
        "input": "9",
        "expected": "6"
      },
      {
        "input": "25",
        "expected": "20"
      },
      {
        "input": "30",
        "expected": "8"
      },
      {
        "input": "17",
        "expected": "16"
      }
    ]
  },
  {
    "id": "m-mu",
    "title": "Bình phương ẩn",
    "topic": "Möbius",
    "task": "In μ(n) với 1 ≤ n ≤ 10000. Nếu có ước chính phương lớn hơn 1 thì in 0, còn lại in (−1)^k với k là số thừa số nguyên tố phân biệt.",
    "code": "n=int(input())\ns=-1\nfor p in range(2,n+1):\n    if n%p==0:\n        n//=p\n        s=-s\n        if n%p==0:\n            s=1\n            break\nprint(s)",
    "solution": "n=int(input())\ns=1\nfor p in range(2,n+1):\n    if n%p==0:\n        n//=p\n        s=-s\n        if n%p==0:\n            s=0\n            break\nprint(s)",
    "symptom": "1",
    "hints": [
      "Thử n=1.",
      "Chia một lần rồi kiểm tra lại.",
      "Nếu vẫn chia hết thì μ bằng 0."
    ],
    "why": "Tích rỗng có dấu dương. Khi p xuất hiện ít nhất hai lần, p² là ước nên dừng với 0.",
    "tests": [
      {
        "input": "12",
        "expected": "0"
      },
      {
        "input": "1",
        "expected": "1"
      },
      {
        "input": "2",
        "expected": "-1"
      },
      {
        "input": "9",
        "expected": "0"
      },
      {
        "input": "25",
        "expected": "0"
      },
      {
        "input": "30",
        "expected": "-1"
      },
      {
        "input": "17",
        "expected": "-1"
      }
    ]
  },
  {
    "id": "m-pow",
    "title": "Bit của số mũ",
    "topic": "Lũy thừa nhanh",
    "task": "Nhập a b (0…10⁹). In a^b modulo 101, quy ước 0^0=1.",
    "code": "a,b=map(int,input().split())\ns=0\nwhile b:\n    if b&1: s=s*a%101\n    a=a*2%101\n    b//=2\nprint(s)",
    "solution": "a,b=map(int,input().split())\ns=1\nwhile b:\n    if b&1: s=s*a%101\n    a=a*a%101\n    b//=2\nprint(s)",
    "symptom": "0",
    "hints": [
      "Thử b=0.",
      "Mỗi bit ứng với một lũy thừa của 2.",
      "Khởi tạo tích bằng 1 và bình phương cơ số."
    ],
    "why": "Tích khởi đầu là 1. Sau mỗi lần dịch b sang phải, cơ số phải được bình phương để bảo toàn s·a^b.",
    "tests": [
      {
        "input": "3 5",
        "expected": "41"
      },
      {
        "input": "0 0",
        "expected": "1"
      },
      {
        "input": "5 8",
        "expected": "58"
      },
      {
        "input": "11 19",
        "expected": "63"
      },
      {
        "input": "1000 121",
        "expected": "91"
      }
    ]
  },
  {
    "id": "m-crt",
    "title": "Hai đồng hồ",
    "topic": "Đồng dư Trung Hoa",
    "task": "Nhập a b với 0 ≤ a < 5, 0 ≤ b < 7. Tìm x nhỏ nhất không âm thỏa x mod 5=a và x mod 7=b.",
    "code": "a,b=map(int,input().split())\nk=(a-b)*3%7\nx=b+5*k\nprint(x)",
    "solution": "a,b=map(int,input().split())\nk=(b-a)*3%7\nx=a+5*k\nprint(x)",
    "symptom": "9",
    "hints": [
      "Biểu diễn x theo a.",
      "5k đồng dư b−a modulo 7.",
      "Nghịch đảo của 5 modulo 7 là 3."
    ],
    "why": "Đặt x=a+5k để giữ số dư a. Chọn k=(b−a)·3 mod 7 cho nghiệm duy nhất trong [0,34].",
    "tests": [
      {
        "input": "2 4",
        "expected": "32"
      },
      {
        "input": "0 0",
        "expected": "0"
      },
      {
        "input": "4 6",
        "expected": "34"
      },
      {
        "input": "1 3",
        "expected": "31"
      }
    ]
  },
  {
    "id": "m-inv",
    "title": "Chia trong modulo",
    "topic": "Fermat nhỏ",
    "task": "Nhập a b trong 1…100. In x trong 0…100 sao cho bx đồng dư a modulo 101.",
    "code": "a,b=map(int,input().split())\ninv=pow(b,100,101)\nprint(a+inv)",
    "solution": "a,b=map(int,input().split())\ninv=pow(b,99,101)\nprint(a*inv%101)",
    "symptom": "4",
    "hints": [
      "Cần nghịch đảo của b.",
      "b^100 đồng dư 1.",
      "Nhân a với b^99 rồi lấy dư."
    ],
    "why": "101 nguyên tố và b khác 0 modulo 101 nên nghịch đảo là b^(101−2). Phép chia trở thành nhân modulo.",
    "tests": [
      {
        "input": "3 4",
        "expected": "26"
      },
      {
        "input": "1 1",
        "expected": "1"
      },
      {
        "input": "100 100",
        "expected": "1"
      },
      {
        "input": "9 2",
        "expected": "55"
      }
    ]
  },
  {
    "id": "m-sieve",
    "title": "Sàng còn sót",
    "topic": "Eratosthenes",
    "task": "Đếm số nguyên tố không vượt n (1 ≤ n ≤ 100000).",
    "code": "n=int(input())\nf=[1]*(n+1)\nf[0]=0\nfor p in range(2,n+1):\n    if f[p]:\n        for i in range(p*p,n,p): f[i]=0\nprint(sum(f))",
    "solution": "n=int(input())\nf=[1]*(n+1)\nf[0]=f[1]=0\nfor p in range(2,n+1):\n    if f[p]:\n        for i in range(p*p,n+1,p): f[i]=0\nprint(sum(f))",
    "symptom": "7",
    "hints": [
      "1 có nguyên tố không?",
      "Hợp số n cũng phải được đánh dấu.",
      "Loại 0,1 và dùng cận n+1."
    ],
    "why": "0 và 1 không nguyên tố. Vòng gạch bội phải bao gồm n nếu n là bội của p.",
    "tests": [
      {
        "input": "12",
        "expected": "5"
      },
      {
        "input": "1",
        "expected": "0"
      },
      {
        "input": "2",
        "expected": "1"
      },
      {
        "input": "9",
        "expected": "4"
      },
      {
        "input": "25",
        "expected": "9"
      },
      {
        "input": "30",
        "expected": "10"
      },
      {
        "input": "17",
        "expected": "7"
      }
    ]
  },
  {
    "id": "m-zeros",
    "title": "Đuôi giai thừa",
    "topic": "Legendre",
    "task": "In số chữ số 0 tận cùng của n! với 0 ≤ n ≤ 10⁹.",
    "code": "n=int(input())\ns=1\nwhile n:\n    n//=10\n    s+=n\nprint(s)",
    "solution": "n=int(input())\ns=0\nwhile n:\n    n//=5\n    s+=n\nprint(s)",
    "symptom": "3",
    "hints": [
      "Một số 0 cần 2 và 5.",
      "Thừa số 5 ít hơn.",
      "Cộng số bội của 5,25,125 từ tổng 0."
    ],
    "why": "Đếm thừa số 5 thay vì bội của 10. Mỗi lần chia nguyên cho 5 cho số lần đóng góp ở một mức lũy thừa.",
    "tests": [
      {
        "input": "25",
        "expected": "6"
      },
      {
        "input": "0",
        "expected": "0"
      },
      {
        "input": "5",
        "expected": "1"
      },
      {
        "input": "10",
        "expected": "2"
      },
      {
        "input": "125",
        "expected": "31"
      }
    ]
  },
  {
    "id": "m-sum",
    "title": "Tổng các thương",
    "topic": "Chia đoạn thương",
    "task": "Tính tổng n//i với i từ 1 đến n (1 ≤ n ≤ 10⁹).",
    "code": "n=int(input())\ns=0\nl=2\nwhile l<=n:\n    q=n//l\n    r=n//q\n    s+=q*(r-l)\n    l=r+1\nprint(s)",
    "solution": "n=int(input())\ns=0\nl=1\nwhile l<=n:\n    q=n//l\n    r=n//q\n    s+=q*(r-l+1)\n    l=r+1\nprint(s)",
    "symptom": "7",
    "hints": [
      "Các thương bằng nhau tạo một đoạn.",
      "Phải xét i=1.",
      "Độ dài đoạn đóng là r−l+1."
    ],
    "why": "Bắt đầu ở 1 và cộng đủ cả hai đầu của đoạn [l,n//q] có chung thương q.",
    "tests": [
      {
        "input": "12",
        "expected": "35"
      },
      {
        "input": "1",
        "expected": "1"
      },
      {
        "input": "2",
        "expected": "3"
      },
      {
        "input": "9",
        "expected": "23"
      },
      {
        "input": "25",
        "expected": "87"
      },
      {
        "input": "30",
        "expected": "111"
      },
      {
        "input": "17",
        "expected": "52"
      }
    ]
  },
  {
    "id": "m-inc",
    "title": "Bội số giao nhau",
    "topic": "Bao hàm loại trừ",
    "task": "Đếm số từ 1 tới n chia hết cho 4 hoặc 6 (n ≤ 10⁹).",
    "code": "n=int(input())\nboth=n//24\nprint(n//4+n//6+both)",
    "solution": "n=int(input())\nboth=n//12\nprint(n//4+n//6-both)",
    "symptom": "11",
    "hints": [
      "12 được đếm mấy lần?",
      "BCNN của 4 và 6 là 12.",
      "Trừ số bội chung một lần."
    ],
    "why": "Phần giao là bội của BCNN. Cộng hai tập rồi trừ giao để mỗi số chỉ xuất hiện một lần.",
    "tests": [
      {
        "input": "24",
        "expected": "8"
      },
      {
        "input": "1",
        "expected": "0"
      },
      {
        "input": "4",
        "expected": "1"
      },
      {
        "input": "6",
        "expected": "2"
      },
      {
        "input": "12",
        "expected": "4"
      },
      {
        "input": "100",
        "expected": "33"
      }
    ]
  },
  {
    "id": "m-lcm",
    "title": "Bội chung cả dãy",
    "topic": "Số học",
    "task": "Nhập một dòng gồm 1…20 số nguyên dương ≤ 100. In BCNN của cả dãy.",
    "code": "from math import gcd\na=list(map(int,input().split()))\ns=2\nfor x in a:\n    s=s*x\nprint(s)",
    "solution": "from math import gcd\na=list(map(int,input().split()))\ns=1\nfor x in a:\n    s=s*x//gcd(s,x)\nprint(s)",
    "symptom": "864",
    "hints": [
      "Thử dãy chỉ có 1.",
      "Tích chứa thừa số chung hai lần.",
      "Bắt đầu bằng 1 rồi chia tích cho ƯCLN."
    ],
    "why": "1 là phần tử trung hòa của BCNN. Chia tích cho ƯCLN loại phần thừa số chung bị lặp.",
    "tests": [
      {
        "input": "6 8 9",
        "expected": "72"
      },
      {
        "input": "1",
        "expected": "1"
      },
      {
        "input": "5 7",
        "expected": "35"
      },
      {
        "input": "2 2 2",
        "expected": "2"
      }
    ]
  },
  {
    "id": "m-square",
    "title": "Căn nguyên",
    "topic": "Tìm kiếm nhị phân",
    "task": "In phần nguyên căn bậc hai n (0 ≤ n ≤ 10¹⁸).",
    "code": "n=int(input())\nl=1\nr=n+1\nwhile r-l>1:\n    m=(l+r)//2\n    if m*m<n: l=m\n    else: r=m\nprint(l)",
    "solution": "n=int(input())\nl=0\nr=n+1\nwhile r-l>1:\n    m=(l+r)//2\n    if m*m<=n: l=m\n    else: r=m\nprint(l)",
    "symptom": "2",
    "hints": [
      "Giữ l² ≤ n < r².",
      "n=0 cần l=0.",
      "Cho phép m² bằng n."
    ],
    "why": "Khởi tạo cận trái hợp lệ cả khi n=0. Với số chính phương phải giữ lại điểm có bình phương đúng bằng n.",
    "tests": [
      {
        "input": "9",
        "expected": "3"
      },
      {
        "input": "0",
        "expected": "0"
      },
      {
        "input": "1",
        "expected": "1"
      },
      {
        "input": "8",
        "expected": "2"
      },
      {
        "input": "100",
        "expected": "10"
      },
      {
        "input": "1000000000000000000",
        "expected": "1000000000"
      }
    ]
  },
  {
    "id": "m-choose",
    "title": "Tam giác nén",
    "topic": "Tổ hợp",
    "task": "Nhập n k (0 ≤ k ≤ n ≤ 50). In C(n,k).",
    "code": "a,b=map(int,input().split())\nd=[0]*(b+1)\nd[0]=2\nfor i in range(a):\n    for j in range(1,b+1):\n        d[j]+=d[j-1]\nprint(d[b])",
    "solution": "a,b=map(int,input().split())\nd=[0]*(b+1)\nd[0]=1\nfor i in range(a):\n    for j in range(b,0,-1):\n        d[j]+=d[j-1]\nprint(d[b])",
    "symptom": "112",
    "hints": [
      "Có một cách chọn 0 vật.",
      "Cần hai ô của hàng trước.",
      "Duyệt j giảm."
    ],
    "why": "Đặt d[0]=1 rồi duyệt từ phải sang trái để không dùng lại ô đã cập nhật ở hàng mới.",
    "tests": [
      {
        "input": "6 3",
        "expected": "20"
      },
      {
        "input": "0 0",
        "expected": "1"
      },
      {
        "input": "5 0",
        "expected": "1"
      },
      {
        "input": "5 5",
        "expected": "1"
      },
      {
        "input": "9 2",
        "expected": "36"
      }
    ]
  },
  {
    "id": "m-perm",
    "title": "Đội có thứ tự",
    "topic": "Tổ hợp",
    "task": "Nhập n k (0 ≤ k ≤ n ≤ 50). In số cách chọn k người phân biệt từ n người rồi xếp thành hàng.",
    "code": "a,b=map(int,input().split())\ns=0\nfor i in range(b):\n    s*=a+i\nprint(s)",
    "solution": "a,b=map(int,input().split())\ns=1\nfor i in range(b):\n    s*=a-i\nprint(s)",
    "symptom": "0",
    "hints": [
      "Chọn không ai có một cách.",
      "Người đã chọn không được chọn lại.",
      "Nhân lần lượt n,n−1,…"
    ],
    "why": "Tích rỗng bằng 1. Sau i lần chọn còn n−i ứng viên.",
    "tests": [
      {
        "input": "6 3",
        "expected": "120"
      },
      {
        "input": "0 0",
        "expected": "1"
      },
      {
        "input": "5 0",
        "expected": "1"
      },
      {
        "input": "5 5",
        "expected": "120"
      },
      {
        "input": "9 2",
        "expected": "72"
      }
    ]
  },
  {
    "id": "m-star",
    "title": "Chia kẹo",
    "topic": "Tổ hợp",
    "task": "Nhập n k (0 ≤ k ≤ n ≤ 50). Đếm cách chia n viên kẹo giống nhau cho k bạn phân biệt, cho phép 0 viên (k ≥ 1).",
    "code": "a,b=map(int,input().split())\nfrom math import comb\nbars=b\nprint(comb(a+bars+1,bars))",
    "solution": "a,b=map(int,input().split())\nfrom math import comb\nbars=b-1\nprint(comb(a+bars,bars))",
    "symptom": "120",
    "hints": [
      "Có k ngăn.",
      "Cần k−1 vạch.",
      "Chọn vị trí vạch trong n+k−1 chỗ."
    ],
    "why": "k−1 vạch chia n viên thành k phần. Tổng số ký hiệu bằng n cộng số vạch.",
    "tests": [
      {
        "input": "6 3",
        "expected": "28"
      },
      {
        "input": "5 1",
        "expected": "1"
      },
      {
        "input": "3 3",
        "expected": "10"
      },
      {
        "input": "8 4",
        "expected": "165"
      }
    ]
  },
  {
    "id": "m-cat",
    "title": "Ngoặc cân bằng",
    "topic": "Catalan",
    "task": "Đếm xâu ngoặc tròn đúng gồm n cặp (0 ≤ n ≤ 50).",
    "code": "n=int(input())\nfrom math import comb\ns=comb(2*n+1,n)\nprint(s//(n+2))",
    "solution": "n=int(input())\nfrom math import comb\ns=comb(2*n,n)\nprint(s//(n+1))",
    "symptom": "66",
    "hints": [
      "Xâu có 2n vị trí.",
      "Chọn n dấu mở.",
      "Catalan bằng C(2n,n)/(n+1)."
    ],
    "why": "Có C(2n,n) xâu đủ hai loại ngoặc. Trừ C(2n,n+1) xâu có tiền tố thừa dấu đóng cho kết quả Catalan.",
    "tests": [
      {
        "input": "5",
        "expected": "42"
      },
      {
        "input": "0",
        "expected": "1"
      },
      {
        "input": "1",
        "expected": "1"
      },
      {
        "input": "2",
        "expected": "2"
      },
      {
        "input": "3",
        "expected": "5"
      },
      {
        "input": "7",
        "expected": "429"
      },
      {
        "input": "10",
        "expected": "16796"
      }
    ]
  },
  {
    "id": "m-der",
    "title": "Đổi chỗ toàn bộ",
    "topic": "Hoán vị mất thứ tự",
    "task": "Đếm hoán vị của n người không ai đứng chỗ cũ (0 ≤ n ≤ 100).",
    "code": "n=int(input())\na,b=0,1\nfor i in range(2,n+1):\n    a,b=b,i*(a+b)\nprint(b if n else a)",
    "solution": "n=int(input())\na,b=1,0\nfor i in range(2,n+1):\n    a,b=b,(i-1)*(a+b)\nprint(b if n else a)",
    "symptom": "265",
    "hints": [
      "Dãy rỗng có một cách.",
      "Một người không đổi chỗ được.",
      "Chọn đối tác có i−1 cách."
    ],
    "why": "D₀=1, D₁=0. Người đầu có i−1 đối tác, tùy có đổi chéo hay không mà còn Dᵢ₋₂ hoặc Dᵢ₋₁ cách.",
    "tests": [
      {
        "input": "5",
        "expected": "44"
      },
      {
        "input": "0",
        "expected": "1"
      },
      {
        "input": "1",
        "expected": "0"
      },
      {
        "input": "2",
        "expected": "1"
      },
      {
        "input": "3",
        "expected": "2"
      },
      {
        "input": "7",
        "expected": "1854"
      },
      {
        "input": "10",
        "expected": "1334961"
      }
    ]
  },
  {
    "id": "m-bin",
    "title": "Không kề nhau",
    "topic": "Đếm xâu",
    "task": "Đếm xâu nhị phân dài n không có hai số 1 liên tiếp (0 ≤ n ≤ 100).",
    "code": "n=int(input())\na,b=1,1\nfor i in range(n):\n    a,b=a+b,b\nprint(a+b)",
    "solution": "n=int(input())\na,b=1,0\nfor i in range(n):\n    a,b=a+b,a\nprint(a+b)",
    "symptom": "7",
    "hints": [
      "Xâu rỗng có một cách.",
      "Nối 0 vào mọi xâu.",
      "Chỉ nối 1 sau 0."
    ],
    "why": "Khởi tạo một trạng thái được phép nối 1. Số xâu mới kết thúc bằng 1 bằng số xâu cũ kết thúc bằng 0.",
    "tests": [
      {
        "input": "5",
        "expected": "13"
      },
      {
        "input": "0",
        "expected": "1"
      },
      {
        "input": "1",
        "expected": "2"
      },
      {
        "input": "2",
        "expected": "3"
      },
      {
        "input": "3",
        "expected": "5"
      },
      {
        "input": "7",
        "expected": "34"
      },
      {
        "input": "10",
        "expected": "144"
      }
    ]
  },
  {
    "id": "m-path",
    "title": "Bước trên lưới",
    "topic": "Tổ hợp",
    "task": "Nhập n k (0 ≤ k ≤ n ≤ 50). Đếm đường từ (0,0) đến (n,k) chỉ đi một đơn vị sang phải hoặc lên.",
    "code": "a,b=map(int,input().split())\nd=[0]*(b+1)\nfor i in range(a):\n    for j in range(b,0,-1):\n        d[j]+=d[j-1]\nprint(d[b])",
    "solution": "a,b=map(int,input().split())\nd=[1]*(b+1)\nfor i in range(a):\n    for j in range(1,b+1):\n        d[j]+=d[j-1]\nprint(d[b])",
    "symptom": "0",
    "hints": [
      "Trên biên chỉ có một đường.",
      "Cần ô trái của hàng hiện tại.",
      "Khởi tạo toàn 1 và duyệt tăng."
    ],
    "why": "Biên có một cách. Duyệt tăng để cộng số cách ở ô trái mới và ô dưới cũ.",
    "tests": [
      {
        "input": "6 3",
        "expected": "84"
      },
      {
        "input": "0 0",
        "expected": "1"
      },
      {
        "input": "5 0",
        "expected": "1"
      },
      {
        "input": "5 5",
        "expected": "252"
      },
      {
        "input": "9 2",
        "expected": "55"
      }
    ]
  },
  {
    "id": "m-circle",
    "title": "Bàn tròn",
    "topic": "Tổ hợp",
    "task": "Xếp n người phân biệt quanh bàn tròn, chỉ coi các phép quay là giống nhau. In số cách (1 ≤ n ≤ 100).",
    "code": "n=int(input())\ns=2\nfor i in range(1,n+1):\n    s*=i\nprint(s)",
    "solution": "n=int(input())\ns=1\nfor i in range(1,n):\n    s*=i\nprint(s)",
    "symptom": "958003200",
    "hints": [
      "Cố định một người.",
      "Còn n−1 vị trí.",
      "Nhân từ 1 tới n−1."
    ],
    "why": "Mỗi cách quay có đúng một đại diện khi cố định người đầu. Tính (n−1)! với tích ban đầu bằng 1.",
    "tests": [
      {
        "input": "12",
        "expected": "39916800"
      },
      {
        "input": "1",
        "expected": "1"
      },
      {
        "input": "2",
        "expected": "1"
      },
      {
        "input": "9",
        "expected": "40320"
      },
      {
        "input": "25",
        "expected": "620448401733239439360000"
      },
      {
        "input": "30",
        "expected": "8841761993739701954543616000000"
      },
      {
        "input": "17",
        "expected": "20922789888000"
      }
    ]
  },
  {
    "id": "m-part",
    "title": "Phân hoạch",
    "topic": "Tổ hợp",
    "task": "Đếm cách viết n thành tổng số nguyên dương không xét thứ tự (0 ≤ n ≤ 100).",
    "code": "n=int(input())\nd=[0]*(n+1)\nd[0]=2\nfor x in range(1,n+1):\n    for j in range(n,x-1,-1):\n        d[j]+=d[j-x]\nprint(d[n])",
    "solution": "n=int(input())\nd=[0]*(n+1)\nd[0]=1\nfor x in range(1,n+1):\n    for j in range(x,n+1):\n        d[j]+=d[j-x]\nprint(d[n])",
    "symptom": "6",
    "hints": [
      "Tổng rỗng duy nhất.",
      "Một phần được lặp.",
      "Duyệt tổng tăng để dùng lại x."
    ],
    "why": "Mỗi x được dùng nhiều lần nên cập nhật tăng từ x. Chỉ có một cách tạo tổng 0.",
    "tests": [
      {
        "input": "5",
        "expected": "7"
      },
      {
        "input": "0",
        "expected": "1"
      },
      {
        "input": "1",
        "expected": "1"
      },
      {
        "input": "2",
        "expected": "2"
      },
      {
        "input": "3",
        "expected": "3"
      },
      {
        "input": "7",
        "expected": "15"
      },
      {
        "input": "10",
        "expected": "42"
      }
    ]
  },
  {
    "id": "m-stir",
    "title": "Nhóm không tên",
    "topic": "Stirling loại hai",
    "task": "Nhập n k (0 ≤ k ≤ n ≤ 50). Chia n người thành k nhóm không rỗng không phân biệt thứ tự. In số cách.",
    "code": "a,b=map(int,input().split())\nd=[1]+[0]*b\nfor i in range(a):\n    for j in range(b,0,-1):\n        d[j]=d[j]+d[j-1]\n    d[0]=1\nprint(d[b])",
    "solution": "a,b=map(int,input().split())\nd=[1]+[0]*b\nfor i in range(a):\n    for j in range(b,0,-1):\n        d[j]=j*d[j]+d[j-1]\n    d[0]=0\nprint(d[b])",
    "symptom": "20",
    "hints": [
      "Người mới có thể lập nhóm riêng.",
      "Có j nhóm để gia nhập.",
      "Với i dương không có cách chia thành 0 nhóm."
    ],
    "why": "Nhân d[j] với j vì có j lựa chọn nhóm cũ. Đặt lại d[0] sau mỗi người.",
    "tests": [
      {
        "input": "6 3",
        "expected": "90"
      },
      {
        "input": "0 0",
        "expected": "1"
      },
      {
        "input": "5 0",
        "expected": "0"
      },
      {
        "input": "5 5",
        "expected": "1"
      },
      {
        "input": "9 2",
        "expected": "255"
      }
    ]
  },
  {
    "id": "m-dice",
    "title": "Tổng xúc xắc",
    "topic": "Đếm có thứ tự",
    "task": "Đếm các dãy kết quả gieo xúc xắc 1…6 có tổng n, kể cả dãy rỗng (0 ≤ n ≤ 100).",
    "code": "n=int(input())\nd=[0]\nfor i in range(1,n+1):\n    d.append(sum(d[-5:]))\nprint(d[n])",
    "solution": "n=int(input())\nd=[1]\nfor i in range(1,n+1):\n    d.append(sum(d[-6:]))\nprint(d[n])",
    "symptom": "0",
    "hints": [
      "Có một dãy rỗng.",
      "Mặt cuối từ 1 tới 6.",
      "Cộng tối đa 6 ô trước."
    ],
    "why": "Dãy rỗng tạo tổng 0. Bỏ lần gieo cuối cho một trong sáu tổng trước đó.",
    "tests": [
      {
        "input": "5",
        "expected": "16"
      },
      {
        "input": "0",
        "expected": "1"
      },
      {
        "input": "1",
        "expected": "1"
      },
      {
        "input": "2",
        "expected": "2"
      },
      {
        "input": "3",
        "expected": "4"
      },
      {
        "input": "7",
        "expected": "63"
      },
      {
        "input": "10",
        "expected": "492"
      }
    ]
  },
  {
    "id": "m-hockey",
    "title": "Tổng đường chéo",
    "topic": "Đồng nhất thức tổ hợp",
    "task": "Nhập n k (0 ≤ k ≤ n ≤ 50). Tính tổng C(i,k) với i từ k tới n.",
    "code": "a,b=map(int,input().split())\nfrom math import comb\ntop=a\nprint(comb(top,b))",
    "solution": "a,b=map(int,input().split())\nfrom math import comb\ntop=a+1\nprint(comb(top,b+1))",
    "symptom": "20",
    "hints": [
      "Thử k=0.",
      "Xét phần tử lớn nhất trong nhóm k+1 người.",
      "Chọn k+1 từ n+1."
    ],
    "why": "Phân loại tập k+1 phần tử của {0,…,n} theo phần tử lớn nhất i. Còn k phần tử chọn từ i số nhỏ hơn.",
    "tests": [
      {
        "input": "6 3",
        "expected": "35"
      },
      {
        "input": "0 0",
        "expected": "1"
      },
      {
        "input": "5 0",
        "expected": "6"
      },
      {
        "input": "5 5",
        "expected": "1"
      },
      {
        "input": "9 2",
        "expected": "120"
      }
    ]
  }
]
;
