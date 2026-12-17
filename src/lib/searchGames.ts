// Used only at build time. Never ship the game engines in search.
import {cabinets,groups} from "../components/contest/Cover";
import {games} from "../components/contest/games";
import {contestUrl} from "./game/contest";
import {normalize} from "./catalogFilters";
import type {Row} from "./searchTools";
export const searchGames:Row[]=cabinets.map(([id,group,title,subject,description])=>[
  contestUrl(id,0), title+" · "+subject, "Trò chơi", "10, 11, 12",
  normalize([title,subject,groups[group],description,id,games[id].lesson,"HSG ICPC"].join(" "))
]);
