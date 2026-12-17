/**
 * Stable lesson-level index for the current THPT Kết nối tri thức textbooks.
 * Page numbers are filled only where a referenced table of contents was checked.
 * Learning outcomes link to their verification source; unlinked rows remain working drafts.
 */
import { thptA6Crosswalk } from "./thptA6Crosswalk.ts";

export type ThptCoverageStatus = "đã phủ" | "phủ một phần" | "cần soạn" | "cần rà soát";
export type ThptTrack = "chung" | "ict" | "cs" | "chuyen-de-ict" | "chuyen-de-cs";

export interface ThptBookIndexItem {
  id: string;
  grade: 10 | 11 | 12;
  track: ThptTrack;
  trackLabel: string;
  bookTitle: string;
  lessonNumber: number;
  title: string;
  chapter: string;
  pageStart: number | null;
  pageSource: string | null;
  pageSourceUrl: string | null;
  pageAlternates: readonly { label: string; pageStart: number; sourceUrl: string }[];
  sourceUrl: string;
  publisherUrl: string;
  publisherAltUrl: string | null;
  outcomeDraft: string;
  outcomeBasis: "diễn giải từ tên bài; cần đối chiếu yêu cầu cần đạt trong SGK" | "diễn giải từ tên bài Tin học 11; cần đối chiếu yêu cầu cần đạt" | "đối chiếu mục tiêu với nội dung SGK Tin học 10" | "đối chiếu tài liệu bồi dưỡng GV sử dụng SGK Tin học 10";
  outcomeSourceUrl: string | null;
  status: ThptCoverageStatus;
  coverageNote: string | null;
  reviewedResources: readonly { title: string; kind: string; url: string }[];
  localCandidates: readonly { title: string; kind: string; url: string; score: number }[];
}

const OLM = {
  10: "https://dgnl.olm.vn/index.php/bg/tin-hoc-10",
  11: "https://partner.olm.vn/bg/tin-hoc-11?v=v2",
  12: "https://dgnl.olm.vn/index.php/bg/tin-hoc-12",
} as const;

const PUBLISHER = {
  10: {
    main: "https://taphuan.nxbgd.vn/tap-huan/chi-tiet-sach/tin-hoc-10-939917105.939917105",
    ict: "https://taphuan.nxbgd.vn/tap-huan/chi-tiet-sach/chuyen-de-hoc-tap-tin-hoc-10-dinh-huong-tin-hoc-ung-dung-939740625.939740625",
    cs: "https://taphuan.nxbgd.vn/tap-huan/chi-tiet-sach/chuyen-de-hoc-tap-tin-hoc-10-dinh-huong-khoa-hoc-may-tinh-939818125.939818125",
  },
  11: {
    ict: "https://taphuan.nxbgd.vn/tap-huan/chi-tiet-sach/tin-hoc-11-dinh-huong-tin-hoc-ung-dung-939837310.939837310",
    cs: "https://taphuan.nxbgd.vn/tap-huan/chi-tiet-sach/tin-hoc-11-dinh-huong-khoa-hoc-may-tinh-939815709.939815709",
    specialIct: "https://taphuan.nxbgd.vn/tap-huan/chi-tiet-sach/chuyen-de-hoc-tap-tin-hoc-11-dinh-huong-tin-hoc-ung-dung-940063571.940063571",
    specialCs: "https://taphuan.nxbgd.vn/tap-huan/chi-tiet-sach/chuyen-de-hoc-tap-tin-hoc-11-dinh-huong-khoa-hoc-may-tinh-940108371.940108371",
  },
  12: {
    ict: "https://taphuan.nxbgd.vn/tap-huan/page-2?grade=12",
    cs: "https://taphuan.nxbgd.vn/tap-huan/chi-tiet-sach/tin-hoc-12-dinh-huong-khoa-hoc-may-tinh-939914108.939914108",
    specialIct: "https://taphuan.nxbgd.vn/tap-huan/chi-tiet-sach/chuyen-de-hoc-tap-tin-hoc-12-dinh-huong-tin-hoc-ung-dung-940240240.940240240",
    specialCs: "https://taphuan.nxbgd.vn/tap-huan/chi-tiet-sach/chuyen-de-hoc-tap-tin-hoc-12-dinh-huong-khoa-hoc-may-tinh-940139612.940139612",
  },
} as const;

type LessonSeed = readonly [title: string, page?: number];
type ChapterSeed = readonly [chapter: string, lessons: readonly LessonSeed[]];
type BookSeed = {
  grade: 10 | 11 | 12;
  code: string;
  track: ThptTrack;
  trackLabel: string;
  title: string;
  publisherUrl: string;
  publisherAltUrl?: string;
  chapterLocalNumbering?: boolean;
  // Some digital tables of contents count a cover page before printed page 1.
  extraCover?: boolean;
  sourceNote: string;
  pageSourceUrl?: string;
  chapters: readonly ChapterSeed[];
};

