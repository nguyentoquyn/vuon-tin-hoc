export type TraceValue = { name: string; value: string; scope: "global" | "local" };
export type TraceFrame = {
  line: number | null;
  scope: string;
  values: TraceValue[];
  output: string;
  outputClipped: boolean;
};
export type TraceResult = {
  frames: TraceFrame[];
  truncated: boolean;
  outputClipped: boolean;
  loopNotVisited: boolean;
  error: { line: number | null; message: string } | null;
};
