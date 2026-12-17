import { useDragAbort } from "../useDragAbort";
import { useRef, useState, type PointerEvent, type ReactNode } from "react";
import "./receiver.css";

const destinations: Record<string, string> = {
  balo: "Khoang hàng",
  lis: "Dãy tăng",
  luoi: "Đường đi",
  lich: "Lịch hoạt động",
  "cay-doan": "Đoạn truy vấn",
  xu: "Két xu",
  "hai-dau": "Lượt lấy",
  "ghep-viec": "Bảng phân ca",
  "gop-da": "Lò hợp nhất",
  "vong-sao": "Quỹ đạo",
  "ma-tran": "Phép nhân",
  domino: "Bàn lát",
  sos: "Bộ thu",
  "phan-tich": "Tích thừa số",
  phi: "Tập số",
  bezout: "Cân hệ số",
  crt: "Mốc đồng bộ",
  gray: "Mã Gray",
  nim: "Nước đi",
  catalan: "Đường qua đèo",
  "bao-loi": "Dây bao",
  kmp: "Vị trí khớp",
  period: "Độ dài chu kỳ",
  "z-array": "Bảng Z",
  manacher: "Gương đối xứng",
  booth: "Điểm xoay",
  "suffix-array": "Thứ tự hậu tố",
  kasai: "Bảng LCP",
  trie: "Nhánh chữ",
  tron: "Dãy đã trộn",
  chot: "Cửa phân loại",
  radix: "Dãy đầu ra",
  "hai-tro": "Dịch con trỏ",
  "nghich-the": "Vị trí chèn",
  "nua-tong": "Cặp tổng",
  "han-chot": "Lịch giao",
  "ngan-truoc": "Hàng chờ",
  "hai-may": "Phân công",
  "chia-tui": "Túi hạt",
  lcs: "Dãy con chung",
  edit: "Bản sửa",
  "cat-guong": "Vị trí cắt",
  "tach-tu": "Chuỗi từ",
  "chia-day": "Vạch chia",
  "lich-diem": "Lịch diễn",
  "phi-doi": "Đường bay",
  "khu-vuon": "Luống cây",
  "balo-gia": "Hành lý",
  "tranh-mau": "Dải màu",
};

