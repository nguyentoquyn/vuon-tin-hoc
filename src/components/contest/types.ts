import type { ComponentType } from "react";

export type Challenge = {
  title: string;
  prompt: string;
  hint: string;
  solution: number[];
  explain: string;
  check: (moves: number[]) => { correct: boolean; message: string };
  Board: ComponentType<{ moves: number[]; edit: (next: number[]) => void; locked: boolean }>;
};

export type ContestGame = {
  lesson: string;
  sheet?: string;
  simulation?: string;
  levels: Challenge[];
};
