import { BAND_LABELS, BANDS, type Band } from "../lib/game/model.ts";

export const partMachines = { "tieu-hoc": "xep-lenh", thcs: "doan-buoc", thpt: "cong-bit" } as const;

export function BandPicker({ band, choose }: { band: Band | null; choose: (band: Band) => void }) {
  return <div className="band-picker" role="group" aria-label="Chọn tuyến học">
    {BANDS.map((candidate) => <button className="band-tab" type="button" key={candidate} aria-pressed={band === candidate} onClick={() => choose(candidate)}>{BAND_LABELS[candidate]}</button>)}
  </div>;
}
