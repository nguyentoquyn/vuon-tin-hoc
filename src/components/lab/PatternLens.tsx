import type { AdvancedFrame } from "../../lib/advanced-types";
import "./pattern-lens.css";

export const patternCues: Record<string, string> = {
  "quy-hoach-dong-fibonacci": "Hai số nào cộng lại thành F[i]?",
  "quy-hoach-dong-duong-di-luoi": "Ô này nhận đường đi từ trên hay từ trái?",
  "balo-0-1-quy-hoach-dong": "Vì sao sức chứa phải duyệt giảm?",
  "day-con-tang-dai-nhat": "Phần tử nhỏ hơn nào nối dài dãy tại i?",
  "day-con-chung-dai-nhat-lcs": "Hai ký tự trùng nhau thì nhìn ô chéo nào?",
  "khoang-cach-chinh-sua-chuoi": "Chèn, xóa hay thay cần ít bước nhất?",
  "hsg11-dp-doi-tien-so-dong-xu-it-nhat":
    "Chọn đồng xu này thì còn thiếu bao nhiêu?",
  "hsg11-dp-dem-cach-doi-tien-khong-xet-thu-tu":
    "Vì sao xét từng loại xu trước khi xét tổng?",
  "hsg11-dp-tro-choi-lay-hai-dau-doan":
    "Lấy đầu nào để đối thủ ít lợi thế hơn?",
  "quy-hoach-dong-bitmask-ghep-viec": "Bit vừa bật ứng với công việc nào?",
  "icpc-dp-tong-co-gioi-han-bang-cua-so-truot":
    "Khi cửa sổ trượt, số hạng nào bị loại?",
  "lich-trong-so-khong-chong-lan": "Nhận việc mới có lời hơn bỏ qua?",
  "ucln-euclid-vong-lap": "Số nào sẽ là số chia ở lượt tiếp?",
  "luy-thua-nhi-phan-python": "Bit thấp nhất có làm tích thay đổi?",
  "sang-nguyen-to-bang-sang-eratosthenes": "Vì sao bắt đầu gạch từ p²?",
  "phan-tich-thua-so-nguyen-to": "Sau mỗi lần chia, phần nào chưa phân tích?",
  "tim-nghich-dao-modulo-bang-euclid-mo-rong": "Hệ số nào đi cùng số dư 1?",
  "giai-he-dong-du-bang-so-du-trung-hoa":
    "Chu kỳ thay đổi thế nào khi ghép điều kiện?",
  "icpc-floor-sum-bang-euclid": "Phần nguyên nào đã được cộng vào tổng?",
  "icpc-lucas-to-hop-modulo-nguyen-to": "Cặp chữ số nào khiến cả tích bằng 0?",
  "icpc-phi-euler-dem-nguyen-to-cung-nhau":
    "Mỗi ước nguyên tố làm φ giảm bao nhiêu?",
  "icpc-mobius-dem-cap-nguyen-to-cung-nhau":
    "Dấu của μ quyết định cộng hay trừ?",
  "hsg11-tam-giac-pascal-va-truy-hoi-to-hop":
    "Hai ô nào ở hàng trên tạo ra ô này?",
  "hsg11-gray-code-duyet-tap-con-thay-mot-bit": "Bit duy nhất nào vừa đổi?",
  "nim-va-xor-tong-trang-thai": "XOR có về 0 sau đống này?",
  "icpc-nim-misere-truong-hop-cuoi": "Còn đống nào lớn hơn 1 không?",
  "icpc-burnside-to-mau-vong": "Phép quay này chia vòng thành mấy chu trình?",
  "icpc-giao-doan-thang-toa-do-nguyen":
    "Hai đầu mỗi đoạn có nằm khác phía đường kia?",
  "bao-loi-monotone-chain": "Ba điểm cuối rẽ trái hay rẽ phải?",
  "icpc-sang-phan-doan-khoang-lon": "Bội đầu tiên cần gạch có nằm trong đoạn?",
  "hsg11-chu-ky-chu-so-cuoi-luy-thua": "Chữ số nào báo hiệu chu kỳ lặp lại?",
  "icpc-combinadic-xep-hang-to-hop": "Phần tử này đóng góp bao nhiêu vào hạng?",
  "icpc-sos-dp-tong-tap-con": "Bỏ bit đang xét thì đọc ô nào?",
  "icpc-dp-knuth-gop-da": "Hai điểm chia cũ giới hạn k ra sao?",
  "icpc-dp-balo-theo-gia-tri": "Đạt giá trị này cần ít nhất bao nhiêu cân?",
  "icpc-dp-balo-gioi-han-bang-deque":
    "Ứng viên đầu deque còn trong giới hạn chứ?",
  "icpc-dem-mu-trong-giai-thua-legendre": "Cần ghép bao nhiêu cặp 2 và 5?",
  "icpc-lagrange-tai-moc-lien-tiep": "Mốc nào có trọng số bằng 0?",
  "icpc-grundy-tong-tro-choi": "Số nhỏ nhất còn thiếu trong tập là gì?",
  "icpc-karatsuba-ba-tich-con": "Ba tích con ghép lại thành tích lớn ra sao?",
  "hsg11-dang-bezout-cua-uoc-chung": "Cặp hệ số nào còn biểu diễn được số dư?",
  "icpc-diophantine-dem-nghiem-trong-hop":
    "Khoảng tham số nào thỏa cả hai giới hạn?",
  "hsg11-so-mu-cua-prime-trong-giai-thua": "Bội của p² đóng góp thêm mấy lần?",
  "hsg11-dem-so-khong-cuoi-giai-thua": "Vì sao bội của 25 cần đếm thêm?",
  "icpc-sang-tuyen-tinh-uoc-nho-nhat":
    "Vì sao mỗi hợp số chỉ được gán một lần?",
  "hsg11-so-uoc-tu-phan-tich-prime": "Số mũ từ 0 đến e cho mấy lựa chọn?",
  "hsg11-tong-uoc-tu-phan-tich-prime": "Những lũy thừa nào góp vào tổng ước?",
  "icpc-pollard-rho-tim-uoc": "Giá trị nào thay đổi giữa hai lượt?",
  "icpc-can-bac-hai-modulo-p": "Hai nghiệm có cùng bình phương theo modulo?",
  "icpc-catalan-dem-duong-khong-vuot":
    "Đích thay đổi ra sao khi phản xạ đường đi?",
  "hsg11-so-stirling-chia-tap-thanh-nhom":
    "Phần tử mới đứng riêng hay nhập nhóm?",
  "hsg11-so-bell-dem-moi-phan-hoach": "Cần cộng những ô nào để tính số Bell?",
  "hsg11-dem-anh-xa-toan-anh": "Loại thêm một ảnh thì dấu đổi thế nào?",
  "icpc-rank-hoan-vi-lehmer": "Có bao nhiêu phần tử nhỏ hơn chưa dùng?",
  "hsg11-dem-bang-bo-tru-so-chia-het": "Bội chung này đã được đếm mấy lần?",
  "icpc-dien-tich-day-giay": "Cạnh này cộng hay trừ vào tổng có dấu?",
  "icpc-pick-dem-diem-nguyen": "Cạnh này đóng góp bao nhiêu điểm biên?",
  "icpc-sap-goc-bang-tich-cheo": "Hai hướng cùng nửa mặt phẳng xếp thế nào?",
  "icpc-khoang-cach-doan-bang-chieu": "Hình chiếu nằm trong hay ngoài đoạn?",
  "icpc-diem-trong-da-giac-ban-tia": "Tia cắt biên số lần chẵn hay lẻ?",
  "icpc-diem-trong-da-giac-loi-nhi-phan":
    "Điểm nằm trong góc giữa hai tia nào?",
  "hsg11-dp-cat-chuoi-thanh-doi-xung": "Đoạn đối xứng cuối bắt đầu từ đâu?",
  "hsg11-dp-chia-thanh-tong-khac-nhau":
    "Duyệt ngược giúp tránh dùng lại số nào?",
  "hsg11-dp-chinh-xac-k-so-voi-toi-da-k": "Buộc chọn đủ k có làm giảm tổng?",
  "hsg11-dp-chon-phan-tu-khong-ke-nhau":
    "Chọn vị trí này thì phải bỏ vị trí nào?",
  "hsg11-dp-tren-vong-tron-khong-ke-nhau":
    "Chọn đầu vòng thì còn được chọn cuối vòng?",
  "hsg11-dp-lich-viec-co-thoi-gian-nghi":
    "Sau thời gian nghỉ, việc nào nối tiếp được?",
  "hsg11-dp-chuoi-ma-tran": "Tách ở k nào để ít phép nhân nhất?",
  "hsg11-dp-day-con-doi-xung-dai-nhat":
    "Hai đầu có ghép thành một cặp được không?",
  "hsg11-dp-lat-bang-hai-hang-domino":
    "Cột cuối phủ dọc hay bằng hai viên ngang?",
  "hsg11-dp-day-nen-bang-cach-buoc": "Có thể đến đây từ một hay ba bước trước?",
  "hsg11-dp-dong-tien-va-phi-chuyen-trang-thai":
    "Lợi ích chuyển trạng thái có đủ bù phí?",
  "hsg11-dp-hinh-chu-nhat-thanh-hinh-vuong":
    "Ô nào trong ba ô kề giới hạn cạnh vuông?",
  "hsg11-dp-ma-tran-nhi-phan-toan-o": "Cột vừa lấy ra mở rộng được đến đâu?",
  "hsg11-dp-khop-chuoi-voi-ky-tu-tuy-chon": "Bỏ ký tự tùy chọn thì đọc ô nào?",
  "hsg11-dp-nhan-chuoi-mot-mau": "Quét ngược giúp tránh dùng lại ký tự nào?",
  "hsg11-dp-phan-doan-day-thanh-k-nhom": "Nhóm cuối bắt đầu sau điểm cắt nào?",
  "hsg11-dp-tu-dien-tach-chuoi": "Có từ nào nối hai mốc tách chuỗi?",
  "doi-tien-it-xu-nhat-so-luong-huu-han":
    "Còn đủ số xu loại này để đạt tổng chứ?",
  "icpc-dp-profile-lat-domino": "Bit nào đánh dấu ô đã được phủ?",
  "icpc-aho-dp-tranh-mau-cam": "Chuyển tiếp nào dẫn tới mẫu bị cấm?",
  "hsg11-dp-dem-so-phuong-an-toi-uu": "Khi bằng chi phí, số cách đổi ra sao?",
};

