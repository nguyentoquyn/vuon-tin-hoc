import { contestPath } from "../../lib/game/contest";

export function ContestDoor() {
  return <a className="contest-door" href={contestPath}>
    <svg width="68" height="56" viewBox="0 0 76 60" fill="none" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      <path stroke="#83dfff" d="M19 12H8v6q0 12 18 14m28-20h12v6q0 12-18 14"/>
      <path fill="#ffad4d" stroke="#ffc75c" d="M20 9h34q-1 24-13 27v10h7v5H26v-5h7V36Q20 32 20 9Z"/>
      <path fill="#ffe688" d="M20 9h34q-1 23-17 23T20 9Z"/>
      <path stroke="#213046" d="m32 16-5 4 5 4m10-8 5 4-5 4m-4-10-3 12"/>
      <path stroke="#81f6cf" d="M66 35v9m-4-5h8M10 5v5m-3-3h6"/>
      <path stroke="#cfacff" d="M22 55h30"/>
    </svg>
    <span><strong>Đấu trường thuật toán</strong><small>11 nhóm chuyên đề · THPT, HSG, ICPC</small></span>
    <b aria-hidden="true">→</b>
  </a>;
}
