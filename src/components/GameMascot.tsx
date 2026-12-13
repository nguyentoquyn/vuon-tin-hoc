import { useEffect, useRef, type CSSProperties } from "react";
import { softPop } from "../lib/game/motion.ts";

type Pose = "idle" | "aim" | "point" | "reach" | "place" | "miss" | "work" | "walk" | "good" | "try";
const impulses: Partial<Record<Pose, number>> = { good: 290, point: 135, try: -171, reach: -125, place: 165, miss: -137 };

export function GameMascot({ pose, look, reduced, signal }: { pose: Pose; look: number; reduced: boolean; signal?: string }) {
  const puppet = useRef<HTMLSpanElement>(null);
  const oldPose = useRef(pose);
  const oldSignal = useRef<string>(undefined);

  useEffect(() => {
    const changed = oldPose.current !== pose || oldSignal.current !== signal;
    oldPose.current = pose;
    oldSignal.current = signal;
    if (!changed || reduced || !puppet.current?.animate || document.documentElement.hasAttribute("data-lite")) return;
    const impulse = pose === "aim" && signal ? 96 : impulses[pose];
    if (!impulse) return;
    const frames = softPop(impulse).map((height) => ({
      transform: `translateY(${-height}px) scale(${1 - height / 250}, ${1 + height / 145})`,
    }));
    const animation = puppet.current.animate(frames, { duration: 495 });
    return () => animation.cancel();
  }, [pose, reduced, signal]);

  const style = { "--look-angle": `${look * 10}deg` } as CSSProperties;
  return <span className="mascot-stand" data-pose={pose} style={style} aria-hidden="true">
    <span className="mascot-shadow" />
    <span className="mascot-rig" ref={puppet}>
      <img className="mascot-foot left" src="/game/art/bip-chan.webp" alt="" />
      <img className="mascot-foot right" src="/game/art/bip-chan.webp" alt="" />
      <img className="mascot-arm left" src="/game/art/bip-tay.webp" alt="" />
      <img className="mascot-arm right" src="/game/art/bip-tay.webp" alt="" />
      <img className="mascot-torso" src="/game/art/bip-than.webp" alt="" />
      <svg className="mascot-head bip-visor" viewBox="0 0 32 26" shapeRendering="crispEdges">
        <path d="M15 2h2v5h-2z" fill="#e0c785"/><path d="M14 0h4v3h-4z" fill="#ffd16d"/>
        <path d="M5 6h22v2h3v14h-3v3H5v-3H2V9h3z" fill="#ae542d"/>
        <path d="M6 5h20v2h3v13h-3v3H5v-3H3V8h3z" fill="#ffa249"/>
        <path d="M7 7h17v2H7z" fill="#ffe2a2"/><path d="M6 10h20v10H6z" fill="#112330"/>
        <g fill="#93fff0" transform={`translate(${Math.round(look)},0)`}>
          {pose === "good" ? <path d="M8 14h2v-2h3v2h2v2h-2v-2h-3v2H8zm10 0h2v-2h3v2h2v2h-2v-2h-3v2h-2z"/> :
            <path d={pose === "miss" || pose === "try" ? "M9 13h5v2H9zm10 1h4v3h-4z" : "M10 12h3v5h-3zm9 0h3v5h-3z"}/>}
        </g>
      </svg>
    </span>
    {pose === "good" && <span className="mascot-contacts"><i /><i /><i /></span>}
  </span>;
}
