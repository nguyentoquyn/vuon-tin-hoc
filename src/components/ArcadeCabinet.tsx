import type { Band, Machine } from "../lib/game/model.ts";

// Miniature prompts are illustrative. Never read a pack or expose a real answer here.
function sample(machine: Machine, band: Band) {
  switch (machine) {
    case "xep-lenh": return ["Bíp ↑    ⚑", "Bíp nhìn lên. Xếp lệnh để tới cờ bên phải."];
    case "doan-buoc": return band === "tieu-hoc"
      ? ["↑   ↱   ↑   ?", "Bíp tiến, quay phải rồi tiến. Bíp dừng ở đâu?"]
      : ["3   7   ?   19   25", "Tìm 25 từ trái sang phải. Đã xét 3 và 7, tiếp theo là ô nào?"];
    case "tim-loi": return band === "tieu-hoc"
      ? ["↰   ↑    ⚑", "Bíp quay nhầm sang trái. Thay lệnh nào để đi sang phải?"]
      : band === "thcs"
        ? ["3   7   12   19   25", "Đang tìm 7, vừa xét 12. Bíp định dò sang phải. Sửa thế nào?"]
        : ["range(1, 4)", "Muốn cộng từ 1 đến 4, cần sửa điểm dừng nào?"];
    case "dung-man-hinh": return [" /\\_/\\\n( o.o )", "Xếp hai lệnh in để vẽ đúng chú mèo trên màn hình."];
    case "cong-bit": return ["0101  +  0011", "Bật các bit kết quả và theo dõi số nhớ giữa các cột."];
  }
}

export function MachineSample({ machine, band }: { machine: Machine; band: Band }) {
  const [signal, prompt] = sample(machine, band);
  return <div className="machine-sample">
    <div><span>Đề mẫu</span><code>{signal}</code></div>
    <p>{prompt}</p>
  </div>;
}

const phosphors: Record<Machine, string> = {
  "xep-lenh": "#5bf0df", "doan-buoc": "#ffe075", "tim-loi": "#ff9676",
  "dung-man-hinh": "#bef294", "cong-bit": "#c6b4ff",
};

/** A cabinet's marquee and controls share its screen colour on the selection shelf. */
export function ArcadeCabinet({ machine }: { machine: Machine }) {
  const light = phosphors[machine];
  return <svg className="cabinet-art" viewBox="0 0 128 112" aria-hidden="true" shapeRendering="crispEdges">
    <ellipse cx="64" cy="106" rx="46" ry="4" fill="#050914" />
    <path d="M30 5h65l8 5-5 14-4 38 12 10v13l-7 4v14H29V87l-7-4V69l9-10 4-34-8-9z" fill="#283e57" stroke="#080d19" strokeWidth="3"/>
    <path d="M31 7h63l5 4-5 11H34l-5-8z" fill={light}/>
    <path d="M39 12h43v3H39zm46 0h6v3h-6z" fill="#163346"/>
    <path d="M38 26h52l-4 36H34z" fill="#061622" stroke="#577589" strokeWidth="2"/>
    <g fill={light} stroke={light} className="cabinet-signal">
      {machine === "xep-lenh" && <><path d="M42 53h17V38h14" fill="none" strokeDasharray="3 2"/><path d="M74 48V32l10 4-9 4" fill="#ffc263"/><path d="M40 47h8v7h-8z" fill="#ff983e"/></>}
      {machine === "doan-buoc" && <>{[42,54,66,78].map((x,i)=><rect key={x} x={x} y={49-i*4} width="7" height={5+i*4} opacity={i===2?1:.45}/>)}<path d="m65 32 4 5 4-5z"/></>}
      {machine === "tim-loi" && <><path d="M42 34h17m-12 6h28m-28 6h18m-23 6h21" strokeWidth="2"/><path d="m36 39 5 2-5 3z" fill="#ffbd54"/></>}
      {machine === "dung-man-hinh" && <><path d="M41 35h31m-31 7h21m-21 7h27" strokeWidth="2"/><path d="M72 48h6v4h-6z"/></>}
      {machine === "cong-bit" && <>{[43,55,67,79].map((x,i)=><g key={x}><path d={`M${x} 34v20`} opacity=".55"/><rect x={x-3} y={i%2?45:36} width="6" height="5"/></g>)}</>}
    </g>
    <path d="M32 65h60l8 8H26z" fill="#45627a"/><path d="M26 75h75v5H26z" fill={light}/>
    <path d="M42 60v9" stroke="#c9d3d6" strokeWidth="3"/><rect x="38" y="56" width="8" height="6" fill="#ff865d"/>
    <path d="M74 67h6v3h-6zm10 0h6v3h-6z" fill={light}/><path d="M36 87h27v2H36zm0 5h19v2H36z" fill="#7794a5"/><rect x="81" y="86" width="8" height="8" fill="#111e30"/>
  </svg>;
}
