import type { AdvancedFrame } from "../../lib/advanced-types";
import "./network-lens.css";

export const networkCues: Record<string, string> = {
  "ngan-xep-don-dieu": "Chỉ số nào vẫn đang chờ một số lớn hơn ở bên phải?",
  "cua-so-truot-cuc-dai-bang-hang-doi":
    "Chỉ số đầu deque còn nằm trong cửa sổ không?",
  "heap-hang-doi-uu-tien": "Cha nào đang lớn hơn con nhỏ nhất của nó?",
  "cay-fenwick-tong-tich-luy":
    "lowbit cho biết nút này quản lý bao nhiêu phần tử?",
  "cay-doan-truy-van-khoang": "Đoạn nào nằm trọn trong khoảng cần tính tổng?",
  "cau-truc-disjoint-set": "Lần theo cha, hai phần tử có về cùng một gốc?",
  "dsu-hoan-tac-ghep-nhom-ve-moc": "Khi hoàn tác, gốc nào phải tách khỏi nhóm?",
  bfs: "Đỉnh nào đứng đầu hàng và sẽ được lấy ra trước?",
  dfs: "Khi hết đường đi, ta quay về đỉnh nào trong ngăn xếp?",
  "thanh-phan-lien-thong": "Từ đây còn đi tới được đỉnh nào chưa đánh số?",
  "do-thi-hai-phan": "Có cạnh nào nối hai đỉnh cùng màu?",
  "sap-xep-topo": "Sau khi bỏ cạnh, đỉnh nào hết phụ thuộc?",
  dijkstra: "Đi qua đỉnh vừa chốt có rút ngắn đường đi?",
  "0-1-bfs": "Trọng số cạnh khiến ta thêm vào đầu hay cuối deque?",
  "bellman-ford": "Sau lượt này còn khoảng cách nào giảm?",
  "floyd-warshall": "Đi qua đỉnh trung gian có ngắn hơn đường cũ?",
  kruskal: "Hai đầu cạnh còn thuộc hai nhóm khác nhau?",
  kosaraju: "Khi đảo cạnh, ta duyệt lại đỉnh kết thúc muộn nào trước?",
  "cau-do-thi": "Cây con có đường khác quay về cha hoặc tổ tiên của cha?",
  "diem-khop-do-thi": "Bỏ đỉnh này có khiến một nhánh bị cô lập?",
  "danh-so-thoi-gian-trong-cay-de-tinh-cay-con":
    "Các đỉnh trong cây con chiếm đoạn thời gian nào?",
  "tim-duong-kinh-cay-hai-luot-bfs":
    "Đỉnh xa nhất lượt đầu sẽ đóng vai trò gì ở lượt sau?",
  "icpc-cay-lca-rmq-euler":
    "Giữa hai lần xuất hiện đầu tiên, đỉnh nào có độ sâu nhỏ nhất?",
  "icpc-cay-moi-nhan-tu-lca": "Đi qua x có làm tăng khoảng cách từ u đến v?",
  "icpc-goc-dong-doi-cay-con": "Khi đổi gốc, phải bỏ nhánh nào khỏi cây con?",
  "icpc-cay-tong-canh-qua-duong":
    "Vì sao cộng ở hai đầu nhưng trừ hai lần tại LCA?",
  "icpc-cay-dp-chon-dinh-khong-ke":
    "Nếu lấy đỉnh cha, các con còn được chọn không?",
  "icpc-cay-dp-ghep-canh":
    "Ghép với con nào để tăng số cặp mà không dùng lại đỉnh?",
  "duong-di-euler":
    "Đỉnh nào đã hết cạnh để đi tiếp và có thể ghi vào dãy đảo?",
  "duong-di-hamilton-voi-bitmask":
    "Thêm đỉnh kế tiếp sẽ bật bit nào trong mặt nạ?",
  "hien-thuc-bipartite-matching":
    "Có thể đổi cặp cũ để nhường chỗ cho đỉnh mới?",
  "hsg11-dp-tren-do-thi-phu-thuoc":
    "Đường qua đỉnh trước nào cho giá trị lớn nhất?",
  "luong-cuc-dai-edmonds-karp":
    "Cạnh nào giới hạn mức tăng trên đường BFS vừa tìm?",
  "icpc-luong-dinic": "Cạnh dư nào dẫn tới đúng tầng kế tiếp?",
  "phat-hien-chu-trinh-trong-do-thi": "Cạnh đang xét có quay lại một đỉnh xám?",
  "icpc-cay-tu-ma-prufer": "Lá nhỏ nhất nào không còn xuất hiện trong mã?",
  "sparse-table-truy-van-tinh":
    "Hai khối dài bằng nhau nào phủ kín đoạn cần hỏi?",
  "icpc-sparse-table-phan-doan-roi":
    "Hai nửa gặp nhau ở đâu để không cộng trùng?",
  "cay-tien-to-trie": "Có bao nhiêu từ đi qua nút tiền tố này?",
  "icpc-wavelet-tree-phan-tu-thu-k": "Nếu rẽ phải, thứ hạng k giảm bao nhiêu?",
  "icpc-trie-bit-xor-tham-lam": "Còn nhánh đối bit để bật bit XOR này không?",
  "icpc-persistent-stack-duong-cha":
    "Sau khi pop, phiên bản mới dùng lại nút cha nào?",
  "icpc-queue-gop-bang-hai-ngan": "Khi nào cần đảo ngăn nhận sang ngăn lấy?",
  "icpc-fenwick-tim-theo-tan-suat": "Bước nhảy này có bỏ qua phần tử hạng k?",
  "xac-dinh-duong-dan-tren-cay-bang-heavy-light":
    "Đầu chuỗi nào sâu hơn cần được bóc trước?",
  "icpc-cay-ao-cho-nhom-dinh": "Đỉnh nào trên ngăn xếp là tổ tiên gần nhất?",
  "icpc-tarjan-lca-ngoai-tuyen":
    "Sau khi gộp cây con, ai đại diện cho tổ tiên của nhóm?",
  "icpc-hop-map-cay-con": "Giữ bảng lớn nào để chuyển ít phần tử nhất?",
  "khoi-phuc-duong-di-dijkstra": "Nếu đường mới ngắn hơn, cần ghi ai làm cha?",
  "duong-di-ngan-nhat-tren-dag": "Đã có đường từ nguồn tới đầu cạnh chưa?",
  "icpc-do-thi-duong-di-bat-buoc-qua-canh":
    "Qua cạnh này có đạt đúng độ dài đường ngắn nhất?",
  "icpc-duong-di-voi-tai-nguyen":
    "Tới cùng một đỉnh, còn hay hết tài nguyên khác nhau thế nào?",
  "icpc-nguong-duong-di-minimax-mst":
    "Cạnh nặng nhất trên đường trong cây đặt ra ngưỡng nào?",
  "icpc-cay-khung-thay-the-canh":
    "Thêm cạnh mới tạo chu trình, ta nên bỏ cạnh nào?",
  "icpc-cay-khung-kiem-dinh-canh-bat-buoc":
    "Trong lô cùng trọng số, cạnh nào là cầu sau khi nén?",
  "icpc-xoa-canh-chay-nguoc-thoi-gian":
    "Ghi số nhóm trước hay sau khi nối lại cạnh bị xóa?",
  "icpc-do-thi-dag-phu-duong-di":
    "Mỗi cặp ghép mới giảm được bao nhiêu đường cần dùng?",
  "icpc-phu-dinh-hai-phia-konig":
    "Từ đỉnh trái tự do, đường xen kẽ tới được đâu?",
  "icpc-dominator-dag-tu-lca":
    "Các đỉnh đi vào đây có tổ tiên chung gần nhất nào?",
  "icpc-ghong-thua-do-thi-co-chu-trinh":
    "Có nước đi nào đẩy đối thủ vào trạng thái thua?",
  "to-mau-do-thi-quay-lui": "Những màu nào đã bị các đỉnh kề dùng mất?",
  "icpc-mo-tren-cay-doi-trang-thai":
    "Đỉnh nào xuất hiện số lần lẻ trong đoạn Euler?",
  "centroid-decomposition-truy-van-dinh-danh-dau-gan-nhat":
    "Qua tổ tiên centroid nào thì tới đỉnh đánh dấu gần nhất?",
  "ghep-cap-on-dinh-gale-shapley":
    "Bên nhận thích người đang giữ hay người mới đề nghị hơn?",
  "bfs-duong-di-tren-luoi":
    "Từ ô đang xét, ô kề nào chưa thăm và không bị chắn?",
};