type Props = { slug: string; frame: AdvancedFrame; previous?: AdvancedFrame };

function readout({ slug, frame, previous }: Props) {
  const v = frame.values ?? [];
  const i = frame.active?.[0];
  const w = frame.columns;
  if (slug === "ucln-euclid-vong-lap" && v.length === 3)
    return (
      <span>
        {v[0]} mod {v[1]} = <b>{v[2]}</b>
      </span>
    );
  if (slug === "lich-trong-so-khong-chong-lan" && frame.vars?.Nhận != null)
    return (
      <span>
        Nhận {frame.vars.Nhận} · Bỏ {frame.vars.Bỏ} →{" "}
        <b>{Math.max(Number(frame.vars.Nhận), Number(frame.vars.Bỏ))}</b>
      </span>
    );
  if (slug.startsWith("sang-nguyen") || slug.startsWith("icpc-sang-phan")) {
    if (w)
      return (
        <span>
          Đã gạch <b>{v.filter((x) => x === "×").length}</b> / {v.length} số
        </span>
      );
  }
  if (
    slug.includes("gray-code") &&
    i != null &&
    previous?.values?.length === v.length &&
    v.filter((x, j) => x !== previous.values?.[j]).length === 1
  )
    return (
      <span>
        Vị trí {i + 1} từ trái · {previous.values[i]} → <b>{v[i]}</b>
      </span>
    );
  if (slug.startsWith("nim-") && i != null && v.every(Number.isSafeInteger))
    return (
      <span>
        XOR tới đống {i + 1} ={" "}
        <b>{v.slice(0, i + 1).reduce<number>((n, x) => n ^ Number(x), 0)}</b>
      </span>
    );
  if (slug.startsWith("icpc-nim-") && i != null)
    return (
      <span>
        Đống lớn hơn 1 · <b>{v.filter((x) => Number(x) > 1).length}</b>
      </span>
    );
  if (i != null && typeof v[i] === "number") {
    let src: number[] = [];
    if (/fibonacci|lat-bang-hai-hang/.test(slug) && i >= 2)
      src = [i - 2, i - 1];
    if (slug.endsWith("day-nen-bang-cach-buoc") && i >= 3) src = [i - 3, i - 1];
    if (w && i >= w && i % w) {
      if (slug.endsWith("duong-di-luoi")) src = [i - w, i - 1];
      if (slug.includes("tam-giac-pascal") && i % w < Math.floor(i / w))
        src = [i - w - 1, i - w];
    }
    if (
      src.length &&
      src.every((j) => typeof v[j] === "number") &&
      Number(v[src[0]]) + Number(v[src[1]]) === v[i]
    )
      return (
        <span>
          {v[src[0]]} + {v[src[1]]} = <b>{v[i]}</b>
        </span>
      );
  }
  if (frame.vars?.k != null && frame.vars.low != null)
    return (
      <span>
        {frame.vars.low} ≤ <b>k = {frame.vars.k}</b> ≤ {frame.vars.high}
      </span>
    );
  if (slug.includes("sos-dp") && frame.active?.length === 2)
    return (
      <span>
        Ô {frame.active[0]} → ô <b>{frame.active[1]}</b>
      </span>
    );
  if (i != null && frame.labels?.[i])
    return (
      <span>
        {frame.labels[i]} · <b>{v[i] ?? "·"}</b>
      </span>
    );
  if (i != null && w)
    return (
      <span>
        [{Math.floor(i / w)}, {i % w}] · <b>{v[i] ?? "·"}</b>
      </span>
    );
  if (i != null)
    return (
      <span>
        Đang xét <b>{v[i] ?? "·"}</b>
      </span>
    );
  return (
    <span>
      {frame.output != null ? "Kết quả" : "Dữ liệu"} ·{" "}
      <b>
        {frame.output ?? v.slice(0, 3).join(" · ")}
        {frame.output == null && v.length > 3 ? " …" : ""}
      </b>
    </span>
  );
}

