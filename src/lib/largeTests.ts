import {graphExtra} from "./contest/graphs.ts";
import {sequenceExtra} from "./contest/sequences.ts";
import {numberExtra} from "./contest/numbers.ts";
import {largeGraph} from "./largeGraph.ts";
import {largeNumeric} from "./largeNumeric.ts";

export function largeTests(id:string): [string,string][] {
  if(id.startsWith("cg-")) return graphExtra(id);
  if(id.startsWith("cs-")) return sequenceExtra(id);
  if(id.startsWith("cn-")) return numberExtra(id);
  return id.startsWith("algo-") ? largeGraph(id) : largeNumeric(id);
}