type Props = { slug: string; frame: AdvancedFrame; previous?: AdvancedFrame };

function NetworkDetail({ frame, previous, slug }: Props) {
  const { graph, vars, values, labels } = frame;
  const queue = vars?.["Hàng đợi"] ?? vars?.Deque ?? vars?.["Deque chỉ số"];
  const stack = vars?.["Ngăn xếp"] ?? vars?.["Ngăn xếp chỉ số"];
  if (queue !== undefined || stack !== undefined) {
    const items = String(queue ?? stack).split(/\s*[→,·]\s*/);
    if (["∅", "rỗng"].includes(items[0]))
      return <span>{stack !== undefined ? "Ngăn xếp" : "Hàng đợi"} rỗng</span>;
    const visible =
      items.length > 5
        ? [...items.slice(0, 2), "…", ...items.slice(-2)]
        : items;
    return (
      <>
        <span>{stack !== undefined ? "Đáy" : "Đầu"}</span>
        {visible.map((item, i) => (
          <b
            key={i + item}
            data-focus={i === (queue !== undefined ? 0 : visible.length - 1)}
          >
            {item}
          </b>
        ))}
        <span>{stack !== undefined ? "Đỉnh" : "Cuối"}</span>
      </>
    );
  }
  if (slug === "icpc-queue-gop-bang-hai-ngan" && vars?.ngăn_lấy !== undefined)
    return (
      <>
        Lấy <b>{vars.ngăn_lấy}</b> + Nhận <b>{vars.ngăn_nhận}</b>
      </>
    );
  const edges = graph?.activeEdges ?? [];
  if (graph && edges.length) {
    return (
      <>
        {edges.slice(0, 2).map((index) => {
          const edge = graph.edges[index];
          if (!edge) return null;
          return (
            <span className="nl-link" key={index}>
              <b>{graph.nodes[edge.from]?.label}</b>
              <span>
                {edge.label}
                <i>{edge.directed ? "⟶" : "—"}</i>
              </span>
              <b>{graph.nodes[edge.to]?.label}</b>
            </span>
          );
        })}
        {edges.length > 2 && <span>+{edges.length - 2} cạnh</span>}
      </>
    );
  }
  const nodes = [...new Set(graph?.activeNodes)];
  if (nodes.length)
    return (
      <>
        Đỉnh đang xét{" "}
        {nodes.slice(0, 4).map((i) => (
          <b key={i} data-focus="true">
            {graph?.nodes[i]?.label}
          </b>
        ))}
        {nodes.length > 4 && "…"}
      </>
    );
  const active = frame.active?.filter((i) => values?.[i] !== undefined) ?? [];
  if (values && active.length) {
    const index = active[0];
    const before = previous?.values?.[index];
    const changed =
      previous?.values?.length === values.length &&
      before != null &&
      before !== values[index] &&
      previous.labels?.[index] === labels?.[index] &&
      previous.title !== "Dữ liệu đầu vào";
    return (
      <>
        {labels?.[index] ?? "Đang xét"}
        {changed && (
          <>
            <b>{before}</b> →{" "}
          </>
        )}
        <b key={index + "-" + values[index]} data-focus="true">
          {values[index] ?? "∅"}
        </b>
        {active.length > 1 && <span>+{active.length - 1} ô</span>}
      </>
    );
  }
  if (graph)
    return (
      <>
        {graph.nodes.length} đỉnh · {graph.edges.length} cạnh
      </>
    );
  if (values?.length)
    return (
      <>
        {values.slice(0, 5).map((v, i) => (
          <b key={i}>{v ?? "∅"}</b>
        ))}
        {values.length > 5 && "…"}
      </>
    );
  return null;
}

