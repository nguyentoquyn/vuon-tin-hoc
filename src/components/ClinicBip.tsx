import "./clinic-bip.css";

type Mood = "idle" | "busy" | "error" | "success";
const eyes = {
  idle: "M55 55v8m34-8v8",
  busy: "M50 60h11m22 0h11",
  error: "M50 60l10-6m24 0 10 6",
  success: "M48 61q7-14 14 0m20 0q7-14 14 0",
};

export default function ClinicBip({mood}:{mood:Mood}) {
  const glow = mood==="error" ? "#ffb38c" : mood==="success" ? "#aaff95" : "#93fff0";
  return <svg className="clinic-bip" data-mood={mood} aria-hidden="true" width="112" height="112"
    viewBox="0 0 160 160" fill="none" stroke="#172939" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="78" cy="148" rx="56" ry="7" fill="#0a202f" opacity=".25" stroke="none"/>
    <path d="M57 119v17m35-17v17" strokeWidth="14"/>
    <path fill="#ffc481" d="M64 132H49q-13 1-13 13h31zm23 0h15q13 1 13 13H84z"/>
    <path d="M30 113Q33 91 56 94m40 3q31 22 41-12" strokeWidth="18"/>
    <path d="M30 113Q33 91 56 94m40 3q31 22 41-12" stroke="#90bba8" strokeWidth="10"/>
    <path fill="#ff973f" d="M23 108l16 4 2 13-8 5-2-9-6 7-6-7zM126 89l-1-13 8-6 3 10 10-8 4 10-9 12z"/>
    <path fill="#effff6" d="M48 84h54l7 44H41z"/>
    <path fill="#48b8ab" d="M61 91h26l-13 23z"/>
    <path d="M55 89q-2 25 17 25t18-25M72 114c0 33 56 18 64-48" strokeWidth="5"/>
    <circle cx="136" cy="64" r="14" fill="#dffff6"/>
    <circle cx="136" cy="64" r="7" fill="#499e98" stroke="none"/>
    <g className="cb-head">
      <path d="M89 32l7-13" strokeWidth="7"/>
      <path fill="#c9ef72" d="M96 20Q78 20 78 6q18 0 18 14z"/>
      <path fill="#69e7a7" d="M96 20Q98 3 117 5q-1 16-21 15z"/>
      <rect x="21" y="46" width="102" height="28" rx="8" fill="#6d9990"/>
      <rect x="35" y="29" width="82" height="65" rx="14" fill="#587e78"/>
      <rect x="30" y="26" width="82" height="65" rx="14" fill="#ffc27c"/>
      <path stroke="#ec5b2b" d="M89 29v10m0 41v8" strokeWidth="9"/>
      <rect x="37" y="39" width="68" height="41" rx="10" fill="#142c34"/>
      <path className="cb-eyes" d={eyes[mood]} stroke={glow} strokeWidth="6"/>
      <path d={mood==="error"?"M66 70q6-7 12 0":mood==="busy"?"M69 68h5":"M66 66q6 7 12 0"} stroke={glow} strokeWidth="3"/>
      <path stroke="#ff976a" d="M47 69h7m34 0h7"/>
      <circle cx="46" cy="25" r="15" fill="#f6fff8"/>
      <path d="M39 25h14m-7-7v14" stroke="#269a85" strokeWidth="6"/>
    </g>
    <path className="cb-pulse" stroke={glow} strokeWidth="5" d={mood==="success"?"M126 32l8 8 16-21":mood==="error"?"M136 20v12m0 9v1":"M121 34h7l5-12 6 20 5-8h9"}/>
  </svg>;
}
