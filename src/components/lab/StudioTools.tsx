import { useId, useRef, useState, type ReactNode } from "react";

/** Keep secondary actions accessible without pushing the scene below the player. */
export default function StudioTools({ children, masked }: { children: ReactNode; masked: boolean }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const toggle = useRef<HTMLButtonElement>(null);
  return <div className="studio-tools" onKeyDown={event => {
    if (event.key !== "Escape" || !open || !toggle.current?.offsetWidth) return;
    event.stopPropagation();
    setOpen(false);
    toggle.current.focus();
  }}>
    <button type="button" className="studio-tools-toggle" aria-expanded={open}
      aria-controls={id} ref={toggle} onClick={() => setOpen(!open)}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M2 7h4m6 0h10M2 17h10m6 0h4"/><circle cx="9" cy="7" r="3"/><circle cx="15" cy="17" r="3"/>
      </svg>
      Công cụ{masked && " · Đang ẩn kết quả"}
      <span aria-hidden="true">{open ? "▴" : "▾"}</span>
    </button>
    <div className="lab-row" id={id}>{children}</div>
  </div>;
}
