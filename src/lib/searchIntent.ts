import { normalize } from "./catalogFilters.ts";

type Kind = "Bài học" | "Mô phỏng" | "Trò chơi" | "Cheatsheet";
export type SearchIntent = { text: string; grade?: string; kind?: Kind; tool?: string };

// Specific actions take priority over the subject. Keep their words in the
// query so the library can still suggest lessons alongside the shortcut.
const actions: [string, RegExp][] = [
  ["/san-choi-python/#du-an", /\b(?:du an (?:mau )?python|thuc hanh du an python)\b/],
  ["/phan-vi-du/", /\b(?:phan vi du|counterexample|phong kham thuat toan)\b/],
  ["/phong-kham/", /\b(?:phong kham loi|debug python|python debug|(?:sua|tim) loi (?:code |ma )?python)\b/],
  ["/doc-ma/", /\b(?:doc ma cung bip|doc (?:ma|code) python|doan (?:ket qua|dau ra) python)\b/],
  ["/tot-nghiep/", /\b(?:tot nghiep|tn\s?thpt|thi (?:thu )?thpt)\b/],
  ["/thi-thu/", /\b(?:thi thu|de thi (?:thu|hsg|icpc|hoc sinh gioi)|phong thi)\b/],
  ["/luyen-python/", /\b(?:(?:luyen(?: tap)?|bai tap|cham bai|luyen code) python|python (?:bai tap|luyen tap))\b/],
  ["/san-choi-python/", /\b(?:san choi python|(?:chay|viet|thu) (?:thu )?(?:(?:code|ma|chuong trinh) )?python|python (?:online|playground|editor))\b/],
  ["/mo-phong/phong-thi-nghiem/", /\b(?:phong thi nghiem thuat toan|so sanh (?:cac )?thuat toan|ve do thi)\b/],
  ["/sql-studio/", /\b(?:sql studio|(?:chay|thuc hanh|thu|viet) (?:truy van )?(?:sql|sqlite))\b/],
  ["/web-studio/", /\b(?:web studio|(?:viet|chay|thuc hanh|thu) (?:code )?html)\b/],
  ["/logic-studio/", /\b(?:logic studio|(?:ve|lap|tao|mo phong|thuc hanh) mach (?:logic|so))\b/],
  ["/data-studio/", /\b(?:data studio|(?:nhap|phan tich|doc) (?:tep |du lieu )?csv|thuc hanh phan tich du lieu)\b/],
  ["/danh-gia/", /\b(?:danh gia dau vao|kiem tra (?:dau vao|nang luc python))\b/],
  ["/ban-do/", /\b(?:ban do kien thuc|lo trinh ca nhan)\b/],
  ["/tiet-hoc/", /\b(?:soan tiet hoc|giao bai cho lop|thu bai|tong hop ket qua lop)\b/],
  ["/goc-hoc-tap/", /\b(?:goc hoc tap|so cau hay quen|the on tap|sao luu du lieu hoc tap|khoi phuc tien do)\b/],
  ["/ho-so/", /\b(?:ho so san pham|portfolio ca nhan)\b/],
  ["/ngoai-tuyen/", /\b(?:kho ngoai tuyen|tai goi|hoc offline|hoc ngoai tuyen)\b/],
  ["/chuong-trinh/sgk/", /\b(?:sgk|sach giao khoa|ket noi tri thuc|kntt)\b/],
  ["/game/", /^(?:(?:choi )?(?:game|tro choi)|xuong bip|dau truong)$/],
];

const formats: [Kind, RegExp][] = [
  ["Mô phỏng", /\b(?:mo phong|simulation|visualization|truc quan hoa thuat toan)\b/],
  ["Trò chơi", /\b(?:(?:choi )?(?:game|tro choi))\b/],
  ["Cheatsheet", /\b(?:cheat ?sheets?|phieu tra cuu|tra nhanh|bang tra cuu)\b/],
  ["Bài học", /\b(?:bai hoc|bai giang|ly thuyet)\b/],
];

export function searchIntent(raw: string): SearchIntent {
  // Keep the distinction between "về đồ thị" and "vẽ đồ thị".
  let q = normalize(raw.normalize("NFC").replace(/(^|\s)về(?=\s+(?:đồ thị|hình))/giu, "$1"))
    .replace(/[?!,;:]+/g, " ").replace(/\s+/g, " ").trim();
  const intent: SearchIntent = {text: q};
  // Do not strip standalone numbers (base 10, binary 11, SGK page 7).
  const grade = /\b(?:(?:mon )?tin(?: hoc)? ?(?:(?:lop|khoi) ?)?|(?:lop|khoi) ?)(1[012]|[3-9])\b/g;
  const matches = [...q.matchAll(grade)];
  if (matches.length === 1 && !/\b\d+ *(?:[-–/]|va|den|hoac) *(?:lop *)?\d+\b/.test(q)) {
    intent.grade = matches[0][1];
    q = q.replace(grade, " ").replace(/\s+/g, " ").trim();
    q = q.replace(/^(?:danh cho|cho) (?:hoc sinh )?/, "");
  }

  // "tìm kiếm", "tìm đường", "học máy" and "bài toán" are subjects.
  q = q.replace(/^(?:(?:em|minh|toi|to) )?(?:muon|can(?! bang)|xin|hay) /, "")
    .replace(/^(?:tim|xem|mo|cho)(?: (?:giup|cho))? (?:em|minh|toi|to) /, "")
    .replace(/^(?:tim|mo|xem|cho) (?=bai hoc|bai giang|mo phong|tro choi|game|cheat ?sheet|phieu tra cuu|ly thuyet|sgk|de thi|bai tap)/, "")
    .replace(/^(?:tim hieu|on tap|hoc lai|hoc(?! (?:may|sau|sinh|lieu|co giam sat|khong giam sat|tang cuong|theo|offline|ngoai tuyen)\b)) (?:ve )?/, "")
    .replace(/ (?:la gi|la nhu the nao|hoat dong the nao)$/, "")
    .replace(/ (?:giup (?:em|minh|toi)|nhe|voi a)$/, "");
  const action = actions.find(([, pattern]) => pattern.test(q));
  if (action) intent.tool = action[0];
  const format = formats.find(([, pattern]) => pattern.test(q));
  if (format) {
    intent.kind = format[0];
    q = q.replace(format[1], " ").trim().replace(/^(?:ve(?! do thi| hinh)|cho|cua|mon) /, "");
  }
  if (intent.grade) q = q.replace(/\b(?:danh cho|cho hoc sinh|cho|mon|tin hoc)$/, "");
  intent.text = q.replace(/\s+/g, " ").trim();
  return intent;
}