const books: readonly BookSeed[] = [
  {
    grade: 10, code: "g10-kntt-main", track: "chung", trackLabel: "Sách chung",
    title: "Tin học 10 · Kết nối tri thức với cuộc sống",
    publisherUrl: PUBLISHER[10].main, pageSourceUrl: "https://sgkai.app/sach/sgk-tin-hoc-10-4700509569",
    sourceNote: "Mục lục SGK Tin học 10 đối chiếu qua SGKAI.",
    chapters: [
      ["Chủ đề 1 · Máy tính và xã hội tri thức", [
        ["Thông tin và xử lí thông tin", 6], ["Vai trò của thiết bị thông minh và tin học đối với xã hội", 11],
        ["Một số kiểu dữ liệu và dữ liệu văn bản", 16], ["Hệ nhị phân và dữ liệu số nguyên", 20],
        ["Dữ liệu lôgic", 24], ["Dữ liệu âm thanh và hình ảnh", 28], ["Thực hành sử dụng thiết bị số thông dụng", 33],
      ]],
      ["Chủ đề 2 · Mạng máy tính và Internet", [
        ["Mạng máy tính trong cuộc sống hiện đại", 38], ["An toàn trên không gian mạng", 44],
        ["Thực hành khai thác tài nguyên trên Internet", 50],
      ]],
      ["Chủ đề 3 · Đạo đức, pháp luật và văn hóa trong môi trường số", [["Ứng xử trên môi trường số", 55]]],
      ["Chủ đề 4 · Ứng dụng tin học", [
        ["Phần mềm thiết kế đồ họa", 63], ["Bổ sung các đối tượng đồ họa", 69],
        ["Làm việc với đối tượng đường và văn bản", 75], ["Hoàn thiện hình ảnh đồ họa", 82],
      ]],
      ["Chủ đề 5 · Giải quyết vấn đề với sự trợ giúp của máy tính", [
        ["Ngôn ngữ lập trình bậc cao và Python", 86], ["Biến và lệnh gán", 91], ["Các lệnh vào ra đơn giản", 97],
        ["Câu lệnh rẽ nhánh IF", 101], ["Câu lệnh lặp FOR", 105], ["Câu lệnh lặp WHILE", 108],
        ["Kiểu dữ liệu danh sách", 111], ["Một số lệnh làm việc với dữ liệu danh sách", 115],
        ["Xâu kí tự", 119], ["Một số lệnh làm việc với xâu kí tự", 123], ["Hàm trong Python", 127],
        ["Tham số của hàm", 131], ["Phạm vi của biến", 136], ["Nhận biết lỗi chương trình", 141],
        ["Kiểm thử và gỡ lỗi chương trình", 145], ["Thực hành viết chương trình đơn giản", 149], ["Ôn tập lập trình Python", 153],
      ]],
      ["Chủ đề 6 · Hướng nghiệp với Tin học", [["Nghề thiết kế đồ họa máy tính", 156], ["Nghề phát triển phần mềm", 160]]],
    ],
  },
  {
    grade: 10, code: "g10-kntt-special-cs", track: "chuyen-de-cs", trackLabel: "Chuyên đề · Khoa học máy tính",
    title: "Chuyên đề học tập Tin học 10 · Định hướng Khoa học máy tính",
    publisherUrl: PUBLISHER[10].cs,
    pageSourceUrl: "https://sqhx-hanoi.mediacdn.vn/91579363132710912/2025/11/9/sach-giao-khoa-tin-hoc-10-chuyen-de-hoc-tap-khoa-hoc-may-tinh-ket-noi-tri-thuc-1-1762705901670735842441.pdf",
    sourceNote: "Trang bắt đầu theo mục lục SGK Chuyên đề Tin học 10 định hướng Khoa học máy tính.",
    chapters: [
      ["Chuyên đề 1 · Thực hành với các bộ phận của robot giáo dục", [
        ["Cấu tạo chung của robot giáo dục", 5], ["Bảng mạch điều khiển và cơ cấu chấp hành", 9],
        ["Cảm biến và phụ kiện dùng trong robot", 15], ["Thực hành: Lắp ráp robot hoàn chỉnh", 19],
      ]],
      ["Chuyên đề 2 · Kết nối robot với máy tính", [
        ["Phần mềm lập trình điều khiển robot", 25], ["Chương trình điều khiển robot", 28],
        ["Thực hành: Cài đặt và kết nối robot", 32], ["Thực hành: Kiểm tra tình trạng hoạt động của robot", 35],
      ]],
      ["Chuyên đề 3 · Lập trình điều khiển robot", [
        ["Điều khiển robot chuyển động", 38], ["Điều khiển robot nhận biết vật cản", 44], ["Dẫn đường tự động cho robot", 49],
        ["Thực hành: Điều khiển robot trên sa bàn", 54], ["Lập trình điều khiển một số phụ kiện", 59],
        ["Thực hành: Dự án điều khiển robot trên sa bàn", 64],
      ]],
    ],
  },
  {
    grade: 10, code: "g10-kntt-special-ict", track: "chuyen-de-ict", trackLabel: "Chuyên đề · Tin học ứng dụng",
    title: "Chuyên đề học tập Tin học 10 · Định hướng Tin học ứng dụng",
    publisherUrl: PUBLISHER[10].ict, chapterLocalNumbering: true,
    pageSourceUrl: "https://sgkai.app/sach/sgk-chuyen-de-hoc-tap-tin-hoc-10-dinh-huong-tin-hoc-ung-dung-4700511340",
    sourceNote: "Mục tiêu đối chiếu tài liệu bồi dưỡng GV sử dụng SGK; trang khởi đầu đối chiếu mục lục SGKAI và khóa OLM.",
    chapters: [
      ["Chuyên đề 1 · Thực hành làm việc với các tệp văn bản", [
        ["Lập dàn ý và định dạng với các công cụ nâng cao", 5], ["Trình bày văn bản với định dạng ảnh nâng cao", 11],
        ["Trình bày văn bản với hình khối và hộp văn bản", 16], ["Tạo mục lục và xuất bản văn bản", 20],
      ]],
      ["Chuyên đề 2 · Thực hành sử dụng phần mềm bảng tính", [
        ["Tạo dữ liệu ban đầu với công cụ định dạng bảng", 26], ["Tạo biểu mẫu khách hàng với hộp kiểm", 33],
        ["Xây dựng dự toán với hàm điều kiện", 37], ["Hoàn thiện dự toán với hàm tìm kiếm", 41],
        ["Thực hành tổng hợp và thống kê số liệu để quyết định báo giá", 47],
        ["Tạo và xuất báo giá với hàm thời gian", 49], ["Kiểm thử, hoàn thiện và đóng gói sản phẩm", 52],
      ]],
      ["Chuyên đề 3 · Thực hành sử dụng phần mềm trình chiếu", [
        ["Xây dựng ý tưởng, cấu trúc bài trình chiếu", 55], ["Tạo ấn tượng với minh hoạ bằng video", 61],
        ["Thu hút khách hàng với trò chơi tương tác", 68], ["Hoàn thiện và xuất bản sản phẩm truyền thông", 73],
      ]],
    ],
  },
  {
    grade: 11, code: "g11-kntt-common", track: "chung", trackLabel: "Phần chung · ICT + CS",
    title: "Tin học 11 · Phần chung trong hai định hướng",
    publisherUrl: PUBLISHER[11].ict, publisherAltUrl: PUBLISHER[11].cs,
    pageSourceUrl: "https://sgkai.app/sach/sgk-tin-hoc-11-dinh-huong-tin-hoc-ung-dung-4701297754",
    sourceNote: "Số trang in theo bản ICT. Mục lục số bản CS trên SGKAI tính thêm một trang bìa.",
    chapters: [
      ["Chủ đề 1 · Máy tính và xã hội tri thức", [
        ["Hệ điều hành", 5], ["Thực hành sử dụng hệ điều hành", 10], ["Phần mềm nguồn mở và phần mềm chạy trên Internet", 15],
        ["Bên trong máy tính", 21], ["Kết nối máy tính với các thiết bị số", 27],
      ]],
      ["Chủ đề 2 · Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin", [
        ["Lưu trữ và chia sẻ tệp tin trên Internet", 32], ["Thực hành tìm kiếm thông tin trên Internet", 36],
        ["Thực hành nâng cao sử dụng thư điện tử và mạng xã hội", 39],
      ]],
      ["Chủ đề 3 · Đạo đức, pháp luật và văn hóa trong môi trường số", [["Giao tiếp an toàn trên Internet", 43]]],
      ["Chủ đề 4 · Giới thiệu các hệ cơ sở dữ liệu", [
        ["Lưu trữ dữ liệu và khai thác thông tin phục vụ quản lí", 49], ["Cơ sở dữ liệu", 53],
        ["Hệ quản trị cơ sở dữ liệu và hệ cơ sở dữ liệu", 58], ["Cơ sở dữ liệu quan hệ", 64],
        ["SQL · Ngôn ngữ truy vấn có cấu trúc", 69], ["Bảo mật và an toàn cơ sở dữ liệu", 73],
      ]],
      ["Chủ đề 5 · Hướng nghiệp với Tin học", [["Công việc quản trị cơ sở dữ liệu", 77]]],
    ],
  },
  {
    grade: 11, code: "g11-kntt-ict", track: "ict", trackLabel: "Định hướng Tin học ứng dụng",
    title: "Tin học 11 · Định hướng Tin học ứng dụng",
    publisherUrl: PUBLISHER[11].ict, pageSourceUrl: "https://sgkai.app/sach/sgk-tin-hoc-11-dinh-huong-tin-hoc-ung-dung-4701297754",
    sourceNote: "Tên bài và trang bắt đầu theo mục lục SGKAI; đối chiếu chéo khóa OLM.",
    chapters: [
      ["Chủ đề 6 · Thực hành tạo và khai thác cơ sở dữ liệu", [
        ["Quản trị cơ sở dữ liệu trên máy tính", 81], ["Thực hành xác định cấu trúc bảng và các trường khóa", 86],
        ["Thực hành tạo lập cơ sở dữ liệu và các bảng", 91], ["Thực hành tạo lập các bảng có khóa ngoài", 95],
        ["Thực hành cập nhật và truy xuất dữ liệu các bảng", 100], ["Thực hành cập nhật bảng dữ liệu có tham chiếu", 105],
        ["Thực hành truy xuất dữ liệu qua liên kết các bảng", 109], ["Thực hành sao lưu dữ liệu", 113],
      ]],
      ["Chủ đề 7 · Phần mềm chỉnh sửa ảnh và làm video", [
        ["Phần mềm chỉnh sửa ảnh", 116], ["Công cụ tinh chỉnh màu sắc và công cụ chọn", 122], ["Công cụ vẽ và một số ứng dụng", 128],
        ["Tạo ảnh động", 133], ["Khám phá phần mềm làm phim", 137], ["Biên tập phim", 143], ["Thực hành tạo phim hoạt hình", 148],
      ]],
    ],
  },
  {
    grade: 11, code: "g11-kntt-cs", track: "cs", trackLabel: "Định hướng Khoa học máy tính",
    title: "Tin học 11 · Định hướng Khoa học máy tính",
    publisherUrl: PUBLISHER[11].cs, pageSourceUrl: "https://sgkai.app/sach/sgk-tin-hoc-11-dinh-huong-khoa-hoc-may-tinh-4780074654",
    extraCover: true,
    sourceNote: "Trang in nhỏ hơn số trang trên SGKAI một đơn vị.",
    chapters: [
      ["Chủ đề 6 · Kĩ thuật lập trình", [
        ["Dữ liệu mảng một chiều và hai chiều", 82], ["Thực hành dữ liệu mảng một chiều và hai chiều", 87],
        ["Bài toán tìm kiếm", 90], ["Thực hành bài toán tìm kiếm", 95], ["Các thuật toán sắp xếp đơn giản", 100],
        ["Thực hành bài toán sắp xếp", 105], ["Kiểm thử và đánh giá chương trình", 107],
        ["Đánh giá độ phức tạp thời gian thuật toán", 112], ["Thực hành xác định độ phức tạp thời gian thuật toán", 116],
        ["Phương pháp làm mịn dần trong thiết kế chương trình", 119],
        ["Thực hành thiết kế chương trình theo phương pháp làm mịn dần", 124],
        ["Thiết kế chương trình theo mô đun", 128], ["Thực hành thiết kế chương trình theo mô đun", 133],
        ["Thiết lập thư viện cho chương trình", 138], ["Thực hành thiết lập thư viện chương trình", 144],
      ]],
    ],
  },
  {
    grade: 11, code: "g11-kntt-special-cs", track: "chuyen-de-cs", trackLabel: "Chuyên đề · Khoa học máy tính",
    title: "Chuyên đề học tập Tin học 11 · Định hướng Khoa học máy tính",
    publisherUrl: PUBLISHER[11].specialCs, sourceNote: "Tên bài và trang theo tài liệu SGK bổ trợ được liệt kê trong khóa OLM.",
    chapters: [
      ["Chuyên đề 1 · Thực hành thiết kế thuật toán theo kĩ thuật đệ quy", [
        ["Đệ quy và hàm đệ quy", 5], ["Thiết kế thuật toán đệ quy", 11], ["Thực hành giải toán theo kĩ thuật đệ quy", 16],
        ["Bài toán Tháp Hà Nội", 19], ["Thực hành thiết kế thuật toán theo kĩ thuật đệ quy", 25],
      ]],
      ["Chuyên đề 2 · Thực hành thiết kế thuật toán theo kĩ thuật chia để trị", [
        ["Ý tưởng và kĩ thuật chia để trị", 28], ["Thiết kế thuật toán theo kĩ thuật chia để trị", 33],
        ["Thực hành thiết kế thuật toán tìm kiếm theo kĩ thuật chia để trị", 37], ["Sắp xếp trộn", 40],
        ["Thực hành thuật toán theo kĩ thuật chia để trị", 45],
      ]],
      ["Chuyên đề 3 · Thực hành thiết kế thuật toán theo kĩ thuật duyệt", [
        ["Bài toán tìm kiếm và kĩ thuật duyệt", 48], ["Thực hành kĩ thuật duyệt cho bài toán tìm kiếm", 52],
        ["Kĩ thuật duyệt quay lui", 56], ["Thực hành kĩ thuật duyệt quay lui", 61], ["Bài toán xếp Hậu", 63],
        ["Thực hành thiết kế thuật toán theo kĩ thuật duyệt quay lui", 68],
      ]],
    ],
  },
  {
    grade: 11, code: "g11-kntt-special-ict", track: "chuyen-de-ict", trackLabel: "Chuyên đề · Tin học ứng dụng",
    title: "Chuyên đề học tập Tin học 11 · Định hướng Tin học ứng dụng",
    publisherUrl: PUBLISHER[11].specialIct,
    pageSourceUrl: "https://sgkai.app/sach/sgk-chuyen-de-hoc-tap-tin-hoc-11-dinh-huong-tin-hoc-ung-dung-4783430698",
    extraCover: true,
    sourceNote: "Trang in nhỏ hơn số trang trên SGKAI một đơn vị.",
    chapters: [
      ["Chuyên đề 1 · Thực hành sử dụng phần mềm vẽ trang trí", [
        ["Giới thiệu phần mềm vẽ trang trí", 6], ["Làm việc với đối tượng hình khối", 12], ["Làm việc với đối tượng đường", 17],
        ["Chỉnh sửa, ghép nối, kết nối các đối tượng đồ họa", 23], ["Thiết kế sản phẩm trang trí hoàn chỉnh", 28],
      ]],
      ["Chuyên đề 2 · Thực hành sử dụng phần mềm làm phim hoạt hình", [
        ["Làm quen với phần mềm làm phim hoạt hình", 31], ["Thiết kế nhân vật hoạt hình", 37], ["Thực hành sản xuất phim hoạt hình", 41],
        ["Tạo các nguồn dữ liệu khác nhau cho phim hoạt hình", 45], ["Ra mắt phim hoạt hình của em", 48],
      ]],
      ["Chuyên đề 3 · Thực hành sử dụng phần mềm chỉnh sửa ảnh", [
        ["Thao tác với các lớp ảnh", 50], ["Tạo ảnh động", 55], ["Điều chỉnh thời gian trễ và tạo chữ động", 60],
        ["Tạo hiệu ứng cho ảnh động", 65], ["Thực hành biên tập ảnh động", 70],
      ]],
    ],
  },
  {
    grade: 12, code: "g12-kntt-common", track: "chung", trackLabel: "Phần chung · ICT + CS",
    title: "Tin học 12 · Phần chung trong hai định hướng",
    publisherUrl: PUBLISHER[12].ict, publisherAltUrl: PUBLISHER[12].cs,
    pageSourceUrl: "https://sgkai.app/sach/sgk-tin-hoc-12-dinh-huong-tin-hoc-ung-dung-4719365396",
    sourceNote: "Số trang in theo bản ICT. Mục lục số bản CS trên SGKAI tính thêm một trang bìa.",
    chapters: [
      ["Chủ đề 1 · Máy tính và xã hội tri thức", [["Làm quen với Trí tuệ nhân tạo", 5], ["Trí tuệ nhân tạo trong khoa học và đời sống", 9]]],
      ["Chủ đề 2 · Mạng máy tính và Internet", [["Một số thiết bị mạng thông dụng", 14], ["Giao thức mạng", 21], ["Thực hành chia sẻ tài nguyên trên mạng", 26]]],
      ["Chủ đề 3 · Đạo đức, pháp luật và văn hóa trong môi trường số", [["Giao tiếp và ứng xử trong không gian mạng", 34]]],
      ["Chủ đề 4 · Giải quyết vấn đề với sự trợ giúp của máy tính", [
        ["HTML và cấu trúc trang web", 39], ["Định dạng văn bản", 46], ["Tạo danh sách, bảng", 52], ["Tạo liên kết", 57],
        ["Chèn tệp tin đa phương tiện và khung nội tuyến vào trang web", 62], ["Tạo biểu mẫu", 67],
        ["Khái niệm, vai trò của CSS", 71], ["Định dạng văn bản bằng CSS", 76], ["Tạo màu cho chữ và nền", 83],
        ["Định dạng khung", 89], ["Mức độ ưu tiên của bộ chọn", 96], ["Thực hành tổng hợp thiết kế trang web", 102],
      ]],
      ["Chủ đề 5 · Hướng nghiệp với Tin học", [
        ["Dịch vụ sửa chữa và bảo trì máy tính", 106], ["Nhóm nghề quản trị thuộc ngành Công nghệ thông tin", 110], ["Hội thảo hướng nghiệp", 113],
      ]],
    ],
  },
  {
    grade: 12, code: "g12-kntt-cs", track: "cs", trackLabel: "Định hướng Khoa học máy tính",
    title: "Tin học 12 · Định hướng Khoa học máy tính",
    publisherUrl: PUBLISHER[12].cs, pageSourceUrl: "https://sgkai.app/sach/sgk-tin-hoc-12-dinh-huong-khoa-hoc-may-tinh-4776981352",
    extraCover: true,
    sourceNote: "Trang in nhỏ hơn số trang trên SGKAI một đơn vị.",
    chapters: [
      ["Chủ đề 6 · Mạng máy tính và Internet", [["Tìm hiểu thiết bị mạng", 119], ["Đường truyền mạng và ứng dụng", 124], ["Sơ bộ về thiết kế mạng", 129]]],
      ["Chủ đề 7 · Giải quyết vấn đề với sự trợ giúp của máy tính", [
        ["Làm quen với học máy", 135], ["Làm quen với Khoa học dữ liệu", 141], ["Máy tính và Khoa học dữ liệu", 146],
        ["Thực hành trải nghiệm trích rút thông tin và tri thức", 150], ["Mô phỏng trong giải quyết vấn đề", 156],
        ["Ứng dụng mô phỏng trong giáo dục", 160],
      ]],
    ],
  },
  {
    grade: 12, code: "g12-kntt-ict", track: "ict", trackLabel: "Định hướng Tin học ứng dụng",
    title: "Tin học 12 · Định hướng Tin học ứng dụng",
    publisherUrl: PUBLISHER[12].ict, pageSourceUrl: "https://sgkai.app/sach/sgk-tin-hoc-12-dinh-huong-tin-hoc-ung-dung-4719365396",
    sourceNote: "Tên bài và trang bắt đầu theo mục lục Tin học 12 ICT.",
    chapters: [
      ["Chủ đề 6 · Mạng máy tính và Internet", [["Thực hành kết nối thiết bị số", 118]]],
      ["Chủ đề 7 · Ứng dụng tin học", [
        ["Chuẩn bị xây dựng trang web", 126], ["Xây dựng phần đầu trang web", 134], ["Xây dựng phần thân và chân trang web", 139],
        ["Liên kết và thanh điều hướng", 144], ["Biểu mẫu trên trang web", 147], ["Thực hành tổng hợp", 151],
      ]],
    ],
  },
  {
    grade: 12, code: "g12-kntt-special-cs", track: "chuyen-de-cs", trackLabel: "Chuyên đề · Khoa học máy tính",
    title: "Chuyên đề học tập Tin học 12 · Định hướng Khoa học máy tính",
    publisherUrl: PUBLISHER[12].specialCs, pageSourceUrl: "https://partner.olm.vn/bg/tin-hoc-12?v=v2",
    sourceNote: "Tên bài và trang bắt đầu theo tài liệu bổ trợ SGK trong khóa OLM Tin học 12.",
    chapters: [
      ["Chuyên đề 1 · Tìm hiểu một vài kiểu dữ liệu tuyến tính", [
        ["Mô hình dữ liệu ngăn xếp và hàng đợi", 5], ["Kiểu dữ liệu ngăn xếp", 9], ["Thực hành kiểu dữ liệu ngăn xếp", 13],
        ["Kiểu dữ liệu hàng đợi", 16], ["Thực hành kiểu dữ liệu ngăn xếp và hàng đợi", 20],
      ]],
      ["Chuyên đề 2 · Tìm hiểu cây tìm kiếm nhị phân trong sắp xếp và tìm kiếm", [
        ["Cây nhị phân", 23], ["Cây tìm kiếm nhị phân", 30], ["Thực hành cây tìm kiếm nhị phân", 37],
        ["Các thuật toán duyệt trên cây tìm kiếm nhị phân", 41], ["Thực hành tổng hợp với cây tìm kiếm nhị phân", 46],
      ]],
      ["Chuyên đề 3 · Tìm hiểu kĩ thuật duyệt đồ thị và ứng dụng", [
        ["Khái niệm đồ thị", 49], ["Biểu diễn đồ thị", 56], ["Thực hành thiết lập đồ thị", 62],
        ["Kĩ thuật duyệt đồ thị theo chiều sâu", 65], ["Thực hành duyệt đồ thị theo chiều sâu", 72],
        ["Kĩ thuật duyệt đồ thị theo chiều rộng", 75], ["Thực hành duyệt đồ thị tổng hợp", 80],
      ]],
    ],
  },
  {
    grade: 12, code: "g12-kntt-special-ict", track: "chuyen-de-ict", trackLabel: "Chuyên đề · Tin học ứng dụng",
    title: "Chuyên đề học tập Tin học 12 · Định hướng Tin học ứng dụng",
    publisherUrl: PUBLISHER[12].specialIct,
    pageSourceUrl: "https://sgkai.app/sach/sgk-chuyen-de-hoc-tap-tin-hoc-12-dinh-huong-tin-hoc-ung-dung-4778867916",
    extraCover: true,
    sourceNote: "Trang in nhỏ hơn số trang trên SGKAI một đơn vị.",
    chapters: [
      ["Chuyên đề 1 · Thực hành sử dụng phần mềm quản lí dự án", [
        ["Quản lí dự án và phần mềm quản lí dự án", 6], ["Thiết lập tiến độ dự án", 12], ["Phân bổ nhân lực và kinh phí dự án", 17],
        ["Quản lí tiến độ dự án", 22], ["Tăng năng suất làm việc với phần mềm quản lí dự án", 27],
      ]],
      ["Chuyên đề 2 · Thực hành cài đặt, gỡ bỏ phần mềm và bảo vệ dữ liệu", [
        ["Cài đặt và gỡ bỏ phần mềm", 32], ["Cài đặt hệ điều hành máy tính", 38], ["Bảo đảm an toàn dữ liệu", 43], ["Thực hành bảo vệ dữ liệu", 48],
      ]],
      ["Chuyên đề 3 · Thực hành phân tích dữ liệu với phần mềm bảng tính", [
        ["Tính xác suất và chọn số liệu ngẫu nhiên", 55], ["Xác định các đặc trưng đo xu thế trung tâm và độ phân tán dữ liệu", 63],
        ["Mô tả số liệu bằng PivotTable", 70], ["Mô tả thống kê bằng biểu đồ", 77], ["Phân tích tương quan", 83], ["Kiểm định giả thuyết thống kê", 87],
      ]],
    ],
  },
];

function draftOutcome(title: string) {
  const t = title.toLocaleLowerCase("vi");
  if (/nghề|hướng nghiệp|công việc|dịch vụ/.test(t))
    return `Mô tả được nội dung và yêu cầu chính liên quan đến “${title}”; nêu được một hướng tìm hiểu hoặc vận dụng phù hợp.`;
  if (/thực hành|dự án|tạo |xây dựng|thiết kế|lập trình|biên tập|hoàn thiện|xuất bản/.test(t))
    return `Thực hiện hoặc tạo được sản phẩm/nhiệm vụ “${title}”, giải thích lựa chọn thao tác và tự kiểm tra kết quả.`;
  return `Giải thích được khái niệm hoặc kĩ thuật “${title}” và áp dụng vào một tình huống học tập tương ứng.`;
}

