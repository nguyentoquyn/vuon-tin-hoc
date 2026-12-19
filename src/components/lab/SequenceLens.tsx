import type { AdvancedFrame } from "../../lib/advanced-types";
import "./sequence-lens.css";

type Props = { slug: string; frame: AdvancedFrame; previous?: AdvancedFrame };

export const sequenceCues: Record<string, string> = {
  "sap-xep-noi-bot": "Cặp kề nhau đã đúng thứ tự chưa?",
  "sap-xep-chon": "Ô nào giữ giá trị nhỏ nhất đã gặp trong lượt?",
  "sap-xep-chen": "Khóa chen vào đâu trong phần đã xếp?",
  "sap-xep-tron": "Đã lấy bao nhiêu phần tử từ mỗi nửa?",
  "quicksort-phan-hoach": "Những số bằng chốt đi vào nhóm nào?",
  "sap-xep-dem-tan-so": "Tần số quyết định số lần ghi ra sao?",
  "sap-xep-radix-lsd": "Chữ số ở hàng nào quyết định ngăn?",
  "day-con-tong-lon-nhat-kadane": "Nối đoạn trước hay bắt đầu lại ở đây?",
  "tong-doan-bang-mang-tien-to": "Muốn giữ đoạn [l, r], bỏ tiền tố nào?",
  "tim-cap-co-tong-hai-con-tro": "Dịch đầu nào để tổng gần đích hơn?",
  "cua-so-truot": "Ô nào rời đi khi ô mới bước vào?",
  "kmp-tim-chuoi": "Lùi mẫu thế nào để khỏi đọc lại văn bản?",
  "hsg11-tham-lam-han-chot-som": "Việc này kết thúc trước hay sau hạn?",
  "hsg11-tham-lam-thoi-gian-xu-ly-ngan-truoc":
    "Thời điểm hoàn thành tăng thêm bao nhiêu?",
  "hsg11-tham-lam-chia-viec-hai-may": "Hai máy đang lệch nhau bao lâu?",
  "hsg11-tham-lam-balo-phan-so": "Mỗi đơn vị trọng lượng mang lại bao nhiêu?",
  "tham-lam-doi-tien": "Đồng lớn nhất có luôn giúp dùng ít đồng nhất?",
  "icpc-tim-chu-ky-tu-bien-chuoi":
    "Bỏ phần biên dài nhất còn lại bao nhiêu ký tự?",
  "icpc-kmp-dem-xuat-hien-tien-to":
    "Tiền tố nào được cộng thêm lượt xuất hiện?",
  "icpc-z-array-doi-chieu-tien-to":
    "Đoạn đã khớp còn che được bao nhiêu ký tự từ i?",
  "icpc-manacher-ban-kinh-doi-xung": "Từ tâm này, hai đầu đối xứng ở đâu?",
  "icpc-booth-xoay-tu-dien": "Hai cách xoay khác nhau lần đầu ở đâu?",
  "suffix-array-tim-mau-chuoi": "Phần đầu hậu tố so với mẫu thế nào?",
  "icpc-lcp-kasai-dem-chuoi-con":
    "Hai hậu tố kề nhau trùng bao nhiêu ký tự đầu?",
  "hsg11-duyet-tap-con-con-cua-mask": "Phép trừ rồi AND làm đổi những bit nào?",
  "meet-in-the-middle-dem-tap-con-co-tong-muc-tieu":
    "Tổng bên phải cần bù bao nhiêu cho bên trái?",
  "hsg11-truyen-rang-buoc-trong-tim-kiem":
    "Sau khi loại trừ, biến nào chỉ còn một lựa chọn?",
  "hsg11-xay-dung-hoan-vi-k-nghich-the":
    "Còn phải tạo thêm bao nhiêu nghịch thế?",
};

