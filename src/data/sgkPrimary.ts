import type { SchoolBook } from "./schoolBook.ts";

// The six themes recur across the three printed books. Keep optional lessons in
// print order (not alphabetic order) for page lookups, especially 8A–9B in grade 5.
const themes = [
  "Máy tính và em",
  "Mạng máy tính và Internet",
  "Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin",
  "Đạo đức, pháp luật và văn hoá trong môi trường số",
  "Ứng dụng tin học",
  "Giải quyết vấn đề với sự trợ giúp của máy tính",
];

type Entry = [number: string, page: number, title: string, ...slugs: string[]];

function book(grade: 3 | 4 | 5, source: string, glossary: number, groups: Entry[][]): SchoolBook {
  const pages = groups.flat().map(([, page]) => page);
  pages.push(glossary);
  let i = 0;
  return {
    id: `tin-${grade}`,
    grade,
    title: `Tin học ${grade}`,
    source,
    note: "Trang bắt đầu theo mục lục trên SGKAI. Mỗi bài tính đến trước bài tiếp theo hoặc bảng thuật ngữ. Học liệu gợi ý giúp luyện từng kĩ năng trong bài.",
    chapters: groups.map((entries, index) => ({
      title: `Chủ đề ${index + 1}. ${themes[index]}`,
      lessons: entries.map(([number, page, title, ...slugs]) => ({
        number, title, page, endPage: pages[++i] - 1, slugs,
      })),
    })),
  };
}