const resource = (title: string, kind: string, slug: string) => ({ title, kind, url: `/${kind === "Cheatsheet" ? "cheatsheet" : "bai-hoc"}/${slug}/` });
const lesson = (title: string, slug: string) => resource(title, "Bài học", slug);
const sheet = (title: string, slug: string) => resource(title, "Cheatsheet", slug);
const partialCrosswalk: Record<string, { note: string; resources: readonly { title: string; kind: string; url: string }[] }> = {
  "g10-kntt-main-b01": { note: "Bài hiện có giải thích sự khác nhau giữa dữ liệu và thông tin; còn thiếu xử lí thông tin và ví dụ ở độ sâu THPT.", resources: [lesson("Dữ liệu và thông tin khác nhau thế nào?", "du-lieu-va-thong-tin-khac-nhau")] },
  "g10-kntt-main-b02": { note: "Bài hiện có mô tả IoT, cảm biến và xử lí tại chỗ/đám mây; chưa khái quát vai trò của thiết bị thông minh và tin học với xã hội.", resources: [lesson("Xử lí dữ liệu IoT tại chỗ và trên đám mây", "iot-xu-ly-tai-cho-va-dam-may")] },
  "g10-kntt-main-b03": { note: "Bài Unicode/UTF-8 đúng mạch dữ liệu văn bản và bài Python nhắc các kiểu dữ liệu cơ bản; còn thiếu đối chiếu toàn bộ kiểu dữ liệu trong SGK.", resources: [lesson("Unicode và UTF-8 giữ đúng chữ tiếng Việt", "unicode-va-utf8"), lesson("Python: dữ liệu vào, biến và điều khiển", "python-lap-trinh-co-ban")] },
  "g10-kntt-main-b04": { note: "Có quy trình đổi số thập phân sang nhị phân; chưa bao quát biểu diễn số nguyên trong hệ nhị phân.", resources: [lesson("Đổi số thập phân không âm sang nhị phân", "doi-thap-phan-sang-nhi-phan"), sheet("Tra nhanh: Đổi số sang nhị phân", "doi-thap-phan-sang-nhi-phan")] },
  "g10-kntt-main-b05": { note: "Bài Python có kiểu bool và điều kiện; chưa có một bài riêng về dữ liệu lôgic và các phép lôgic theo sách.", resources: [lesson("Python: dữ liệu vào, biến và điều khiển", "python-lap-trinh-co-ban"), sheet("Tra nhanh: Python cơ bản", "python-co-ban")] },
  "g10-kntt-main-b06": { note: "Hai bài hiện có lần lượt giải thích lấy mẫu âm thanh và ảnh vector/điểm ảnh; cần bổ sung dữ liệu ảnh số và đối chiếu yêu cầu THPT.", resources: [lesson("Âm thanh trở thành dữ liệu số như thế nào?", "am-thanh-so-va-lay-mau"), lesson("Ảnh vector và ảnh điểm ảnh", "anh-vector-va-anh-diem-anh")] },
  "g10-kntt-main-b07": { note: "Tài liệu hiện có nói về kết nối thiết bị ngoại vi và trình điều khiển; còn thiếu quy trình thực hành với các thiết bị số thông dụng trong SGK.", resources: [lesson("Kết nối thiết bị ngoại vi bằng dây", "ket-noi-thiet-bi-ngoai-vi-bang-day"), lesson("Trình điều khiển nối thiết bị ngoại vi với hệ điều hành", "thiet-bi-ngoai-vi-va-trinh-dieu-khien")] },
  "g10-kntt-main-b08": { note: "Bài LAN/WAN tạo nền về phạm vi mạng; còn thiếu vai trò của mạng trong đời sống hiện đại.", resources: [lesson("Phân biệt mạng LAN và WAN", "mang-lan-wan-va-duong-truyen")] },
  "g10-kntt-main-b09": { note: "Tài liệu hiện có tập trung vào tài khoản, thông tin cá nhân và Wi-Fi công cộng; chưa bao quát toàn bộ rủi ro trên không gian mạng.", resources: [lesson("Bảo vệ tài khoản và thông tin cá nhân trên mạng", "bao-ve-tai-khoan-va-thong-tin-ca-nhan"), lesson("Dùng Wi-Fi công cộng an toàn hơn", "wifi-cong-cong-va-https")] },
  "g10-kntt-main-b10": { note: "Bài/phiếu hiện có hướng dẫn truy vấn web cơ bản; cần thêm thực hành khai thác tài nguyên và đánh giá kết quả ở tình huống THPT.", resources: [lesson("Tìm thông tin trên web bằng từ khóa phù hợp", "tim-kiem-thong-tin-truc-tuyen"), sheet("Tra nhanh: Tìm thông tin bằng từ khóa", "tim-kiem-thong-tin-truc-tuyen")] },
  "g10-kntt-main-b11": { note: "Bài hiện có về giấy phép và ghi nguồn đáp ứng một phần trách nhiệm bản quyền; còn thiếu chuẩn mực ứng xử trực tuyến.", resources: [lesson("Dùng hình ảnh số đúng giấy phép và ghi nguồn", "ban-quyen-va-ghi-nguon")] },
  "g10-kntt-main-b12": { note: "Bài và phiếu mới bao quát phân biệt vector/điểm ảnh, chọn công cụ, thao tác cơ bản Inkscape và tạo biểu tượng. Cần kiểm tra sản phẩm thực hành Inkscape của học sinh; chưa có tệp mẫu hoặc bài thao tác tương tác.", resources: [lesson("Bắt đầu thiết kế đồ họa vector với Inkscape", "inkscape-nen-tang-do-hoa-vector"), sheet("Tra nhanh: Inkscape và đồ họa vector", "inkscape-nen-tang-do-hoa-vector")] },
  "g10-kntt-main-b13": { note: "Bài và phiếu mới hướng dẫn hình khối, màu tô/viền, thứ tự lớp và các phép ghép cơ bản. Cần kiểm chứng thực hành sản phẩm trên phiên bản Inkscape đang dùng; chưa có bài mô phỏng thao tác.", resources: [lesson("Tạo và ghép đối tượng trong Inkscape", "inkscape-doi-tuong-mau-va-phep-ghep"), sheet("Tra nhanh: Đối tượng và phép ghép Inkscape", "inkscape-doi-tuong-mau-va-phep-ghep")] },
  "g10-kntt-main-b14": { note: "Bài và phiếu mới giải thích hình khối/đường tự do, điểm neo, tay nắm, chỉnh đường cong và chữ theo đường. Cần kiểm tra tệp thực hành Inkscape; tên lệnh/giao diện có thể khác giữa phiên bản.", resources: [lesson("Chỉnh đường cong và trình bày chữ trong Inkscape", "inkscape-duong-cong-va-van-ban"), sheet("Tra nhanh: Đường cong và chữ trong Inkscape", "inkscape-duong-cong-va-van-ban")] },
  "g10-kntt-main-b15": { note: "Bài và phiếu mới có dự án poster nguyên bản với yêu cầu, quy trình dựng, tiêu chí đọc/kiểm tra và bàn giao. Cần xem sản phẩm thực tế; chưa có bộ tệp Inkscape minh họa hoặc chấm sản phẩm tự động.", resources: [lesson("Dựng một sản phẩm đồ họa hoàn chỉnh", "du-an-poster-do-hoa-hoan-chinh"), sheet("Tra nhanh: Rà soát sản phẩm đồ họa", "du-an-poster-do-hoa-hoan-chinh")] },
  "g10-kntt-main-b16": { note: "Bài lớp 10 đang dạy cách viết chương trình Python cơ bản; còn thiếu so sánh ngôn ngữ bậc cao với ngôn ngữ máy.", resources: [lesson("Python: dữ liệu vào, biến và điều khiển", "python-lap-trinh-co-ban"), sheet("Tra nhanh: Python cơ bản", "python-co-ban")] },
  "g10-kntt-main-b17": { note: "Bài Python có biến, gán, biểu thức và ví dụ chạy; cần một bài luyện riêng đúng trình tự lệnh gán của SGK.", resources: [lesson("Python: dữ liệu vào, biến và điều khiển", "python-lap-trinh-co-ban"), sheet("Tra nhanh: Python cơ bản", "python-co-ban")] },
  "g10-kntt-main-b18": { note: "Bài Python đã có input() và print() trong chương trình ví dụ; cần bổ sung thực hành nhập/xuất theo yêu cầu bài SGK.", resources: [lesson("Python: dữ liệu vào, biến và điều khiển", "python-lap-trinh-co-ban"), sheet("Tra nhanh: Python cơ bản", "python-co-ban")] },
  "g10-kntt-main-b19": { note: "Bài Python có if/else và thụt lề trong ví dụ; còn thiếu luyện tập nhiều nhánh và điều kiện tổ hợp.", resources: [lesson("Python: dữ liệu vào, biến và điều khiển", "python-lap-trinh-co-ban"), sheet("Tra nhanh: Python cơ bản", "python-co-ban")] },
  "g10-kntt-main-b20": { note: "Bài Python có for, range() và một ví dụ cộng dãy; còn thiếu thực hành đa dạng với số lần lặp xác định.", resources: [lesson("Python: dữ liệu vào, biến và điều khiển", "python-lap-trinh-co-ban"), sheet("Tra nhanh: Python cơ bản", "python-co-ban")] },
  "g10-kntt-main-b21": { note: "Có bài Python về while, điều kiện dừng và cập nhật trạng thái; cần nâng mức bài tập và đối chiếu cấu trúc đúng bài SGK lớp 10.", resources: [lesson("Dùng vòng lặp while với điều kiện dừng", "python-vong-lap-while")] },
  "g10-kntt-main-b22": { note: "Bài hiện có giới thiệu chuỗi/danh sách, chỉ số và duyệt; cần đối chiếu đủ thao tác và đặc trưng kiểu danh sách trong SGK.", resources: [lesson("Chuỗi và danh sách trong Python", "python-chuoi-va-danh-sach"), sheet("Tra nhanh: Chuỗi và danh sách Python", "python-chuoi-danh-sach")] },
  "g10-kntt-main-b23": { note: "Bài hiện có minh họa duyệt và truy cập danh sách; còn thiếu một tập hợp lệnh làm việc với danh sách theo SGK.", resources: [lesson("Chuỗi và danh sách trong Python", "python-chuoi-va-danh-sach"), sheet("Tra nhanh: Chuỗi và danh sách Python", "python-chuoi-danh-sach")] },
  "g10-kntt-main-b24": { note: "Bài hiện có giải thích chuỗi, chỉ số và lát cắt; cần mở rộng các phép xử lí xâu trong sách.", resources: [lesson("Chuỗi và danh sách trong Python", "python-chuoi-va-danh-sach"), sheet("Tra nhanh: Chuỗi và danh sách Python", "python-chuoi-danh-sach")] },
  "g10-kntt-main-b25": { note: "Tài liệu hiện có xử lí chỉ số, lát cắt và duyệt chuỗi; chưa kiểm đủ các lệnh xử lí xâu yêu cầu trong SGK.", resources: [lesson("Chuỗi và danh sách trong Python", "python-chuoi-va-danh-sach"), sheet("Tra nhanh: Chuỗi và danh sách Python", "python-chuoi-danh-sach")] },
  "g10-kntt-main-b26": { note: "Bài lớp 10 có hàm với dữ liệu vào/kết quả và ca kiểm thử; cần mở rộng kiến thức và ví dụ theo yêu cầu của bài SGK.", resources: [lesson("Hàm nhỏ, thư viện và kiểm thử", "python-ham-kiem-thu")] },
  "g10-kntt-main-b27": { note: "Bài hàm hiện có tham số và kết quả; tài liệu tham số theo tên đi sâu hơn, nhưng cần một phần nền về tham số/đối số tương ứng SGK.", resources: [lesson("Hàm nhỏ, thư viện và kiểm thử", "python-ham-kiem-thu"), lesson("Đặt tham số bắt buộc truyền theo tên trong Python", "python-tham-so-chi-nhan-tu-khoa")] },
  "g10-kntt-main-b28": { note: "Tài liệu hiện có minh họa biến trong closure và nonlocal ở mức nâng cao; thiếu giải thích nền về phạm vi biến cục bộ/toàn cục.", resources: [lesson("Tạo hàm giữ trạng thái riêng bằng closure", "python-ham-giu-trang-thai-bang-closure")] },
  "g10-kntt-main-b29": { note: "Phiếu Python chỉ nhắc lỗi cú pháp/thụt lề; cần mở rộng lỗi khi chạy, lỗi logic và cách nhận diện theo bài.", resources: [sheet("Tra nhanh: Python cơ bản", "python-co-ban"), lesson("Nhận biết lỗi cú pháp, lỗi khi chạy và lỗi logic", "ba-loai-loi-lap-trinh")] },
  "g10-kntt-main-b30": { note: "Kho có cả truy vết và chọn ca kiểm thử; cần gom thành quy trình kiểm thử/gỡ lỗi và đối chiếu các yêu cầu thực hành trong SGK.", resources: [lesson("Gỡ lỗi bằng bảng truy vết", "go-loi-bang-bang-truy-vet"), sheet("Tra nhanh: Bảng truy vết gỡ lỗi", "bang-truy-vet-go-loi"), lesson("Hàm nhỏ, thư viện và kiểm thử", "python-ham-kiem-thu")] },
  "g10-kntt-main-b31": { note: "Bài Python có một chương trình nhỏ chạy được và câu hỏi tự kiểm tra; cần thêm nhiệm vụ theo dạng thực hành trong SGK.", resources: [lesson("Python: dữ liệu vào, biến và điều khiển", "python-lap-trinh-co-ban"), sheet("Tra nhanh: Python cơ bản", "python-co-ban")] },
  "g10-kntt-main-b32": { note: "Bài và phiếu Python đang gom biến, nhập/xuất, điều kiện, vòng lặp và danh sách; cần rà từng yêu cầu ôn tập trong sách.", resources: [lesson("Python: dữ liệu vào, biến và điều khiển", "python-lap-trinh-co-ban"), sheet("Tra nhanh: Python cơ bản", "python-co-ban")] },
  "g10-kntt-main-b33": { note: "Bài và phiếu mới mô tả công việc, sản phẩm, kĩ năng và hoạt động tra cứu nguồn nghề đồ họa. Cần cập nhật dẫn chứng địa phương theo thời điểm và xem sản phẩm tra cứu/chia sẻ của học sinh.", resources: [lesson("Tìm hiểu nghề thiết kế đồ họa bằng thông tin có căn cứ", "tim-hieu-nghe-thiet-ke-do-hoa"), sheet("Tra nhanh: Nghề thiết kế đồ họa", "tim-hieu-nghe-thiet-ke-do-hoa")] },
  "g10-kntt-main-b34": { note: "Bài và phiếu mới bao quát quy trình phát triển phần mềm, vai trò, kĩ năng và cách tra cứu con đường học tập/nghề. Cần cập nhật nguồn tuyển sinh/việc làm theo địa phương và thời điểm, rồi đánh giá sản phẩm tìm hiểu của học sinh.", resources: [lesson("Nghề phát triển phần mềm: từ yêu cầu đến bảo trì", "tim-hieu-nghe-phat-trien-phan-mem"), sheet("Tra nhanh: Nghề phát triển phần mềm", "tim-hieu-nghe-phat-trien-phan-mem")] },
  "g10-kntt-special-ict-c01-b01": { note: "Bài và phiếu mới hướng dẫn dựng cấu trúc nhiều cấp bằng kiểu tiêu đề, khung điều hướng và mẫu định dạng. Cần kiểm tra trong trình soạn thảo đang dùng và xem tệp cẩm nang hoàn chỉnh.", resources: [lesson("Lập dàn ý và định dạng văn bản bằng kiểu có sẵn", "thud10-lap-dan-y-va-style-van-ban"), sheet("Tra nhanh · Dàn ý và kiểu văn bản", "thud10-lap-dan-y-va-style-van-ban")] },
  "g10-kntt-special-ict-c01-b02": { note: "Bài và phiếu mới bao quát chèn/cắt ảnh, quấn chữ và kiểm tra chú thích/quyền sử dụng. Cần thử với tệp ảnh và phiên bản trình soạn thảo tại trường.", resources: [lesson("Đặt và định dạng ảnh trong tài liệu nhiều trang", "thud10-trinh-bay-anh-trong-van-ban"), sheet("Tra nhanh · Đặt ảnh trong văn bản", "thud10-trinh-bay-anh-trong-van-ban")] },
  "g10-kntt-special-ict-c01-b03": { note: "Bài và phiếu mới hướng dẫn hình khối, hộp chữ, căn chỉnh và sắp lớp để tạo sơ đồ. Cần đánh giá khả năng đọc/sửa trên sản phẩm của học sinh.", resources: [lesson("Dùng hình khối và hộp văn bản để làm rõ thông tin", "thud10-hinh-khoi-va-hop-van-ban"), sheet("Tra nhanh · Hình khối và hộp văn bản", "thud10-hinh-khoi-va-hop-van-ban")] },
  "g10-kntt-special-ict-c01-b04": { note: "Bài và phiếu mới ghép kiểu tiêu đề, mục lục tự động và xuất PDF. Cần thử xuất bản nhiều trang, cập nhật số trang và mở lại trên phần mềm khác.", resources: [lesson("Tạo mục lục tự động và xuất bản tài liệu PDF", "thud10-muc-luc-va-xuat-ban-pdf"), sheet("Tra nhanh · Mục lục và PDF", "thud10-muc-luc-va-xuat-ban-pdf")] },
  "g10-kntt-special-ict-c02-b01": { note: "Bài và phiếu mới dùng Format as Table để tạo danh mục vật liệu có bộ lọc và tự mở rộng. Cần xác minh thao tác trên Excel/phần mềm bảng tính sẵn có.", resources: [lesson("Tạo bảng dữ liệu có cấu trúc trong phần mềm bảng tính", "thud10-bang-du-lieu-co-cau-truc"), sheet("Tra nhanh · Bảng dữ liệu có cấu trúc", "thud10-bang-du-lieu-co-cau-truc")] },
  "g10-kntt-special-ict-c02-b02": { note: "Bài và phiếu mới giải thích hộp kiểm, ô liên kết và kiểm tra hai trạng thái bằng biểu mẫu giả lập. Cần thực hành trên phiên bản bảng tính có Form Controls.", resources: [lesson("Nhận lựa chọn bằng hộp kiểm trong bảng tính", "thud10-bieu-mau-hop-kiem-bang-tinh"), sheet("Tra nhanh · Hộp kiểm trong bảng tính", "thud10-bieu-mau-hop-kiem-bang-tinh")] },
  "g10-kntt-special-ict-c02-b03": { note: "Bài và phiếu mới dùng IF cho quy tắc dự toán tự tạo, có ca thử dưới/bằng/trên ngưỡng. Cần so công thức trên phần mềm và kiểm tra với các khoản đầu vào của dự án.", resources: [lesson("Tính dự toán theo điều kiện bằng hàm IF", "thud10-du-toan-voi-ham-if"), sheet("Tra nhanh · Hàm IF trong dự toán", "thud10-du-toan-voi-ham-if")] },
  "g10-kntt-special-ict-c02-b04": { note: "Bài và phiếu mới tra mã bằng VLOOKUP khớp chính xác, khóa vùng dữ liệu và thử mã thiếu. Cần chạy thử công thức trên thiết lập ngôn ngữ/vùng đang dùng.", resources: [lesson("Tra đơn giá từ bảng bằng VLOOKUP", "thud10-tra-cuu-bang-vlookup"), sheet("Tra nhanh · VLOOKUP khớp mã chính xác", "thud10-tra-cuu-bang-vlookup")] },
  "g10-kntt-special-ict-c02-b05": { note: "Bài và phiếu mới yêu cầu chọn chỉ số thống kê/biểu đồ theo câu hỏi và nêu giới hạn dữ liệu. Cần rà công thức trên bảng số liệu do học sinh tạo.", resources: [lesson("Tổng hợp số liệu và so sánh phương án bằng bảng tính", "thud10-thong-ke-va-chon-phuong-an"), sheet("Tra nhanh · Thống kê và biểu đồ", "thud10-thong-ke-va-chon-phuong-an")] },
  "g10-kntt-special-ict-c02-b06": { note: "Bài và phiếu mới phân biệt TODAY/NOW, ngày cập nhật và bản xuất biểu mẫu. Cần kiểm tra thời gian, thiết lập vùng và tệp PDF trên máy đích.", resources: [lesson("Dùng hàm thời gian và xuất biểu mẫu thành phẩm", "thud10-ham-thoi-gian-va-xuat-bao-gia"), sheet("Tra nhanh · TODAY, NOW và xuất PDF", "thud10-ham-thoi-gian-va-xuat-bao-gia")] },
  "g10-kntt-special-ict-c02-b07": { note: "Bài và phiếu mới đề xuất ca kiểm thử bình thường, biên, bỏ chọn, mã thiếu và ô trống; có hướng dẫn rà soát chéo/đóng gói. Cần kiểm thử tệp dự án hoàn chỉnh.", resources: [lesson("Kiểm thử và đóng gói sản phẩm bảng tính", "thud10-kiem-thu-va-dong-goi-bang-tinh"), sheet("Tra nhanh · Kiểm thử và bàn giao bảng tính", "thud10-kiem-thu-va-dong-goi-bang-tinh")] },
  "g10-kntt-special-ict-c03-b01": { note: "Bài và phiếu mới tổ chức thông điệp theo người xem và định dạng chung bằng Slide Master. Cần kiểm tra bố cục trên phần mềm trình chiếu của lớp.", resources: [lesson("Lập ý tưởng và cấu trúc bài trình chiếu", "thud10-y-tuong-va-slide-master"), sheet("Tra nhanh · Dàn ý và Slide Master", "thud10-y-tuong-va-slide-master")] },
  "g10-kntt-special-ict-c03-b02": { note: "Bài và phiếu mới hướng dẫn chèn video, cách phát, quyền sử dụng và kiểm tra đường dẫn media. Cần thử phát trên thiết bị/phiên bản đích.", resources: [lesson("Chèn video làm minh họa cho bài trình chiếu", "thud10-chen-video-vao-trinh-chieu"), sheet("Tra nhanh · Video trong trang chiếu", "thud10-chen-video-vao-trinh-chieu")] },
  "g10-kntt-special-ict-c03-b03": { note: "Bài và phiếu mới hướng dẫn gắn hoạt hình vào nút bằng trigger và kiểm tra phản hồi ban đầu/đúng/sai. Cần chạy tương tác trên phiên bản trình chiếu đang dùng.", resources: [lesson("Tạo trò chơi lựa chọn bằng trigger trong trang chiếu", "thud10-trigger-tro-choi-trinh-chieu"), sheet("Tra nhanh · Trigger trong trình chiếu", "thud10-trigger-tro-choi-trinh-chieu")] },
  "g10-kntt-special-ict-c03-b04": { note: "Bài và phiếu mới ghép lời dẫn, thu âm, căn thời gian và xuất video; có nhắc phụ đề/quyền ghi âm. Cần nghe/xem tệp xuất thực tế trên thiết bị đích.", resources: [lesson("Thu âm lời dẫn và xuất bài trình chiếu thành video", "thud10-thu-am-va-xuat-video"), sheet("Tra nhanh · Thu âm và xuất video", "thud10-thu-am-va-xuat-video")] },
  "g10-kntt-special-cs-b01": { note: "Bài robot giải thích luồng cảm biến–điều khiển–hành động và nêu bộ phận điển hình; cần đối chiếu thêm với từng mẫu robot đang dùng.", resources: [lesson("Lập trình robot giáo dục theo cảm biến", "robot-giao-duc")] },
  "g10-kntt-special-cs-b02": { note: "Bài và phiếu mới phân tích vai trò bộ điều khiển, đường tín hiệu và khác biệt giữa động cơ DC/servo; cần đọc sơ đồ đúng bộ kit của trường.", resources: [lesson("Bảng mạch điều khiển và cơ cấu chấp hành của robot", "robot-bang-mach-va-co-cau-chap-hanh"), sheet("Tra nhanh: Bảng mạch, động cơ DC và servo", "robot-bang-mach-va-co-cau-chap-hanh")] },
  "g10-kntt-special-cs-b03": { note: "Bài robot hiện có giải thích vai trò cảm biến và một số tình huống vật cản/vạch; còn thiếu phân loại, cấu tạo và cách kết nối các phụ kiện cụ thể theo kit.", resources: [lesson("Lập trình robot giáo dục theo cảm biến", "robot-giao-duc")] },
  "g10-kntt-special-cs-b04": { note: "Bài và phiếu mới mở rộng checklist lắp ráp, kết nối, kiểm tra trạng thái sẵn sàng; cần thử quy trình với robot và sơ đồ của thiết bị trường.", resources: [lesson("Lắp ráp và kết nối robot giáo dục", "lap-rap-va-ket-noi-robot"), sheet("Tra nhanh: Lắp ráp, kết nối và kiểm tra robot", "lap-rap-va-ket-noi-robot")] },
  "g10-kntt-special-cs-b05": { note: "Bài và phiếu mới mô tả vai trò phần mềm cùng quy trình USB/Bluetooth/Wi-Fi; cần xác minh các bước trên phần mềm được trường cấp.", resources: [lesson("Dùng phần mềm lập trình để kết nối robot", "robot-phan-mem-ket-noi"), sheet("Tra nhanh: Phần mềm và kết nối robot", "robot-phan-mem-ket-noi")] },
  "g10-kntt-special-cs-b06": { note: "Bài và phiếu mới nêu khung khởi tạo–xử lí–kết thúc, cách kiểm tra lệnh và thoát an toàn; cần đối chiếu khối lệnh trên phiên bản phần mềm lớp đang dùng.", resources: [lesson("Cấu trúc chương trình điều khiển robot", "robot-chuong-trinh-dieu-khien"), sheet("Tra nhanh: Khung chương trình robot", "robot-chuong-trinh-dieu-khien")] },
  "g10-kntt-special-cs-b07": { note: "Bài và phiếu mới rà checklist cài đặt/nhận thiết bị và xử lí lỗi thường gặp; cần thực hành trên máy được cấp quyền và bộ kit cụ thể.", resources: [lesson("Lắp ráp và kết nối robot giáo dục", "lap-rap-va-ket-noi-robot"), sheet("Tra nhanh: Lắp ráp, kết nối và kiểm tra robot", "lap-rap-va-ket-noi-robot")] },
  "g10-kntt-special-cs-b08": { note: "Bài và phiếu mới phân biệt nguồn, kênh kết nối và trạng thái từng thiết bị; cần ghi nhận kết quả chẩn đoán trên phần mềm/robot thực tế.", resources: [lesson("Lắp ráp và kết nối robot giáo dục", "lap-rap-va-ket-noi-robot"), sheet("Tra nhanh: Lắp ráp, kết nối và kiểm tra robot", "lap-rap-va-ket-noi-robot")] },
  "g10-kntt-special-cs-b09": { note: "Bài và phiếu mới dùng lệnh DC/servo để mô tả tiến, rẽ, đặt cơ cấu và đề xuất ca thử thấp tốc; cần kiểm tra trên loại động cơ của lớp.", resources: [lesson("Lập trình chuyển động cho robot", "robot-dieu-khien-chuyen-dong"), sheet("Tra nhanh: Lệnh chuyển động robot", "robot-dieu-khien-chuyen-dong")] },
  "g10-kntt-special-cs-b10": { note: "Bài robot hiện có ví dụ siêu âm dừng trước vật cản; cần chạy thử ngưỡng và quy tắc dừng trên sa bàn/thiết bị của lớp.", resources: [lesson("Lập trình robot giáo dục theo cảm biến", "robot-giao-duc")] },
  "g10-kntt-special-cs-b11": { note: "Bài robot hiện có tình huống nhận biết vạch; chưa hướng dẫn đầy đủ việc dùng cảm biến dò đường để dẫn robot tự động qua tuyến.", resources: [lesson("Lập trình robot giáo dục theo cảm biến", "robot-giao-duc")] },
  "g10-kntt-special-cs-b12": { note: "Bài và phiếu mới chuyển tuyến sa bàn thành bảng trạng thái kết hợp cảm biến dò đường/siêu âm; cần hiệu chỉnh riêng từng cảm biến trên sa bàn của trường.", resources: [lesson("Thực hành điều khiển robot trên sa bàn", "robot-dieu-khien-tren-sa-ban"), sheet("Tra nhanh: Robot trên sa bàn", "robot-dieu-khien-tren-sa-ban")] },
  "g10-kntt-special-cs-b13": { note: "Bài và phiếu mới gắn còi/đèn/phụ kiện với trạng thái và cách thử riêng; cần dùng phụ kiện tương thích và cấu hình theo kit.", resources: [lesson("Lập trình điều khiển còi, đèn và phụ kiện robot", "robot-dieu-khien-phu-kien"), sheet("Tra nhanh: Còi, đèn và phụ kiện robot", "robot-dieu-khien-phu-kien")] },
  "g10-kntt-special-cs-b14": { note: "Bài và phiếu mới tích hợp cảm biến, chuyển động, phụ kiện và ca kiểm thử cho dự án; cần nghiệm thu sản phẩm nhóm chạy trên sa bàn thực tế.", resources: [lesson("Dự án robot vượt tuyến trên sa bàn", "du-an-robot-tren-sa-ban"), sheet("Tra nhanh: Dự án robot trên sa bàn", "du-an-robot-tren-sa-ban")] },
};
const grade11ReviewGroups: readonly [ids: string, note: string, resources: readonly { title: string; kind: string; url: string }[]][] = [
  ["g11-kntt-common-b01", "Bài mới giải thích vai trò điều phối của hệ điều hành; cần đối chiếu lịch sử/tiện ích của các hệ điều hành trong phiên bản sách.", [lesson("Hệ điều hành điều phối máy tính", "thpt11-he-dieu-hanh"), sheet("Tra nhanh: Hệ điều hành điều phối máy tính", "thpt11-he-dieu-hanh")]],
  ["g11-kntt-common-b02", "Bài và phiếu có thao tác tệp/ứng dụng an toàn trên máy thực hành; cần chạy trên hệ điều hành và thiết bị trường cấp.", [lesson("Thực hành quản lí tệp và ứng dụng trên hệ điều hành", "thpt11-thuc-hanh-he-dieu-hanh"), sheet("Tra nhanh: Thực hành quản lí tệp và ứng dụng trên hệ điều hành", "thpt11-thuc-hanh-he-dieu-hanh")]],
  ["g11-kntt-common-b03", "Bài so sánh giấy phép và ứng dụng trực tuyến; cần kiểm tra chính sách/phiên bản dịch vụ cụ thể trước khi dùng.", [lesson("Chọn phần mềm nguồn mở và ứng dụng chạy trên Internet", "thpt11-phan-mem-nguon-mo-dich-vu-web"), sheet("Tra nhanh: Chọn phần mềm nguồn mở và ứng dụng chạy trên Internet", "thpt11-phan-mem-nguon-mo-dich-vu-web")]],
  ["g11-kntt-common-b04", "Bài mô tả CPU, RAM, lưu trữ và cách chọn theo tác vụ; chưa thay thế việc đọc thông số linh kiện trên máy thật.", [lesson("CPU, RAM và thiết bị lưu trữ phối hợp ra sao", "thpt11-linh-kien-va-hieu-nang-may-tinh"), sheet("Tra nhanh: CPU, RAM và thiết bị lưu trữ phối hợp ra sao", "thpt11-linh-kien-va-hieu-nang-may-tinh")]],
  ["g11-kntt-common-b05", "Bài thực hành kết nối và đọc thông số; cần làm với thiết bị có hướng dẫn và quyền sử dụng tại lớp.", [lesson("Đọc thông số và kết nối thiết bị số", "thpt11-ket-noi-thiet-bi-so"), sheet("Tra nhanh: Đọc thông số và kết nối thiết bị số", "thpt11-ket-noi-thiet-bi-so")]],
  ["g11-kntt-common-b06", "Bài có quy trình chia sẻ/quản lí quyền; cần xác nhận giao diện dịch vụ trường dùng và không dùng tài liệu riêng thật.", [lesson("Lưu trữ và chia sẻ tệp trên dịch vụ trực tuyến", "thpt11-luu-tru-chia-se-dam-may"), sheet("Tra nhanh: Lưu trữ và chia sẻ tệp trên dịch vụ trực tuyến", "thpt11-luu-tru-chia-se-dam-may")]],
  ["g11-kntt-common-b07", "Bài có quy trình tạo truy vấn và đối chiếu nguồn; cần thực hành trên công cụ tìm kiếm hiện có.", [lesson("Tìm kiếm thông tin và kiểm chứng nguồn trên Internet", "thpt11-tim-kiem-tham-dinh-nguon"), sheet("Tra nhanh: Tìm kiếm thông tin và kiểm chứng nguồn trên Internet", "thpt11-tim-kiem-tham-dinh-nguon")]],
  ["g11-kntt-common-b08", "Bản nháp email/bài đăng dùng người nhận giả lập; cần kiểm tra thao tác trên ứng dụng lớp mà không gửi dữ liệu riêng.", [lesson("Thực hành email và mạng xã hội có mục đích", "thpt11-thuc-hanh-email-mang-xa-hoi"), sheet("Tra nhanh: Thực hành email và mạng xã hội có mục đích", "thpt11-thuc-hanh-email-mang-xa-hoi")]],
  ["g11-kntt-common-b09", "Bài nhận diện lừa đảo và ứng xử an toàn; tình huống/mẫu cảnh báo cần được cập nhật theo kênh nhà trường.", [lesson("Giao tiếp an toàn và nhận diện lừa đảo trực tuyến", "thpt11-giao-tiep-an-toan-mang"), sheet("Tra nhanh: Giao tiếp an toàn và nhận diện lừa đảo trực tuyến", "thpt11-giao-tiep-an-toan-mang")]],
  ["g11-kntt-common-b10", "Bài chuyển yêu cầu quản lí thành thực thể/trường và câu hỏi; cần làm rõ thêm nhu cầu khai thác trong bài toán lớp học.", [lesson("Từ bài toán quản lí đến mô hình dữ liệu", "thpt11-du-lieu-cho-bai-toan-quan-ly"), sheet("Tra nhanh: Từ bài toán quản lí đến mô hình dữ liệu", "thpt11-du-lieu-cho-bai-toan-quan-ly")]],
  ["g11-kntt-common-b11 g11-kntt-common-b13", "Bài thiết kế bảng và khóa dùng dữ liệu tổng hợp; cần đối chiếu đủ quan hệ, khóa và truy vấn theo yêu cầu SGK.", [lesson("Thiết kế bảng quan hệ và chọn khóa", "thpt11-thiet-ke-bang-va-khoa"), sheet("Tra nhanh: Thiết kế bảng quan hệ và chọn khóa", "thpt11-thiet-ke-bang-va-khoa")]],
  ["g11-kntt-common-b12 g11-kntt-ict-b17 g11-kntt-ict-b19", "Bài thực hành lược đồ/bảng và thao tác tạo CSDL còn trung tính phần mềm; cần hoàn thành trên hệ quản trị mà SGK/trường sử dụng.", [lesson("Tạo cơ sở dữ liệu nhỏ từ lược đồ bảng", "thpt11-tao-bang-co-so-du-lieu"), sheet("Tra nhanh: Tạo cơ sở dữ liệu nhỏ từ lược đồ bảng", "thpt11-tao-bang-co-so-du-lieu")]],
  ["g11-kntt-common-b14 g11-kntt-ict-b21", "Bài bao quát lọc, sắp xếp và cập nhật có điều kiện; cần rà cú pháp trên hệ quản trị của lớp.", [lesson("Cập nhật và truy vấn dữ liệu có điều kiện", "thpt11-cap-nhat-truy-van-du-lieu"), sheet("Tra nhanh: Cập nhật và truy vấn dữ liệu có điều kiện", "thpt11-cap-nhat-truy-van-du-lieu")]],
  ["g11-kntt-common-b15 g11-kntt-ict-b24", "Bài có phân quyền và sao lưu/phục hồi mẫu; cần thử phục hồi trên bản sao bằng phần mềm của trường.", [lesson("Sao lưu, phục hồi và bảo vệ cơ sở dữ liệu", "thpt11-sao-luu-khoi-phuc-csdl"), sheet("Tra nhanh: Sao lưu, phục hồi và bảo vệ cơ sở dữ liệu", "thpt11-sao-luu-khoi-phuc-csdl")]],
  ["g11-kntt-common-b16", "Bài hướng nghiệp nêu nhiệm vụ/kĩ năng và quy trình tìm tin tuyển dụng; nhu cầu thị trường phải ghi nguồn và ngày truy cập.", [lesson("Tìm hiểu nghề quản trị cơ sở dữ liệu", "thpt11-nghe-quan-tri-csdl"), sheet("Tra nhanh: Tìm hiểu nghề quản trị cơ sở dữ liệu", "thpt11-nghe-quan-tri-csdl")]],
  ["g11-kntt-ict-b18", "Bài thực hành xác định trường và khóa bằng lược đồ ví dụ; cần nộp sản phẩm cấu trúc bảng trên hệ quản trị đang dùng.", [lesson("Thiết kế bảng quan hệ và chọn khóa", "thpt11-thiet-ke-bang-va-khoa"), sheet("Tra nhanh: Thiết kế bảng quan hệ và chọn khóa", "thpt11-thiet-ke-bang-va-khoa")]],
  ["g11-kntt-ict-b20 g11-kntt-ict-b22", "Bài khóa ngoài mô tả quan hệ và trường hợp cập nhật/xóa; cần thử ràng buộc trên bản sao dữ liệu.", [lesson("Tạo quan hệ bằng khóa ngoài và giữ toàn vẹn dữ liệu", "thpt11-khoa-ngoai-va-toan-ven"), sheet("Tra nhanh: Tạo quan hệ bằng khóa ngoài và giữ toàn vẹn dữ liệu", "thpt11-khoa-ngoai-va-toan-ven")]],
  ["g11-kntt-ict-b23", "Bài minh họa nối bảng bằng khóa và phân biệt INNER/LEFT; cần đối chiếu kết quả trên dữ liệu thực hành.", [lesson("Truy xuất dữ liệu qua liên kết các bảng", "thpt11-ket-noi-bang-sql"), sheet("Tra nhanh: Truy xuất dữ liệu qua liên kết các bảng", "thpt11-ket-noi-bang-sql")]],
  ["g11-kntt-ict-b25", "Bài định hướng chọn phần mềm, giữ lớp nguồn và xuất bản; cần làm trên phiên bản phần mềm có sẵn.", [lesson("Chọn phần mềm chỉnh sửa ảnh và quản lí lớp", "thpt11-chon-phan-mem-chinh-sua-anh"), sheet("Tra nhanh: Chọn phần mềm chỉnh sửa ảnh và quản lí lớp", "thpt11-chon-phan-mem-chinh-sua-anh")]],
  ["g11-kntt-ict-b26", "Bài thực hành vùng chọn và tinh chỉnh màu; cần kiểm tra thao tác trên phần mềm ảnh của lớp.", [lesson("Chọn vùng ảnh và tinh chỉnh màu có kiểm soát", "thpt11-chon-vung-va-tinh-chinh-mau"), sheet("Tra nhanh: Chọn vùng ảnh và tinh chỉnh màu có kiểm soát", "thpt11-chon-vung-va-tinh-chinh-mau")]],
  ["g11-kntt-ict-b27", "Bài có công cụ vẽ/retouch và tiêu chí không làm sai lệch ảnh; cần rà với các công cụ phần mềm cụ thể.", [lesson("Vẽ, tô và retouch ảnh số", "thpt11-ve-va-retouch-anh-so"), sheet("Tra nhanh: Vẽ, tô và retouch ảnh số", "thpt11-ve-va-retouch-anh-so")]],
  ["g11-kntt-ict-b28 g11-kntt-special-ict-b11 g11-kntt-special-ict-b12 g11-kntt-special-ict-b13 g11-kntt-special-ict-b14 g11-kntt-special-ict-b15", "Bài/phiếu mô tả khung hình, thời gian trễ và lớp; cần xuất tệp rồi xem thử trong trình phát thực tế.", [lesson("Tạo ảnh động bằng khung hình và thời gian trễ", "thpt11-tao-anh-dong-theo-khung-hinh"), sheet("Tra nhanh: Tạo ảnh động bằng khung hình và thời gian trễ", "thpt11-tao-anh-dong-theo-khung-hinh"), lesson("Tổ chức lớp ảnh và tạo hiệu ứng chuyển động", "thpt11-lop-anh-va-hieu-ung-chuyen-dong"), sheet("Tra nhanh: Tổ chức lớp ảnh và tạo hiệu ứng chuyển động", "thpt11-lop-anh-va-hieu-ung-chuyen-dong")]],
  ["g11-kntt-ict-b29 g11-kntt-ict-b30", "Bài có quy trình timeline, âm thanh, phụ đề và xuất thử; cần chạy trên ứng dụng biên tập video của trường.", [lesson("Biên tập video bằng dòng thời gian", "thpt11-bien-tap-video-tren-dong-thoi-gian"), sheet("Tra nhanh: Biên tập video bằng dòng thời gian", "thpt11-bien-tap-video-tren-dong-thoi-gian")]],
  ["g11-kntt-ict-b31 g11-kntt-special-ict-b06 g11-kntt-special-ict-b07 g11-kntt-special-ict-b08 g11-kntt-special-ict-b09 g11-kntt-special-ict-b10", "Bài storyboard/nhân vật là kế hoạch trước dựng; cần hoàn thành phim ngắn và xem thử âm thanh/hình ảnh trên thiết bị đích.", [lesson("Thiết kế nhân vật và storyboard phim hoạt hình", "thpt11-thiet-ke-nhan-vat-va-storyboard"), sheet("Tra nhanh: Thiết kế nhân vật và storyboard phim hoạt hình", "thpt11-thiet-ke-nhan-vat-va-storyboard"), lesson("Biên tập video bằng dòng thời gian", "thpt11-bien-tap-video-tren-dong-thoi-gian")]],
  ["g11-kntt-special-ict-b01 g11-kntt-special-ict-b02 g11-kntt-special-ict-b03 g11-kntt-special-ict-b04 g11-kntt-special-ict-b05", "Bài vector bao quát lựa chọn khối/đường và bố cục; cần lưu sản phẩm nguồn và đối chiếu thao tác Inkscape trong SGK.", [lesson("Thiết kế sản phẩm trang trí bằng hình vector", "thpt11-ve-trang-tri-vector"), sheet("Tra nhanh: Thiết kế sản phẩm trang trí bằng hình vector", "thpt11-ve-trang-tri-vector"), lesson("Bắt đầu thiết kế đồ họa vector với Inkscape", "inkscape-nen-tang-do-hoa-vector")]],
  ["g11-kntt-cs-b17 g11-kntt-cs-b18", "Bài mảng có ví dụ một/hai chiều và kiểm tra biên; cần chạy thử bằng ngôn ngữ/phần mềm của sách.", [lesson("Tổ chức dữ liệu bằng mảng một chiều và hai chiều", "thpt11-mang-mot-va-hai-chieu"), sheet("Tra nhanh: Tổ chức dữ liệu bằng mảng một chiều và hai chiều", "thpt11-mang-mot-va-hai-chieu")]],
  ["g11-kntt-cs-b19 g11-kntt-cs-b20", "Bài so sánh tuần tự/nhị phân và ca không tìm thấy; cần hoàn thành thuật toán/cài đặt theo yêu cầu SGK.", [lesson("Chọn tìm kiếm tuần tự hay tìm kiếm nhị phân", "thpt11-tim-kiem-tuan-tu-va-nhi-phan"), sheet("Tra nhanh: Chọn tìm kiếm tuần tự hay tìm kiếm nhị phân", "thpt11-tim-kiem-tuan-tu-va-nhi-phan")]],
  ["g11-kntt-cs-b21 g11-kntt-cs-b22", "Bài có trace thuật toán sắp xếp trên dãy nhỏ; cần nộp bảng trạng thái hoặc mã chạy được.", [lesson("Mô phỏng và so sánh thuật toán sắp xếp đơn giản", "thpt11-mo-phong-thuat-toan-sap-xep"), sheet("Tra nhanh: Mô phỏng và so sánh thuật toán sắp xếp đơn giản", "thpt11-mo-phong-thuat-toan-sap-xep")]],
  ["g11-kntt-cs-b23", "Bài thiết kế ca biên và so kết quả dự kiến/thực tế; cần ghi lại lỗi và cách sửa từ chương trình học sinh.", [lesson("Thiết kế ca kiểm thử và đánh giá chương trình", "thpt11-kiem-thu-chuong-trinh"), sheet("Tra nhanh: Thiết kế ca kiểm thử và đánh giá chương trình", "thpt11-kiem-thu-chuong-trinh")]],
  ["g11-kntt-cs-b24 g11-kntt-cs-b25", "Bài giải thích mức tăng số bước và so sánh độ phức tạp; cần ước lượng mã thực tế, không suy ra thời gian chính xác.", [lesson("Ước lượng độ phức tạp thời gian của thuật toán", "thpt11-uoc-luong-do-phuc-tap"), sheet("Tra nhanh: Ước lượng độ phức tạp thời gian của thuật toán", "thpt11-uoc-luong-do-phuc-tap")]],
  ["g11-kntt-cs-b26 g11-kntt-cs-b27", "Bài phân rã yêu cầu và làm mịn bước xử lí; cần sản phẩm thuật toán/chương trình theo bài toán đã chọn.", [lesson("Thiết kế chương trình bằng phương pháp làm mịn dần", "thpt11-lam-min-dan-chuong-trinh"), sheet("Tra nhanh: Thiết kế chương trình bằng phương pháp làm mịn dần", "thpt11-lam-min-dan-chuong-trinh")]],
  ["g11-kntt-cs-b28 g11-kntt-cs-b29 g11-kntt-cs-b30 g11-kntt-cs-b31", "Bài mô tả giao diện hàm/mô đun và tái sử dụng thư viện; cần chạy chương trình từ mô đun riêng và ghi phiên bản thư viện.", [lesson("Tách mô đun và dùng thư viện có tài liệu", "thpt11-mo-dun-va-thu-vien"), sheet("Tra nhanh: Tách mô đun và dùng thư viện có tài liệu", "thpt11-mo-dun-va-thu-vien")]],
  ["g11-kntt-special-cs-b01 g11-kntt-special-cs-b02 g11-kntt-special-cs-b03 g11-kntt-special-cs-b05", "Bài recursion/tổng quan được giữ để luyện trường hợp dừng và phân rã; cần kiểm thử lời gọi, dữ liệu nhỏ và ngôn ngữ thực hành.", [lesson("Đệ quy và chia để trị", "de-quy-chia-de-tri"), sheet("Tra nhanh: Đệ quy: điều kiện dừng và bài toán nhỏ hơn", "cp10-cpp17-recursion-base-case")]],
  ["g11-kntt-special-cs-b04", "Bài mới minh họa ba cọc, luật di chuyển và truy hồi; cần mô phỏng đủ bước cho số đĩa nhỏ.", [lesson("Bài toán Tháp Hà Nội bằng đệ quy", "thpt11-thap-ha-noi-de-quy"), sheet("Tra nhanh: Bài toán Tháp Hà Nội bằng đệ quy", "thpt11-thap-ha-noi-de-quy")]],
  ["g11-kntt-special-cs-b06 g11-kntt-special-cs-b07 g11-kntt-special-cs-b08 g11-kntt-special-cs-b09 g11-kntt-special-cs-b10", "Bài/phiếu nối chia để trị với sắp xếp trộn và tìm kiếm; cần đối chiếu thiết kế thuật toán đầy đủ với đề bài sách.", [lesson("Đệ quy và chia để trị", "de-quy-chia-de-tri"), lesson("Sắp xếp trộn: chia dãy rồi gộp", "sap-xep-tron"), sheet("Tra nhanh: Sắp xếp trộn", "sap-xep-tron")]],
  ["g11-kntt-special-cs-b11 g11-kntt-special-cs-b12", "Bài duyệt tìm kiếm dùng ví dụ trạng thái nhỏ; cần giải thích rõ tập trạng thái và điều kiện kết thúc.", [lesson("Duyệt lựa chọn và quay lui", "duyet-va-quay-lui"), sheet("Tra nhanh: Duyệt lựa chọn và quay lui", "duyet-va-quay-lui")]],
  ["g11-kntt-special-cs-b13 g11-kntt-special-cs-b14 g11-kntt-special-cs-b16", "Bài quay lui có điều kiện thử/hoàn tác và ví dụ mê cung; cần chạy mã hoặc trace đầy đủ trên dữ liệu mới.", [lesson("Duyệt lựa chọn và quay lui", "duyet-va-quay-lui"), lesson("Tìm đường trong mê cung bằng quay lui", "quay-lui-me-cung"), sheet("Tra nhanh: Tìm đường trong mê cung bằng quay lui", "quay-lui-me-cung")]],
  ["g11-kntt-special-cs-b15", "Bài xếp Hậu nêu ràng buộc cột/đường chéo và cách lùi; cần kiểm tra bố trí cùng lời giải của thuật toán.", [lesson("Giải bài toán xếp Hậu bằng quay lui", "thpt11-bai-toan-xep-hau-quay-lui"), sheet("Tra nhanh: Giải bài toán xếp Hậu bằng quay lui", "thpt11-bai-toan-xep-hau-quay-lui")]],
];
for (const [ids, note, resources] of grade11ReviewGroups) {
  for (const id of ids.split(/\s+/)) partialCrosswalk[id] = { note, resources };
}
const grade12ReviewGroups: readonly [ids: string, note: string, resources: readonly { title: string; kind: string; url: string }[]][] = [
  ["g12-kntt-common-b01 g12-kntt-common-b02", "Hai bài dùng hai cặp mới về hệ thống AI, dữ liệu/đầu ra, ứng dụng và giới hạn; ví dụ không thay cho đối chiếu sâu nội dung SGK.", [lesson("Trí tuệ nhân tạo: khái niệm và hệ thống", "thpt12-ai-khai-niem-va-he-thong"), sheet("Tra nhanh: Trí tuệ nhân tạo: khái niệm và hệ thống", "thpt12-ai-khai-niem-va-he-thong"), lesson("AI trong khoa học và đời sống", "thpt12-ai-ung-dung-khoa-hoc-doi-song"), sheet("Tra nhanh: AI trong khoa học và đời sống", "thpt12-ai-ung-dung-khoa-hoc-doi-song")]],
  ["g12-kntt-common-b03", "Bài mới phân biệt switch, router và điểm truy cập; cần kiểm tra sơ đồ/thao tác trên thiết bị mạng mà trường sử dụng.", [lesson("Switch, router và thiết bị mạng thông dụng", "thpt12-thiet-bi-mang-switch-router"), sheet("Tra nhanh: Switch, router và thiết bị mạng thông dụng", "thpt12-thiet-bi-mang-switch-router")]],
  ["g12-kntt-common-b04", "Bài mới mô tả TCP/IP, DNS và các lớp giao thức bằng ví dụ; cần đối chiếu thuật ngữ/độ sâu với sách.", [lesson("Giao thức mạng và mô hình TCP/IP", "thpt12-giao-thuc-mang-tcp-ip"), sheet("Tra nhanh: Giao thức mạng và mô hình TCP/IP", "thpt12-giao-thuc-mang-tcp-ip")]],
  ["g12-kntt-common-b05", "Bài/phiếu mới hướng dẫn chia sẻ và thu hồi quyền; cần thực hành trên dịch vụ mạng trường cấp, bằng tài khoản thử.", [lesson("Chia sẻ tài nguyên trong mạng an toàn", "thpt12-chia-se-tai-nguyen-mang"), sheet("Tra nhanh: Chia sẻ tài nguyên trong mạng an toàn", "thpt12-chia-se-tai-nguyen-mang")]],
  ["g12-kntt-common-b06", "Bài mới có tình huống kiểm chứng nguồn, bảo vệ quyền riêng tư và báo cáo an toàn; cần cập nhật quy định/kênh hỗ trợ địa phương.", [lesson("Giao tiếp và ứng xử an toàn trong không gian mạng", "thpt12-ung-xu-an-toan-khong-gian-mang"), sheet("Tra nhanh: Giao tiếp và ứng xử an toàn trong không gian mạng", "thpt12-ung-xu-an-toan-khong-gian-mang")]],
  ["g12-kntt-common-b07", "Bài HTML/CSS hiện có giới thiệu cấu trúc, kiểu trình bày và trang mẫu; cần soát các phần tử/nhiệm vụ cụ thể theo bài SGK.", [lesson("Tạo trang web tĩnh bằng HTML và CSS", "html-css-trang-web")]],
  ["g12-kntt-common-b08", "Bài mới phân cấp tiêu đề, đoạn và nhấn mạnh bằng ngữ nghĩa HTML; cần kiểm tra sản phẩm web của học sinh.", [lesson("Định dạng văn bản với HTML có ngữ nghĩa", "thpt12-html-dinh-dang-van-ban"), sheet("Tra nhanh: Định dạng văn bản với HTML có ngữ nghĩa", "thpt12-html-dinh-dang-van-ban")]],
  ["g12-kntt-common-b09", "Bài mới thực hành danh sách và bảng dữ liệu có tiêu đề; còn cần thử hiển thị với bộ trình duyệt/thiết bị của lớp.", [lesson("Tạo danh sách và bảng dữ liệu HTML", "thpt12-html-danh-sach-va-bang"), sheet("Tra nhanh: Tạo danh sách và bảng dữ liệu HTML", "thpt12-html-danh-sach-va-bang")]],
  ["g12-kntt-common-b10", "Bài mới phân biệt URL và đường dẫn tương đối, kèm kiểm tra liên kết; cần xác minh cấu trúc tệp của dự án lớp.", [lesson("Tạo liên kết giữa các trang web", "thpt12-html-lien-ket-giua-trang"), sheet("Tra nhanh: Tạo liên kết giữa các trang web", "thpt12-html-lien-ket-giua-trang")]],
  ["g12-kntt-common-b11", "Bài mới bao quát ảnh, media và iframe cùng văn bản thay thế/quyền; cần kiểm tra tệp và dịch vụ nhúng cụ thể.", [lesson("Chèn đa phương tiện và khung nội tuyến", "thpt12-html-da-phuong-tien-iframe"), sheet("Tra nhanh: Chèn đa phương tiện và khung nội tuyến", "thpt12-html-da-phuong-tien-iframe")]],
  ["g12-kntt-common-b12", "Bài và phiếu hiện có dạy nhãn, kiểm tra đầu vào và giới hạn xác thực trình duyệt; cần nộp biểu mẫu hoạt động trong môi trường thực hành.", [lesson("Biểu mẫu HTML có kiểm tra đầu vào", "html-bieu-mau-xac-thuc"), sheet("Tra nhanh: Biểu mẫu HTML", "html-bieu-mau")]],
  ["g12-kntt-common-b13", "Bài mới phân biệt bộ chọn phần tử/class/id và viết quy tắc CSS; cần kiểm tra trong tệp dự án lớp.", [lesson("CSS và bộ chọn cơ bản", "thpt12-css-khai-niem-bo-chon"), sheet("Tra nhanh: CSS và bộ chọn cơ bản", "thpt12-css-khai-niem-bo-chon")]],
  ["g12-kntt-common-b14", "Bài mới luyện phông, kích thước, khoảng dòng và phóng to; cần xem khả năng đọc thực tế trên màn hình trường.", [lesson("Định dạng văn bản bằng CSS", "thpt12-css-dinh-dang-van-ban"), sheet("Tra nhanh: Định dạng văn bản bằng CSS", "thpt12-css-dinh-dang-van-ban")]],
  ["g12-kntt-common-b15", "Bài mới chọn màu chữ/nền và bổ sung tín hiệu ngoài màu; cần kiểm tra tương phản trên tổ hợp màu của dự án.", [lesson("Tạo màu cho chữ và nền có tương phản", "thpt12-css-mau-chu-va-nen"), sheet("Tra nhanh: Tạo màu cho chữ và nền có tương phản", "thpt12-css-mau-chu-va-nen")]],
  ["g12-kntt-common-b16", "Bài mới giải thích padding, border, margin và kiểm tra tràn; cần đối chiếu kết quả trên trình duyệt/khổ màn hình thực tế.", [lesson("Định dạng khung và đường viền bằng CSS", "thpt12-css-khung-va-duong-vien"), sheet("Tra nhanh: Định dạng khung và đường viền bằng CSS", "thpt12-css-khung-va-duong-vien")]],
  ["g12-kntt-common-b17", "Bài mới thực hành cascade, độ đặc hiệu và thứ tự khai báo; ví dụ nhập môn cần mở rộng theo lớp cascade dùng trong dự án.", [lesson("Thứ tự ưu tiên của bộ chọn CSS", "thpt12-css-thu-tu-uu-tien-bo-chon"), sheet("Tra nhanh: Thứ tự ưu tiên của bộ chọn CSS", "thpt12-css-thu-tu-uu-tien-bo-chon")]],
  ["g12-kntt-common-b18", "Dự án mới tích hợp HTML/CSS, liên kết, media và checklist sử dụng; cần nghiệm thu trang chạy được bằng sản phẩm thật.", [lesson("Dự án trang web hoàn chỉnh cho câu lạc bộ", "thpt12-du-an-trang-web-hoan-chinh"), sheet("Tra nhanh: Dự án trang web hoàn chỉnh cho câu lạc bộ", "thpt12-du-an-trang-web-hoan-chinh")]],
  ["g12-kntt-common-b19", "Bài hướng nghiệp mới mô tả nhiệm vụ và quy trình chẩn đoán; nguồn nhu cầu nghề/cơ hội địa phương cần được cập nhật theo ngày.", [lesson("Tìm hiểu nghề sửa chữa và bảo trì máy tính", "thpt12-nghe-sua-chua-bao-tri-may-tinh"), sheet("Tra nhanh: Tìm hiểu nghề sửa chữa và bảo trì máy tính", "thpt12-nghe-sua-chua-bao-tri-may-tinh")]],
  ["g12-kntt-common-b20", "Bài hướng nghiệp mới giới thiệu vận hành hạ tầng, quyền và trách nhiệm quản trị; yêu cầu nghề cần đối chiếu với nguồn tuyển dụng hiện hành.", [lesson("Tìm hiểu nghề quản trị công nghệ thông tin", "thpt12-nghe-quan-tri-cong-nghe-thong-tin"), sheet("Tra nhanh: Tìm hiểu nghề quản trị công nghệ thông tin", "thpt12-nghe-quan-tri-cong-nghe-thong-tin")]],
  ["g12-kntt-common-b21", "Bài/phiếu mới cung cấp quy trình hội thảo, câu hỏi và kiểm chứng nội dung; cần thực hiện với khách mời/nguồn nghề thực tế.", [lesson("Tổ chức hội thảo hướng nghiệp IT có nguồn kiểm chứng", "thpt12-hoi-thao-huong-nghiep-it"), sheet("Tra nhanh: Tổ chức hội thảo hướng nghiệp IT có nguồn kiểm chứng", "thpt12-hoi-thao-huong-nghiep-it")]],
  ["g12-kntt-cs-b22", "Bài mới phân loại switch/router/access point và vẽ đường đi; cần kiểm tra sơ đồ thiết bị thật theo nội quy phòng máy.", [lesson("Switch, router và thiết bị mạng thông dụng", "thpt12-thiet-bi-mang-switch-router"), sheet("Tra nhanh: Switch, router và thiết bị mạng thông dụng", "thpt12-thiet-bi-mang-switch-router")]],
  ["g12-kntt-cs-b23", "Bài mới giải thích vai trò giao thức TCP/IP và đường đi của dữ liệu; cần bổ sung trải nghiệm/thuật ngữ đúng mạch đường truyền trong SGK.", [lesson("Giao thức mạng và mô hình TCP/IP", "thpt12-giao-thuc-mang-tcp-ip"), sheet("Tra nhanh: Giao thức mạng và mô hình TCP/IP", "thpt12-giao-thuc-mang-tcp-ip")]],
  ["g12-kntt-cs-b24", "Bài mới chuyển yêu cầu số thiết bị thành sơ đồ mạng nhỏ; cần thử thiết kế với thiết bị/phạm vi mạng của bài thực hành.", [lesson("Thiết kế mạng nhỏ từ sơ đồ nhu cầu", "thpt12-thiet-ke-mang-nho-so-do"), sheet("Tra nhanh: Thiết kế mạng nhỏ từ sơ đồ nhu cầu", "thpt12-thiet-ke-mang-nho-so-do")]],
  ["g12-kntt-cs-b25", "Bài mới phân biệt đặc trưng/nhãn, huấn luyện và tập kiểm tra; cần kiểm thử chương trình hoặc công cụ học máy cụ thể của SGK.", [lesson("Mô hình học máy, dữ liệu huấn luyện và đánh giá", "thpt12-mo-hinh-hoc-may-du-lieu"), sheet("Tra nhanh: Mô hình học máy, dữ liệu huấn luyện và đánh giá", "thpt12-mo-hinh-hoc-may-du-lieu")]],
  ["g12-kntt-cs-b26 g12-kntt-cs-b27", "Bài mới nối dữ liệu, câu hỏi và kết luận có giới hạn; có thể kết hợp bài CSV/học máy sẵn có nhưng chưa thay thế thực hành theo phần mềm sách.", [lesson("Trích rút thông tin và chuyển dữ liệu thành tri thức", "thpt12-trich-rut-thong-tin-va-tri-thuc"), sheet("Tra nhanh: Trích rút thông tin và chuyển dữ liệu thành tri thức", "thpt12-trich-rut-thong-tin-va-tri-thuc"), lesson("Đọc bảng CSV để tóm tắt dữ liệu", "phan-tich-du-lieu-csv")]],
  ["g12-kntt-cs-b28", "Bài và phiếu mới thực hành câu hỏi, biến đổi và giới hạn khi trích rút; cần dùng dữ liệu/tác vụ đúng theo SGK.", [lesson("Trích rút thông tin và chuyển dữ liệu thành tri thức", "thpt12-trich-rut-thong-tin-va-tri-thuc"), sheet("Tra nhanh: Trích rút thông tin và chuyển dữ liệu thành tri thức", "thpt12-trich-rut-thong-tin-va-tri-thuc")]],
  ["g12-kntt-cs-b29 g12-kntt-cs-b30", "Bài mô phỏng hiện có kèm phiếu xác suất, giả định và so sánh kịch bản; cần chạy mô hình/hoạt động phần mềm giáo dục cụ thể rồi đối chiếu kết quả.", [lesson("Mô phỏng để tìm hiểu một hệ thống", "mo-phong"), lesson("Ước lượng xác suất bằng mô phỏng", "mo-phong-xac-suat-bang-python"), sheet("Tra nhanh: Mô phỏng xác suất", "mo-phong-xac-suat")]],
  ["g12-kntt-ict-b22", "Bài/phiếu mới quy trình kết nối, kiểm tra và tháo thiết bị; cần thực hiện trên thiết bị số mà trường cấp.", [lesson("Thực hành kết nối thiết bị số có quy trình", "thpt12-ket-noi-thiet-bi-so-quy-trinh"), sheet("Tra nhanh: Thực hành kết nối thiết bị số có quy trình", "thpt12-ket-noi-thiet-bi-so-quy-trinh")]],
  ["g12-kntt-ict-b23", "Bài mới lập sơ đồ site, kiểm kê nội dung/quyền và tiêu chí; cần gắn với tệp/tài nguyên dự án của lớp.", [lesson("Chuẩn bị nội dung và cấu trúc website", "thpt12-chuan-bi-xay-dung-website"), sheet("Tra nhanh: Chuẩn bị nội dung và cấu trúc website", "thpt12-chuan-bi-xay-dung-website")]],
  ["g12-kntt-ict-b24", "Bài HTML/CSS tổng quan và dự án có phần đầu trang; cần thực hành đúng cấu trúc header/nav của bài SGK.", [lesson("Tạo trang web tĩnh bằng HTML và CSS", "html-css-trang-web"), lesson("Định dạng văn bản với HTML có ngữ nghĩa", "thpt12-html-dinh-dang-van-ban")]],
  ["g12-kntt-ict-b25", "Bài mới hỗ trợ cấu trúc nội dung và bảng/danh sách; cần hoàn thiện phần thân/chân trang và kiểm tra trình bày trên trình duyệt.", [lesson("Tạo danh sách và bảng dữ liệu HTML", "thpt12-html-danh-sach-va-bang"), lesson("Chèn đa phương tiện và khung nội tuyến", "thpt12-html-da-phuong-tien-iframe")]],
  ["g12-kntt-ict-b26", "Bài và phiếu mới tạo điều hướng với nhãn, trạng thái trang hiện tại và kiểm tra bàn phím; cần thử trên sản phẩm nhiều trang.", [lesson("Xây dựng thanh điều hướng rõ ràng", "thpt12-thanh-dieu-huong"), sheet("Tra nhanh: Xây dựng thanh điều hướng rõ ràng", "thpt12-thanh-dieu-huong")]],
  ["g12-kntt-ict-b27", "Bài/phiếu HTML hiện có gắn nhãn và kiểm tra đầu vào; cần kiểm tra biểu mẫu của nhánh ICT trên môi trường lớp.", [lesson("Biểu mẫu HTML có kiểm tra đầu vào", "html-bieu-mau-xac-thuc"), sheet("Tra nhanh: Biểu mẫu HTML", "html-bieu-mau")]],
  ["g12-kntt-ict-b28", "Dự án mới có kế hoạch, tích hợp trang và checklist; cần bàn giao site chạy được, kiểm thử liên kết và quyền nội dung.", [lesson("Dự án trang web hoàn chỉnh cho câu lạc bộ", "thpt12-du-an-trang-web-hoan-chinh"), sheet("Tra nhanh: Dự án trang web hoàn chỉnh cho câu lạc bộ", "thpt12-du-an-trang-web-hoan-chinh")]],
  ["g12-kntt-special-cs-b01 g12-kntt-special-cs-b02 g12-kntt-special-cs-b03 g12-kntt-special-cs-b04 g12-kntt-special-cs-b05", "Bài ngăn xếp/hàng đợi hiện có giải thích LIFO/FIFO và thao tác cơ bản; bổ sung phiếu cùng slug ở lô này, cần hoàn thành trace theo từng kiểu dữ liệu trong SGK.", [lesson("Ngăn xếp và hàng đợi", "ngan-xep-va-hang-doi"), sheet("Tra nhanh: Ngăn xếp và hàng đợi", "ngan-xep-va-hang-doi")]],
  ["g12-kntt-special-cs-b06", "Bài/phiếu hiện có về ba thứ tự duyệt cây phù hợp nền tảng; cần phân biệt rõ cây nhị phân tổng quát và BST theo yêu cầu bài.", [lesson("Duyệt cây nhị phân theo ba thứ tự", "duyet-cay-nhi-phan"), sheet("Tra nhanh: Duyệt cây nhị phân", "duyet-cay-nhi-phan")]],
  ["g12-kntt-special-cs-b07 g12-kntt-special-cs-b08 g12-kntt-special-cs-b09 g12-kntt-special-cs-b10", "Bài/phiếu mới trace chèn, tìm và inorder trên BST; cần chạy/đối chiếu tất cả thao tác cây của chuyên đề.", [lesson("Theo vết cây tìm kiếm nhị phân", "thpt12-cay-tim-kiem-nhi-phan-trace"), sheet("Tra nhanh: Theo vết cây tìm kiếm nhị phân", "thpt12-cay-tim-kiem-nhi-phan-trace")]],
  ["g12-kntt-special-cs-b11 g12-kntt-special-cs-b12 g12-kntt-special-cs-b13", "Bài/phiếu hiện có đọc ma trận kề và đồ thị nhỏ; cần kiểm tra biểu diễn khác và thực hành thiết lập đồ thị theo sách.", [lesson("Ma trận kề và danh sách kề", "ma-tran-ke-do-thi"), sheet("Tra nhanh: Ma trận kề", "ma-tran-ke-do-thi")]],
  ["g12-kntt-special-cs-b14 g12-kntt-special-cs-b15 g12-kntt-special-cs-b16 g12-kntt-special-cs-b17", "Bài/phiếu hiện có mô phỏng BFS/DFS, hàng đợi/ngăn xếp và tập đã thăm; cần thực hiện đủ bài thực hành trên đồ thị tự xây.", [lesson("Duyệt đồ thị theo chiều rộng và chiều sâu", "duyet-do-thi-bfs-dfs"), sheet("Tra nhanh: Duyệt đồ thị BFS và DFS", "do-thi-bfs-dfs")]],
  ["g12-kntt-special-ict-b01 g12-kntt-special-ict-b02 g12-kntt-special-ict-b03 g12-kntt-special-ict-b04 g12-kntt-special-ict-b05", "Năm bài dùng bộ mới về bản đồ công việc, tiến độ, nguồn lực, theo dõi và cải tiến quy trình; cần thao tác trên phần mềm quản lí dự án cụ thể trong lớp.", [lesson("Quản lí dự án bằng bản đồ công việc", "thpt12-quan-ly-du-an-ban-do-cong-viec"), sheet("Tra nhanh: Quản lí dự án bằng bản đồ công việc", "thpt12-quan-ly-du-an-ban-do-cong-viec"), lesson("Lập tiến độ, mốc và phụ thuộc", "thpt12-lap-tien-do-moc-va-phu-thuoc"), sheet("Tra nhanh: Lập tiến độ, mốc và phụ thuộc", "thpt12-lap-tien-do-moc-va-phu-thuoc"), lesson("Phân bổ nguồn lực và chi phí dự án", "thpt12-phan-bo-nguon-luc-chi-phi"), sheet("Tra nhanh: Phân bổ nguồn lực và chi phí dự án", "thpt12-phan-bo-nguon-luc-chi-phi"), lesson("Theo dõi tiến độ và cập nhật dự án", "thpt12-theo-doi-tien-do-cap-nhat"), sheet("Tra nhanh: Theo dõi tiến độ và cập nhật dự án", "thpt12-theo-doi-tien-do-cap-nhat"), lesson("Tăng năng suất bằng quy trình dự án", "thpt12-tang-nang-suat-quy-trinh-du-an"), sheet("Tra nhanh: Tăng năng suất bằng quy trình dự án", "thpt12-tang-nang-suat-quy-trinh-du-an")]],
  ["g12-kntt-special-ict-b06 g12-kntt-special-ict-b07 g12-kntt-special-ict-b08 g12-kntt-special-ict-b09", "Bộ mới có checklist nguồn/quyền cài, phương án cài hệ điều hành, sao lưu và kiểm tra phục hồi; chỉ có thể xác nhận thao tác sau khi thực hành an toàn trên máy ảo/thiết bị được phép.", [lesson("Cài đặt và gỡ bỏ phần mềm an toàn", "thpt12-cai-dat-go-bo-phan-mem-an-toan"), sheet("Tra nhanh: Cài đặt và gỡ bỏ phần mềm an toàn", "thpt12-cai-dat-go-bo-phan-mem-an-toan"), lesson("Chuẩn bị cài đặt hệ điều hành bằng checklist", "thpt12-cai-dat-he-dieu-hanh-checklist"), sheet("Tra nhanh: Chuẩn bị cài đặt hệ điều hành bằng checklist", "thpt12-cai-dat-he-dieu-hanh-checklist"), lesson("Bảo vệ dữ liệu bằng sao lưu và quyền truy cập", "thpt12-bao-ve-du-lieu-sao-luu"), sheet("Tra nhanh: Bảo vệ dữ liệu bằng sao lưu và quyền truy cập", "thpt12-bao-ve-du-lieu-sao-luu"), lesson("Thực hành khôi phục dữ liệu từ bản sao", "thpt12-thuc-hanh-khoi-phuc-du-lieu"), sheet("Tra nhanh: Thực hành khôi phục dữ liệu từ bản sao", "thpt12-thuc-hanh-khoi-phuc-du-lieu")]],
  ["g12-kntt-special-ict-b10 g12-kntt-special-ict-b11 g12-kntt-special-ict-b12 g12-kntt-special-ict-b13 g12-kntt-special-ict-b14 g12-kntt-special-ict-b15", "Sáu bài dùng bộ mới về lấy mẫu, thống kê, PivotTable, biểu đồ, tương quan và kiểm định; cần kiểm tra công thức/tính năng theo phiên bản bảng tính và dữ liệu mẫu trong SGK.", [lesson("Xác suất và lấy mẫu ngẫu nhiên trong bảng tính", "thpt12-xac-suat-va-lay-mau-ngau-nhien"), sheet("Tra nhanh: Xác suất và lấy mẫu ngẫu nhiên trong bảng tính", "thpt12-xac-suat-va-lay-mau-ngau-nhien"), lesson("Trung vị, tứ phân vị và độ phân tán", "thpt12-thong-ke-trung-vi-phan-vi"), sheet("Tra nhanh: Trung vị, tứ phân vị và độ phân tán", "thpt12-thong-ke-trung-vi-phan-vi"), lesson("Phân tích dữ liệu bằng PivotTable", "thpt12-pivottable-phan-tich-bang-tinh"), sheet("Tra nhanh: Phân tích dữ liệu bằng PivotTable", "thpt12-pivottable-phan-tich-bang-tinh"), lesson("Chọn biểu đồ phù hợp cho số liệu thống kê", "thpt12-bieu-do-thong-ke-chon-bieu-do"), sheet("Tra nhanh: Chọn biểu đồ phù hợp cho số liệu thống kê", "thpt12-bieu-do-thong-ke-chon-bieu-do"), lesson("Phân tích tương quan bằng dữ liệu", "thpt12-phan-tich-tuong-quan-voi-du-lieu"), sheet("Tra nhanh: Phân tích tương quan bằng dữ liệu", "thpt12-phan-tich-tuong-quan-voi-du-lieu"), lesson("Kiểm định giả thuyết thống kê ở mức nhập môn", "thpt12-kiem-dinh-gia-thuyet-du-lieu"), sheet("Tra nhanh: Kiểm định giả thuyết thống kê ở mức nhập môn", "thpt12-kiem-dinh-gia-thuyet-du-lieu")]],
];
for (const [ids, note, resources] of grade12ReviewGroups) {
  for (const id of ids.split(/\s+/)) partialCrosswalk[id] = { note, resources };
}
for (const supplemental of thptA6Crosswalk) {
  const previous = partialCrosswalk[supplemental.id];
  if (!previous) throw new Error(`A6 tham chiếu mã chưa có crosswalk nền: ${supplemental.id}`);
  partialCrosswalk[supplemental.id] = {
    note: `${previous.note} Lô A6 bổ sung một cặp luyện tập mới; ${supplemental.note}`,
    resources: [
      ...previous.resources,
      lesson(supplemental.lessonTitle, supplemental.slug),
      sheet(supplemental.sheetTitle, supplemental.slug),
    ],
  };
}
const verifiedOutcomes: Record<string, { text: string; url: string; basis?: ThptBookIndexItem["outcomeBasis"] }> = {
  "g10-kntt-main-b12": { text: "Giải thích thiết kế đồ họa; phân biệt vector với điểm ảnh; dùng các chức năng cơ bản của Inkscape để vẽ hình đơn giản.", url: "https://sqhx-hanoi.mediacdn.vn/91579363132710912/2025/11/9/sgk-tin-hoc-10-kntt-17627059014921103889657.pdf#page=64" },
  "g10-kntt-main-b13": { text: "Sử dụng một số chức năng tạo và điều chỉnh các đối tượng đồ họa đơn giản.", url: "https://sqhx-hanoi.mediacdn.vn/91579363132710912/2025/11/9/sgk-tin-hoc-10-kntt-17627059014921103889657.pdf#page=70" },
  "g10-kntt-main-b14": { text: "Biết thao tác chỉnh sửa hình; vẽ và chỉnh sửa để đạt đường cong mong muốn.", url: "https://sqhx-hanoi.mediacdn.vn/91579363132710912/2025/11/9/sgk-tin-hoc-10-kntt-17627059014921103889657.pdf#page=76" },
  "g10-kntt-main-b15": { text: "Tạo sản phẩm số đơn giản, hữu ích và thực tế như logo, banner, áp phích hoặc thiệp.", url: "https://sqhx-hanoi.mediacdn.vn/91579363132710912/2025/11/9/sgk-tin-hoc-10-kntt-17627059014921103889657.pdf#page=83" },
  "g10-kntt-main-b33": { text: "Nêu kiến thức/kĩ năng của nghề thiết kế đồ họa, hướng học tập/cơ hội nghề; tìm và chia sẻ thông tin hướng nghiệp qua kênh số.", url: "https://sqhx-hanoi.mediacdn.vn/91579363132710912/2025/11/9/sgk-tin-hoc-10-kntt-17627059014921103889657.pdf#page=157" },
  "g10-kntt-main-b34": { text: "Giải thích nghề phát triển phần mềm, một số kiến thức/kĩ năng cần có, ngành học liên quan và cơ hội nghề nghiệp.", url: "https://sqhx-hanoi.mediacdn.vn/91579363132710912/2025/11/9/sgk-tin-hoc-10-kntt-17627059014921103889657.pdf#page=161" },
  "g10-kntt-special-ict-c01-b01": { text: "Dùng mẫu định dạng và mẫu văn bản để tạo văn bản chuyên nghiệp; đề xuất ý tưởng và lập dàn ý cho sản phẩm nhóm.", url: "https://hoclieuxanh.com/download-file/cb40b1ee-3232-43b1-8ab0-de6b44d6d4fd/T%C3%A0i%20li%E1%BB%87u%20b%E1%BB%93i%20d%C6%B0%E1%BB%A1ng%20GV%20m%C3%B4n%20Tin%20h%E1%BB%8Dc%2010.pdf#page=30", basis: "đối chiếu tài liệu bồi dưỡng GV sử dụng SGK Tin học 10" },
  "g10-kntt-special-ict-c01-b02": { text: "Vận dụng công cụ định dạng ảnh nâng cao để soạn và trình bày hấp dẫn các trang nội dung có hình minh họa.", url: "https://hoclieuxanh.com/download-file/cb40b1ee-3232-43b1-8ab0-de6b44d6d4fd/T%C3%A0i%20li%E1%BB%87u%20b%E1%BB%93i%20d%C6%B0%E1%BB%A1ng%20GV%20m%C3%B4n%20Tin%20h%E1%BB%8Dc%2010.pdf#page=30", basis: "đối chiếu tài liệu bồi dưỡng GV sử dụng SGK Tin học 10" },
  "g10-kntt-special-ict-c01-b03": { text: "Dùng hình khối và hộp văn bản để soạn, trình bày trang nội dung cho một ấn phẩm nhóm.", url: "https://hoclieuxanh.com/download-file/cb40b1ee-3232-43b1-8ab0-de6b44d6d4fd/T%C3%A0i%20li%E1%BB%87u%20b%E1%BB%93i%20d%C6%B0%E1%BB%A1ng%20GV%20m%C3%B4n%20Tin%20h%E1%BB%8Dc%2010.pdf#page=30", basis: "đối chiếu tài liệu bồi dưỡng GV sử dụng SGK Tin học 10" },
  "g10-kntt-special-ict-c01-b04": { text: "Tạo mục lục cho văn bản và xuất bản tài liệu dưới dạng PDF.", url: "https://hoclieuxanh.com/download-file/cb40b1ee-3232-43b1-8ab0-de6b44d6d4fd/T%C3%A0i%20li%E1%BB%87u%20b%E1%BB%93i%20d%C6%B0%E1%BB%A1ng%20GV%20m%C3%B4n%20Tin%20h%E1%BB%8Dc%2010.pdf#page=30", basis: "đối chiếu tài liệu bồi dưỡng GV sử dụng SGK Tin học 10" },
  "g10-kntt-special-ict-c02-b01": { text: "Định dạng dữ liệu bằng Format as Table, dùng tính năng tự động của bảng và lập các bảng dữ liệu đầu vào cho một chương trình báo giá.", url: "https://hoclieuxanh.com/download-file/cb40b1ee-3232-43b1-8ab0-de6b44d6d4fd/T%C3%A0i%20li%E1%BB%87u%20b%E1%BB%93i%20d%C6%B0%E1%BB%A1ng%20GV%20m%C3%B4n%20Tin%20h%E1%BB%8Dc%2010.pdf#page=31", basis: "đối chiếu tài liệu bồi dưỡng GV sử dụng SGK Tin học 10" },
  "g10-kntt-special-ict-c02-b02": { text: "Tạo hộp kiểm để tiếp nhận lựa chọn và đưa trạng thái lựa chọn vào biểu mẫu bảng tính.", url: "https://hoclieuxanh.com/download-file/cb40b1ee-3232-43b1-8ab0-de6b44d6d4fd/T%C3%A0i%20li%E1%BB%87u%20b%E1%BB%93i%20d%C6%B0%E1%BB%A1ng%20GV%20m%C3%B4n%20Tin%20h%E1%BB%8Dc%2010.pdf#page=31", basis: "đối chiếu tài liệu bồi dưỡng GV sử dụng SGK Tin học 10" },
  "g10-kntt-special-ict-c02-b03": { text: "Dùng hàm IF để tính các khoản trong một dự toán chi phí.", url: "https://hoclieuxanh.com/download-file/cb40b1ee-3232-43b1-8ab0-de6b44d6d4fd/T%C3%A0i%20li%E1%BB%87u%20b%E1%BB%93i%20d%C6%B0%E1%BB%A1ng%20GV%20m%C3%B4n%20Tin%20h%E1%BB%8Dc%2010.pdf#page=31", basis: "đối chiếu tài liệu bồi dưỡng GV sử dụng SGK Tin học 10" },
  "g10-kntt-special-ict-c02-b04": { text: "Dùng VLOOKUP tra cứu đơn giá từ bảng dữ liệu và hoàn thiện dự toán.", url: "https://hoclieuxanh.com/download-file/cb40b1ee-3232-43b1-8ab0-de6b44d6d4fd/T%C3%A0i%20li%E1%BB%87u%20b%E1%BB%93i%20d%C6%B0%E1%BB%A1ng%20GV%20m%C3%B4n%20Tin%20h%E1%BB%8Dc%2010.pdf#page=31", basis: "đối chiếu tài liệu bồi dưỡng GV sử dụng SGK Tin học 10" },
  "g10-kntt-special-ict-c02-b05": { text: "Tổng hợp, thống kê và biểu diễn số liệu; xây dựng biểu mẫu hỗ trợ quyết định về phương án và mức giá.", url: "https://hoclieuxanh.com/download-file/cb40b1ee-3232-43b1-8ab0-de6b44d6d4fd/T%C3%A0i%20li%E1%BB%87u%20b%E1%BB%93i%20d%C6%B0%E1%BB%A1ng%20GV%20m%C3%B4n%20Tin%20h%E1%BB%8Dc%2010.pdf#page=31", basis: "đối chiếu tài liệu bồi dưỡng GV sử dụng SGK Tin học 10" },
  "g10-kntt-special-ict-c02-b06": { text: "Dùng NOW và TODAY, vận dụng các kiến thức đã học để hoàn thiện một biểu mẫu báo giá.", url: "https://hoclieuxanh.com/download-file/cb40b1ee-3232-43b1-8ab0-de6b44d6d4fd/T%C3%A0i%20li%E1%BB%87u%20b%E1%BB%93i%20d%C6%B0%E1%BB%A1ng%20GV%20m%C3%B4n%20Tin%20h%E1%BB%8Dc%2010.pdf#page=31", basis: "đối chiếu tài liệu bồi dưỡng GV sử dụng SGK Tin học 10" },
  "g10-kntt-special-ict-c02-b07": { text: "Kiểm tra tính đúng đắn, tìm và sửa lỗi, rà soát chéo; hoàn thiện và đóng gói một sản phẩm bảng tính.", url: "https://hoclieuxanh.com/download-file/cb40b1ee-3232-43b1-8ab0-de6b44d6d4fd/T%C3%A0i%20li%E1%BB%87u%20b%E1%BB%93i%20d%C6%B0%E1%BB%A1ng%20GV%20m%C3%B4n%20Tin%20h%E1%BB%8Dc%2010.pdf#page=31", basis: "đối chiếu tài liệu bồi dưỡng GV sử dụng SGK Tin học 10" },
  "g10-kntt-special-ict-c03-b01": { text: "Dùng Slide Master; đề xuất ý tưởng bài giới thiệu và thiết kế trang chiếu chủ cho nhóm.", url: "https://hoclieuxanh.com/download-file/cb40b1ee-3232-43b1-8ab0-de6b44d6d4fd/T%C3%A0i%20li%E1%BB%87u%20b%E1%BB%93i%20d%C6%B0%E1%BB%A1ng%20GV%20m%C3%B4n%20Tin%20h%E1%BB%8Dc%2010.pdf#page=32", basis: "đối chiếu tài liệu bồi dưỡng GV sử dụng SGK Tin học 10" },
  "g10-kntt-special-ict-c03-b02": { text: "Chèn video vào bài trình chiếu, định dạng và tạo hiệu ứng phù hợp cho video.", url: "https://hoclieuxanh.com/download-file/cb40b1ee-3232-43b1-8ab0-de6b44d6d4fd/T%C3%A0i%20li%E1%BB%87u%20b%E1%BB%93i%20d%C6%B0%E1%BB%A1ng%20GV%20m%C3%B4n%20Tin%20h%E1%BB%8Dc%2010.pdf#page=32", basis: "đối chiếu tài liệu bồi dưỡng GV sử dụng SGK Tin học 10" },
  "g10-kntt-special-ict-c03-b03": { text: "Vận dụng hoạt hình và trigger để làm trang chiếu phản hồi với lựa chọn của người xem.", url: "https://hoclieuxanh.com/download-file/cb40b1ee-3232-43b1-8ab0-de6b44d6d4fd/T%C3%A0i%20li%E1%BB%87u%20b%E1%BB%93i%20d%C6%B0%E1%BB%A1ng%20GV%20m%C3%B4n%20Tin%20h%E1%BB%8Dc%2010.pdf#page=32", basis: "đối chiếu tài liệu bồi dưỡng GV sử dụng SGK Tin học 10" },
  "g10-kntt-special-ict-c03-b04": { text: "Thu âm lời giới thiệu và xuất bản bài trình chiếu thành video clip.", url: "https://hoclieuxanh.com/download-file/cb40b1ee-3232-43b1-8ab0-de6b44d6d4fd/T%C3%A0i%20li%E1%BB%87u%20b%E1%BB%93i%20d%C6%B0%E1%BB%A1ng%20GV%20m%C3%B4n%20Tin%20h%E1%BB%8Dc%2010.pdf#page=32", basis: "đối chiếu tài liệu bồi dưỡng GV sử dụng SGK Tin học 10" },
  "g10-kntt-special-cs-b01": { text: "Mô tả cấu tạo chung và nêu được một số loại robot giáo dục có trong thực tế.", url: "https://hoclieuxanh.com/download-file/cb40b1ee-3232-43b1-8ab0-de6b44d6d4fd/T%C3%A0i%20li%E1%BB%87u%20b%E1%BB%93i%20d%C6%B0%E1%BB%A1ng%20GV%20m%C3%B4n%20Tin%20h%E1%BB%8Dc%2010.pdf#page=27", basis: "đối chiếu tài liệu bồi dưỡng GV sử dụng SGK Tin học 10" },
  "g10-kntt-special-cs-b02": { text: "Giải thích nguyên lí hoạt động và một số bộ phận chính của bảng mạch điều khiển; nêu vai trò động cơ như cơ cấu chấp hành chính.", url: "https://hoclieuxanh.com/download-file/cb40b1ee-3232-43b1-8ab0-de6b44d6d4fd/T%C3%A0i%20li%E1%BB%87u%20b%E1%BB%93i%20d%C6%B0%E1%BB%A1ng%20GV%20m%C3%B4n%20Tin%20h%E1%BB%8Dc%2010.pdf#page=27", basis: "đối chiếu tài liệu bồi dưỡng GV sử dụng SGK Tin học 10" },
  "g10-kntt-special-cs-b03": { text: "Giải thích cấu tạo/nguyên tắc hoạt động và cách kết nối cảm biến thông dụng; nhận biết phụ kiện robot và cách nối với bảng mạch.", url: "https://hoclieuxanh.com/download-file/cb40b1ee-3232-43b1-8ab0-de6b44d6d4fd/T%C3%A0i%20li%E1%BB%87u%20b%E1%BB%93i%20d%C6%B0%E1%BB%A1ng%20GV%20m%C3%B4n%20Tin%20h%E1%BB%8Dc%2010.pdf#page=27", basis: "đối chiếu tài liệu bồi dưỡng GV sử dụng SGK Tin học 10" },
  "g10-kntt-special-cs-b04": { text: "Lắp ráp mô hình robot dạng xe cơ bản, kết nối phụ kiện điều khiển và kiểm tra tình trạng sẵn sàng hoạt động.", url: "https://hoclieuxanh.com/download-file/cb40b1ee-3232-43b1-8ab0-de6b44d6d4fd/T%C3%A0i%20li%E1%BB%87u%20b%E1%BB%93i%20d%C6%B0%E1%BB%A1ng%20GV%20m%C3%B4n%20Tin%20h%E1%BB%8Dc%2010.pdf#page=27", basis: "đối chiếu tài liệu bồi dưỡng GV sử dụng SGK Tin học 10" },
  "g10-kntt-special-cs-b05": { text: "Nêu vai trò phần mềm lập trình, quy trình kết nối robot với máy tính và cách điều khiển qua Wi-Fi hoặc Bluetooth.", url: "https://hoclieuxanh.com/download-file/cb40b1ee-3232-43b1-8ab0-de6b44d6d4fd/T%C3%A0i%20li%E1%BB%87u%20b%E1%BB%93i%20d%C6%B0%E1%BB%A1ng%20GV%20m%C3%B4n%20Tin%20h%E1%BB%8Dc%2010.pdf#page=28", basis: "đối chiếu tài liệu bồi dưỡng GV sử dụng SGK Tin học 10" },
  "g10-kntt-special-cs-b06": { text: "Mô tả cấu trúc chung, biết thiết lập và kiểm tra một chương trình điều khiển robot.", url: "https://hoclieuxanh.com/download-file/cb40b1ee-3232-43b1-8ab0-de6b44d6d4fd/T%C3%A0i%20li%E1%BB%87u%20b%E1%BB%93i%20d%C6%B0%E1%BB%A1ng%20GV%20m%C3%B4n%20Tin%20h%E1%BB%8Dc%2010.pdf#page=28", basis: "đối chiếu tài liệu bồi dưỡng GV sử dụng SGK Tin học 10" },
  "g10-kntt-special-cs-b07": { text: "Cài đặt và kiểm tra phần mềm lập trình điều khiển robot; thực hiện một số thao tác cơ bản trên phần mềm.", url: "https://hoclieuxanh.com/download-file/cb40b1ee-3232-43b1-8ab0-de6b44d6d4fd/T%C3%A0i%20li%E1%BB%87u%20b%E1%BB%93i%20d%C6%B0%E1%BB%A1ng%20GV%20m%C3%B4n%20Tin%20h%E1%BB%8Dc%2010.pdf#page=28", basis: "đối chiếu tài liệu bồi dưỡng GV sử dụng SGK Tin học 10" },
  "g10-kntt-special-cs-b08": { text: "Dùng phần mềm để kiểm tra trạng thái sẵn sàng hoạt động của robot và các thiết bị đã kết nối.", url: "https://hoclieuxanh.com/download-file/cb40b1ee-3232-43b1-8ab0-de6b44d6d4fd/T%C3%A0i%20li%E1%BB%87u%20b%E1%BB%93i%20d%C6%B0%E1%BB%A1ng%20GV%20m%C3%B4n%20Tin%20h%E1%BB%8Dc%2010.pdf#page=28", basis: "đối chiếu tài liệu bồi dưỡng GV sử dụng SGK Tin học 10" },
  "g10-kntt-special-cs-b09": { text: "Dùng lệnh động cơ DC/servo để lập trình điều khiển chuyển động của robot.", url: "https://hoclieuxanh.com/download-file/cb40b1ee-3232-43b1-8ab0-de6b44d6d4fd/T%C3%A0i%20li%E1%BB%87u%20b%E1%BB%93i%20d%C6%B0%E1%BB%A1ng%20GV%20m%C3%B4n%20Tin%20h%E1%BB%8Dc%2010.pdf#page=28", basis: "đối chiếu tài liệu bồi dưỡng GV sử dụng SGK Tin học 10" },
  "g10-kntt-special-cs-b10": { text: "Dùng lệnh cảm biến siêu âm để lập trình robot nhận biết vật cản trên sa bàn.", url: "https://hoclieuxanh.com/download-file/cb40b1ee-3232-43b1-8ab0-de6b44d6d4fd/T%C3%A0i%20li%E1%BB%87u%20b%E1%BB%93i%20d%C6%B0%E1%BB%A1ng%20GV%20m%C3%B4n%20Tin%20h%E1%BB%8Dc%2010.pdf#page=28", basis: "đối chiếu tài liệu bồi dưỡng GV sử dụng SGK Tin học 10" },
  "g10-kntt-special-cs-b11": { text: "Lập trình sử dụng cảm biến dò đường để dẫn đường tự động cho robot.", url: "https://hoclieuxanh.com/download-file/cb40b1ee-3232-43b1-8ab0-de6b44d6d4fd/T%C3%A0i%20li%E1%BB%87u%20b%E1%BB%93i%20d%C6%B0%E1%BB%A1ng%20GV%20m%C3%B4n%20Tin%20h%E1%BB%8Dc%2010.pdf#page=28", basis: "đối chiếu tài liệu bồi dưỡng GV sử dụng SGK Tin học 10" },
  "g10-kntt-special-cs-b12": { text: "Vận dụng cảm biến siêu âm và cảm biến dò đường để lập trình robot tự động di chuyển trên sa bàn.", url: "https://hoclieuxanh.com/download-file/cb40b1ee-3232-43b1-8ab0-de6b44d6d4fd/T%C3%A0i%20li%E1%BB%87u%20b%E1%BB%93i%20d%C6%B0%E1%BB%A1ng%20GV%20m%C3%B4n%20Tin%20h%E1%BB%8Dc%2010.pdf#page=28", basis: "đối chiếu tài liệu bồi dưỡng GV sử dụng SGK Tin học 10" },
  "g10-kntt-special-cs-b13": { text: "Lập trình điều khiển một số phụ kiện của robot như còi và đèn LED.", url: "https://hoclieuxanh.com/download-file/cb40b1ee-3232-43b1-8ab0-de6b44d6d4fd/T%C3%A0i%20li%E1%BB%87u%20b%E1%BB%93i%20d%C6%B0%E1%BB%A1ng%20GV%20m%C3%B4n%20Tin%20h%E1%BB%8Dc%2010.pdf#page=28", basis: "đối chiếu tài liệu bồi dưỡng GV sử dụng SGK Tin học 10" },
  "g10-kntt-special-cs-b14": { text: "Điều khiển robot di chuyển trên sa bàn bằng cảm biến kết hợp với các phụ kiện tiếp nhận điều khiển.", url: "https://hoclieuxanh.com/download-file/cb40b1ee-3232-43b1-8ab0-de6b44d6d4fd/T%C3%A0i%20li%E1%BB%87u%20b%E1%BB%93i%20d%C6%B0%E1%BB%A1ng%20GV%20m%C3%B4n%20Tin%20h%E1%BB%8Dc%2010.pdf#page=28", basis: "đối chiếu tài liệu bồi dưỡng GV sử dụng SGK Tin học 10" },
};

