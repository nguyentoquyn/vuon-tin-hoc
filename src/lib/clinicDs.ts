import type {MultiCase} from './clinicCases.ts';

export const dsCases: MultiCase[] = [
  {
    "id": "s-prefix",
    "title": "Quên hai đầu mút",
    "topic": "Tổng tiền tố",
    "task": "Nhập một dòng gồm ít nhất 5 số nguyên dương. In tổng từ phần tử thứ hai đến áp chót, kể cả hai mút.",
    "code": "a = list(map(int, input().split()))\np = [0]\nfor x in a:\n    p.append(p[-1] + x)\nr = len(a)\nprint(p[r] - p[2])",
    "solution": "a = list(map(int, input().split()))\np = [0]\nfor x in a:\n    p.append(p[-1] + x)\nr = len(a) - 1\nprint(p[r] - p[1])",
    "symptom": "8",
    "hints": [
      "Thử năm số 1.",
      "p[i] gồm i số đầu.",
      "Loại đúng một phần tử mỗi đầu."
    ],
    "why": "Tiền tố n−1 bỏ số cuối. Trừ tiền tố 1 để loại số đầu.",
    "tests": [
      {
        "input": "9 7 5 2 1",
        "expected": "14"
      },
      {
        "input": "1 2 3 4 5 6 7",
        "expected": "20"
      },
      {
        "input": "1 2 3 2 2 2",
        "expected": "9"
      },
      {
        "input": "4 2 4 1 3 2",
        "expected": "10"
      },
      {
        "input": "1 1 1 1 1",
        "expected": "3"
      },
      {
        "input": "2 1 2 1 2 1",
        "expected": "6"
      }
    ]
  },
  {
    "id": "s-diff",
    "title": "Tưới nhầm luống",
    "topic": "Mảng hiệu",
    "task": "Nhập một dòng gồm ít nhất 5 số nguyên dương. Cộng 3 vào các phần tử thứ 2 đến thứ 4. In dãy mới.",
    "code": "a = list(map(int, input().split()))\nd = [0] * len(a)\nd[0] += 3\nd[3] -= 3\ns = 0\nfor i in range(len(a)):\n    s += d[i]\n    a[i] += s\nprint(*a)",
    "solution": "a = list(map(int, input().split()))\nd = [0] * len(a)\nd[1] += 3\nd[4] -= 3\ns = 0\nfor i in range(len(a)):\n    s += d[i]\n    a[i] += s\nprint(*a)",
    "symptom": "4 5 6 2 2 2",
    "hints": [
      "Chỉ số bắt đầu từ đâu?",
      "Hiệu lực bắt đầu tại chỉ số 1.",
      "Hủy tác động ngay sau ô cuối cần cộng."
    ],
    "why": "Cộng tại chỉ số 1 và trừ tại 4 giúp tổng tích lũy bằng 3 đúng trên đoạn yêu cầu.",
    "tests": [
      {
        "input": "1 2 3 2 2 2",
        "expected": "1 5 6 5 2 2"
      },
      {
        "input": "4 2 4 1 3 2",
        "expected": "4 5 7 4 3 2"
      },
      {
        "input": "1 1 1 1 1",
        "expected": "1 4 4 4 1"
      },
      {
        "input": "9 7 5 2 1",
        "expected": "9 10 8 5 1"
      },
      {
        "input": "1 2 3 4 5 6 7",
        "expected": "1 5 6 7 5 6 7"
      },
      {
        "input": "2 1 2 1 2 1",
        "expected": "2 4 5 4 2 1"
      }
    ]
  },
  {
    "id": "s-xor",
    "title": "Mặt nạ bị lệch",
    "topic": "XOR tiền tố",
    "task": "Nhập một dòng gồm ít nhất 5 số nguyên dương. In XOR của ba phần tử cuối.",
    "code": "a = list(map(int, input().split()))\np = [0]\nfor x in a:\n    p.append(p[-1] + x)\nprint(p[-1] ^ p[-3])",
    "solution": "a = list(map(int, input().split()))\np = [0]\nfor x in a:\n    p.append(p[-1] ^ x)\nprint(p[-1] ^ p[-4])",
    "symptom": "4",
    "hints": [
      "XOR một số hai lần có tác dụng gì?",
      "Dùng XOR cả khi xây và hỏi.",
      "Loại n−3 phần tử đầu."
    ],
    "why": "Hai tiền tố XOR khử phần chung. Vì p có n+1 ô nên p[-4] là tiền tố n−3.",
    "tests": [
      {
        "input": "1 2 3 2 2 2",
        "expected": "2"
      },
      {
        "input": "4 2 4 1 3 2",
        "expected": "0"
      },
      {
        "input": "1 1 1 1 1",
        "expected": "1"
      },
      {
        "input": "9 7 5 2 1",
        "expected": "6"
      },
      {
        "input": "1 2 3 4 5 6 7",
        "expected": "4"
      },
      {
        "input": "2 1 2 1 2 1",
        "expected": "2"
      }
    ]
  },
  {
    "id": "s-stack",
    "title": "Tháp đĩa ngược",
    "topic": "Stack",
    "task": "Nhập một dòng gồm ít nhất 5 số nguyên dương. Lần lượt đẩy các số vào stack. In hai số lấy ra đầu tiên theo LIFO.",
    "code": "a = list(map(int, input().split()))\ns = []\nfor x in a:\n    s.insert(0, x)\nu = s.pop()\nv = s.pop()\nprint(v, u)",
    "solution": "a = list(map(int, input().split()))\ns = []\nfor x in a:\n    s.append(x)\nu = s.pop()\nv = s.pop()\nprint(u, v)",
    "symptom": "2 1",
    "hints": [
      "Đỉnh nằm ở cuối danh sách.",
      "Đẩy và lấy cùng một đầu.",
      "In đúng thứ tự lấy ra."
    ],
    "why": "append và pop cùng thao tác ở cuối nên phần tử vào sau được lấy trước.",
    "tests": [
      {
        "input": "1 2 3 2 2 2",
        "expected": "2 2"
      },
      {
        "input": "4 2 4 1 3 2",
        "expected": "2 3"
      },
      {
        "input": "9 7 5 2 1",
        "expected": "1 2"
      },
      {
        "input": "1 2 3 4 5 6 7",
        "expected": "7 6"
      },
      {
        "input": "1 1 1 1 1",
        "expected": "1 1"
      },
      {
        "input": "2 1 2 1 2 1",
        "expected": "1 2"
      }
    ]
  },
  {
    "id": "s-queue",
    "title": "Hàng đợi quay vòng",
    "topic": "Queue",
    "task": "Nhập một dòng gồm ít nhất 5 số nguyên dương. Chuyển người đầu hàng xuống cuối đúng hai lần. In hàng mới.",
    "code": "a = list(map(int, input().split()))\nfrom collections import deque\nq = deque(a)\nfor _ in range(1):\n    x = q.pop()\n    q.append(x)\nprint(*q)",
    "solution": "a = list(map(int, input().split()))\nfrom collections import deque\nq = deque(a)\nfor _ in range(2):\n    x = q.popleft()\n    q.append(x)\nprint(*q)",
    "symptom": "1 2 3 2 2 2",
    "hints": [
      "Ai đang ở bên trái?",
      "Mỗi lần lấy bên trái và thêm bên phải.",
      "Cần hai lần chuyển."
    ],
    "why": "popleft lấy đầu hàng. Hai lượt chuyển tương đương quay trái hai vị trí.",
    "tests": [
      {
        "input": "1 2 3 2 2 2",
        "expected": "3 2 2 2 1 2"
      },
      {
        "input": "4 2 4 1 3 2",
        "expected": "4 1 3 2 4 2"
      },
      {
        "input": "9 7 5 2 1",
        "expected": "5 2 1 9 7"
      },
      {
        "input": "1 2 3 4 5 6 7",
        "expected": "3 4 5 6 7 1 2"
      },
      {
        "input": "1 1 1 1 1",
        "expected": "1 1 1 1 1"
      },
      {
        "input": "2 1 2 1 2 1",
        "expected": "2 1 2 1 2 1"
      }
    ]
  },
  {
    "id": "s-next",
    "title": "Tòa nhà che khuất",
    "topic": "Stack đơn điệu",
    "task": "Nhập một dòng gồm ít nhất 5 số nguyên dương. Với mỗi số, in số lớn hơn nghiêm ngặt đầu tiên bên phải, hoặc 0 nếu thiếu.",
    "code": "a = list(map(int, input().split()))\ns = []\nans = [0] * len(a)\nfor i in range(len(a)-1, -1, -1):\n    while s and s[-1] < a[i]:\n        s.pop()\n    if s:\n        ans[i] = s[0]\n    s.append(a[i])\nprint(*ans)",
    "solution": "a = list(map(int, input().split()))\ns = []\nans = [0] * len(a)\nfor i in range(len(a)-1, -1, -1):\n    while s and s[-1] <= a[i]:\n        s.pop()\n    if s:\n        ans[i] = s[-1]\n    s.append(a[i])\nprint(*ans)",
    "symptom": "3 3 0 2 2 0",
    "hints": [
      "Hai số bằng nhau không thỏa.",
      "Loại cả ứng viên nhỏ hơn hoặc bằng.",
      "Đỉnh còn lại là ứng viên gần nhất."
    ],
    "why": "Duyệt từ phải sang trái, bỏ những số bị che và đọc đỉnh thay vì đáy.",
    "tests": [
      {
        "input": "1 2 3 2 2 2",
        "expected": "2 3 0 0 0 0"
      },
      {
        "input": "4 2 4 1 3 2",
        "expected": "0 4 0 3 0 0"
      },
      {
        "input": "1 1 1 1 1",
        "expected": "0 0 0 0 0"
      },
      {
        "input": "1 2 3 4 5 6 7",
        "expected": "2 3 4 5 6 7 0"
      },
      {
        "input": "2 1 2 1 2 1",
        "expected": "0 2 0 2 0 0"
      },
      {
        "input": "9 7 5 2 1",
        "expected": "0 0 0 0 0"
      }
    ]
  },
  {
    "id": "s-window",
    "title": "Cửa sổ quá rộng",
    "topic": "Deque đơn điệu",
    "task": "Nhập một dòng gồm ít nhất 5 số nguyên dương. In giá trị lớn nhất của từng cửa sổ dài 3, từ trái qua phải.",
    "code": "a = list(map(int, input().split()))\nfrom collections import deque\nq = deque()\nout = []\nfor i, x in enumerate(a):\n    while q and q[0] < i-3:\n        q.popleft()\n    while q and a[q[-1]] <= x:\n        q.pop()\n    q.append(i)\n    if i >= 3:\n        out.append(a[q[0]])\nprint(*out)",
    "solution": "a = list(map(int, input().split()))\nfrom collections import deque\nq = deque()\nout = []\nfor i, x in enumerate(a):\n    while q and q[0] <= i-3:\n        q.popleft()\n    while q and a[q[-1]] <= x:\n        q.pop()\n    q.append(i)\n    if i >= 2:\n        out.append(a[q[0]])\nprint(*out)",
    "symptom": "3 3 3",
    "hints": [
      "Cửa sổ đầu kết thúc tại đâu?",
      "Chỉ số i−3 đã hết hạn.",
      "In từ chỉ số 2."
    ],
    "why": "Cửa sổ chứa i−2 đến i, nên phải loại chỉ số i−3 và bắt đầu in ngay tại i=2.",
    "tests": [
      {
        "input": "1 2 3 2 2 2",
        "expected": "3 3 3 2"
      },
      {
        "input": "4 2 4 1 3 2",
        "expected": "4 4 4 3"
      },
      {
        "input": "1 1 1 1 1",
        "expected": "1 1 1"
      },
      {
        "input": "9 7 5 2 1",
        "expected": "9 7 5"
      },
      {
        "input": "1 2 3 4 5 6 7",
        "expected": "3 4 5 6 7"
      },
      {
        "input": "2 1 2 1 2 1",
        "expected": "2 2 2 2"
      }
    ]
  },
  {
    "id": "s-heap",
    "title": "Hạng ba thất lạc",
    "topic": "Heap",
    "task": "Nhập một dòng gồm ít nhất 5 số nguyên dương. In số nhỏ thứ ba, tính cả lần lặp.",
    "code": "a = list(map(int, input().split()))\nimport heapq\nh = a[:]\nheapq.heapify(h)\nfor _ in range(1):\n    heapq.heappop(h)\nprint(h[-1])",
    "solution": "a = list(map(int, input().split()))\nimport heapq\nh = a[:]\nheapq.heapify(h)\nfor _ in range(2):\n    heapq.heappop(h)\nprint(h[0])",
    "symptom": "3",
    "hints": [
      "Heap có được sắp xếp hoàn toàn không?",
      "Loại hai số nhỏ nhất.",
      "Đọc gốc của heap còn lại."
    ],
    "why": "Min heap chỉ đảm bảo cực tiểu ở gốc. Sau hai lần lấy, gốc là số nhỏ thứ ba.",
    "tests": [
      {
        "input": "4 2 4 1 3 2",
        "expected": "2"
      },
      {
        "input": "9 7 5 2 1",
        "expected": "5"
      },
      {
        "input": "1 2 3 4 5 6 7",
        "expected": "3"
      },
      {
        "input": "2 1 2 1 2 1",
        "expected": "1"
      },
      {
        "input": "1 2 3 2 2 2",
        "expected": "2"
      },
      {
        "input": "1 1 1 1 1",
        "expected": "1"
      }
    ]
  },
  {
    "id": "s-rank",
    "title": "Hạng bị nhảy",
    "topic": "Nén tọa độ",
    "task": "Nhập một dòng gồm ít nhất 5 số nguyên dương. In hạng tăng từ 1 của từng số. Số bằng nhau có cùng hạng, các hạng liên tiếp.",
    "code": "a = list(map(int, input().split()))\nv = sorted(a)\nrank = {x:i for i,x in enumerate(v, 0)}\nprint(*(rank[x] for x in a))",
    "solution": "a = list(map(int, input().split()))\nv = sorted(set(a))\nrank = {x:i for i,x in enumerate(v, 1)}\nprint(*(rank[x] for x in a))",
    "symptom": "0 4 5 4 4 4",
    "hints": [
      "Thử dãy toàn số bằng nhau.",
      "Loại trùng trước khi đánh hạng.",
      "Bắt đầu đếm từ 1."
    ],
    "why": "Mỗi giá trị phân biệt chiếm đúng một hạng, enumerate cần mốc khởi đầu 1.",
    "tests": [
      {
        "input": "1 2 3 2 2 2",
        "expected": "1 2 3 2 2 2"
      },
      {
        "input": "4 2 4 1 3 2",
        "expected": "4 2 4 1 3 2"
      },
      {
        "input": "1 1 1 1 1",
        "expected": "1 1 1 1 1"
      },
      {
        "input": "9 7 5 2 1",
        "expected": "5 4 3 2 1"
      },
      {
        "input": "1 2 3 4 5 6 7",
        "expected": "1 2 3 4 5 6 7"
      },
      {
        "input": "2 1 2 1 2 1",
        "expected": "2 1 2 1 2 1"
      }
    ]
  },
  {
    "id": "s-mode",
    "title": "Đồng hạng tần số",
    "topic": "Bảng băm",
    "task": "Nhập một dòng gồm ít nhất 5 số nguyên dương. In số xuất hiện nhiều nhất. Nếu hòa chọn số nhỏ nhất.",
    "code": "a = list(map(int, input().split()))\ncount = {}\nfor x in a:\n    count[x] = 0 + 1\nprint(min(count, key=lambda x: (-count[x], -x)))",
    "solution": "a = list(map(int, input().split()))\ncount = {}\nfor x in a:\n    count[x] = count.get(x, 0) + 1\nprint(min(count, key=lambda x: (-count[x], x)))",
    "symptom": "3",
    "hints": [
      "Gặp lại cùng số có tăng bộ đếm?",
      "Lấy số lần cũ từ bảng.",
      "Khi hòa, khóa thứ hai phải tăng."
    ],
    "why": "Cộng dồn tần số rồi lấy khóa nhỏ nhất theo âm tần số và giá trị gốc.",
    "tests": [
      {
        "input": "1 2 3 2 2 2",
        "expected": "2"
      },
      {
        "input": "4 2 4 1 3 2",
        "expected": "2"
      },
      {
        "input": "9 7 5 2 1",
        "expected": "1"
      },
      {
        "input": "1 2 3 4 5 6 7",
        "expected": "1"
      },
      {
        "input": "2 1 2 1 2 1",
        "expected": "1"
      },
      {
        "input": "1 1 1 1 1",
        "expected": "1"
      }
    ]
  },
  {
    "id": "s-pair",
    "title": "Cặp đôi trùng giá trị",
    "topic": "Bảng băm",
    "task": "Nhập một dòng gồm ít nhất 5 số nguyên dương. Đếm cặp vị trí i < j có giá trị bằng nhau.",
    "code": "a = list(map(int, input().split()))\nd = {}\nans = 1\nfor x in a:\n    ans += d.get(x, 0)\n    d[x] = 1\nprint(ans)",
    "solution": "a = list(map(int, input().split()))\nd = {}\nans = 0\nfor x in a:\n    ans += d.get(x, 0)\n    d[x] = d.get(x, 0) + 1\nprint(ans)",
    "symptom": "4",
    "hints": [
      "Ban đầu đã có cặp nào chưa?",
      "Mỗi lần gặp tạo thêm số cặp bằng tần số trước đó.",
      "Tăng bộ đếm thay vì gán lại."
    ],
    "why": "Khởi tạo 0 và lưu đủ số lần gặp giúp đếm mỗi cặp đúng một lần.",
    "tests": [
      {
        "input": "1 2 3 2 2 2",
        "expected": "6"
      },
      {
        "input": "4 2 4 1 3 2",
        "expected": "2"
      },
      {
        "input": "1 1 1 1 1",
        "expected": "10"
      },
      {
        "input": "9 7 5 2 1",
        "expected": "0"
      },
      {
        "input": "1 2 3 4 5 6 7",
        "expected": "0"
      },
      {
        "input": "2 1 2 1 2 1",
        "expected": "6"
      }
    ]
  },
  {
    "id": "s-set",
    "title": "Giao hai nhóm",
    "topic": "Tập hợp",
    "task": "Nhập một dòng gồm ít nhất 5 số nguyên dương. In số giá trị phân biệt xuất hiện cả trong ba phần tử đầu và phần còn lại.",
    "code": "a = list(map(int, input().split()))\nleft = set(a[:3])\nright = set(a[2:])\nprint(len(left | right))",
    "solution": "a = list(map(int, input().split()))\nleft = set(a[:3])\nright = set(a[3:])\nprint(len(left & right))",
    "symptom": "3",
    "hints": [
      "Hai nhóm có chồng vị trí không?",
      "Nhóm sau bắt đầu từ chỉ số 3.",
      "Tìm phần giao."
    ],
    "why": "Cắt tại cùng mốc 3 để không vô tình chia sẻ phần tử. Phép & giữ phần chung.",
    "tests": [
      {
        "input": "1 2 3 2 2 2",
        "expected": "1"
      },
      {
        "input": "4 2 4 1 3 2",
        "expected": "1"
      },
      {
        "input": "9 7 5 2 1",
        "expected": "0"
      },
      {
        "input": "1 2 3 4 5 6 7",
        "expected": "0"
      },
      {
        "input": "1 1 1 1 1",
        "expected": "1"
      },
      {
        "input": "2 1 2 1 2 1",
        "expected": "2"
      }
    ]
  },
  {
    "id": "s-bisect",
    "title": "Ranh giới bằng nhau",
    "topic": "Tìm kiếm nhị phân",
    "task": "Nhập một dòng gồm ít nhất 5 số nguyên dương. Đếm số phần tử thuộc đoạn đóng [2, 4].",
    "code": "a = list(map(int, input().split()))\nfrom bisect import bisect_left, bisect_right\na.sort()\nl = bisect_right(a, 2)\nr = bisect_left(a, 4)\nprint(r-l)",
    "solution": "a = list(map(int, input().split()))\nfrom bisect import bisect_left, bisect_right\na.sort()\nl = bisect_left(a, 2)\nr = bisect_right(a, 4)\nprint(r-l)",
    "symptom": "1",
    "hints": [
      "Thử toàn số 2.",
      "Biên trái phải giữ các số 2.",
      "Biên phải nằm sau toàn bộ số 4."
    ],
    "why": "Lấy vị trí đầu tiên ≥2 và vị trí đầu tiên >4 rồi trừ để giữ cả hai mút.",
    "tests": [
      {
        "input": "1 2 3 2 2 2",
        "expected": "5"
      },
      {
        "input": "4 2 4 1 3 2",
        "expected": "5"
      },
      {
        "input": "9 7 5 2 1",
        "expected": "1"
      },
      {
        "input": "1 2 3 4 5 6 7",
        "expected": "3"
      },
      {
        "input": "2 1 2 1 2 1",
        "expected": "3"
      },
      {
        "input": "1 1 1 1 1",
        "expected": "0"
      }
    ]
  },
  {
    "id": "s-bit",
    "title": "Gốc Fenwick sai",
    "topic": "Fenwick",
    "task": "Nhập một dòng gồm ít nhất 5 số nguyên dương. Dùng Fenwick tính tổng tất cả trừ phần tử cuối.",
    "code": "a = list(map(int, input().split()))\nn = len(a)\nt = [0]*(n+1)\nfor i,x in enumerate(a, 1):\n    while i <= n:\n        t[i] = x\n        i += i & -i\ni = n\ns = 0\nwhile i:\n    s += t[i]\n    i -= i & -i\nprint(s)",
    "solution": "a = list(map(int, input().split()))\nn = len(a)\nt = [0]*(n+1)\nfor i,x in enumerate(a, 1):\n    while i <= n:\n        t[i] += x\n        i += i & -i\ni = n-1\ns = 0\nwhile i:\n    s += t[i]\n    i -= i & -i\nprint(s)",
    "symptom": "4",
    "hints": [
      "Ô cha nhận bao nhiêu lần cập nhật?",
      "Cộng dồn tại từng ô.",
      "Truy vấn tiền tố n−1."
    ],
    "why": "Ô Fenwick lưu tổng một đoạn nên phải cộng dồn. Trừ lowbit khi truy vấn từ n−1.",
    "tests": [
      {
        "input": "1 2 3 2 2 2",
        "expected": "10"
      },
      {
        "input": "4 2 4 1 3 2",
        "expected": "14"
      },
      {
        "input": "1 1 1 1 1",
        "expected": "4"
      },
      {
        "input": "9 7 5 2 1",
        "expected": "23"
      },
      {
        "input": "1 2 3 4 5 6 7",
        "expected": "21"
      },
      {
        "input": "2 1 2 1 2 1",
        "expected": "8"
      }
    ]
  },
  {
    "id": "s-seg",
    "title": "Nút cha tính nhầm",
    "topic": "Segment Tree",
    "task": "Nhập một dòng gồm ít nhất 5 số nguyên dương. Dựng cây phân đoạn và in tổng cả dãy ở gốc.",
    "code": "a = list(map(int, input().split()))\nn = len(a)\nt = [0]*n + a\nfor i in range(n-1, 0, -1):\n    t[i] = t[2*i] - t[2*i+1]\nprint(t[0])",
    "solution": "a = list(map(int, input().split()))\nn = len(a)\nt = [0]*n + a\nfor i in range(n-1, 0, -1):\n    t[i] = t[2*i] + t[2*i+1]\nprint(t[1])",
    "symptom": "0",
    "hints": [
      "Nút cha bao trùm cả hai con.",
      "Ghép bằng phép cộng.",
      "Gốc đánh số 1."
    ],
    "why": "Các lá bắt đầu tại n. Dựng tổng từ dưới lên và đọc gốc tại 1.",
    "tests": [
      {
        "input": "1 2 3 2 2 2",
        "expected": "12"
      },
      {
        "input": "4 2 4 1 3 2",
        "expected": "16"
      },
      {
        "input": "1 1 1 1 1",
        "expected": "5"
      },
      {
        "input": "9 7 5 2 1",
        "expected": "24"
      },
      {
        "input": "1 2 3 4 5 6 7",
        "expected": "28"
      },
      {
        "input": "2 1 2 1 2 1",
        "expected": "9"
      }
    ]
  },
  {
    "id": "s-sparse",
    "title": "Hai đoạn phủ sai",
    "topic": "Sparse Table",
    "task": "Nhập một dòng gồm ít nhất 5 số nguyên dương. Dùng các khối độ dài 4 tìm cực tiểu của năm phần tử đầu.",
    "code": "a = list(map(int, input().split()))\nb = [min(x,y) for x,y in zip(a,a[1:])]\nc = [min(x,y) for x,y in zip(b,b[1:])]\nprint(max(c[0], c[1]))",
    "solution": "a = list(map(int, input().split()))\nb = [min(x,y) for x,y in zip(a,a[1:])]\nc = [min(x,y) for x,y in zip(b,b[2:])]\nprint(min(c[0], c[1]))",
    "symptom": "2",
    "hints": [
      "b chứa khối dài 2.",
      "Ghép hai khối cách nhau 2 vị trí.",
      "Lấy min của hai khối chồng lấn."
    ],
    "why": "Khối dài 4 ghép từ hai nửa dài 2. Min cho phép phủ trùng mà không đổi kết quả.",
    "tests": [
      {
        "input": "1 2 3 2 2 2",
        "expected": "1"
      },
      {
        "input": "4 2 4 1 3 2",
        "expected": "1"
      },
      {
        "input": "9 7 5 2 1",
        "expected": "1"
      },
      {
        "input": "1 2 3 4 5 6 7",
        "expected": "1"
      },
      {
        "input": "1 1 1 1 1",
        "expected": "1"
      },
      {
        "input": "2 1 2 1 2 1",
        "expected": "1"
      }
    ]
  },
  {
    "id": "s-distinct",
    "title": "Đoạn không lặp",
    "topic": "Hai con trỏ",
    "task": "Nhập một dòng gồm ít nhất 5 số nguyên dương. In độ dài đoạn liên tiếp dài nhất không lặp giá trị.",
    "code": "a = list(map(int, input().split()))\nlast = {}\nl = best = 0\nfor i,x in enumerate(a):\n    if x in last:\n        l = last[x]\n    last[x] = i\n    best = max(best, i-l)\nprint(best)",
    "solution": "a = list(map(int, input().split()))\nlast = {}\nl = best = 0\nfor i,x in enumerate(a):\n    if x in last:\n        l = max(l, last[x]+1)\n    last[x] = i\n    best = max(best, i-l+1)\nprint(best)",
    "symptom": "2",
    "hints": [
      "Con trỏ trái có thể lùi không?",
      "Vượt qua lần gặp trước nhưng không lùi.",
      "Đoạn đóng phải cộng 1 vào độ dài."
    ],
    "why": "Biên trái tăng tới ít nhất một vị trí sau bản sao trước. Độ dài tính cả hai đầu.",
    "tests": [
      {
        "input": "1 2 3 2 2 2",
        "expected": "3"
      },
      {
        "input": "9 7 5 2 1",
        "expected": "5"
      },
      {
        "input": "1 2 3 4 5 6 7",
        "expected": "7"
      },
      {
        "input": "4 2 4 1 3 2",
        "expected": "4"
      },
      {
        "input": "1 1 1 1 1",
        "expected": "1"
      },
      {
        "input": "2 1 2 1 2 1",
        "expected": "2"
      }
    ]
  },
  {
    "id": "s-inv",
    "title": "Nghịch thế giả",
    "topic": "Danh sách có thứ tự",
    "task": "Nhập một dòng gồm ít nhất 5 số nguyên dương. Đếm cặp i < j với a[i] > a[j].",
    "code": "a = list(map(int, input().split()))\nfrom bisect import insort, bisect_left, bisect_right\ns = []\nans = 0\nfor x in a:\n    ans += len(s) - bisect_left(s,x)\n    s.append(x)\nprint(ans)",
    "solution": "a = list(map(int, input().split()))\nfrom bisect import insort, bisect_left, bisect_right\ns = []\nans = 0\nfor x in a:\n    ans += len(s) - bisect_right(s,x)\n    insort(s,x)\nprint(ans)",
    "symptom": "9",
    "hints": [
      "Các số bằng nhau không tạo nghịch thế.",
      "Tìm vị trí sau nhóm bằng x.",
      "Giữ danh sách luôn tăng không nghiêm ngặt."
    ],
    "why": "bisect_right loại cả các phần tử bằng x. insort giữ điều kiện có thứ tự cho lần tìm kế tiếp.",
    "tests": [
      {
        "input": "1 2 3 2 2 2",
        "expected": "3"
      },
      {
        "input": "4 2 4 1 3 2",
        "expected": "9"
      },
      {
        "input": "1 1 1 1 1",
        "expected": "0"
      },
      {
        "input": "2 1 2 1 2 1",
        "expected": "6"
      },
      {
        "input": "9 7 5 2 1",
        "expected": "10"
      },
      {
        "input": "1 2 3 4 5 6 7",
        "expected": "0"
      }
    ]
  },
  {
    "id": "s-merge",
    "title": "Nối dây tốn phí",
    "topic": "Hàng đợi ưu tiên",
    "task": "Nhập một dòng gồm ít nhất 5 số nguyên dương. Mỗi lần nối hai dây tốn tổng độ dài của chúng. In chi phí nhỏ nhất để nối hết dãy dây.",
    "code": "a = list(map(int, input().split()))\nimport heapq\nheapq.heapify(a)\ncost = 0\nwhile len(a) > 1:\n    x = heapq.heappop(a)\n    y = heapq.heappop(a)\n    cost = x+y\n    heapq.heappush(a,y)\nprint(cost)",
    "solution": "a = list(map(int, input().split()))\nimport heapq\nheapq.heapify(a)\ncost = 0\nwhile len(a) > 1:\n    x = heapq.heappop(a)\n    y = heapq.heappop(a)\n    cost += x+y\n    heapq.heappush(a,x+y)\nprint(cost)",
    "symptom": "5",
    "hints": [
      "Dây mới dài bao nhiêu?",
      "Đưa tổng hai độ dài về heap.",
      "Cộng chi phí mọi lần nối."
    ],
    "why": "Ghép hai dây ngắn nhất và đưa dây mới trở lại. Mỗi lần ghép đều đóng góp chi phí.",
    "tests": [
      {
        "input": "1 2 3 2 2 2",
        "expected": "31"
      },
      {
        "input": "4 2 4 1 3 2",
        "expected": "40"
      },
      {
        "input": "1 1 1 1 1",
        "expected": "12"
      },
      {
        "input": "9 7 5 2 1",
        "expected": "50"
      },
      {
        "input": "1 2 3 4 5 6 7",
        "expected": "74"
      },
      {
        "input": "2 1 2 1 2 1",
        "expected": "23"
      }
    ]
  },
  {
    "id": "s-balance",
    "title": "Hai nửa cân bằng",
    "topic": "Tổng tích lũy",
    "task": "Nhập một dòng gồm ít nhất 5 số nguyên dương. In số cách cắt dãy thành hai đoạn không rỗng có tổng bằng nhau.",
    "code": "a = list(map(int, input().split()))\ntotal = sum(a)\ns = ans = 0\nfor x in a[:-1]:\n    s = x\n    if s == total:\n        ans += 1\nprint(ans)",
    "solution": "a = list(map(int, input().split()))\ntotal = sum(a)\ns = ans = 0\nfor x in a[:-1]:\n    s += x\n    if 2*s == total:\n        ans += 1\nprint(ans)",
    "symptom": "0",
    "hints": [
      "Mỗi điểm cắt có tổng bên trái nào?",
      "Cộng dồn thay vì ghi đè.",
      "Tổng trái bằng một nửa tổng chung."
    ],
    "why": "Tại mỗi điểm cắt, tổng phải là total−s. Do đó điều kiện cân bằng là 2s bằng total.",
    "tests": [
      {
        "input": "1 2 3 2 2 2",
        "expected": "1"
      },
      {
        "input": "4 2 4 1 3 2",
        "expected": "0"
      },
      {
        "input": "1 1 1 1 1",
        "expected": "0"
      },
      {
        "input": "9 7 5 2 1",
        "expected": "0"
      },
      {
        "input": "1 2 3 4 5 6 7",
        "expected": "0"
      },
      {
        "input": "2 1 2 1 2 1",
        "expected": "0"
      }
    ]
  }
];
