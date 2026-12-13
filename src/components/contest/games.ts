import sortingGames from "./Sorting";
import routeGames from "./Routes";
import planGames from "./Plans";
import structureGames from "./Structures";
import networkGames from "./Networks";
import stringGames from "./Strings";
import dynamicGames from "./Dynamic";
import mathGames from "./MathGames";
import type { ContestGame } from "./types";
import graph from "./Graph";
import optimize from "./Optimize";
import sequence from "./Sequence";

export const games: Record<string, ContestGame> = {...graph, ...optimize, ...sequence, ...networkGames, ...stringGames, ...dynamicGames, ...mathGames, ...sortingGames, ...routeGames, ...planGames, ...structureGames};