export default function PatternLens(props: Props) {
  const { slug, frame } = props;
  const v = frame.values ?? [];
  const focus = frame.active?.[0] ?? (frame.output != null ? v.length - 1 : 0);
  const start = Math.max(0, Math.min(v.length - 14, focus - 6));
  const cells = v.slice(start, start + 14);
  const signed = cells.some((x) => typeof x === "number" && x < 0);
  const baseline = signed ? 13 : 24;
  const peak = Math.max(
    1,
    ...cells.map((x) => (typeof x === "number" ? Math.abs(x) : 0)),
  );
  return (
    <div className="pattern-lens">
      <strong>{patternCues[slug]}</strong>
      <div>
        {cells.length > 0 && (
          <svg viewBox="0 0 100 26" aria-hidden="true">
            {signed && (
              <path d="M0 13h100" stroke="currentColor" opacity=".5" />
            )}
            {cells.map((x, j) => {
              const step = 100 / cells.length;
              const h =
                x == null || x === "·"
                  ? 2
                  : typeof x === "number"
                    ? 2 + (signed ? 10 : 20) * (Math.abs(x) / peak)
                    : x === "0"
                      ? 3
                      : signed
                        ? 9
                        : 14;
              const k = start + j;
              return (
                <rect
                  key={k}
                  x={(j + 0.5) * step - Math.min(7, step * 0.36)}
                  y={typeof x === "number" && x < 0 ? baseline : baseline - h}
                  width={Math.min(14, step * 0.72)}
                  height={h}
                  rx={1.5}
                  className={
                    frame.active?.includes(k)
                      ? "hot"
                      : x === "×" || x === "#" || x === "Cấm"
                        ? "off"
                        : ""
                  }
                />
              );
            })}
          </svg>
        )}
        {readout(props)}
      </div>
    </div>
  );
}
