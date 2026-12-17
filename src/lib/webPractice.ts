import type {Site} from "./webProjects.ts";

// Markup for CSS-only examples. Each specimen matches the lesson's selectors.
const markup: Record<string,string>={
  "css-bo-cuc-co-gian":'<section class="the"><p>Sao Kim</p><p>Sao Hỏa</p></section>',
  "css-cascade-layer-thu-tu-lop":'<p class="notice text-alert">Bài tập sắp đến hạn</p>',
  "css-container-query-theo-khung-cha":'<div class="card-list"><article class="card"><b>Vườn Tin Học</b><p>Vườn cây tri thức</p></article></div>',
  "css-content-visibility-bo-qua-khung-chua-thay":Array.from({length:8},(_,i)=>'<section class="lesson-section" style="min-height:24rem">Bài '+(i+1)+'</section>').join("\n"),
  "css-danh-dau-tieu-diem-co-the-nhin-thay":'<button>Gửi bài</button>\n<a href="#lich">Lịch học</a>',
  "css-gioi-han-co-chu-thich-ung-bang-clamp":'<h1 class="tieu-de">Chào mừng đến câu lạc bộ Tin học</h1>',
  "css-gioi-han-do-dai-dong-doc-bang-ch":'<p class="bai-doc">Hôm nay, chúng ta cùng thực hành định kiểu cho một đoạn văn dài. Hãy quan sát vị trí xuống dòng khi thay đổi chiều rộng và kích thước chữ.</p>',
  "css-giu-cho-cho-anh-bang-ty-le-khung":'<div class="khung-anh"><img alt="Núi xanh" src="data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 100 80%27%3E%3Cpath fill=%27teal%27 d=%27M0 80L50 0L100 80Z%27/%3E%3C/svg%3E"></div>',
  "css-kiem-tra-noi-dung-khi-tang-co-chu":'<p class="thong-bao">Lớp học chuyển sang phòng máy số 2 vào thứ Hai tuần tới.</p>',
  "css-logical-properties-cho-chieu-viet":'<p class="article">Từ trái sang phải</p>\n<p class="article" dir="rtl">Từ phải sang trái</p>',
  "css-thu-tu-thi-giac-va-thu-tu-doc":'<div class="thanh-loc"><button>Lọc</button><button class="nut-xoa">Xóa</button></div>',
  "css-ton-trong-che-do-giam-chuyen-dong":'<a class="tai-lieu" href="#bai">Mở tài liệu</a>',
  "javascript-phan-biet-pha-capture-va-bubbling":'<div id="khung"><button id="nut">Thử sự kiện</button></div>',
  "javascript-dom-su-kien":'<button id="nut">Bấm thử</button><p id="ket-qua"></p>',
  "javascript-fetch-json":'<p id="ket-qua">Đang tải…</p>'
};
const box='<main><article>Thẻ 1</article><article>Thẻ 2</article></main>';
const text='<main>\n<h1>Bản tin khoa học</h1>\n<h2>Lịch quan sát</h2>\n<p class="warning">Kiểm tra thời tiết trước khi đi.</p>\n<a href="#lich">Lịch tuần</a>\n</main>';
const cascade='p {color: navy}\n.warning {color: maroon}\nmain p {color: teal}';
const starters: Record<string,[string,string?]>={
  "a6-g12-css-box-model-spacing":[box,"main { width: 340px; max-width: 100%; }\narticle { width: 320px; padding: 16px; border: 2px solid teal; }"],
  "a6-g12-css-chu-va-thu-bac-doc":[text,"body { font-size: 1rem; }\nh1 { }\na { }"],
  "a6-g12-css-do-uu-tien-cascade":[text,cascade],
  "a6-g12-css-mau-contrast-state":[text+"<button>Đăng ký</button>","body {color: navy; background: white}"],
  "a6-g12-css-vai-tro-bo-chon":[text+"<h2>Ngoài phần chính</h2>","main h2 { }\n.warning { }"],
  "a6-g12-html-khung-nghia-trang-web":["<header>Bản tin khoa học</header>\n<nav></nav>\n<main></main>\n<footer></footer>"],
  "a6-g12-html-van-ban-tieu-de-ngu-nghia":["Bản tin khoa học\nQuan sát bầu trời\nDụng cụ\nKính thiên văn\nNguồn trích dẫn"],
  "a6-g12-html-form-label-validation":['<form>\n<label for="email">Email</label>\n<input id="email" type="email" required>\n<button>Đăng ký</button>\n</form>'],
  "a6-g12-html-danh-sach-bang-du-lieu":["<table><tr><th>Thiết bị</th><th>Số lượng</th></tr></table>\n<ol><li>Kiểm kê</li></ol>"],
  "css-tinh-chieu-rong-hop-theo-box-sizing":[box,"article { width: 200px; padding: 12px; border: 2px solid teal; }\narticle + article { box-sizing: border-box; }"],
  "thpt12-css-dinh-dang-van-ban":[text,"body { font: 1rem/1.6 sans-serif; }"],
  "thpt12-css-khai-niem-bo-chon":[text,"h2 { color: teal; }\n.warning { font-weight: bold; }"],
  "thpt12-css-khung-va-duong-vien":[box,"article { padding: 12px; border: 2px solid teal; margin: 8px; }"],
  "thpt12-css-mau-chu-va-nen":[text,"body {color: navy; background: ivory}"],
  "thpt12-css-thu-tu-uu-tien-bo-chon":[text,cascade],
  "thpt12-html-danh-sach-va-bang":["<ol><li>Kiểm kê</li></ol>\n<table><tr><th>Thiết bị</th></tr><tr><td>Máy tính</td></tr></table>"],
  "thpt12-html-dinh-dang-van-ban":[text],
};
const calls: Record<string,string>={
  "javascript-callback-lam-doi-so-ham":"console.log(ketQua);",
  "javascript-ham-tra-ket-qua-thay-vi-in-ra":"console.log(tong, khongCoTong);",
  "javascript-kiem-tra-so-nhap-bang-number-isnan":'for (const x of ["", "42", "abc"]) console.log(JSON.stringify(docSo(x)));',
  "javascript-sao-chep-mang-bang-spread":"console.log(goc, cungMang, banSao);",
  "javascript-template-literal-noi-chuoi-co-bien":"console.log(thongBao);",
  "javascript-truy-cap-mang-khong-vuot-gioi-han":"console.log(cuoi, ngoai);"
};

