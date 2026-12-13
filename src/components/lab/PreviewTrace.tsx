import { useEffect, useMemo, useState } from "react";
import { advancedBySlug } from "../../lib/advanced";
import AlgorithmArt from "./AlgorithmArt";

export default function PreviewTrace({
  slug,
  playing,
}: {
  slug: string;
  playing: boolean;
}) {
  const lab = advancedBySlug.get(slug)!;
  const { frames, cover } = useMemo(() => {
    const frames = lab.run(lab.examples[0].input);
    const middle = Math.floor(frames.length * 0.4);
    const sample = frames.findIndex(
      (frame, i) =>
        i >= middle &&
        frame.output === undefined &&
        (frame.active?.length ||
          frame.graph?.activeEdges?.length ||
          frame.graph?.activeNodes?.length),
    );
    return { frames, cover: sample < 0 ? middle : sample };
  }, [lab]);
  const [position, seek] = useState(0);
  useEffect(() => {
    if (!playing) {
      seek(0);
      return;
    }
    const timer = window.setInterval(
      () => seek((i) => (i + 1) % frames.length),
      770,
    );
    return () => clearInterval(timer);
  }, [playing, frames]);
  const index = playing ? position : cover;
  return (
    <>
      <AlgorithmArt
        slug={slug}
        frame={frames[index]}
        previous={frames[index - 1]}
        compact
      />
      {playing && (
        <div className="trace-caption">
          <span>{frames[index].title}</span>
          <b>
            {index + 1}/{frames.length}
          </b>
          <i style={{ width: `${((index + 1) * 100) / frames.length}%` }} />
        </div>
      )}
    </>
  );
}

export const category = (slug: string) => advancedBySlug.get(slug)!.category;
