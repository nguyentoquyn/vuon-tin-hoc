import type { SchoolBook } from "./schoolBook.ts";

// Page numbers are the printed lesson starts in each linked Kết nối tri thức
// contents list. The last lesson stops before the glossary, not the back cover.
type Lesson = [number: string, title: string, page: number, ...slugs: string[]];
const tasks: Record<string, string> = {
  "6-12": "Lập bảng theo dõi số sách mượn gồm ba cột Tên bạn, Thứ hai, Thứ ba. An mượn lần lượt 2 và 3 cuốn, Bình mượn 1 và 4 cuốn. Kiểm tra xem bảng có một hàng tiêu đề, hai hàng dữ liệu và tổng số sách mượn thứ ba là 7 cuốn hay chưa.",
  "6-13": "Gõ câu “An trồng hoa và Mai tưới hoa.” Tìm từ “hoa” rồi thay tất cả bằng “rau”. Nếu công cụ báo hai lần thay và câu trở thành “An trồng rau và Mai tưới rau.” thì em đã làm đúng.",
  "8-9a": "Tạo tài liệu hai trang. Đặt tên câu lạc bộ ở đầu trang và chèn số trang tự động ở chân trang. Thêm trang thứ ba rồi kiểm tra tên xuất hiện trên cả ba trang và số trang lần lượt là 1, 2, 3.",
  "9-11a": "Nhập lần lượt Sách, Bút, Sách vào A2:A4 và 20, 5, 15 vào B2:B4. Dùng SUMIF tính tổng tiền mua Sách theo nghìn đồng. Kết quả phải là 35. Đổi Bút thành Sách để kiểm tra tổng tự cập nhật thành 40.",
};

function book(grade: number, source: string, glossary: number, chapters: [string, Lesson[]][]): SchoolBook {
  const pages = chapters.flatMap(([, lessons]) => lessons.map(([, , page]) => page));
  const ends = new Map(pages.map((page, i) => [page, (pages[i + 1] ?? glossary) - 1]));
  return {
    id: "tin-" + grade,
    grade,
    title: "Tin học " + grade,
    source,
    note: "Số trang theo mục lục Kết nối tri thức trên SGKAI. Các bài liên kết là học liệu bổ trợ, có thể thuộc lớp khác.",
    chapters: chapters.map(([title, rows], i) => ({
      title: `Chủ đề ${i + 1}. ${title}`,
      lessons: rows.map(([number, title, page, ...slugs]) => ({
        number, title, page, endPage: ends.get(page), slugs,
        task: tasks[`${grade}-${number}`],
      })),
    })),
  };
}

const computers = "Máy tính và cộng đồng";
const information = "Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin";
const ethics = "Đạo đức, pháp luật và văn hoá trong môi trường số";
const applications = "Ứng dụng tin học";
const problems = "Giải quyết vấn đề với sự trợ giúp của máy tính";
const careers = "Hướng nghiệp với Tin học";

