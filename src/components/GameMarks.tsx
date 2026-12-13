export function BipFace({ mood = "idle" }: { mood?: "idle" | "try" }) {
  return <span className="bip-face" data-mood={mood} aria-hidden="true">
    <span className="bip-glass"><i /><i /><b /></span>
  </span>;
}

type MarkName = "cup" | "heart" | "controls" | "chip" | "star" | "check" | "close";

export function GameMark({ name, live }: { name: MarkName; live?: boolean }) {
  return <span className={`game-mark mark-${name}`} data-live={live} aria-hidden="true"><i /><b /></span>;
}

export function EnergyCells({ energy, total }: { energy: number; total: number }) {
  return <span className="energy-cells" aria-hidden="true">{Array.from({ length: total }, (_, i) => <i key={i} data-charged={i < energy || undefined} />)}</span>;
}