export function webPractice(slug:string,body:string,title:string){
  // These examples require a device, a second script or non-opaque storage.
  if(["microbit-dieu-khien-bang-cam-bien","javascript-web-worker-va-postmessage","localstorage-sessionstorage","javascript-abortcontroller-huy-fetch-cu"].includes(slug))return null;
  const source=body.replace(/\r\n/g,"\n");
  const blocks={html:"",css:"",js:""};
  for(const match of source.matchAll(/^(```|~~~)(html|css|javascript|js)[ \t]*\n([\s\S]*?)^\1[ \t]*$/gm)){
    const key=match[2]==="html"?"html":match[2]==="css"?"css":"js";
    blocks[key] ||= match[3].trim();
  }
  const starter=starters[slug];
  if(!starter&&!blocks.html&&!blocks.css&&!blocks.js)return null;
  let {html,css,js}=blocks;
  const inline=(tag:string)=>html.match(new RegExp("<"+tag+">([\\s\\S]*?)</"+tag+">","i"))?.[1].trim()??"";
  css ||= inline("style")||starter?.[1]||"";
  js ||= inline("script");
  html=(inline("body")||html).replace(/<(style|script)>[\s\S]*?<\/\1>/gi,"").trim()||markup[slug]||starter?.[0]||"";
  // Web Studio strips remote scripts, embedded frames and resource hints.
  if(!js&&(!html||/<(?:iframe|script|link)\b/i.test(html)))return null;
  if(js&&calls[slug])js+="\n"+calls[slug];
  if(js&&slug==="javascript-phan-biet-pha-capture-va-bubbling")js='const khung = document.querySelector("#khung");\nconst nut = document.querySelector("#nut");\n'+js;
  if(js&&slug==="javascript-promise-all-va-allsettled")js='(async () => {\nconst layHoSo = () => Promise.resolve("An");\nconst layHuyHieu = () => Promise.reject("Chưa có huy hiệu");\n'+js+'\nconsole.log(JSON.stringify(ketQua));\n})();';
  if(js&&slug==="javascript-fetch-json")js='// API mô phỏng ngoại tuyến. Thử đổi 200 thành 404.\nconst fetch = async () => new Response(JSON.stringify({items:["Tin học","Toán"]}), {status:200});\n'+js+'\nnapSach();';
  const tab=js?"js":css&&slug.includes("css")&&!slug.startsWith("html-")?"css":"html";
  const goal=source.match(/^## Nhiệm vụ của bạn\s*\n([^\n]+)/m)?.[1]??source.match(/^## Sau bài này\s*\n- ([^\n]+)/m)?.[1];
  const task=slug==="javascript-fetch-json"?"Thử mã 200 và 404 trên API mô phỏng ngoại tuyến. So sánh hai thông báo.":
    slug==="javascript-dom-su-kien"?"Bấm nút để kiểm tra phản hồi. Đổi nội dung hiển thị rồi chạy lại.":
    slug==="html-css-trang-web"?"Đổi tên câu lạc bộ và kiểm tra bố cục điện thoại. Ảnh ngoài và điều hướng không hoạt động trong khung thử.":
    goal?.replaceAll("`","")??(js?"Dự đoán kết quả, bấm Chạy rồi kiểm tra Console.":css?"Thay đổi một quy tắc CSS và so sánh hai độ rộng màn hình.":"Đổi nội dung một phần tử rồi quan sát kết quả.");
  const site:Site={name:title.trim().slice(0,60),html,css,js};
  return {task,site,tab} as const;
}
