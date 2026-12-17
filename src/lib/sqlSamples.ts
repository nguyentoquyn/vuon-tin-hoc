type Task = {title:string; prompt:string; hint:string; sql:string};
type Sample = {name:string; setup:string; tables:string[]; tasks:Task[]};

export const databases: Sample[] = [
  {
    name:"Hội thi Tin học",
    tables:["hoc_sinh","vong_thi","ket_qua"],
    setup:`CREATE TABLE hoc_sinh (
  ma_hs INTEGER PRIMARY KEY, ten TEXT NOT NULL, lop TEXT NOT NULL
);
CREATE TABLE vong_thi (
  ma_vong INTEGER PRIMARY KEY, chu_de TEXT NOT NULL
);
CREATE TABLE ket_qua (
  ma_hs INTEGER REFERENCES hoc_sinh(ma_hs),
  ma_vong INTEGER REFERENCES vong_thi(ma_vong),
  diem INTEGER NOT NULL CHECK (diem BETWEEN 0 AND 100),
  PRIMARY KEY (ma_hs, ma_vong)
);
INSERT INTO hoc_sinh VALUES
  (1,'An','10A'),(2,'Bình','10B'),(3,'Chi','10A'),
  (4,'Duy','11A'),(5,'Hà','10B'),(6,'Khoa','11A');
INSERT INTO vong_thi VALUES (1,'Python'),(2,'Thuật toán'),(3,'SQL');
INSERT INTO ket_qua VALUES
  (1,1,85),(1,2,70),(1,3,95),(2,1,90),(2,2,80),
  (3,1,95),(3,2,90),(3,3,100),(4,1,72),(4,2,86),(4,3,85),
  (5,1,85),(5,2,70),(6,1,60);`,
    tasks:[
      {title:"Danh sách dự thi",prompt:"Liệt kê tên và lớp của từng bạn theo mã học sinh tăng dần.",
        hint:"Chọn hai cột từ hoc_sinh và sắp xếp theo ma_hs.",
        sql:`SELECT ten, lop
FROM hoc_sinh
ORDER BY ma_hs;`},
      {title:"Tìm đồng đội",prompt:"Lấy mã và tên các bạn lớp 10B theo mã tăng dần.",
        hint:"WHERE lọc theo lớp. Giá trị văn bản nằm trong dấu nháy đơn.",
        sql:`SELECT ma_hs, ten
FROM hoc_sinh
WHERE lop = '10B'
ORDER BY ma_hs;`},
      {title:"Ba điểm cao nhất",prompt:"Lấy mã học sinh và điểm của ba bạn dẫn đầu vòng 1. Nếu bằng điểm, ưu tiên mã nhỏ hơn.",
        hint:"Dùng DESC cho điểm và LIMIT để giữ ba dòng.",
        sql:`SELECT ma_hs, diem
FROM ket_qua
WHERE ma_vong = 1
ORDER BY diem DESC, ma_hs
LIMIT 3;`},
      {title:"Bảng điểm SQL",prompt:"Hiện tên, chủ đề và điểm của các bạn đã thi SQL. Xếp điểm giảm dần, sau đó theo mã học sinh tăng dần.",
        hint:"Nối ket_qua với hoc_sinh và vong_thi qua hai khóa ngoại.",
        sql:`SELECT h.ten, v.chu_de, k.diem
FROM ket_qua AS k
JOIN hoc_sinh AS h ON h.ma_hs = k.ma_hs
JOIN vong_thi AS v ON v.ma_vong = k.ma_vong
WHERE v.chu_de = 'SQL'
ORDER BY k.diem DESC, h.ma_hs;`},
      {title:"Hoàn thành cả ba vòng",prompt:"Hiện tên và tổng điểm của những bạn có đủ ba kết quả. Xếp tổng điểm giảm dần, rồi mã tăng dần.",
        hint:"Gom theo học sinh, sau đó dùng HAVING để lọc nhóm có đủ ba dòng.",
        sql:`SELECT h.ten, SUM(k.diem) AS tong
FROM hoc_sinh AS h
JOIN ket_qua AS k ON k.ma_hs = h.ma_hs
GROUP BY h.ma_hs, h.ten
HAVING COUNT(*) = 3
ORDER BY tong DESC, h.ma_hs;`},
      {title:"Vượt trung bình vòng thi",prompt:"Tìm mã học sinh, mã vòng và điểm của từng lượt thi cao hơn điểm trung bình chính vòng đó. Xếp theo mã vòng rồi mã học sinh tăng dần.",
        hint:"Trong truy vấn con tính AVG, so sánh mã vòng bên trong với mã vòng của dòng đang xét.",
        sql:`SELECT k.ma_hs, k.ma_vong, k.diem
FROM ket_qua AS k
WHERE k.diem > (
  SELECT AVG(x.diem) FROM ket_qua AS x
  WHERE x.ma_vong = k.ma_vong
)
ORDER BY k.ma_vong, k.ma_hs;`}
    ]
  },
  {
    name:"Thư viện xanh",
    tables:["sach","ban_doc","muon","ThanhVien"],
    setup:`CREATE TABLE sach (
  ma_sach INTEGER PRIMARY KEY, tua TEXT NOT NULL, the_loai TEXT NOT NULL,
  so_trang INTEGER NOT NULL CHECK (so_trang > 0)
);
CREATE TABLE ThanhVien (
  ma_ban INTEGER PRIMARY KEY REFERENCES ban_doc(ma_ban), ten TEXT NOT NULL, ngay_dang_ky TEXT NOT NULL
);
CREATE TABLE ban_doc (
  ma_ban INTEGER PRIMARY KEY, ten TEXT NOT NULL
);
CREATE TABLE muon (
  ma_phieu INTEGER PRIMARY KEY,
  ma_ban INTEGER NOT NULL REFERENCES ban_doc(ma_ban),
  ma_sach INTEGER NOT NULL REFERENCES sach(ma_sach),
  ngay_muon TEXT NOT NULL, ngay_tra TEXT
);
INSERT INTO sach VALUES
  (1,'Bí mật sao Hỏa','Khoa học',168),(2,'Lập trình với Bíp','Tin học',248),
  (3,'Rừng kể chuyện','Văn học',200),(4,'Giải đố thuật toán','Tin học',312),
  (5,'Một ngày dưới biển','Khoa học',112),(6,'Thành phố mây','Văn học',204);
INSERT INTO ban_doc VALUES (1,'Linh'),(2,'Minh'),(3,'Phương'),(4,'Tuấn');
INSERT INTO ThanhVien VALUES
  (1,'Linh','2026-02-28'),(2,'Minh','2026-03-01'),(3,'Phương','2026-01-20'),(4,'Tuấn','2026-04-01');
INSERT INTO muon VALUES
  (1,1,2,'2026-09-01','2026-09-05'),(2,2,3,'2026-09-02','2026-09-04'),
  (3,3,1,'2026-09-03','2026-09-06'),(4,2,2,'2026-09-06','2026-09-08'),
  (5,1,4,'2026-09-07',NULL),(6,3,2,'2026-09-09',NULL),
  (7,2,1,'2026-09-10',NULL);`,
    tasks:[
      {title:"Kệ sách",prompt:"Hiện tựa và thể loại sách theo mã sách tăng dần.",
        hint:"Bảng sach có hai cột tua và the_loai.",
        sql:`SELECT tua, the_loai
FROM sach
ORDER BY ma_sach;`},
      {title:"Góc công nghệ",prompt:"Tìm các tựa thuộc thể loại Tin học theo mã sách tăng dần.",
        hint:"Dùng WHERE với chuỗi 'Tin học'.",
        sql:`SELECT tua
FROM sach
WHERE the_loai = 'Tin học'
ORDER BY ma_sach;`},
      {title:"Phiếu chưa trả",prompt:"Liệt kê mã phiếu và ngày mượn của các lượt chưa trả sách, từ cũ đến mới.",
        hint:"Ngày trả còn trống được lưu là NULL. Kiểm tra bằng IS NULL.",
        sql:`SELECT ma_phieu, ngay_muon
FROM muon
WHERE ngay_tra IS NULL
ORDER BY ngay_muon, ma_phieu;`},
      {title:"Nhắc trả sách",prompt:"Hiện tên bạn đọc và tựa sách đang mượn theo mã phiếu tăng dần.",
        hint:"Nối ba bảng qua ma_ban và ma_sach, rồi lọc phiếu chưa trả.",
        sql:`SELECT b.ten, s.tua
FROM muon AS m
JOIN ban_doc AS b ON b.ma_ban = m.ma_ban
JOIN sach AS s ON s.ma_sach = m.ma_sach
WHERE m.ngay_tra IS NULL
ORDER BY m.ma_phieu;`},
      {title:"Thống kê lượt đọc",prompt:"Hiện tên và số lượt mượn của từng bạn, kể cả bạn chưa mượn. Xếp số lượt giảm dần, rồi mã bạn tăng dần.",
        hint:"LEFT JOIN giữ mọi bạn đọc. COUNT(ma_phieu) bỏ qua NULL.",
        sql:`SELECT b.ten, COUNT(m.ma_phieu) AS luot
FROM ban_doc AS b
LEFT JOIN muon AS m ON m.ma_ban = b.ma_ban
GROUP BY b.ma_ban, b.ten
ORDER BY luot DESC, b.ma_ban;`},
      {title:"Sách chờ khám phá",prompt:"Tìm tựa sách chưa từng xuất hiện trên phiếu mượn, theo mã sách tăng dần.",
        hint:"NOT EXISTS kiểm tra xem có phiếu nào khớp với sách đang xét hay không.",
        sql:`SELECT s.tua
FROM sach AS s
WHERE NOT EXISTS (
  SELECT 1 FROM muon AS m
  WHERE m.ma_sach = s.ma_sach
)
ORDER BY s.ma_sach;`},
      {title:"Thành viên đăng ký sớm",prompt:"Sau ví dụ lọc sách trên 200 trang, hãy đổi truy vấn để liệt kê tên thành viên đăng ký trước 01/03/2026 theo ngày đăng ký tăng dần.",
        hint:"Lọc ngay_dang_ky trong bảng ThanhVien. Ngày có dạng YYYY-MM-DD.",
        sql:"SELECT ten FROM ThanhVien WHERE ngay_dang_ky < '2026-03-01' ORDER BY ngay_dang_ky ASC;"}
    ]
  },
  {
    name:"Gian hàng gây quỹ",
    tables:["san_pham","don_hang","chi_tiet"],
    setup:`CREATE TABLE san_pham (
  ma_sp INTEGER PRIMARY KEY, ten TEXT NOT NULL, gia INTEGER NOT NULL CHECK (gia > 0)
);
CREATE TABLE don_hang (
  ma_don INTEGER PRIMARY KEY, lop TEXT NOT NULL
);
CREATE TABLE chi_tiet (
  ma_don INTEGER REFERENCES don_hang(ma_don),
  ma_sp INTEGER REFERENCES san_pham(ma_sp),
  so_luong INTEGER NOT NULL CHECK (so_luong > 0),
  PRIMARY KEY (ma_don, ma_sp)
);
INSERT INTO san_pham VALUES
  (1,'Bút chì',5000),(2,'Sổ tay',18000),(3,'Túi vải',35000),
  (4,'Nhãn dán',3000),(5,'Thiệp',9000);
INSERT INTO don_hang VALUES (1,'10A'),(2,'11B'),(3,'10A'),(4,'12C');
INSERT INTO chi_tiet VALUES
  (1,1,4),(1,2,2),(2,2,1),(2,4,10),(3,3,2),
  (3,5,1),(4,1,3),(4,4,6),(4,5,3);`,
    tasks:[
      {title:"Bảng giá",prompt:"In tên và giá bán theo đồng của từng sản phẩm theo mã tăng dần.",
        hint:"Tra tên và giá trong bảng san_pham.",
        sql:`SELECT ten, gia
FROM san_pham
ORDER BY ma_sp;`},
      {title:"Quà dưới 10 nghìn",prompt:"Tìm tên và giá các món dưới 10.000 đồng. Xếp từ rẻ đến đắt.",
        hint:"Viết số nguyên 10000, không thêm dấu phân cách hàng nghìn.",
        sql:`SELECT ten, gia
FROM san_pham
WHERE gia < 10000
ORDER BY gia, ma_sp;`},
      {title:"Gói quà đôi",prompt:"Hiện tên và số tiền phải trả nếu mua hai món cùng loại, theo mã sản phẩm tăng dần.",
        hint:"Nhân giá với 2 ngay trong SELECT và dùng AS để đặt tên cột.",
        sql:`SELECT ten, gia * 2 AS gia_doi
FROM san_pham
ORDER BY ma_sp;`},
      {title:"Hóa đơn đầu tiên",prompt:"Với đơn số 1, hiện tên món, số lượng và thành tiền từng món theo mã sản phẩm tăng dần.",
        hint:"Nối qua ma_sp và lấy số lượng nhân đơn giá.",
        sql:`SELECT s.ten, c.so_luong, c.so_luong * s.gia AS tien
FROM chi_tiet AS c
JOIN san_pham AS s ON s.ma_sp = c.ma_sp
WHERE c.ma_don = 1
ORDER BY c.ma_sp;`},
      {title:"Đóng góp từng lớp",prompt:"Tính tổng tiền đặt hàng của mỗi lớp. Hiện lớp và tổng tiền giảm dần, nếu bằng nhau thì xếp theo tên lớp.",
        hint:"Nối cả ba bảng. Một lớp có thể có nhiều đơn, nên gom theo lop.",
        sql:`SELECT d.lop, SUM(c.so_luong * s.gia) AS tong
FROM don_hang AS d
JOIN chi_tiet AS c ON c.ma_don = d.ma_don
JOIN san_pham AS s ON s.ma_sp = c.ma_sp
GROUP BY d.lop
ORDER BY tong DESC, d.lop;`},
      {title:"Đơn hàng lớn",prompt:"Hiện mã đơn và tổng tiền của các đơn có giá trị cao hơn trung bình tất cả các đơn. Xếp theo mã đơn tăng dần.",
        hint:"Dùng WITH tính tổng từng đơn, sau đó lấy AVG trên các tổng này.",
        sql:`WITH hoa_don AS (
  SELECT c.ma_don, SUM(c.so_luong * s.gia) AS tong
  FROM chi_tiet AS c
  JOIN san_pham AS s ON s.ma_sp = c.ma_sp
  GROUP BY c.ma_don
)
SELECT ma_don, tong FROM hoa_don
WHERE tong > (SELECT AVG(tong) FROM hoa_don)
ORDER BY ma_don;`}
    ]
  }
];