function buildRows(book: BookSeed): Omit<ThptBookIndexItem, "localCandidates">[] {
  const rows: Omit<ThptBookIndexItem, "localCandidates">[] = [];
  for (const [chapterIndex, [chapter, lessons]] of book.chapters.entries()) {
    lessons.forEach(([title, page], lessonIndex) => {
      // Main branch numbering continues after shared chapters in grades 11 and 12.
      const actualNumber = book.chapterLocalNumbering ? lessonIndex + 1 : rows.length + 1;
      const displayedNumber = book.grade === 11 && book.track === "chung"
        ? actualNumber
        : book.grade === 11 && book.track === "ict" ? actualNumber + 16
        : book.grade === 11 && book.track === "cs" ? actualNumber + 16
        : book.grade === 12 && book.track === "cs" ? actualNumber + 21
        : book.grade === 12 && book.track === "ict" ? actualNumber + 21
        : actualNumber;
      const id = book.chapterLocalNumbering
        ? `${book.code}-c${String(chapterIndex + 1).padStart(2, "0")}-b${String(displayedNumber).padStart(2, "0")}`
        : `${book.code}-b${String(displayedNumber).padStart(2, "0")}`;
      const checkedOutcome = verifiedOutcomes[id];
      const pageSourceUrl = page == null ? null : book.code === "g10-kntt-special-cs" && book.pageSourceUrl
        ? `${book.pageSourceUrl}#page=${page}`
        : book.pageSourceUrl ?? OLM[book.grade];
      rows.push({
        id,
        grade: book.grade,
        track: book.track,
        trackLabel: book.trackLabel,
        bookTitle: book.title,
        lessonNumber: displayedNumber,
        title,
        chapter,
        pageStart: page == null ? null : page - (book.extraCover ? 1 : 0),
        pageSource: page == null ? null : book.sourceNote,
        pageSourceUrl,
        pageAlternates: (book.code === "g11-kntt-common" || book.code === "g12-kntt-common") && page != null ? [{
          label: "CS",
          pageStart: page,
          sourceUrl: book.code === "g11-kntt-common"
            ? "https://sgkai.app/sach/sgk-tin-hoc-11-dinh-huong-khoa-hoc-may-tinh-4780074654"
            : "https://sgkai.app/sach/sgk-tin-hoc-12-dinh-huong-khoa-hoc-may-tinh-4776981352",
        }] : [],
        sourceUrl: OLM[book.grade],
        publisherUrl: book.publisherUrl,
        publisherAltUrl: book.publisherAltUrl ?? null,
        outcomeDraft: checkedOutcome?.text ?? draftOutcome(title),
        outcomeBasis: checkedOutcome?.basis ?? (checkedOutcome ? "đối chiếu mục tiêu với nội dung SGK Tin học 10" : book.grade === 11
          ? "diễn giải từ tên bài Tin học 11; cần đối chiếu yêu cầu cần đạt"
          : "diễn giải từ tên bài; cần đối chiếu yêu cầu cần đạt trong SGK"),
        outcomeSourceUrl: checkedOutcome?.url ?? (book.grade === 11 ? pageSourceUrl : null),
        status: partialCrosswalk[id] ? "phủ một phần" : "cần rà soát",
        coverageNote: partialCrosswalk[id]?.note ?? null,
        reviewedResources: partialCrosswalk[id]?.resources
          ?? [],
      });
    });
  }
  return rows;
}

export const thptTextbookIndex = books.flatMap(buildRows);

export const thptIndexStats = {
  total: thptTextbookIndex.length,
  byGrade: Object.fromEntries([10, 11, 12].map((grade) => [grade,
    thptTextbookIndex.filter((row) => row.grade === grade).length,
  ])) as Record<10 | 11 | 12, number>,
};
