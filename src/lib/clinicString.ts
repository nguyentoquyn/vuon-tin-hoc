import type {MultiCase} from './clinicCases.ts';
export const stringCases: MultiCase[] = [
  {
    "id": "t-pi",
    "title": "Biên bị mất",
    "topic": "KMP",
    "task": "Nhập xâu s. In độ dài tiền tố thực sự dài nhất cũng là hậu tố của từng tiền tố không rỗng. Mỗi xâu dài 1–100 ký tự.",
    "tests": [
      {
        "input": "ababa",
        "expected": "0 0 1 2 3"
      },
      {
        "input": "a",
        "expected": "0"
      },
      {
        "input": "aaaa",
        "expected": "0 1 2 3"
      },
      {
        "input": "ababcababd",
        "expected": "0 0 1 2 0 1 2 3 4 0"
      }
    ],
    "code": "s=input()\np=[0]*len(s)\nfor i in range(2,len(s)):\n    j=p[i-1]\n    while j and s[j]!=s[i]:\n        j=0\n    p[i]=j+int(s[i]==s[j])\nprint(*p[::-1])",
    "solution": "s=input()\np=[0]*len(s)\nfor i in range(1,len(s)):\n    j=p[i-1]\n    while j and s[j]!=s[i]:\n        j=p[j-1]\n    p[i]=j+int(s[i]==s[j])\nprint(*p)",
    "symptom": "3 2 1 0 0",
    "hints": [
      "Tiền tố đầu có biên bằng 0.",
      "Khi lệch còn biên ngắn hơn không?",
      "Lùi theo p[j-1] và in theo thứ tự ban đầu."
    ],
    "why": "Biên ngắn hơn nằm trong chính biên đang xét. Phải tính từ ký tự thứ hai và giữ thứ tự các tiền tố."
  },
  {
    "id": "t-z",
    "title": "Vùng khớp đầu xâu",
    "topic": "Hàm Z",
    "task": "In độ dài phần đầu chung giữa xâu nhập và từng hậu tố theo vị trí tăng dần. Quy ước ô đầu bằng 0. Mỗi xâu dài 1–100 ký tự.",
    "tests": [
      {
        "input": "aaabaaa",
        "expected": "0 2 1 0 3 2 1"
      },
      {
        "input": "z",
        "expected": "0"
      },
      {
        "input": "aaaa",
        "expected": "0 3 2 1"
      },
      {
        "input": "abcab",
        "expected": "0 0 0 2 0"
      }
    ],
    "code": "s=input()\nn=len(s)\nz=[0]*n\nl=r=0\nfor i in range(1,n-1):\n    if i<r:\n        z[i]=min(r-i,z[i-l])\n    while i+z[i]<n-1 and s[z[i]]==s[i+z[i]]:\n        z[i]+=1\n    if i+z[i]>r:\n        l,r=i,i+z[i]\nprint(*z)",
    "solution": "s=input()\nn=len(s)\nz=[0]*n\nl=r=0\nfor i in range(1,n):\n    if i<r:\n        z[i]=min(r-i,z[i-l])\n    while i+z[i]<n and s[z[i]]==s[i+z[i]]:\n        z[i]+=1\n    if i+z[i]>r:\n        l,r=i,i+z[i]\nprint(*z)",
    "symptom": "0 2 1 0 2 1 0",
    "hints": [
      "Hậu tố cuối có thể khớp.",
      "Phân biệt n và chỉ số cuối.",
      "Cả hai cận phải dùng n."
    ],
    "why": "Khoảng [l,r) không chứa r. So sánh vẫn hợp lệ tại n−1 và hậu tố một ký tự cũng cần xét."
  },
  {
    "id": "t-period",
    "title": "Viên gạch lặp",
    "topic": "Chu kỳ",
    "task": "In độ dài ngắn nhất của khối lặp nguyên lần tạo xâu nhập. Mỗi xâu dài 1–100 ký tự.",
    "tests": [
      {
        "input": "ababab",
        "expected": "2"
      },
      {
        "input": "a",
        "expected": "1"
      },
      {
        "input": "ababa",
        "expected": "5"
      },
      {
        "input": "aaaa",
        "expected": "1"
      }
    ],
    "code": "s=input()\nn=len(s)\nfor k in range(n,0,-1):\n    if s[:k]==s[-k:]:\n        print(k)\n        break",
    "solution": "s=input()\nn=len(s)\nfor k in range(1,n+1):\n    if n%k==0 and s[:k]*(n//k)==s:\n        print(k)\n        break",
    "symptom": "6",
    "hints": [
      "Một biên chưa chắc là chu kỳ.",
      "Khối phải chia hết độ dài.",
      "Thử k tăng dần và dựng lại xâu."
    ],
    "why": "Tìm cực tiểu bằng cách duyệt tăng. So sánh toàn bộ bản lặp mới loại được biên giả."
  },
  {
    "id": "t-match",
    "title": "Dấu vết chồng nhau",
    "topic": "Tìm mẫu",
    "task": "Nhập văn bản và mẫu trên hai dòng. Đếm số vị trí xuất hiện mẫu kể cả chồng lấn. Mỗi xâu dài 1–100 ký tự.",
    "tests": [
      {
        "input": "aaaa\naa",
        "expected": "3"
      },
      {
        "input": "abc\nd",
        "expected": "0"
      },
      {
        "input": "xy\nxy",
        "expected": "1"
      },
      {
        "input": "abcabc\nabc",
        "expected": "2"
      }
    ],
    "code": "s=input()\np=input()\ni=ans=0\nwhile i<len(s)-len(p):\n    if s.startswith(p,i):\n        ans+=1\n        i+=len(p)\n    else:\n        i+=1\nprint(ans)",
    "solution": "s=input()\np=input()\ni=ans=0\nwhile i<=len(s)-len(p):\n    if s.startswith(p,i):\n        ans+=1\n        i+=1\n    else:\n        i+=1\nprint(ans)",
    "symptom": "1",
    "hints": [
      "Thử aa trong aaa.",
      "Vị trí cuối hợp lệ là gì?",
      "Sau một khớp vẫn chỉ tiến 1."
    ],
    "why": "Các vị trí bắt đầu cách nhau một ký tự vẫn có thể khớp. Cận phải phải bao gồm hiệu độ dài."
  },
  {
    "id": "t-rotate",
    "title": "Vòng chữ nhỏ nhất",
    "topic": "Xoay vòng",
    "task": "In phép xoay vòng nhỏ nhất theo thứ tự từ điển của xâu nhập. Mỗi xâu dài 1–100 ký tự.",
    "tests": [
      {
        "input": "baca",
        "expected": "abac"
      },
      {
        "input": "x",
        "expected": "x"
      },
      {
        "input": "cba",
        "expected": "acb"
      },
      {
        "input": "aabb",
        "expected": "aabb"
      }
    ],
    "code": "s=input()\nbest=s\nfor i in range(1,len(s)-1):\n    best=max(best,s[i:]+s[:i])\nprint(best)",
    "solution": "s=input()\nbest=s\nfor i in range(1,len(s)):\n    best=min(best,s[i:]+s[:i])\nprint(best)",
    "symptom": "caba",
    "hints": [
      "Thử chữ nhỏ nhất đứng cuối.",
      "Xoay bằng cách nối hai lát.",
      "Dùng min và duyệt cả n−1."
    ],
    "why": "Có n vị trí bắt đầu. Cần duy trì cực tiểu qua mọi phép xoay."
  },
  {
    "id": "t-lcp",
    "title": "Hàng xóm hậu tố",
    "topic": "Mảng hậu tố",
    "task": "Nhập xâu dài ít nhất 2. Sắp các hậu tố không rỗng tăng dần rồi in độ dài đầu chung của từng cặp kề. Mỗi xâu dài 1–100 ký tự.",
    "tests": [
      {
        "input": "banana",
        "expected": "1 3 0 0 2"
      },
      {
        "input": "ab",
        "expected": "0"
      },
      {
        "input": "aaaa",
        "expected": "1 2 3"
      },
      {
        "input": "abba",
        "expected": "1 0 1"
      }
    ],
    "code": "s=input()\na=sorted(s[i:] for i in range(len(s)))[::-1]\nans=[]\nfor x,y in zip(a,a[1:]):\n    k=0\n    while k<min(len(x),len(y))-1 and x[k]==y[k]:\n        k+=1\n    ans.append(k)\nprint(*ans)",
    "solution": "s=input()\na=sorted(s[i:] for i in range(len(s)))\nans=[]\nfor x,y in zip(a,a[1:]):\n    k=0\n    while k<min(len(x),len(y)) and x[k]==y[k]:\n        k+=1\n    ans.append(k)\nprint(*ans)",
    "symptom": "1 0 0 2 0",
    "hints": [
      "Kiểm tra thứ tự hậu tố.",
      "Một hậu tố có thể là đầu của hậu tố khác.",
      "So đến hết xâu ngắn hơn."
    ],
    "why": "Thứ tự từ điển quyết định thứ tự các cặp. Đầu chung có thể dài bằng toàn bộ xâu ngắn."
  },
  {
    "id": "t-unique",
    "title": "Đếm mảnh khác nhau",
    "topic": "Tập hợp",
    "task": "Đếm các xâu con liên tiếp khác rỗng phân biệt của xâu nhập. Mỗi xâu dài 1–100 ký tự.",
    "tests": [
      {
        "input": "abc",
        "expected": "6"
      },
      {
        "input": "a",
        "expected": "1"
      },
      {
        "input": "aaaa",
        "expected": "4"
      },
      {
        "input": "abab",
        "expected": "7"
      }
    ],
    "code": "s=input()\nseen=set()\nfor i in range(1,len(s)):\n    for j in range(i+2,len(s)+1):\n        seen.add(s[i:j])\nprint(len(seen))",
    "solution": "s=input()\nseen=set()\nfor i in range(len(s)):\n    for j in range(i+1,len(s)+1):\n        seen.add(s[i:j])\nprint(len(seen))",
    "symptom": "1",
    "hints": [
      "Có tính cả xâu gốc không?",
      "Xâu dài 1 vẫn hợp lệ.",
      "i bắt đầu 0 và j bắt đầu i+1."
    ],
    "why": "Lát [i,j) phải bao phủ cả các vị trí đầu và các đoạn đơn. Tập hợp loại bản sao."
  },
  {
    "id": "t-repeat",
    "title": "Đoạn lặp dài nhất",
    "topic": "Hậu tố",
    "task": "In độ dài đoạn liên tiếp dài nhất xuất hiện ít nhất hai lần, cho phép chồng nhau. Không có thì in 0. Mỗi xâu dài 1–100 ký tự.",
    "tests": [
      {
        "input": "banana",
        "expected": "3"
      },
      {
        "input": "a",
        "expected": "0"
      },
      {
        "input": "aaaa",
        "expected": "3"
      },
      {
        "input": "xyz",
        "expected": "0"
      }
    ],
    "code": "s=input()\na=sorted(s[i:] for i in range(len(s)))\nbest=0\nfor x,y in zip(a,a[2:]):\n    k=0\n    while k<len(x) and x[k]==y[k]:\n        k+=1\n    best=k\nprint(best)",
    "solution": "s=input()\na=sorted(s[i:] for i in range(len(s)))\nbest=0\nfor x,y in zip(a,a[1:]):\n    k=0\n    while k<len(x) and x[k]==y[k]:\n        k+=1\n    best=max(best,k)\nprint(best)",
    "symptom": "0",
    "hints": [
      "Các hậu tố chung đầu nằm cạnh nhau.",
      "Có nên chỉ giữ cặp cuối?",
      "Ghép a với a[1:] và lấy max."
    ],
    "why": "Các hậu tố chung tiền tố tạo một nhóm liên tiếp khi sắp. Cực đại đầu chung của các cặp kề là đáp án."
  },
  {
    "id": "t-lcs",
    "title": "Bước chéo",
    "topic": "DP trên xâu",
    "task": "Nhập hai xâu trên hai dòng. In độ dài dãy con chung dài nhất. Mỗi xâu dài 1–100 ký tự.",
    "tests": [
      {
        "input": "abc\nac",
        "expected": "2"
      },
      {
        "input": "a\nb",
        "expected": "0"
      },
      {
        "input": "a\na",
        "expected": "1"
      },
      {
        "input": "abcde\nabc",
        "expected": "3"
      },
      {
        "input": "aba\nba",
        "expected": "2"
      }
    ],
    "code": "s=input()\nt=input()\np=[1]*(len(t)+1)\nbest=0\nfor i,a in enumerate(s,1):\n    d=[0]\n    for j,b in enumerate(t,1):\n        d.append(p[j]+1 if a==b else min(p[j],d[j-1]))\n        best=max(best,d[j])\n    p=d\nprint(p[-1])",
    "solution": "s=input()\nt=input()\np=[0]*(len(t)+1)\nbest=0\nfor i,a in enumerate(s,1):\n    d=[0]\n    for j,b in enumerate(t,1):\n        d.append(p[j-1]+1 if a==b else max(p[j],d[j-1]))\n        best=max(best,d[j])\n    p=d\nprint(p[-1])",
    "symptom": "1",
    "hints": [
      "Xét một tiền tố rỗng.",
      "Hàng p ứng với i−1. Ô chéo là p[j−1].",
      "Khớp thì nối vào hai tiền tố ngắn hơn. Lệch thì bỏ một đầu cuối và lấy phương án dài hơn."
    ],
    "why": "Khớp thì nối vào hai tiền tố ngắn hơn. Lệch thì bỏ một đầu cuối và lấy phương án dài hơn."
  },
  {
    "id": "t-block",
    "title": "Đứt đoạn",
    "topic": "DP trên xâu",
    "task": "Nhập hai xâu trên hai dòng. In độ dài xâu con liên tiếp chung dài nhất. Mỗi xâu dài 1–100 ký tự.",
    "tests": [
      {
        "input": "abc\nac",
        "expected": "1"
      },
      {
        "input": "a\nb",
        "expected": "0"
      },
      {
        "input": "a\na",
        "expected": "1"
      },
      {
        "input": "abcde\nabc",
        "expected": "3"
      },
      {
        "input": "aba\nba",
        "expected": "2"
      }
    ],
    "code": "s=input()\nt=input()\np=[1]*(len(t)+1)\nbest=0\nfor i,a in enumerate(s,1):\n    d=[0]\n    for j,b in enumerate(t,1):\n        d.append(p[j]+1 if a==b else p[j])\n        best=max(best,d[j])\n    p=d\nprint(best)",
    "solution": "s=input()\nt=input()\np=[0]*(len(t)+1)\nbest=0\nfor i,a in enumerate(s,1):\n    d=[0]\n    for j,b in enumerate(t,1):\n        d.append(p[j-1]+1 if a==b else 0)\n        best=max(best,d[j])\n    p=d\nprint(best)",
    "symptom": "2",
    "hints": [
      "Xét một tiền tố rỗng.",
      "Hàng p ứng với i−1. Ô chéo là p[j−1].",
      "Khớp thì tăng từ ô chéo, lệch phải về 0. Cực đại có thể ở giữa bảng."
    ],
    "why": "Khớp thì tăng từ ô chéo, lệch phải về 0. Cực đại có thể ở giữa bảng."
  },
  {
    "id": "t-embed",
    "title": "Nhiều cách nhúng",
    "topic": "DP trên xâu",
    "task": "Nhập hai xâu trên hai dòng. In số cách chọn vị trí tăng dần trong xâu đầu để đọc được xâu thứ hai. Mỗi xâu dài 1–100 ký tự.",
    "tests": [
      {
        "input": "aaaa\naa",
        "expected": "6"
      },
      {
        "input": "a\nb",
        "expected": "0"
      },
      {
        "input": "a\na",
        "expected": "1"
      },
      {
        "input": "abcde\nabc",
        "expected": "1"
      },
      {
        "input": "aba\nba",
        "expected": "1"
      }
    ],
    "code": "s=input()\nt=input()\np=[0]*(len(t)+1)\nbest=0\nfor i,a in enumerate(s,1):\n    d=[1]\n    for j,b in enumerate(t,1):\n        d.append(p[j-1] if a==b else p[j])\n        best=max(best,d[j])\n    p=d\nprint(p[-1])",
    "solution": "s=input()\nt=input()\np=[1]+[0]*len(t)\nbest=0\nfor i,a in enumerate(s,1):\n    d=[1]\n    for j,b in enumerate(t,1):\n        d.append(p[j]+(p[j-1] if a==b else 0))\n        best=max(best,d[j])\n    p=d\nprint(p[-1])",
    "symptom": "1",
    "hints": [
      "Xét một tiền tố rỗng.",
      "Hàng p ứng với i−1. Ô chéo là p[j−1].",
      "Có đúng một cách tạo mẫu rỗng. Khi khớp vẫn cần cộng cả cách bỏ ký tự mới."
    ],
    "why": "Có đúng một cách tạo mẫu rỗng. Khi khớp vẫn cần cộng cả cách bỏ ký tự mới."
  },
  {
    "id": "t-edit",
    "title": "Khoảng cách sửa",
    "topic": "DP trên xâu",
    "task": "Nhập hai xâu trên hai dòng. In số lần chèn, xóa hoặc thay một ký tự ít nhất để biến xâu đầu thành xâu sau. Mỗi xâu dài 1–100 ký tự.",
    "tests": [
      {
        "input": "ab\nab",
        "expected": "0"
      },
      {
        "input": "a\nb",
        "expected": "1"
      },
      {
        "input": "a\na",
        "expected": "0"
      },
      {
        "input": "abcde\nabc",
        "expected": "2"
      },
      {
        "input": "aba\nba",
        "expected": "1"
      }
    ],
    "code": "s=input()\nt=input()\np=[0]*(len(t)+1)\nbest=0\nfor i,a in enumerate(s,1):\n    d=[i]\n    for j,b in enumerate(t,1):\n        d.append(min(p[j]+1,d[j-1]+1,p[j-1]+int(a==b)))\n        best=max(best,d[j])\n    p=d\nprint(p[-1])",
    "solution": "s=input()\nt=input()\np=list(range(len(t)+1))\nbest=0\nfor i,a in enumerate(s,1):\n    d=[i]\n    for j,b in enumerate(t,1):\n        d.append(min(p[j]+1,d[j-1]+1,p[j-1]+int(a!=b)))\n        best=max(best,d[j])\n    p=d\nprint(p[-1])",
    "symptom": "1",
    "hints": [
      "Xét một tiền tố rỗng.",
      "Hàng p ứng với i−1. Ô chéo là p[j−1].",
      "Đổi xâu rỗng cần đúng số ký tự còn lại. Chỉ tốn phí thay thế khi hai chữ khác nhau."
    ],
    "why": "Đổi xâu rỗng cần đúng số ký tự còn lại. Chỉ tốn phí thay thế khi hai chữ khác nhau."
  },
  {
    "id": "t-scs",
    "title": "Siêu dãy chung",
    "topic": "DP trên xâu",
    "task": "Nhập hai xâu trên hai dòng. In độ dài ngắn nhất của xâu chứa cả hai xâu nhập dưới dạng dãy con không nhất thiết liên tiếp. Mỗi xâu dài 1–100 ký tự.",
    "tests": [
      {
        "input": "abc\nac",
        "expected": "3"
      },
      {
        "input": "a\nb",
        "expected": "2"
      },
      {
        "input": "a\na",
        "expected": "1"
      },
      {
        "input": "abcde\nabc",
        "expected": "5"
      },
      {
        "input": "aba\nba",
        "expected": "3"
      }
    ],
    "code": "s=input()\nt=input()\np=[0]*(len(t)+1)\nbest=0\nfor i,a in enumerate(s,1):\n    d=[i]\n    for j,b in enumerate(t,1):\n        d.append(1+(p[j-1] if a==b else max(p[j],d[j-1])))\n        best=max(best,d[j])\n    p=d\nprint(p[-1])",
    "solution": "s=input()\nt=input()\np=list(range(len(t)+1))\nbest=0\nfor i,a in enumerate(s,1):\n    d=[i]\n    for j,b in enumerate(t,1):\n        d.append(1+(p[j-1] if a==b else min(p[j],d[j-1])))\n        best=max(best,d[j])\n    p=d\nprint(p[-1])",
    "symptom": "4",
    "hints": [
      "Xét một tiền tố rỗng.",
      "Hàng p ứng với i−1. Ô chéo là p[j−1].",
      "Hai chữ giống nhau dùng chung một lần. Khi lệch chọn cách ghép ngắn hơn, còn khi một xâu rỗng lấy độ dài xâu kia."
    ],
    "why": "Hai chữ giống nhau dùng chung một lần. Khi lệch chọn cách ghép ngắn hơn, còn khi một xâu rỗng lấy độ dài xâu kia."
  },
  {
    "id": "t-pal",
    "title": "Gương lẻ và chẵn",
    "topic": "Đoạn liên tiếp",
    "task": "Nhập xâu s. In độ dài đoạn đối xứng dài nhất, không có thì in 0. Mỗi xâu dài 1–100 ký tự.",
    "tests": [
      {
        "input": "abba",
        "expected": "4"
      },
      {
        "input": "a",
        "expected": "1"
      },
      {
        "input": "cba",
        "expected": "1"
      },
      {
        "input": "abac",
        "expected": "3"
      }
    ],
    "code": "s=input()\nbest=0\nfor i in range(len(s)):\n    for j in range(i+1,len(s)):\n        x=s[i:j]\n        if x!=x[::-1]:\n            best=max(best,len(x))\nprint(best)",
    "solution": "s=input()\nbest=0\nfor i in range(len(s)):\n    for j in range(i+1,len(s)+1):\n        x=s[i:j]\n        if x==x[::-1]:\n            best=max(best,len(x))\nprint(best)",
    "symptom": "3",
    "hints": [
      "Thử đáp án là toàn bộ xâu.",
      "Cận phải lát cắt không thuộc đoạn.",
      "So sánh với bản đảo."
    ],
    "why": "So sánh với bản đảo. Duyệt cả j bằng độ dài xâu để không bỏ các đoạn kết thúc ở cuối."
  },
  {
    "id": "t-norepeat",
    "title": "Cửa sổ riêng biệt",
    "topic": "Đoạn liên tiếp",
    "task": "Nhập xâu s. In độ dài đoạn dài nhất không lặp ký tự, không có thì in 0. Mỗi xâu dài 1–100 ký tự.",
    "tests": [
      {
        "input": "abcdef",
        "expected": "6"
      },
      {
        "input": "a",
        "expected": "1"
      },
      {
        "input": "abca",
        "expected": "3"
      },
      {
        "input": "abba",
        "expected": "2"
      }
    ],
    "code": "s=input()\nbest=0\nfor i in range(len(s)):\n    for j in range(i+1,len(s)):\n        x=s[i:j]\n        if len(set(x))<len(x):\n            best=max(best,len(x))\nprint(best)",
    "solution": "s=input()\nbest=0\nfor i in range(len(s)):\n    for j in range(i+1,len(s)+1):\n        x=s[i:j]\n        if len(set(x))==len(x):\n            best=max(best,len(x))\nprint(best)",
    "symptom": "0",
    "hints": [
      "Thử đáp án là toàn bộ xâu.",
      "Cận phải lát cắt không thuộc đoạn.",
      "Số ký tự khác nhau phải bằng độ dài."
    ],
    "why": "Số ký tự khác nhau phải bằng độ dài. Duyệt cả j bằng độ dài xâu để không bỏ các đoạn kết thúc ở cuối."
  },
  {
    "id": "t-balance",
    "title": "Cân bằng bit",
    "topic": "Đoạn liên tiếp",
    "task": "Nhập xâu s. In độ dài đoạn nhị phân dài nhất có số 0 và 1 bằng nhau, không có thì in 0. Mỗi xâu dài 1–100 ký tự.",
    "tests": [
      {
        "input": "0101",
        "expected": "4"
      },
      {
        "input": "1",
        "expected": "0"
      },
      {
        "input": "000",
        "expected": "0"
      },
      {
        "input": "10010",
        "expected": "4"
      }
    ],
    "code": "s=input()\nbest=0\nfor i in range(len(s)):\n    for j in range(i+1,len(s)):\n        x=s[i:j]\n        if x.count(\"0\")>x.count(\"1\"):\n            best=max(best,len(x))\nprint(best)",
    "solution": "s=input()\nbest=0\nfor i in range(len(s)):\n    for j in range(i+1,len(s)+1):\n        x=s[i:j]\n        if x.count(\"0\")==x.count(\"1\"):\n            best=max(best,len(x))\nprint(best)",
    "symptom": "3",
    "hints": [
      "Thử đáp án là toàn bộ xâu.",
      "Cận phải lát cắt không thuộc đoạn.",
      "So sánh hai số đếm bằng nhau."
    ],
    "why": "So sánh hai số đếm bằng nhau. Duyệt cả j bằng độ dài xâu để không bỏ các đoạn kết thúc ở cuối."
  },
  {
    "id": "t-alternate",
    "title": "Tín hiệu luân phiên",
    "topic": "Đoạn liên tiếp",
    "task": "Nhập xâu s. In độ dài đoạn dài nhất có mọi cặp kề khác nhau, không có thì in 0. Mỗi xâu dài 1–100 ký tự.",
    "tests": [
      {
        "input": "abab",
        "expected": "4"
      },
      {
        "input": "a",
        "expected": "1"
      },
      {
        "input": "aaaa",
        "expected": "1"
      },
      {
        "input": "abba",
        "expected": "2"
      }
    ],
    "code": "s=input()\nbest=0\nfor i in range(len(s)):\n    for j in range(i+1,len(s)):\n        x=s[i:j]\n        if all(a==b for a,b in zip(x,x[1:])):\n            best=max(best,len(x))\nprint(best)",
    "solution": "s=input()\nbest=0\nfor i in range(len(s)):\n    for j in range(i+1,len(s)+1):\n        x=s[i:j]\n        if all(a!=b for a,b in zip(x,x[1:])):\n            best=max(best,len(x))\nprint(best)",
    "symptom": "1",
    "hints": [
      "Thử đáp án là toàn bộ xâu.",
      "Cận phải lát cắt không thuộc đoạn.",
      "Mọi cặp liên tiếp đều phải khác."
    ],
    "why": "Mọi cặp liên tiếp đều phải khác. Duyệt cả j bằng độ dài xâu để không bỏ các đoạn kết thúc ở cuối."
  },
  {
    "id": "t-bracket",
    "title": "Ngoặc hợp lệ",
    "topic": "Đoạn liên tiếp",
    "task": "Nhập xâu s. In độ dài đoạn ngoặc tròn đúng dài nhất trong xâu chỉ gồm ( và ), không có thì in 0. Mỗi xâu dài 1–100 ký tự.",
    "tests": [
      {
        "input": "()()",
        "expected": "4"
      },
      {
        "input": "(",
        "expected": "0"
      },
      {
        "input": ")()(",
        "expected": "2"
      },
      {
        "input": "((()))",
        "expected": "6"
      }
    ],
    "code": "s=input()\nbest=0\nfor i in range(len(s)):\n    for j in range(i+1,len(s)):\n        x=s[i:j]\n        if x.count(\"(\")==x.count(\")\"):\n            best=max(best,len(x))\nprint(best)",
    "solution": "s=input()\nbest=0\nfor i in range(len(s)):\n    for j in range(i+1,len(s)+1):\n        x=s[i:j]\n        if x.count(\"(\")==x.count(\")\") and all(x[:k].count(\"(\")>=x[:k].count(\")\") for k in range(len(x))):\n            best=max(best,len(x))\nprint(best)",
    "symptom": "2",
    "hints": [
      "Thử đáp án là toàn bộ xâu.",
      "Cận phải lát cắt không thuộc đoạn.",
      "Mọi tiền tố cần có số ngoặc mở không ít hơn số ngoặc đóng."
    ],
    "why": "Mọi tiền tố cần có số ngoặc mở không ít hơn số ngoặc đóng. Duyệt cả j bằng độ dài xâu để không bỏ các đoạn kết thúc ở cuối."
  },
  {
    "id": "t-anagram",
    "title": "Cửa sổ hoán vị",
    "topic": "Tần suất",
    "task": "Nhập văn bản và mẫu trên hai dòng. Đếm số đoạn là hoán vị mẫu. Mỗi xâu dài 1–100 ký tự.",
    "tests": [
      {
        "input": "baa\nab",
        "expected": "1"
      },
      {
        "input": "a\na",
        "expected": "1"
      },
      {
        "input": "aaaa\naa",
        "expected": "3"
      },
      {
        "input": "ab\nabc",
        "expected": "0"
      }
    ],
    "code": "from collections import Counter\ns=input()\np=input()\nm=len(p)\nc=set(p)\nans=0\nfor i in range(len(s)-m):\n    if Counter(s[i:i+m])==c:\n        ans+=1\nprint(ans)",
    "solution": "from collections import Counter\ns=input()\np=input()\nm=len(p)\nc=Counter(p)\nans=0\nfor i in range(len(s)-m+1):\n    if Counter(s[i:i+m])==c:\n        ans+=1\nprint(ans)",
    "symptom": "0",
    "hints": [
      "Thứ tự có quan trọng không?",
      "Phải giữ số lần xuất hiện.",
      "Dùng Counter cho cả hai và xét cửa sổ cuối."
    ],
    "why": "Hoán vị bảo toàn tần suất, tập hợp làm mất số lần lặp. Có n−m+1 cửa sổ khi n ≥ m."
  },
  {
    "id": "t-cancel",
    "title": "Cặp biến mất",
    "topic": "Ngăn xếp",
    "task": "Xóa liên tiếp hai chữ kề giống nhau đến khi không thể. In độ dài còn lại. Mỗi xâu dài 1–100 ký tự.",
    "tests": [
      {
        "input": "abba",
        "expected": "0"
      },
      {
        "input": "a",
        "expected": "1"
      },
      {
        "input": "ab",
        "expected": "2"
      },
      {
        "input": "baaab",
        "expected": "3"
      }
    ],
    "code": "s=input()\nst=[]\nfor x in s[1:]:\n    if st and st[-1]!=x:\n        st.pop()\n    else:\n        st.append(x)\nprint(len(st))",
    "solution": "s=input()\nst=[]\nfor x in s:\n    if st and st[-1]==x:\n        st.pop()\n    else:\n        st.append(x)\nprint(len(st))",
    "symptom": "1",
    "hints": [
      "Sau khi xóa thì ai kề nhau?",
      "Đỉnh stack là ký tự còn lại gần nhất.",
      "Đọc từ đầu, pop khi bằng nhau."
    ],
    "why": "Stack lưu phần đã rút gọn. Chữ đầu cũng cần xử lý và chỉ hai chữ giống nhau mới bị triệt tiêu."
  },
  {
    "id": "t-digits",
    "title": "Bớt chữ số",
    "topic": "Stack đơn điệu",
    "task": "Nhập xâu chữ số rồi số k trên dòng sau (0 ≤ k < độ dài). Xóa đúng k chữ số để được xâu nhỏ nhất, giữ số 0 đầu. Mỗi xâu dài 1–100 ký tự.",
    "tests": [
      {
        "input": "4321\n2",
        "expected": "21"
      },
      {
        "input": "123\n1",
        "expected": "12"
      },
      {
        "input": "102\n1",
        "expected": "02"
      },
      {
        "input": "1\n0",
        "expected": "1"
      }
    ],
    "code": "s=input()\nk=int(input())\nst=[]\nfor x in s:\n    while st and k and st[-1]<x:\n        st.pop()\n        k-=1\n    st.append(x)\nprint(''.join(st))",
    "solution": "s=input()\nk=int(input())\nst=[]\nfor x in s:\n    while st and k and st[-1]>x:\n        st.pop()\n        k-=1\n    st.append(x)\nprint(''.join(st[:len(st)-k]))",
    "symptom": "4321",
    "hints": [
      "Ưu tiên vị trí bên trái.",
      "Thử cả dãy tăng.",
      "Bỏ chữ trước lớn hơn rồi cắt đuôi nếu còn lượt."
    ],
    "why": "Chữ nhỏ hơn thay ở vị trí sớm giúp giảm xâu. Nếu còn lượt thì stack không giảm nên bỏ ở cuối."
  },
  {
    "id": "t-decode",
    "title": "Mật mã chữ số",
    "topic": "DP giải mã",
    "task": "Nhập xâu chữ số. Đếm cách tách thành các số 1 đến 26, không có số 0 đứng đầu mỗi phần. Mỗi xâu dài 1–100 ký tự.",
    "tests": [
      {
        "input": "101",
        "expected": "1"
      },
      {
        "input": "0",
        "expected": "0"
      },
      {
        "input": "26",
        "expected": "2"
      },
      {
        "input": "1111",
        "expected": "5"
      }
    ],
    "code": "s=input()\nd=[1]+[0]*len(s)\nfor i in range(1,len(s)+1):\n    if s[i-1]=='0':\n        d[i]+=d[i-1]\n    if i>=2 and int(s[i-2:i])<=26:\n        d[i]+=d[i-2]\nprint(d[-1])",
    "solution": "s=input()\nd=[1]+[0]*len(s)\nfor i in range(1,len(s)+1):\n    if s[i-1]!='0':\n        d[i]+=d[i-1]\n    if i>=2 and 10<=int(s[i-2:i])<=26:\n        d[i]+=d[i-2]\nprint(d[-1])",
    "symptom": "0",
    "hints": [
      "0 đứng một mình được không?",
      "01 không hợp lệ.",
      "Chỉ ghép đôi từ 10 đến 26."
    ],
    "why": "Một chữ số phải khác 0. Hai chữ số phải nằm trong đoạn đóng 10 đến 26."
  },
  {
    "id": "t-hash",
    "title": "Băm lệch cơ số",
    "topic": "Băm đa thức",
    "task": "Nhập xâu chữ thường a–z. Từ h=0, với mỗi chữ có mã a=1 tới z=26, cập nhật h=(31h+mã) mod 101. In h cuối. Mỗi xâu dài 1–100 ký tự.",
    "tests": [
      {
        "input": "abc",
        "expected": "16"
      },
      {
        "input": "a",
        "expected": "1"
      },
      {
        "input": "zzz",
        "expected": "63"
      },
      {
        "input": "abca",
        "expected": "93"
      }
    ],
    "code": "s=input()\nh=0\nfor x in s:\n    v=ord(x)-ord('a')\n    h=31*h+v%101\nprint(h)",
    "solution": "s=input()\nh=0\nfor x in s:\n    v=ord(x)-ord('a')+1\n    h=(31*h+v)%101\nprint(h)",
    "symptom": "33",
    "hints": [
      "Mã của a bằng bao nhiêu?",
      "Xem độ ưu tiên phép %. ",
      "Cộng 1 vào mã rồi lấy dư cả tổng."
    ],
    "why": "Hiệu mã Unicode đếm từ 0. Dấu ngoặc đảm bảo lấy dư trên toàn bộ biểu thức."
  },
  {
    "id": "t-subseq",
    "title": "Dãy con bị bỏ quên",
    "topic": "Tham lam",
    "task": "Nhập xâu s rồi t trên dòng sau. In YES nếu có thể xóa vài hoặc không chữ nào từ s để được t, ngược lại in NO. Mỗi xâu dài 1–100 ký tự.",
    "tests": [
      {
        "input": "abc\nac",
        "expected": "YES"
      },
      {
        "input": "a\na",
        "expected": "YES"
      },
      {
        "input": "abc\nca",
        "expected": "NO"
      },
      {
        "input": "a\naa",
        "expected": "NO"
      }
    ],
    "code": "s=input()\nt=input()\nj=0\nfor x in s[1:]:\n    if j<len(t) and x!=t[j]:\n        j+=1\nprint('YES' if j==len(t) else 'NO')",
    "solution": "s=input()\nt=input()\nj=0\nfor x in s:\n    if j<len(t) and x==t[j]:\n        j+=1\nprint('YES' if j==len(t) else 'NO')",
    "symptom": "NO",
    "hints": [
      "Giữ nguyên thứ tự.",
      "j đếm số chữ đã khớp.",
      "Đọc cả chữ đầu, chỉ tăng j khi khớp."
    ],
    "why": "Ghép chữ cần tìm ở vị trí sớm nhất giữ nhiều chỗ nhất cho phần sau."
  }
];