export const primaryBooks: SchoolBook[] = [
  book(3, "https://sgkai.app/sach/sgk-tin-hoc-3-4698739161", 75, [
    [
      ["1", 5, "Thông tin và quyết định", "du-lieu-va-thong-tin-khac-nhau", "doc-thong-bao-truoc-khi-thao-tac"],
      ["2", 9, "Xử lí thông tin", "du-lieu-vao-ra-may-tinh"],
      ["3", 13, "Máy tính và em", "phan-cung-va-phan-mem", "ket-noi-thiet-bi-ngoai-vi-bang-day"],
      ["4", 18, "Làm việc với máy tính", "tu-the-va-nghi-ngoi-khi-dung-thiet-bi-so", "tat-thiet-bi-dung-trinh-tu"],
      ["5", 25, "Sử dụng bàn phím", "go-chu-va-chinh-sua-noi-dung-so", "dung-ban-phim-de-dieu-huong-giao-dien"],
    ],
    [
      ["6", 30, "Khám phá thông tin trên Internet", "trich-chi-tiet-tu-nguon-duoc-giao", "kiem-tra-ngay-cap-nhat-cua-thong-tin"],
    ],
    [
      ["7", 34, "Sắp xếp để dễ tìm", "quan-ly-tep-va-thu-muc"],
      ["8", 38, "Sơ đồ hình cây. Tổ chức thông tin trong máy tính", "quan-ly-tep-va-thu-muc", "duong-dan-va-cay-thu-muc"],
      ["9", 42, "Thực hành với tệp và thư mục trong máy tính", "nhap-mot-lan-de-chon-va-nhap-dup-de-mo", "xoa-va-khoi-phuc-tep-trong-thung-rac"],
    ],
    [
      ["10", 46, "Bảo vệ thông tin khi dùng máy tính", "bao-ve-san-pham-khi-dung-thiet-bi-chung", "chia-se-du-an-so-an-toan"],
    ],
    [
      ["11", 50, "Bài trình chiếu của em", "ke-chuyen-bang-trinh-chieu", "chuan-bi-may-chieu-cho-bai-trinh-bay"],
      ["12", 55, "Tìm hiểu về thế giới tự nhiên", "trich-chi-tiet-tu-nguon-duoc-giao"],
      ["13", 59, "Luyện tập sử dụng chuột", "dieu-khien-chuot-de-chon-va-di-chuyen-doi-tuong", "nhap-mot-lan-de-chon-va-nhap-dup-de-mo"],
    ],
    [
      ["14", 63, "Em thực hiện công việc như thế nào?", "thu-tu-lenh"],
      ["15", 67, "Công việc được thực hiện theo điều kiện", "neu-thi-trong-lap-trinh", "viet-dieu-kien-bang-dau-hieu-may-quan-sat"],
      ["16", 71, "Công việc của em và sự trợ giúp của máy tính", "chia-nhiem-vu-voi-may-tinh"],
    ],
  ]),
  book(4, "https://sgkai.app/sach/sgk-tin-hoc-4-4698914396", 75, [
    [
      ["1", 5, "Phần cứng và phần mềm máy tính", "phan-cung-va-phan-mem", "thanh-phan-may-tinh"],
      ["2", 10, "Gõ bàn phím đúng cách", "go-chu-va-chinh-sua-noi-dung-so", "tu-the-va-nghi-ngoi-khi-dung-thiet-bi-so"],
    ],
    [
      ["3", 14, "Thông tin trên trang web", "nhan-biet-quang-cao-tren-trang-web", "ten-mien-va-duong-dan-trong-dia-chi-web"],
    ],
    [
      ["4", 18, "Tìm kiếm thông tin trên Internet", "tim-kiem-thong-tin-truc-tuyen", "trich-chi-tiet-tu-nguon-duoc-giao"],
      ["5", 22, "Thao tác với tệp và thư mục", "quan-ly-tep-va-thu-muc", "doc-ten-tep-day-du-khi-nhan-hien-bi-cat"],
    ],
    [
      ["6", 27, "Sử dụng phần mềm khi được phép", "nhan-biet-bieu-tuong-giay-phep-va-ghi-tac-gia"],
    ],
    [
      ["7", 30, "Tạo bài trình chiếu", "ke-chuyen-bang-trinh-chieu", "lap-storyboard-ke-chuyen-so"],
      ["8", 34, "Định dạng văn bản trên trang chiếu", "kiem-tra-do-doc-cua-chu-tren-nen"],
      ["9", 39, "Hiệu ứng chuyển trang", "dieu-khien-nhip-dung-cua-hoat-canh"],
      ["10", 43, "Phần mềm soạn thảo văn bản", "chon-ung-dung-phu-hop-voi-nhiem-vu", "ten-tep-khac-voi-tieu-de-trang"],
      ["11", 47, "Chỉnh sửa văn bản", "go-chu-va-chinh-sua-noi-dung-so"],
      ["12A", 52, "Thực hành sử dụng công cụ đa phương tiện", "doc-vi-tri-phat-va-thoi-luong-video", "dieu-khien-trinh-phat-am-thanh-so"],
      ["12B", 55, "Phần mềm luyện gõ bàn phím", "go-chu-va-chinh-sua-noi-dung-so"],
    ],
    [
      ["13", 59, "Chơi với máy tính", "thu-tu-lenh", "thu-nghiem-loi-duong-di"],
      ["14", 63, "Khám phá môi trường lập trình trực quan", "lap-trinh-truc-quan", "nen-va-lop-san-khau-scratch"],
      ["15", 68, "Tạo chương trình máy tính để diễn tả ý tưởng", "ve-hinh-bang-lenh-chuyen-dong", "nhan-vat-bang-trang-phuc"],
      ["16", 72, "Chương trình của em", "su-kien-trong-lap-trinh-truc-quan", "kiem-tra-do-tuong-phan-hoi-tren-san-khau"],
    ],
  ]),
  book(5, "https://sgkai.app/sach/sgk-tin-hoc-5-4699814459", 83, [
    [
      ["1", 5, "Em có thể làm gì với máy tính?", "chon-ung-dung-phu-hop-voi-nhiem-vu", "chia-nhiem-vu-voi-may-tinh"],
    ],
    [
      ["2", 8, "Tìm kiếm thông tin trên website", "tim-kiem-thong-tin-truc-tuyen", "trich-chi-tiet-tu-nguon-duoc-giao"],
    ],
    [
      ["3", 14, "Tìm kiếm thông tin trong giải quyết vấn đề", "kiem-tra-do-tin-cay-nguon-tin", "doc-hinh-anh-trong-ngu-canh"],
      ["4", 19, "Cây thư mục", "quan-ly-tep-va-thu-muc", "duong-dan-va-cay-thu-muc"],
    ],
    [
      ["5", 24, "Bản quyền nội dung thông tin", "anh-va-ban-quyen-trong-du-an-hoc-tap", "nhan-biet-bieu-tuong-giay-phep-va-ghi-tac-gia"],
    ],
    [
      ["6", 29, "Định dạng kí tự và bố trí hình ảnh trong văn bản", "tao-noi-dung-so-de-tiep-can", "anh-va-ban-quyen-trong-du-an-hoc-tap"],
      ["7", 34, "Thực hành soạn thảo văn bản", "go-chu-va-chinh-sua-noi-dung-so", "tao-huong-dan-bang-hinh-anh-va-chu-thich"],
      ["8A", 37, "Làm quen với phần mềm đồ hoạ", "tao-hinh-so-bang-hinh-khoi", "to-mau-trong-duong-vien-kin"],
      ["9A", 43, "Sử dụng phần mềm đồ hoạ tạo sản phẩm số", "tao-ap-phich-so-co-mot-tieu-diem-chinh", "giu-ban-chinh-va-ban-xuat-phang"],
      ["8B", 46, "Làm sản phẩm thủ công theo video hướng dẫn", "doc-vi-tri-phat-va-thoi-luong-video"],
      ["9B", 49, "Thực hành tạo đồ dùng gia đình theo video hướng dẫn", "doc-vi-tri-phat-va-thoi-luong-video", "thu-tu-lenh"],
    ],
    [
      ["10", 52, "Cấu trúc tuần tự", "thu-tu-lenh", "lap-trinh-truc-quan"],
      ["11", 56, "Cấu trúc lặp", "vong-lap", "lap-den-khi-dieu-kien-dung"],
      ["12", 59, "Thực hành sử dụng lệnh lặp", "ve-hinh-bang-lenh-chuyen-dong", "lap-vong-lap-long-nhau-scratch"],
      ["13", 62, "Cấu trúc rẽ nhánh", "re-nhanh", "dieu-kien-ket-hop-trong-scratch"],
      ["14", 67, "Sử dụng biến trong chương trình", "bien-nho-va-bieu-thuc", "thanh-truot-thay-doi-bien-scratch"],
      ["15", 73, "Sử dụng biểu thức trong chương trình", "bien-nho-va-bieu-thuc", "dieu-kien-ket-hop-trong-scratch"],
      ["16", 78, "Từ kịch bản đến chương trình", "lap-storyboard-ke-chuyen-so", "tao-cau-do-hoi-dap-trong-scratch", "kiem-thu-game-cac-tinh-huong-thang-thua"],
    ],
  ]),
];