export default function NetworkLens(props: Props) {
  const {slug, frame} = props;
  const traversal = slug === "bfs" || slug === "dfs";
  const [u,v] = frame.graph?.activeNodes?.map(i => frame.graph?.nodes[i].label) ?? [];
  const inspecting = traversal && frame.title === "Xét cạnh" && u != null && v != null;
  let cue = networkCues[slug];
  if (inspecting) {
    cue = slug === "bfs"
      ? `Đỉnh ${v} đã có khoảng cách chưa? Có cần thêm vào hàng đợi?`
      : `Đỉnh ${v} đã được thăm chưa? Có thể đi sâu từ ${u} không?`;
  } else if (slug === "bfs" && frame.title === "Mở rộng đỉnh") {
    cue = `Từ đỉnh ${u}, những đỉnh kề nào chưa được thăm?`;
  } else if (traversal && frame.output !== undefined) {
    cue = slug === "bfs" ? "Những đỉnh nào cách nguồn cùng số cạnh?" : "Đường đi sâu nhất trong cây DFS qua những đỉnh nào?";
  }
  return (
    <div className="network-lens">
      <strong>{cue}</strong>
      <div className="nl-rail">
        {inspecting && <span className="nl-link"><b>{u}</b><i>→</i><b>{v}</b></span>}
        <NetworkDetail {...props} />
      </div>
    </div>
  );
}