export const middleBooks: SchoolBook[] = [
  book(6, "https://sgkai.app/sach/sgk-tin-hoc-6-4699918592", 75, [
    [computers, [
      ["1", "Thông tin và dữ liệu", 5, "du-lieu-va-thong-tin-khac-nhau"],
      ["2", "Xử lí thông tin", 8, "du-lieu-vao-ra-may-tinh", "thanh-phan-may-tinh"],
      ["3", "Thông tin trong máy tính", 12, "don-vi-dung-luong-du-lieu", "doi-thap-phan-sang-nhi-phan"],
    ]],
    ["Mạng máy tính và Internet", [
      ["4", "Mạng máy tính", 16, "mang-noi-bo-va-wifi"],
      ["5", "Internet", 20, "mang-lan-wan-va-duong-truyen"],
    ]],
    [information, [
      ["6", "Mạng thông tin toàn cầu", 23, "web-trang-web-va-trinh-duyet"],
      ["7", "Tìm kiếm thông tin trên Internet", 28, "tim-kiem-thong-tin-truc-tuyen", "tim-kiem-thong-tin-co-toan-tu"],
      ["8", "Thư điện tử", 32, "thu-dien-tu-va-tep-dinh-kem", "email-cc-bcc-va-tra-loi-tat-ca"],
    ]],
    [ethics, [
      ["9", "An toàn thông tin trên Internet", 37, "bao-ve-tai-khoan-va-thong-tin-ca-nhan", "kiem-tra-tin-nhan-dang-ngo"],
    ]],
    [applications, [
      ["10", "Sơ đồ tư duy", 42, "so-do-tu-duy-cho-viec-hoc"],
      ["11", "Định dạng văn bản", 48, "thud10-lap-dan-y-va-style-van-ban"],
      ["12", "Trình bày thông tin ở dạng bảng", 53],
      ["13", "Thực hành tìm kiếm và thay thế", 58],
      ["14", "Thực hành hoàn thiện sổ lưu niệm", 61, "thud10-trinh-bay-anh-trong-van-ban", "xin-phep-truoc-khi-chia-se-anh"],
    ]],
    [problems, [
      ["15", "Thuật toán", 63, "thuat-toan"],
      ["16", "Các cấu trúc điều khiển", 67, "neu-thi-trong-lap-trinh", "so-do-khoi-vong-lap"],
      ["17", "Chương trình máy tính", 71, "lap-trinh-truc-quan"],
    ]],
  ]),
  book(7, "https://sgkai.app/sach/sgk-tin-hoc-7-4700056620", 83, [
    [computers, [
      ["1", "Thiết bị vào – ra", 5, "du-lieu-vao-ra-may-tinh", "chon-dau-vao-va-dau-ra-am-thanh"],
      ["2", "Phần mềm máy tính", 10, "he-dieu-hanh-va-phan-mem-ung-dung"],
      ["3", "Quản lí dữ liệu trong máy tính", 13, "duong-dan-va-cay-thu-muc", "sao-luu-va-khoi-phuc-du-lieu"],
    ]],
    [information, [
      ["4", "Mạng xã hội và các kênh trao đổi thông tin trên Internet", 18, "mang-xa-hoi-va-kenh-trao-doi"],
    ]],
    [ethics, [
      ["5", "Ứng xử trên mạng", 23, "giao-tiep-ton-trong-va-bat-nat-truc-tuyen", "dang-dinh-chinh-cho-thong-tin-da-chia-se"],
    ]],
    [applications, [
      ["6", "Làm quen với phần mềm bảng tính", 28, "thud10-bang-du-lieu-co-cau-truc"],
      ["7", "Tính toán tự động trên bảng tính", 34, "thud10-du-toan-voi-ham-if"],
      ["8", "Công cụ hỗ trợ tính toán", 39, "thud10-thong-ke-va-chon-phuong-an"],
      ["9", "Trình bày bảng tính", 45, "thud10-ham-thoi-gian-va-xuat-bao-gia"],
      ["10", "Hoàn thiện bảng tính", 51, "thud10-kiem-thu-va-dong-goi-bang-tinh"],
      ["11", "Tạo bài trình chiếu", 55, "ke-chuyen-bang-trinh-chieu"],
      ["12", "Định dạng đối tượng trên trang chiếu", 61, "thud10-hinh-khoi-va-hop-van-ban"],
      ["13", "Thực hành hoàn thiện bài trình chiếu", 68, "thud10-y-tuong-va-slide-master", "thud10-chen-video-vao-trinh-chieu"],
    ]],
    [problems, [
      ["14", "Thuật toán tìm kiếm tuần tự", 71, "tim-kiem", "tim-tat-ca-vi-tri"],
      ["15", "Thuật toán tìm kiếm nhị phân", 74, "tim-kiem", "tim-kiem-nhi-phan-khong-thay"],
      ["16", "Thuật toán sắp xếp", 78, "sap-xep-noi-bot", "sap-xep-chon", "sap-xep-chen-bang-tay"],
    ]],
  ]),
  book(8, "https://sgkai.app/sach/sgk-tin-hoc-8-4700157933", 95, [
    [computers, [
      ["1", "Lược sử công cụ tính toán", 5, "lich-su-phat-trien-may-tinh", "phan-loai-cac-loai-moc-trong-lich-su-may-tinh"],
    ]],
    [information, [
      ["2", "Thông tin trong môi trường số", 10, "dau-vet-so-va-metadata"],
      ["3", "Thực hành khai thác thông tin số", 14, "tim-kiem-thong-tin-co-toan-tu", "kiem-tra-do-tin-cay-nguon-tin"],
    ]],
    [ethics, [
      ["4", "Đạo đức và văn hoá khi sử dụng công nghệ số", 18, "ban-quyen-va-ghi-nguon", "xin-phep-khi-ghi-hinh-va-ghi-am"],
    ]],
    [applications, [
      ["5", "Giải quyết bài toán thực tế bằng bảng tính", 21, "thud10-du-toan-voi-ham-if"],
      ["6", "Sắp xếp và lọc dữ liệu", 27, "thud10-bang-du-lieu-co-cau-truc", "xep-theo-khoa-chinh-va-khoa-phu"],
      ["7", "Trình bày dữ liệu bằng biểu đồ", 32, "tao-bieu-do-tu-bang-dem-du-lieu", "doc-bieu-do-cot-chong-va-co-cau"],
      ["8a", "Danh sách và hình ảnh trong văn bản", 36, "thud10-trinh-bay-anh-trong-van-ban"],
      ["9a", "Tạo đầu trang, chân trang cho văn bản", 42],
      ["10a", "Định dạng nâng cao cho trang chiếu", 46, "thud10-hinh-khoi-va-hop-van-ban"],
      ["11a", "Tạo bài trình chiếu từ bản mẫu", 51, "thud10-y-tuong-va-slide-master"],
      ["8b", "Phần mềm chỉnh sửa ảnh", 56, "an-tung-phan-anh-bang-mat-na-lop"],
      ["9b", "Thay đổi khung hình và kích thước ảnh", 62, "cat-xoay-va-doi-kich-thuoc-anh"],
      ["10b", "Thêm văn bản và hiệu ứng cho ảnh", 66, "dat-bong-do-thong-nhat-voi-huong-anh-sang"],
      ["11b", "Thực hành tổng hợp về chỉnh sửa ảnh", 70, "chinh-phoi-canh-anh-tai-lieu-bang-bon-goc", "an-tung-phan-anh-bang-mat-na-lop"],
    ]],
    [problems, [
      ["12", "Từ thuật toán đến chương trình", 73, "thuat-toan", "lap-trinh-truc-quan"],
      ["13", "Biểu diễn dữ liệu", 76, "doi-chieu-kieu-so-va-kieu-chuoi-trong-bieu-thuc", "bien-toan-cuc-va-rieng-tung-nhan-vat-scratch"],
      ["14", "Cấu trúc điều khiển", 80, "dieu-khien-truc-quan", "ket-hop-dieu-kien-logic"],
      ["15", "Gỡ lỗi", 86, "ba-loai-loi-lap-trinh", "go-loi-bang-bang-truy-vet"],
    ]],
    [careers, [
      ["16", "Tin học với nghề nghiệp", 91, "tim-hieu-nghe-phat-trien-phan-mem", "tim-hieu-nghe-thiet-ke-do-hoa"],
    ]],
  ]),
  book(9, "https://sgkai.app/sach/sgk-tin-hoc-9-4700233123", 91, [
    [computers, [
      ["1", "Thế giới kĩ thuật số", 5, "bo-xu-ly-trong-thiet-bi-hang-ngay"],
    ]],
    [information, [
      ["2", "Thông tin trong giải quyết vấn đề", 9, "chat-luong-thong-tin-khi-ra-quyet-dinh"],
      ["3", "Thực hành đánh giá chất lượng thông tin", 12, "kiem-tra-do-tin-cay-nguon-tin", "truy-vet-nguon-goc-du-lieu"],
    ]],
    [ethics, [
      ["4", "Một số vấn đề pháp lí khi sử dụng dịch vụ Internet", 15, "ban-quyen-va-ghi-nguon", "du-lieu-mo-va-quyen-tai-su-dung"],
    ]],
    [applications, [
      ["5", "Tìm hiểu phần mềm mô phỏng", 20, "mo-phong-la-ban-do-don-gian-cua-the-gioi", "mo-phong"],
      ["6", "Thực hành khai thác phần mềm mô phỏng", 23, "thu-nghiem-mo-phong-thay-doi-mot-dieu", "mo-phong-hang-doi-phuc-vu"],
      ["7", "Trình bày thông tin để trao đổi và hợp tác", 27, "ke-chuyen-bang-trinh-chieu", "quyen-truy-cap-khi-chia-se-tep"],
      ["8", "Thực hành trình bày thông tin bằng công cụ trực quan", 30, "so-do-tu-duy-cho-viec-hoc", "thud10-chen-video-vao-trinh-chieu"],
      ["9a", "Sử dụng công cụ xác thực dữ liệu", 34, "rang-buoc-du-lieu-va-gia-tri-hop-le"],
      ["10a", "Sử dụng hàm COUNTIF", 41, "thud10-thong-ke-va-chon-phuong-an"],
      ["11a", "Sử dụng hàm SUMIF", 45],
      ["12a", "Sử dụng hàm IF", 48, "thud10-du-toan-voi-ham-if"],
      ["13a", "Hoàn thiện bảng tính quản lí tài chính gia đình", 52, "a6-g10-bang-tinh-du-toan-nhieu-dieu-kien", "thud10-kiem-thu-va-dong-goi-bang-tinh"],
      ["9b", "Các chức năng chính của phần mềm làm video", 55, "bien-tap-video-tren-dong-thoi-gian"],
      ["10b", "Chuẩn bị dữ liệu và dựng video", 60, "so-khung-hinh-va-thoi-luong-video", "can-loi-dan-voi-moc-hinh-trong-video"],
      ["11b", "Thực hành dựng video theo kịch bản", 65, "bien-tap-video-tren-dong-thoi-gian", "lap-moc-chuong-cho-video-huong-dan"],
      ["12b", "Hoàn thành việc dựng video", 69, "phu-de-va-ban-ghi-noi-dung-video", "can-nhac-nen-duoi-loi-noi-theo-doan"],
      ["13b", "Biên tập và xuất video", 73, "uoc-luong-dung-luong-video-tu-toc-do-bit", "kiem-tra-toan-bo-doan-quay-man-hinh-truoc-khi-chia-se"],
    ]],
    [problems, [
      ["14", "Giải quyết vấn đề", 76, "giai-bai-toan-bang-may-tinh"],
      ["15", "Bài toán tin học", 79, "thuat-toan", "doan-quy-tac-tu-cap-dau-vao-va-ket-qua"],
      ["16", "Thực hành lập chương trình máy tính", 83, "dieu-khien-truc-quan", "chon-ca-kiem-thu"],
    ]],
    [careers, [
      ["17", "Tin học và thế giới nghề nghiệp", 87, "vai-tro-trong-nhom-lam-phan-mem", "tim-hieu-nghe-thiet-ke-do-hoa"],
    ]],
  ]),
];