type Gesture = {
  id: number;
  x: number;
  y: number;
  source: HTMLElement;
  fromBoard: boolean;
  moved: boolean;
  frame?: number;
  clientX: number;
  clientY: number;
  target?: HTMLElement;
};
export function MoveTray({
  id,
  children,
  locked,
  turn,
}: {
  id: string;
  children: ReactNode;
  locked: boolean;
  turn: number;
}) {
  const session = useRef<Gesture | null>(null);
  const guide=useRef<SVGPathElement>(null);
  const floating = useRef<HTMLSpanElement>(null);
  const [miss, setMiss] = useState<number|null>(null);
  const swallow = useRef(false);
  function clearDrag(s: Gesture, board: HTMLDivElement) {
    session.current = null;
    delete board.dataset.dock;
    guide.current?.removeAttribute("d");
    s.source.removeAttribute("data-lifted");
    s.target?.removeAttribute("data-landing");
    board.removeAttribute("data-carry");
    board.removeAttribute("data-ready");
    floating.current?.removeAttribute("data-ready");
    if (floating.current) floating.current.hidden = true;
  }
  const root = useRef<HTMLDivElement>(null);
  useDragAbort(() => session.current?.id, () => {
    const s = session.current;
    if (!s || !root.current) return;
    if (s.frame !== undefined) cancelAnimationFrame(s.frame);
    clearDrag(s, root.current);
    swallow.current = true;
    setMiss(null);
  });
  if (!destinations[id]) return <>{children}</>;
  if (locked) return <div>{children}</div>;
  function start(e: PointerEvent<HTMLDivElement>) {
    if (!e.isPrimary || e.button !== 0 || session.current) return;
    swallow.current = false;
    const source = (e.target as Element).closest<HTMLElement>(
      "button:enabled:not([aria-disabled=true]),.ct-move-tray,.sx-row>span.sx-lit",
    );
    if (!source) return;
    session.current = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      source,
      fromBoard: source.matches("button"),
      moved: false,
      clientX: e.clientX,
      clientY: e.clientY,
    };
    source.setPointerCapture(e.pointerId);
    // Raise a distant receiver only for the duration of a drag.
    if(source.matches("button")){
      const bounds=e.currentTarget.querySelector(".ct-move-tray")?.getBoundingClientRect();
      if(bounds && bounds.bottom>innerHeight-8)e.currentTarget.dataset.dock="true";
    }
  }
  function locate(s: Gesture, board: HTMLDivElement, x: number, y: number) {
    const el = document
      .elementFromPoint(x, y)
      ?.closest<HTMLElement>(
        s.fromBoard
          ? ".ct-move-tray,.vo-panel,.dyn-slot"
          : "button:enabled:not([aria-disabled=true])",
      );
    return el && board.contains(el) ? el : undefined;
  }
  function paint(s: Gesture, board: HTMLDivElement) {
    s.frame = undefined;
    const g = floating.current;
    if (!g || session.current !== s || !s.source.isConnected) return;
    const { clientX: x, clientY: y } = s;
    const target = locate(s, board, x, y);
    if (!s.moved) {
      s.moved = true;
      g.textContent = s.fromBoard
        ? (s.source.getAttribute("aria-label") || s.source.innerText)
            .replace(/\s+/g, " ")
            .trim()
        : s.source.matches(".sx-lit")
          ? s.source.innerText
          : "Bíp";
      s.source.dataset.lifted = "true";
      board.dataset.carry = s.fromBoard ? "piece" : "bip";
      g.hidden = false;
    }
    if (target !== s.target) {
      s.target?.removeAttribute("data-landing");
      s.target = target;
      if (target) target.dataset.landing = "true";
      g.toggleAttribute("data-ready",!!target);
      board.toggleAttribute("data-ready",!!target);
    }
    if(guide.current){
      const dx=x-s.x,dy=y-s.y;
      guide.current.setAttribute("d",`M${s.x} ${s.y} q${dx*.5} ${dy*.5-Math.min(42,Math.abs(dx)*.25)} ${dx} ${dy}`);
    }
    // Translate percentages use the label's own size. Clamp without measuring
    // a just-revealed element, which would force a synchronous layout.
    g.style.transform = `translate3d(clamp(6px, ${x}px - 50%, 100vw - 100% - 6px), max(10px, ${y}px - 115%), 0) rotate(${target?0:-4}deg)`;
  }
  function move(e: PointerEvent<HTMLDivElement>) {
    const s = session.current;
    if (!s || s.id !== e.pointerId) return;
    if (
      !s.moved &&
      s.frame === undefined &&
      Math.hypot(e.clientX - s.x, e.clientY - s.y) < 6
    )
      return;
    s.clientX = e.clientX;
    s.clientY = e.clientY;
    if (s.frame !== undefined) return;
    const board = e.currentTarget;
    s.frame = requestAnimationFrame(() => paint(s, board));
  }
  function finish(e: PointerEvent<HTMLDivElement>) {
    const s = session.current;
    if (!s || e.pointerId !== s.id) return;
    if (s.frame !== undefined) cancelAnimationFrame(s.frame);
    // Release can arrive before the scheduled paint. Always use the final hit.
    const dragged =
      s.moved ||
      s.frame !== undefined ||
      Math.hypot(e.clientX - s.x, e.clientY - s.y) >= 6;
    const target =
      dragged && e.type === "pointerup"
        ? locate(s, e.currentTarget, e.clientX, e.clientY)
        : undefined;
    clearDrag(s, e.currentTarget);
    if (e.type !== "pointerup") return;
    if (!dragged) {
      setMiss(null);
      return;
    }
    swallow.current = true;
    // Use the same game rule as keyboard and tap. Ignore the trailing native click.
    setMiss(target?null:turn);
    if (target) (s.fromBoard ? s.source : target).click();
  }
  return (
    <div
      ref={root}
      className="ct-move"
      onPointerDown={start}
      onPointerMove={move}
      onPointerUp={finish}
      onPointerCancel={finish}
      onLostPointerCapture={finish}
      onClickCapture={(e) => {
        if (swallow.current && e.detail) {
          e.stopPropagation();
          e.preventDefault();
          swallow.current = false;
        }
      }}
    >
      {children}
      <svg className="ct-guide" aria-hidden="true"><path ref={guide} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 9"/></svg>
      <div className="ct-move-tray" data-miss={miss===turn}>
        <svg className="ct-receiver" width="44" height="44" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 28v6q0 7 7 7h24q7 0 7-7v-6l-6-9H11z" fill="currentColor" fillOpacity=".12"/>
          <path d="M6 28h11l3 5h8l3-5h11"/>
          <g><rect x="15" y="4" width="18" height="20" rx="5" fill="currentColor" stroke="none"/>
          <path d="M24 9v10m-4-4 4 4 4-4" stroke="#10202f"/></g>
        </svg>
        <div>
          <b>{destinations[id]}</b>
          <small role="status">{miss===turn?"Ngoài vùng thả · kéo lại":"Thả thẻ hoặc chạm"}</small>
          <strong aria-hidden="true">{/* Displayed only while moving a card. */}<span>Đưa thẻ vào đây</span><span>✓ Thả để chọn</span></strong>
        </div>
        <span key={turn} role="img" aria-label={"Lượt thao tác " + turn}>
          {turn || 0}
        </span>
      </div>
      <span
        hidden
        ref={floating}
        aria-hidden="true"
        className="ct-move-float"
      />
    </div>
  );
}