function readout({ slug, frame, previous }: Props) {
  const {
    values: a = [],
    vars: v = {},
    active: focus = [],
    columns: n = a.length,
    line,
  } = frame;
  const [i, j] = focus;
  switch (slug) {
    case "sap-xep-noi-bot":
      return j != null
        ? `${a[i]} ${a[i] === a[j] ? "=" : Number(a[i]) > Number(a[j]) ? ">" : "<"} ${a[j]}`
        : `${frame.done?.length ?? 0} / ${n} ô đã chốt`;
    case "sap-xep-chon":
      return v.best != null
        ? line === 2
          ? `Ô ${v.best} → ô ${v.start} · giá trị ${a[Number(v.start)]}`
          : `Min hiện tại = a[${v.best}] = ${a[Number(v.best)]}`
        : "Tìm min từ trái sang phải";
    case "sap-xep-chen":
      return v.key != null
        ? `Khóa ${v.key}${line === 2 ? " · đã chèn vào ô " + i : " · tìm vị trí chèn"}`
        : "Dịch các số lớn hơn khóa sang phải";
    case "sap-xep-tron":
      return v.i != null
        ? `Trái ${v.i} + phải ${v.j} = ${Number(v.i) + Number(v.j)} ô`
        : v.middle != null
          ? `[${v.left}, ${v.middle}) ∪ [${v.middle}, ${v.right})`
          : "Hai nửa tăng dần → một dãy tăng dần";
    case "quicksort-phan-hoach":
      return v.pivot != null
        ? `< ${v.pivot}   |   = ${v.pivot}   |   > ${v.pivot}`
        : "Nhỏ hơn · Bằng · Lớn hơn";
    case "sap-xep-dem-tan-so":
      return line === 1
        ? `Số ${frame.labels?.[i]} × ${a[i]} lần`
        : line === 2
          ? `Số ${v["Giá trị"]} × ${v["Tần số"]} lần`
          : "Mỗi giá trị có một ô đếm";
    case "sap-xep-radix-lsd":
      return line === 1
        ? `Hàng ${v.place} → ngăn ${i}`
        : "Lấy từ ngăn 0 đến 9, giữ thứ tự trong ngăn";
    case "day-con-tong-lon-nhat-kadane":
      return i > n
        ? `max(${a[i - n]}, ${Number(a[i - 1]) + Number(a[i - n])}) = ${a[i]}`
        : "max(a[i], tổng trước + a[i])";
    case "tong-doan-bang-mang-tien-to":
      return line === 1 && i > 0
        ? `P[${i}] − P[${i - 1}] = ${Number(a[i]) - Number(a[i - 1])}`
        : "P[r + 1] − P[l]";
    case "tim-cap-co-tong-hai-con-tro": {
      const l = a.slice(n).indexOf("L"),
        r = a.slice(n).indexOf("R");
      return l >= 0 && r >= 0
        ? `${a[l]} + (${a[r]}) = ${Number(a[l]) + Number(a[r])}`
        : "L tăng → tổng tăng hoặc giữ nguyên";
    }
    case "cua-so-truot": {
      const out =
        previous?.values
          ?.slice(n)
          .findIndex((cell, k) => cell === "Trong" && a[n + k] !== "Trong") ??
        -1;
      return out >= 0
        ? `Ra ${a[out]} · Vào ${a[i]}`
        : "Tổng mới = tổng cũ − ô ra + ô vào";
    }
    case "kmp-tim-chuoi":
      return i >= n
        ? `π[${i - n}] = ${a[i]}`
        : i != null
          ? `Văn bản[${i}] = ${a[i]}`
          : "Đã khớp j > 0 → lùi về π[j − 1]";
    case "hsg11-tham-lam-han-chot-som": {
      const deadline = String(a[i]).match(/d=(-?[0-9]+)/)?.[1];
      const finish = v.C ?? previous?.vars?.C;
      if (i != null && deadline != null && finish != null)
        return `${finish} − (${deadline}) = ${Number(finish) - Number(deadline)}`;
      return i != null
        ? `${frame.labels?.[i]} · ${a[i]}`
        : "Độ trễ = lúc xong − hạn";
    }
    case "hsg11-tham-lam-thoi-gian-xu-ly-ngan-truoc":
      return i != null
        ? `${a.slice(0, i).reduce<number>((s, x) => s + Number(x), 0)} + ${a[i]} = ${a.slice(0, i + 1).reduce<number>((s, x) => s + Number(x), 0)}`
        : "Thời điểm trước + thời lượng";
    case "hsg11-tham-lam-chia-viec-hai-may":
      return `| ${a[0]} − ${a[1]} | = ${Math.abs(Number(a[0]) - Number(a[1]))}`;
    case "hsg11-tham-lam-balo-phan-so":
      return i != null
        ? `${frame.labels?.[i]} · ${a[i]} / đơn vị`
        : "Giá trị ÷ trọng lượng";
    case "tham-lam-doi-tien":
      return line === 2
        ? `dp[${i}] = ${a[i] ?? "∞"}`
        : "So số đồng tham lam với tối ưu";
    case "icpc-tim-chu-ky-tu-bien-chuoi":
      return v.j != null
        ? `${Number(v.i) + 1} − ${v.j} = ${Number(v.i) + 1 - Number(v.j)}`
        : "Độ dài − biên dài nhất";
    case "icpc-kmp-dem-xuat-hien-tien-to":
      return line === 3
        ? `Độ dài ${v.i} → ${v.biên}`
        : "Truyền từ dài đến ngắn";
    case "icpc-z-array-doi-chieu-tien-to":
      return v.r != null
        ? `[${v.l}, ${v.r}) · còn ${Math.max(0, Number(v.r) - Number(v.i))} ký tự`
        : "max(0, r − i)";
    case "icpc-manacher-ban-kinh-doi-xung":
      return i != null
        ? `${i - Number(a[i])} ← tâm ${i} → ${i + Number(a[i])}`
        : "Tâm − bán kính ↔ tâm + bán kính";
    case "icpc-booth-xoay-tu-dien":
      return line === 2 && previous?.vars
        ? `Ứng viên (${previous.vars.i}, ${previous.vars.j}) → (${v.i}, ${v.j})`
        : j != null
          ? `[${i}] ${a[i]} ↔ ${a[j]} [${j}]`
          : "So tại i + k và j + k";
    case "suffix-array-tim-mau-chuoi":
      return v.mẫu != null
        ? `“${v.đoạn}” ↔ “${v.mẫu}”`
        : "Thứ tự từ điển của các hậu tố";
    case "icpc-lcp-kasai-dem-chuoi-con":
      return v.j != null
        ? `LCP(${v.i}, ${v.j}) = ${v.k}`
        : "Phần mới = độ dài hậu tố − LCP";
    case "hsg11-duyet-tap-con-con-cua-mask":
      return line === 3
        ? `${previous?.values?.join("") ?? "s"} → ${a.join("")}`
        : "(s − 1) & mask";
    case "meet-in-the-middle-dem-tap-con-co-tong-muc-tieu":
      return line === 3 ? `Phải = đích − (${a[i]})` : "Trái + phải = đích";
    case "hsg11-truyen-rang-buoc-trong-tim-kiem":
      return a.length
        ? a
            .flatMap((x, k) =>
              String(x).includes(",") ? [] : [frame.labels?.[k]],
            )
            .join(" · ") || "Chưa cố định biến nào"
        : "Kiểm tra miền rỗng";
    case "hsg11-xay-dung-hoan-vi-k-nghich-the":
      return v.r != null
        ? `Dành ${v.r} · còn ${v["Còn lại"]}`
        : "Mỗi số nhỏ hơn bên phải tạo một cặp";
  }
}

export default function SequenceLens(props: Props) {
  const { slug, frame, previous } = props;
  const {
    values = [],
    columns = values.length,
    active = [],
    done = [],
  } = frame;
  const marks = values.slice(columns);
  const cells = values.slice(0, columns);
  const timeline =
    slug.includes("tham-lam-") &&
    cells.every((x) => typeof x === "number" && x > 0);
  return (
    <div className="sequence-lens">
      <strong>{sequenceCues[slug]}</strong>
      {columns > 0 && columns <= 64 && (
        <div className="sequence-ruler" aria-hidden="true">
          {cells.map((x, k) => {
            const state =
              active.some((i) => i % columns === k) ||
              marks[k] === "L" ||
              marks[k] === "R"
                ? "focus"
                : marks[k] === "Trong" || done.includes(k)
                  ? "kept"
                  : previous?.values?.length === values.length &&
                      previous.values[k] !== x
                    ? "change"
                    : undefined;
            return (
              <i
                key={k}
                data-mark={state}
                style={timeline ? { flexGrow: Number(x) } : undefined}
              />
            );
          })}
        </div>
      )}
      <samp>{readout(props)}</samp>
    </div>
  );
}
